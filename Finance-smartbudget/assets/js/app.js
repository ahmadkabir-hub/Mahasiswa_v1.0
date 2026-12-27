// =========================
// MAHASISWA FINANCE
// Theme, navigation & transactions
// =========================

const themeToggle = document.getElementById("themeToggle");
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");
const sidebarOverlay = document.getElementById("sidebarOverlay");

const THEME_KEY = "finance-theme";
const TRANSACTION_KEY = "finance-transactions";
const WALLET_KEY = "finance-wallets";
const TRANSFER_KEY = "finance-transfers";
const BUDGET_KEY = "finance-budgets";
const SAVINGS_GOAL_KEY = "finance-savings-goals";

function renderIcons() {
    if (window.lucide) window.lucide.createIcons();
}

// =========================
// THEME
// =========================
function applyTheme(theme) {
    const selectedTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", selectedTheme);
    localStorage.setItem(THEME_KEY, selectedTheme);

    if (themeToggle) {
        themeToggle.innerHTML = `<i data-lucide="${selectedTheme === "dark" ? "sun" : "moon"}"></i>`;
        const label = selectedTheme === "dark" ? "Aktifkan light mode" : "Aktifkan dark mode";
        themeToggle.setAttribute("aria-label", label);
        themeToggle.title = label;
    }
    renderIcons();
}

applyTheme(localStorage.getItem(THEME_KEY) || "dark");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        applyTheme(current === "dark" ? "light" : "dark");
    });
}

// =========================
// MOBILE SIDEBAR
// =========================
function closeSidebar() {
    if (!sidebar || !sidebarOverlay || !menuToggle) return;
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && sidebar && sidebarOverlay) {
    menuToggle.addEventListener("click", () => {
        sidebar.classList.add("open");
        sidebarOverlay.classList.add("show");
        menuToggle.setAttribute("aria-expanded", "true");
    });
    sidebarOverlay.addEventListener("click", closeSidebar);
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) closeSidebar();
    });
}

// =========================
// TRANSACTIONS & LOCAL STORAGE
// =========================
const modal = document.getElementById("transactionModal");
const openModalButton = document.getElementById("openTransactionModal");
const closeModalButton = document.getElementById("closeTransactionModal");
const cancelModalButton = document.getElementById("cancelTransaction");
const transactionForm = document.getElementById("transactionForm");
const categorySelect = document.getElementById("transactionCategory");
const dateInput = document.getElementById("transactionDate");
const errorMessage = document.getElementById("transactionError");
const recentTransactions = document.getElementById("recentTransactions");
const transactionsNav = document.getElementById("transactionsNav");
const walletsNav = document.getElementById("walletsNav");
const walletsView = document.getElementById("walletsView");
const budgetsNav = document.getElementById("budgetsNav");
const budgetsView = document.getElementById("budgetsView");
const savingsNav = document.getElementById("savingsNav");
const savingsView = document.getElementById("savingsView");
const reportsView = document.getElementById("reportsView");
const reportsNav = document.getElementById("reportsNav");
const reportMonthInput = document.getElementById("reportMonth");
const savingsGoalForm = document.getElementById("savingsGoalForm");
const savingsGoalName = document.getElementById("savingsGoalName");
const savingsGoalAmount = document.getElementById("savingsGoalAmount");
const savingsGoalInitial = document.getElementById("savingsGoalInitial");
const savingsGoalDeadline = document.getElementById("savingsGoalDeadline");
const savingsGoalMessage = document.getElementById("savingsGoalMessage");
const savingsGoalList = document.getElementById("savingsGoalList");
const savingsGoalCount = document.getElementById("savingsGoalCount");
const budgetMonthInput = document.getElementById("budgetMonth");
const budgetForm = document.getElementById("budgetForm");
const budgetCategoryList = document.getElementById("budgetCategoryList");
const budgetSaveMessage = document.getElementById("budgetSaveMessage");
const walletCards = document.getElementById("walletCards");
const walletTotalBalance = document.getElementById("walletTotalBalance");
const walletTransfersList = document.getElementById("walletTransfersList");
const transactionWalletSelect = document.getElementById("transactionWallet");
const walletModal = document.getElementById("walletModal");
const walletForm = document.getElementById("walletForm");
const walletError = document.getElementById("walletError");
const transferModal = document.getElementById("transferModal");
const transferForm = document.getElementById("transferForm");
const transferError = document.getElementById("transferError");
let editingWalletId = null;
const historyView = document.getElementById("transactionHistoryView");
const historyAddButton = document.getElementById("historyAddButton");
const historyBody = document.getElementById("transactionHistoryBody");
const historyEmpty = document.getElementById("transactionHistoryEmpty");
const resultCount = document.getElementById("transactionResultCount");
const searchInput = document.getElementById("transactionSearch");
const typeFilter = document.getElementById("transactionTypeFilter");
const startDateFilter = document.getElementById("transactionStartDate");
const endDateFilter = document.getElementById("transactionEndDate");
const resetFiltersButton = document.getElementById("resetTransactionFilters");
const dashboardSelectors = [".welcome-section", ".summary-grid", ".dashboard-grid", ".transactions-panel", ".dashboard-notes"];
let editingTransactionId = null;

function makeId() {
    return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
}

function getWallets() {
    try {
        const value = JSON.parse(localStorage.getItem(WALLET_KEY) || "[]");
        return Array.isArray(value) ? value : [];
    } catch (error) { console.error("Data dompet tidak dapat dibaca:", error); return []; }
}
function saveWallets(items) { localStorage.setItem(WALLET_KEY, JSON.stringify(items)); }
function getTransfers() {
    try {
        const value = JSON.parse(localStorage.getItem(TRANSFER_KEY) || "[]");
        return Array.isArray(value) ? value : [];
    } catch (error) { console.error("Data transfer tidak dapat dibaca:", error); return []; }
}
function saveTransfers(items) { localStorage.setItem(TRANSFER_KEY, JSON.stringify(items)); }

function ensureDefaultWalletAndMigrate() {
    let wallets = getWallets();
    if (wallets.length === 0) {
        wallets = [{ id: makeId(), name: "Dompet Utama", type: "tunai", createdAt: new Date().toISOString() }];
        saveWallets(wallets);
    }
    const defaultId = wallets[0].id;
    let changed = false;
    const transactions = getTransactions();
    transactions.forEach(item => {
        if (!item.walletId || !wallets.some(wallet => String(wallet.id) === String(item.walletId))) {
            item.walletId = defaultId;
            changed = true;
        }
    });
    if (changed) saveTransactions(transactions);
}

function getWalletBalance(walletId) {
    const transactions = getTransactions().filter(item => String(item.walletId) === String(walletId));
    const income = transactions.filter(item => item.jenis === "pemasukan").reduce((sum,item) => sum + Number(item.nominal || 0),0);
    const expense = transactions.filter(item => item.jenis === "pengeluaran").reduce((sum,item) => sum + Number(item.nominal || 0),0);
    const transfers = getTransfers();
    const received = transfers.filter(item => String(item.toWalletId) === String(walletId)).reduce((sum,item) => sum + Number(item.nominal || 0),0);
    const sent = transfers.filter(item => String(item.fromWalletId) === String(walletId)).reduce((sum,item) => sum + Number(item.nominal || 0),0);
    return income - expense + received - sent;
}

function populateWalletSelects() {
    const wallets = getWallets();
    if (transactionWalletSelect) {
        const current = transactionWalletSelect.value;
        transactionWalletSelect.replaceChildren(new Option("Pilih dompet", ""));
        wallets.forEach(wallet => transactionWalletSelect.add(new Option(wallet.name, wallet.id)));
        if (wallets.some(wallet => String(wallet.id) === String(current))) transactionWalletSelect.value = current;
        else if (wallets[0]) transactionWalletSelect.value = wallets[0].id;
    }
    ["transferFrom","transferTo"].forEach(id => {
        const select = document.getElementById(id);
        if (!select) return;
        const previous = select.value;
        select.replaceChildren(new Option("Pilih dompet", ""));
        wallets.forEach(wallet => select.add(new Option(wallet.name, wallet.id)));
        if (wallets.some(wallet => String(wallet.id) === String(previous))) select.value = previous;
    });
}

function renderWallets() {
    if (!walletCards) return;
    const wallets = getWallets();
    const total = wallets.reduce((sum,wallet) => sum + getWalletBalance(wallet.id),0);
    if (walletTotalBalance) walletTotalBalance.textContent = formatRupiah(total);
    walletCards.replaceChildren();
    if (!wallets.length) {
        const empty = document.createElement("div");
        empty.className = "wallet-empty";
        empty.innerHTML = '<i data-lucide="wallet"></i><strong>Belum ada dompet</strong><p>Tambahkan dompet untuk mulai mengelola saldo.</p>';
        walletCards.append(empty);
    }
    const typeLabels = { tunai:"Tunai", bank:"Rekening Bank", ewallet:"E-Wallet", lainnya:"Lainnya" };
    const typeIcons = { tunai:"banknote", bank:"landmark", ewallet:"smartphone", lainnya:"wallet" };
    wallets.forEach(wallet => {
        const card = document.createElement("article"); card.className = "wallet-card";
        const top = document.createElement("div"); top.className = "wallet-card-top";
        const icon = document.createElement("div"); icon.className = "wallet-card-icon";
        icon.innerHTML = `<i data-lucide="${typeIcons[wallet.type] || "wallet"}"></i>`;
        const type = document.createElement("span"); type.className = "wallet-card-type"; type.textContent = typeLabels[wallet.type] || "Lainnya";
        top.append(icon,type);
        const name = document.createElement("h3"); name.textContent = wallet.name;
        const balance = document.createElement("div"); balance.className = "wallet-card-balance"; balance.textContent = formatRupiah(getWalletBalance(wallet.id));
        const actions = document.createElement("div"); actions.className = "wallet-card-actions";
        const edit = document.createElement("button"); edit.type="button"; edit.innerHTML='<i data-lucide="pencil"></i> Edit'; edit.addEventListener("click",()=>editWallet(wallet.id));
        const remove = document.createElement("button"); remove.type="button"; remove.className="delete"; remove.innerHTML='<i data-lucide="trash-2"></i> Hapus'; remove.addEventListener("click",()=>deleteWallet(wallet.id));
        actions.append(edit,remove); card.append(top,name,balance,actions); walletCards.append(card);
    });
    renderWalletTransfers();
    populateWalletSelects();
    renderIcons();
}

function renderWalletTransfers() {
    if (!walletTransfersList) return;
    walletTransfersList.replaceChildren();
    const wallets = getWallets();
    const transfers = [...getTransfers()].sort((a,b)=>b.tanggal.localeCompare(a.tanggal));
    if (!transfers.length) {
        const empty=document.createElement("div"); empty.className="wallet-transfer-empty"; empty.textContent="Belum ada perpindahan dana."; walletTransfersList.append(empty); return;
    }
    transfers.slice(0,8).forEach(item=>{
        const from=wallets.find(w=>String(w.id)===String(item.fromWalletId));
        const to=wallets.find(w=>String(w.id)===String(item.toWalletId));
        const row=document.createElement("div"); row.className="wallet-transfer-row";
        const info=document.createElement("div"); info.className="wallet-transfer-info";
        const title=document.createElement("strong"); title.textContent=`${from?.name || "Dompet"} → ${to?.name || "Dompet"}`;
        const detail=document.createElement("small"); detail.textContent=`${formatDate(item.tanggal)}${item.keterangan ? " • "+item.keterangan : ""}`;
        info.append(title,detail);
        const amount=document.createElement("span"); amount.className="wallet-transfer-amount"; amount.textContent=formatRupiah(item.nominal);
        row.append(info,amount); walletTransfersList.append(row);
    });
}

function showWalletsPage() {
    dashboardSelectors.forEach(selector=>{const el=document.querySelector(selector);if(el)el.hidden=true;});
    if(historyView) historyView.hidden=true;
    if(budgetsView) budgetsView.hidden=true;
    if(savingsView) savingsView.hidden=true;
    if(reportsView) reportsView.hidden=true;
    if(walletsView) walletsView.hidden=false;
    document.querySelectorAll(".sidebar-menu .menu-item").forEach(item=>item.classList.remove("active"));
    walletsNav?.classList.add("active");
    document.querySelector(".page-title h2").textContent="Dompet";
    document.querySelector(".page-title p").textContent="Kelola saldo di setiap dompetmu.";
    closeSidebar(); renderWallets();
}

function showBudgetsPage() {
    dashboardSelectors.forEach(selector => { const el = document.querySelector(selector); if (el) el.hidden = true; });
    if (historyView) historyView.hidden = true;
    if (walletsView) walletsView.hidden = true;
    if (savingsView) savingsView.hidden = true;
    if (reportsView) reportsView.hidden = true;
    if (budgetsView) budgetsView.hidden = false;
    document.querySelectorAll(".sidebar-menu .menu-item").forEach(item => item.classList.remove("active"));
    budgetsNav?.classList.add("active");
    document.querySelector(".page-title h2").textContent = "Anggaran";
    document.querySelector(".page-title p").textContent = "Rencanakan batas pengeluaran bulananmu.";
    closeSidebar(); renderBudgetPlanner();
}

function showSavingsPage() {
    dashboardSelectors.forEach(selector => { const el = document.querySelector(selector); if (el) el.hidden = true; });
    if (historyView) historyView.hidden = true;
    if (walletsView) walletsView.hidden = true;
    if (budgetsView) budgetsView.hidden = true;
    if (reportsView) reportsView.hidden = true;
    if (savingsView) savingsView.hidden = false;
    document.querySelectorAll(".sidebar-menu .menu-item").forEach(item => item.classList.remove("active"));
    savingsNav?.classList.add("active");
    document.querySelector(".page-title h2").textContent = "Target Tabungan";
    document.querySelector(".page-title p").textContent = "Pantau langkahmu menuju setiap tujuan.";
    closeSidebar();
    renderSavingsGoals();
}

const categories = {
    pemasukan: ["Uang Bulanan", "Beasiswa", "Freelance", "Hadiah", "Lainnya"],
    pengeluaran: [
        "Makan & Minum", "Transportasi", "Kebutuhan Kuliah",
        "Internet & Komunikasi", "Kebutuhan Pribadi", "Hiburan",
        "Kesehatan", "Lainnya"
    ]
};

function getTransactions() {
    try {
        const saved = JSON.parse(localStorage.getItem(TRANSACTION_KEY) || "[]");
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        console.error("Data transaksi tidak dapat dibaca:", error);
        return [];
    }
}

function saveTransactions(items) {
    localStorage.setItem(TRANSACTION_KEY, JSON.stringify(items));
}

function formatRupiah(value) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(value);
}

function getLocalDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function formatDate(dateString) {
    if (!dateString) return "-";
    const [year, month, day] = dateString.split("-").map(Number);
    return new Intl.DateTimeFormat("id-ID", {
        day: "numeric", month: "short", year: "numeric"
    }).format(new Date(year, month - 1, day));
}

function updateCategoryOptions() {
    if (!categorySelect) return;
    const selectedType = transactionForm.querySelector('input[name="jenis"]:checked').value;
    categorySelect.replaceChildren(new Option("Pilih kategori", ""));
    categories[selectedType].forEach(category => {
        categorySelect.add(new Option(category, category));
    });
}

function openTransactionModal() {
    if (!modal) return;
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    errorMessage.textContent = "";
    dateInput.value = getLocalDateString();
    updateCategoryOptions();
    populateWalletSelects();
    editingTransactionId = null;
    document.getElementById("transactionModalTitle").textContent = "Tambah Transaksi";
    transactionForm.querySelector('button[type="submit"] span').textContent = "Simpan Transaksi";
    document.getElementById("transactionAmount").focus();
}

function closeTransactionModal() {
    if (!modal) return;
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    transactionForm.reset();
    errorMessage.textContent = "";
    updateCategoryOptions();
}

if (openModalButton) openModalButton.addEventListener("click", openTransactionModal);
if (closeModalButton) closeModalButton.addEventListener("click", closeTransactionModal);
if (cancelModalButton) cancelModalButton.addEventListener("click", closeTransactionModal);

if (modal) {
    modal.addEventListener("click", event => {
        if (event.target === modal) closeTransactionModal();
    });
}

if (transactionForm) {
    transactionForm.querySelectorAll('input[name="jenis"]').forEach(input => {
        input.addEventListener("change", updateCategoryOptions);
    });

    transactionForm.addEventListener("submit", event => {
        event.preventDefault();
        errorMessage.textContent = "";

        const jenis = transactionForm.querySelector('input[name="jenis"]:checked').value;
        const nominal = Number(document.getElementById("transactionAmount").value);
        const kategori = categorySelect.value;
        const tanggal = dateInput.value;
        const walletId = transactionWalletSelect ? transactionWalletSelect.value : "";
        const keterangan = document.getElementById("transactionNote").value.trim();

        if (!Number.isSafeInteger(nominal) || nominal <= 0) {
            errorMessage.textContent = "Nominal harus berupa angka rupiah lebih dari 0.";
            return;
        }
        if (!kategori) {
            errorMessage.textContent = "Silakan pilih kategori transaksi.";
            categorySelect.focus();
            return;
        }
        if (!tanggal) {
            errorMessage.textContent = "Silakan pilih tanggal transaksi.";
            dateInput.focus();
            return;
        }
        if (!walletId || !getWallets().some(wallet => String(wallet.id) === String(walletId))) {
            errorMessage.textContent = "Silakan pilih dompet yang valid.";
            transactionWalletSelect?.focus();
            return;
        }

        const transaction = {
            id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
            jenis,
            nominal,
            kategori,
            tanggal,
            walletId,
            keterangan,
            createdAt: new Date().toISOString()
        };

        const transactions = getTransactions();
        if (editingTransactionId) {
            const index = transactions.findIndex(item => String(item.id) === String(editingTransactionId));
            if (index !== -1) {
                transactions[index] = { ...transactions[index], jenis, nominal, kategori, tanggal, walletId, keterangan };
            }
        } else {
            transactions.push(transaction);
        }
        saveTransactions(transactions);
        renderDashboard();
        renderWallets();
        renderTransactionHistory();
        closeTransactionModal();
    });
}

function renderDashboard() {
    const transactions = getTransactions();
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const monthlyTransactions = transactions.filter(item => {
        const [year, month] = item.tanggal.split("-").map(Number);
        return year === currentYear && month === currentMonth + 1;
    });

    const totalIncome = monthlyTransactions
        .filter(item => item.jenis === "pemasukan")
        .reduce((sum, item) => sum + Number(item.nominal), 0);
    const totalExpense = monthlyTransactions
        .filter(item => item.jenis === "pengeluaran")
        .reduce((sum, item) => sum + Number(item.nominal), 0);

    // Saldo = semua pemasukan dikurangi semua pengeluaran yang pernah dicatat.
    const allIncome = transactions
        .filter(item => item.jenis === "pemasukan")
        .reduce((sum, item) => sum + Number(item.nominal), 0);
    const allExpense = transactions
        .filter(item => item.jenis === "pengeluaran")
        .reduce((sum, item) => sum + Number(item.nominal), 0);

    document.getElementById("totalBalance").textContent = formatRupiah(allIncome - allExpense);
    document.getElementById("totalIncome").textContent = formatRupiah(totalIncome);
    document.getElementById("totalExpense").textContent = formatRupiah(totalExpense);

    const budgetMonthKey = getLocalDateString().slice(0, 7);
    const currentMonthBudgets = getBudgets()[budgetMonthKey] || {};
    const monthlyBudget = Object.values(currentMonthBudgets)
        .reduce((sum, amount) => sum + Number(amount || 0), 0);
    const remainingBudgetElement = document.getElementById("remainingBudget");
    if (remainingBudgetElement) {
        remainingBudgetElement.textContent = formatRupiah(monthlyBudget - totalExpense);
    }

    renderRecentTransactions(transactions);
    renderTransactionHistory();
    renderDashboardCashflow(transactions);
    renderDashboardBudget();
    if (reportsView && !reportsView.hidden) renderFinancialReport();
}


function renderDashboardCashflow(transactions = getTransactions()) {
    const root = document.getElementById("dashboardCashflowChart");
    if (!root) return;
    root.replaceChildren();
    const now = new Date();
    const months = [];
    for (let offset = 5; offset >= 0; offset--) {
        const date = new Date(now.getFullYear(), now.getMonth() - offset, 1);
        const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
        const label = new Intl.DateTimeFormat("id-ID", { month: "short" }).format(date);
        const rows = transactions.filter(item => String(item.tanggal || "").slice(0, 7) === key);
        months.push({ key, label, income: rows.filter(item => item.jenis === "pemasukan").reduce((sum,item) => sum + Number(item.nominal || 0),0), expense: rows.filter(item => item.jenis === "pengeluaran").reduce((sum,item) => sum + Number(item.nominal || 0),0) });
    }
    const max = Math.max(1, ...months.flatMap(item => [item.income, item.expense]));
    if (!months.some(item => item.income || item.expense)) {
        const empty = document.createElement("div"); empty.className = "report-empty"; empty.textContent = "Belum ada data. Tambahkan transaksi untuk melihat arus keuangan."; root.append(empty); return;
    }
    months.forEach(item => {
        const row = document.createElement("div"); row.className = "cashflow-month-row";
        const label = document.createElement("span"); label.className = "cashflow-month-label"; label.textContent = item.label;
        const bars = document.createElement("div"); bars.className = "cashflow-bars";
        [[item.income,"income"],[item.expense,"expense"]].forEach(([value,type]) => {
            const track = document.createElement("div"); track.className = "cashflow-track";
            const fill = document.createElement("div"); fill.className = `cashflow-fill ${type}`; fill.style.width = `${value / max * 100}%`; fill.title = `${type === "income" ? "Pemasukan" : "Pengeluaran"}: ${formatRupiah(value)}`;
            track.append(fill); bars.append(track);
        });
        row.append(label,bars); root.append(row);
    });
}

function renderDashboardBudget() {
    const root = document.getElementById("dashboardBudgetSummary");
    if (!root) return;
    root.replaceChildren();
    const month = getLocalDateString().slice(0, 7);
    const monthBudgets = getBudgets()[month] || {};
    const entries = Object.entries(monthBudgets).map(([category,limit]) => ({ category, limit:Number(limit)||0, spent:getCategoryExpense(category,month) })).filter(item => item.limit > 0).sort((a,b) => (b.spent/b.limit) - (a.spent/a.limit)).slice(0,4);
    if (!entries.length) {
        const empty = document.createElement("div"); empty.className = "report-empty"; empty.textContent = "Anggaran belum dibuat. Atur batas pengeluaran bulananmu di menu Anggaran."; root.append(empty); return;
    }
    entries.forEach(item => {
        const row = document.createElement("div"); row.className = "dashboard-budget-row";
        const top = document.createElement("div"); top.className = "dashboard-budget-top";
        const name = document.createElement("strong"); name.textContent = item.category;
        const amount = document.createElement("span"); amount.textContent = `${formatRupiah(item.spent)} / ${formatRupiah(item.limit)}`;
        top.append(name,amount);
        const track = document.createElement("div"); track.className = "budget-progress-track";
        const fill = document.createElement("div"); fill.className = "budget-progress-fill" + (item.spent > item.limit ? " over" : ""); fill.style.width = `${Math.min(item.spent / item.limit * 100,100)}%`; track.append(fill);
        row.append(top,track); root.append(row);
    });
}

function renderRecentTransactions(transactions) {
    if (!recentTransactions) return;
    recentTransactions.replaceChildren();

    if (transactions.length === 0) {
        const empty = document.createElement("div");
        empty.className = "transaction-empty-state";
        empty.innerHTML = `
            <div class="empty-icon"><i data-lucide="receipt-text"></i></div>
            <strong>Belum ada transaksi</strong>
            <p>Transaksi yang kamu catat nantinya akan tampil di sini.</p>
        `;
        recentTransactions.appendChild(empty);
        renderIcons();
        return;
    }

    const latest = [...transactions]
        .sort((a, b) => {
            const dateCompare = b.tanggal.localeCompare(a.tanggal);
            return dateCompare || String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
        })
        .slice(0, 5);

    latest.forEach(item => {
        const isIncome = item.jenis === "pemasukan";
        const row = document.createElement("div");
        row.className = "transaction-row";

        const symbol = document.createElement("div");
        symbol.className = `transaction-symbol ${isIncome ? "income" : "expense"}`;
        const icon = document.createElement("i");
        icon.setAttribute("data-lucide", isIncome ? "arrow-down-left" : "arrow-up-right");
        symbol.appendChild(icon);

        const info = document.createElement("div");
        info.className = "transaction-info";
        const title = document.createElement("strong");
        title.textContent = item.keterangan || item.kategori;
        const detail = document.createElement("small");
        detail.textContent = `${item.kategori} • ${formatDate(item.tanggal)}`;
        info.append(title, detail);

        const amount = document.createElement("div");
        amount.className = `transaction-amount ${isIncome ? "income" : "expense"}`;
        amount.textContent = `${isIncome ? "+" : "−"} ${formatRupiah(item.nominal)}`;

        row.append(symbol, info, amount);
        recentTransactions.appendChild(row);
    });
    renderIcons();
}


// =========================
// BUDGET PLANNER
const budgetCategories = [...categories.pengeluaran, "Tabungan"];
// =========================
function getBudgets() {
    try { const saved = JSON.parse(localStorage.getItem(BUDGET_KEY) || "{}"); return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {}; }
    catch (error) { console.error("Data anggaran tidak dapat dibaca:", error); return {}; }
}
function saveBudgets(items) { localStorage.setItem(BUDGET_KEY, JSON.stringify(items)); }
function getBudgetMonth() { return budgetMonthInput?.value || getLocalDateString().slice(0, 7); }
function getCategoryExpense(category, month) {
    return getTransactions().filter(item => item.jenis === "pengeluaran" && item.kategori === category && String(item.tanggal || "").slice(0, 7) === month).reduce((sum, item) => sum + Number(item.nominal || 0), 0);
}
function renderBudgetPlanner() {
    if (!budgetCategoryList) return;
    const month = getBudgetMonth(), monthBudgets = getBudgets()[month] || {};
    budgetCategoryList.replaceChildren();
    budgetCategories.forEach(category => {
        const limit = Number(monthBudgets[category] || 0), spent = getCategoryExpense(category, month);
        const remaining = limit - spent, percentage = limit > 0 ? Math.min(spent / limit * 100, 100) : 0;
        const over = limit > 0 && spent > limit;
        const card = document.createElement("article"); card.className = "budget-category-card";
        const top = document.createElement("div"); top.className = "budget-category-top";
        const title = document.createElement("strong"); title.textContent = category;
        const spentLabel = document.createElement("span"); spentLabel.className = "budget-spent-label"; spentLabel.textContent = `${formatRupiah(spent)} terpakai`;
        top.append(title, spentLabel);
        const wrap = document.createElement("label"); wrap.className = "budget-input-wrap";
        const label = document.createElement("span"); label.textContent = "Batas anggaran (Rp)";
        const input = document.createElement("input"); input.type = "number"; input.min = "0"; input.step = "1"; input.inputMode = "numeric"; input.dataset.category = category; input.placeholder = "Contoh: 300000"; input.value = limit > 0 ? String(limit) : ""; input.setAttribute("aria-label", `Anggaran untuk ${category}`);
        wrap.append(label, input);
        const track = document.createElement("div"); track.className = "budget-progress-track";
        const fill = document.createElement("div"); fill.className = "budget-progress-fill" + (over ? " over" : ""); fill.style.width = `${percentage}%`; track.append(fill);
        const bottom = document.createElement("div"); bottom.className = "budget-category-bottom";
        const remain = document.createElement("span"); remain.textContent = limit > 0 ? (over ? `Melebihi ${formatRupiah(Math.abs(remaining))}` : `Sisa ${formatRupiah(remaining)}`) : "Belum ada batas anggaran"; if (over) remain.classList.add("budget-over-text");
        const percent = document.createElement("span"); percent.textContent = limit > 0 ? `${Math.round(spent / limit * 100)}%` : "—";
        bottom.append(remain, percent); card.append(top, wrap, track, bottom); budgetCategoryList.append(card);
    });
    if (budgetSaveMessage) budgetSaveMessage.textContent = "Atur nominal setiap kategori, lalu simpan perubahan.";
    renderIcons();
}
if (budgetMonthInput) { budgetMonthInput.value = getLocalDateString().slice(0, 7); budgetMonthInput.addEventListener("change", renderBudgetPlanner); }
if (budgetForm) budgetForm.addEventListener("submit", event => {
    event.preventDefault(); const month = getBudgetMonth(), all = getBudgets(), monthBudgets = {}; let invalid = null;
    budgetCategoryList.querySelectorAll("input[data-category]").forEach(input => {
        const raw = input.value.trim(), amount = raw === "" ? 0 : Number(raw);
        if (!Number.isFinite(amount) || amount < 0) { invalid = input; input.setCustomValidity("Masukkan nominal nol atau lebih."); }
        else { input.setCustomValidity(""); if (amount > 0) monthBudgets[input.dataset.category] = amount; }
    });
    if (invalid) { invalid.reportValidity(); return; }
    all[month] = monthBudgets;
    saveBudgets(all);
    renderBudgetPlanner();

    // Sinkronkan ringkasan dashboard setelah anggaran disimpan.
    renderDashboard();
    if (budgetSaveMessage) budgetSaveMessage.textContent = "Anggaran berhasil disimpan untuk periode ini.";
});


// =========================
// SAVINGS GOALS
// =========================
function getSavingsGoals() {
    try {
        const saved = JSON.parse(localStorage.getItem(SAVINGS_GOAL_KEY) || "[]");
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        console.error("Data target tabungan tidak dapat dibaca:", error);
        return [];
    }
}

function saveSavingsGoals(goals) {
    localStorage.setItem(SAVINGS_GOAL_KEY, JSON.stringify(goals));
}

function renderSavingsGoals() {
    if (!savingsGoalList) return;
    const goals = getSavingsGoals();
    savingsGoalList.replaceChildren();

    if (savingsGoalCount) {
        savingsGoalCount.textContent = goals.length
            ? `${goals.length} target tabungan`
            : "Belum ada target tabungan.";
    }

    if (goals.length === 0) {
        const empty = document.createElement("div");
        empty.className = "savings-empty panel";
        const icon = document.createElement("i");
        icon.setAttribute("data-lucide", "piggy-bank");
        const heading = document.createElement("strong");
        heading.textContent = "Belum ada target";
        const message = document.createElement("p");
        message.textContent = "Mulai dengan membuat satu target kecil yang ingin kamu wujudkan.";
        empty.append(icon, heading, message);
        savingsGoalList.appendChild(empty);
        renderIcons();
        return;
    }

    goals.forEach(goal => {
        const target = Number(goal.targetAmount) || 0;
        const saved = Number(goal.savedAmount) || 0;
        const remaining = Math.max(target - saved, 0);
        const percentage = target > 0 ? Math.min((saved / target) * 100, 100) : 0;
        const completed = target > 0 && saved >= target;

        const card = document.createElement("article");
        card.className = "savings-goal-card panel" + (completed ? " completed" : "");

        const header = document.createElement("div");
        header.className = "savings-goal-header";
        const titleGroup = document.createElement("div");
        titleGroup.className = "savings-goal-title";
        const iconWrap = document.createElement("span");
        iconWrap.className = "savings-goal-icon";
        const icon = document.createElement("i");
        icon.setAttribute("data-lucide", completed ? "trophy" : "piggy-bank");
        iconWrap.appendChild(icon);
        const titleText = document.createElement("div");
        const title = document.createElement("h3");
        title.textContent = goal.name || "Target tabungan";
        const deadline = document.createElement("p");
        deadline.textContent = goal.deadline
            ? `Tenggat: ${formatDate(goal.deadline)}`
            : "Tanpa tenggat waktu";
        titleText.append(title, deadline);
        titleGroup.append(iconWrap, titleText);

        const status = document.createElement("span");
        status.className = "savings-status" + (completed ? " done" : "");
        status.textContent = completed ? "Tercapai" : "Berjalan";
        header.append(titleGroup, status);

        const amountRow = document.createElement("div");
        amountRow.className = "savings-amount-row";
        const savedText = document.createElement("strong");
        savedText.textContent = formatRupiah(saved);
        const targetText = document.createElement("span");
        targetText.textContent = `dari ${formatRupiah(target)}`;
        amountRow.append(savedText, targetText);

        const progress = document.createElement("div");
        progress.className = "savings-progress-track";
        const fill = document.createElement("div");
        fill.className = "savings-progress-fill";
        fill.style.width = `${percentage}%`;
        progress.appendChild(fill);

        const progressInfo = document.createElement("div");
        progressInfo.className = "savings-progress-info";
        const percent = document.createElement("span");
        percent.textContent = `${Math.round(percentage)}% tercapai`;
        const rest = document.createElement("span");
        rest.textContent = completed ? "Target sudah terpenuhi" : `Kurang ${formatRupiah(remaining)}`;
        progressInfo.append(percent, rest);

        const actions = document.createElement("div");
        actions.className = "savings-goal-actions";
        if (!completed) {
            const contributionLabel = document.createElement("label");
            contributionLabel.className = "savings-contribution";
            const contributionInput = document.createElement("input");
            contributionInput.type = "number";
            contributionInput.min = "1";
            contributionInput.step = "1000";
            contributionInput.placeholder = "Nominal setoran";
            contributionInput.inputMode = "numeric";
            contributionInput.setAttribute("aria-label", `Nominal setoran untuk ${goal.name}`);
            const addButton = document.createElement("button");
            addButton.type = "button";
            addButton.className = "secondary-button savings-add-button";
            addButton.innerHTML = '<i data-lucide="plus"></i><span>Tambah setoran</span>';
            addButton.addEventListener("click", () => {
                const amount = Number(contributionInput.value);
                if (!Number.isFinite(amount) || amount <= 0) {
                    contributionInput.setCustomValidity("Masukkan nominal setoran lebih dari nol.");
                    contributionInput.reportValidity();
                    return;
                }
                contributionInput.setCustomValidity("");
                const latestGoals = getSavingsGoals();
                const selected = latestGoals.find(item => String(item.id) === String(goal.id));
                if (!selected) return;
                selected.savedAmount = (Number(selected.savedAmount) || 0) + amount;
                saveSavingsGoals(latestGoals);
                renderSavingsGoals();
            });
            contributionInput.addEventListener("input", () => contributionInput.setCustomValidity(""));
            contributionLabel.appendChild(contributionInput);
            actions.append(contributionLabel, addButton);
        }

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "text-button savings-delete-button";
        deleteButton.innerHTML = '<i data-lucide="trash-2"></i><span>Hapus target</span>';
        deleteButton.addEventListener("click", () => {
            if (!confirm(`Hapus target "${goal.name}"?`)) return;
            saveSavingsGoals(getSavingsGoals().filter(item => String(item.id) !== String(goal.id)));
            renderSavingsGoals();
        });
        actions.appendChild(deleteButton);

        card.append(header, amountRow, progress, progressInfo, actions);
        savingsGoalList.appendChild(card);
    });
    renderIcons();
}

if (savingsGoalForm) {
    savingsGoalForm.addEventListener("submit", event => {
        event.preventDefault();
        const name = savingsGoalName.value.trim();
        const targetAmount = Number(savingsGoalAmount.value);
        const savedAmount = Number(savingsGoalInitial.value || 0);
        const deadline = savingsGoalDeadline.value;

        if (!name || !Number.isFinite(targetAmount) || targetAmount <= 0 ||
            !Number.isFinite(savedAmount) || savedAmount < 0) {
            if (savingsGoalMessage) savingsGoalMessage.textContent = "Periksa kembali nama dan nominal target.";
            return;
        }
        if (deadline && deadline < getLocalDateString()) {
            savingsGoalDeadline.setCustomValidity("Pilih tanggal hari ini atau setelahnya.");
            savingsGoalDeadline.reportValidity();
            return;
        }
        savingsGoalDeadline.setCustomValidity("");

        const goals = getSavingsGoals();
        goals.unshift({
            id: Date.now(),
            name,
            targetAmount,
            savedAmount,
            deadline,
            createdAt: getLocalDateString()
        });
        saveSavingsGoals(goals);
        savingsGoalForm.reset();
        savingsGoalInitial.value = "0";
        if (savingsGoalMessage) savingsGoalMessage.textContent = "Target tabungan berhasil dibuat.";
        renderSavingsGoals();
    });
}

// =========================
// TRANSACTION HISTORY
// =========================
function showHistoryPage() {
    // Ringkasan dan komponen dashboard hanya ditampilkan di halaman Dashboard.
    dashboardSelectors.forEach(selector => {
        const element = document.querySelector(selector);
        if (element) element.hidden = true;
    });
    if (historyView) historyView.hidden = false;
    if (walletsView) walletsView.hidden = true;
    if (budgetsView) budgetsView.hidden = true;
    if (savingsView) savingsView.hidden = true;
    if (reportsView) reportsView.hidden = true;
    if (transactionsNav) transactionsNav.classList.add("active");
    document.querySelectorAll(".sidebar-menu .menu-item").forEach(item => {
        if (item !== transactionsNav) item.classList.remove("active");
    });
    document.querySelector(".page-title h2").textContent = "Transaksi";
    document.querySelector(".page-title p").textContent = "Kelola seluruh riwayat pemasukan dan pengeluaran.";
    closeSidebar();
    renderTransactionHistory();
}

function showDashboardPage() {
    dashboardSelectors.forEach(selector => {
        const element = document.querySelector(selector);
        if (element) element.hidden = false;
    });
    if (historyView) historyView.hidden = true;
    if (walletsView) walletsView.hidden = true;
    if (budgetsView) budgetsView.hidden = true;
    if (savingsView) savingsView.hidden = true;
    if (reportsView) reportsView.hidden = true;
    if (transactionsNav) transactionsNav.classList.remove("active");
    if (savingsNav) savingsNav.classList.remove("active");
    if (budgetsNav) budgetsNav.classList.remove("active");
    if (walletsNav) walletsNav.classList.remove("active");
    const dashboardNav = document.querySelector('.sidebar-menu .menu-item');
    if (dashboardNav) dashboardNav.classList.add("active");
    document.querySelector(".page-title h2").textContent = "Dashboard";
    document.querySelector(".page-title p").textContent = "Selamat datang di Mahasiswa Finance.";
    closeSidebar();
}

if (transactionsNav) {
    transactionsNav.addEventListener("click", event => {
        event.preventDefault();
        showHistoryPage();
    });
}
const dashboardNavLink = document.querySelector('.sidebar-menu .menu-item');
if (dashboardNavLink) {
    dashboardNavLink.addEventListener("click", event => {
        event.preventDefault();
        showDashboardPage();
    });
}
if (historyAddButton) historyAddButton.addEventListener("click", openTransactionModal);

function editTransaction(id) {
    const item = getTransactions().find(transaction => String(transaction.id) === String(id));
    if (!item) return;
    editingTransactionId = item.id;
    transactionForm.querySelector(`input[name="jenis"][value="${item.jenis}"]`).checked = true;
    updateCategoryOptions();
    document.getElementById("transactionAmount").value = item.nominal;
    categorySelect.value = item.kategori;
    dateInput.value = item.tanggal;
    populateWalletSelects();
    if (transactionWalletSelect) transactionWalletSelect.value = item.walletId || getWallets()[0]?.id || "";
    document.getElementById("transactionNote").value = item.keterangan || "";
    errorMessage.textContent = "";
    document.getElementById("transactionModalTitle").textContent = "Edit Transaksi";
    transactionForm.querySelector('button[type="submit"] span').textContent = "Simpan Perubahan";
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.getElementById("transactionAmount").focus();
}

function deleteTransaction(id) {
    const item = getTransactions().find(transaction => String(transaction.id) === String(id));
    if (!item) return;
    const label = item.keterangan || item.kategori;
    if (!window.confirm(`Hapus transaksi "${label}"? Tindakan ini tidak dapat dibatalkan.`)) return;
    saveTransactions(getTransactions().filter(transaction => String(transaction.id) !== String(id)));
    renderDashboard();
}

function renderTransactionHistory() {
    if (!historyBody) return;
    const keyword = (searchInput?.value || "").trim().toLocaleLowerCase("id-ID");
    const selectedType = typeFilter?.value || "semua";
    const start = startDateFilter?.value || "";
    const end = endDateFilter?.value || "";
    const all = [...getTransactions()].sort((a, b) =>
        b.tanggal.localeCompare(a.tanggal) || String(b.createdAt || "").localeCompare(String(a.createdAt || ""))
    );
    const filtered = all.filter(item => {
        const haystack = `${item.keterangan || ""} ${item.kategori || ""}`.toLocaleLowerCase("id-ID");
        return (!keyword || haystack.includes(keyword))
            && (selectedType === "semua" || item.jenis === selectedType)
            && (!start || item.tanggal >= start)
            && (!end || item.tanggal <= end);
    });

    historyBody.replaceChildren();
    filtered.forEach(item => {
        const income = item.jenis === "pemasukan";
        const tr = document.createElement("tr");
        const date = document.createElement("td");
        date.textContent = formatDate(item.tanggal);

        const descriptionCell = document.createElement("td");
        const description = document.createElement("div");
        description.className = "history-description";
        const title = document.createElement("strong");
        title.textContent = item.keterangan || item.kategori;
        const note = document.createElement("small");
        note.textContent = item.keterangan ? item.kategori : "Tanpa keterangan tambahan";
        description.append(title, note);
        descriptionCell.append(description);

        const category = document.createElement("td");
        category.textContent = item.kategori;
        const walletCell = document.createElement("td");
        const linkedWallet = getWallets().find(wallet => String(wallet.id) === String(item.walletId));
        walletCell.textContent = linkedWallet ? linkedWallet.name : "Dompet tidak ditemukan";
        const type = document.createElement("td");
        const pill = document.createElement("span");
        pill.className = `type-pill ${income ? "income" : "expense"}`;
        pill.textContent = income ? "Pemasukan" : "Pengeluaran";
        type.append(pill);

        const amount = document.createElement("td");
        amount.className = `history-amount ${income ? "income" : "expense"}`;
        amount.textContent = `${income ? "+" : "−"} ${formatRupiah(item.nominal)}`;

        const actions = document.createElement("td");
        const actionGroup = document.createElement("div");
        actionGroup.className = "row-actions";
        const edit = document.createElement("button");
        edit.type = "button"; edit.className = "row-action";
        edit.setAttribute("aria-label", "Edit transaksi");
        edit.title = "Edit";
        edit.innerHTML = '<i data-lucide="pencil"></i>';
        edit.addEventListener("click", () => editTransaction(item.id));
        const remove = document.createElement("button");
        remove.type = "button"; remove.className = "row-action delete";
        remove.setAttribute("aria-label", "Hapus transaksi");
        remove.title = "Hapus";
        remove.innerHTML = '<i data-lucide="trash-2"></i>';
        remove.addEventListener("click", () => deleteTransaction(item.id));
        actionGroup.append(edit, remove);
        actions.append(actionGroup);
        tr.append(date, descriptionCell, category, walletCell, type, amount, actions);
        historyBody.append(tr);
    });

    if (resultCount) resultCount.textContent = `${filtered.length} dari ${all.length} transaksi`;
    if (historyEmpty) historyEmpty.hidden = filtered.length !== 0;
    if (historyBody.parentElement) historyBody.parentElement.style.display = filtered.length ? "" : "none";
    renderIcons();
}

[searchInput, typeFilter, startDateFilter, endDateFilter].forEach(control => {
    if (control) control.addEventListener("input", renderTransactionHistory);
    if (control && control.tagName === "SELECT") control.addEventListener("change", renderTransactionHistory);
});
if (resetFiltersButton) {
    resetFiltersButton.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        if (typeFilter) typeFilter.value = "semua";
        if (startDateFilter) startDateFilter.value = "";
        if (endDateFilter) endDateFilter.value = "";
        renderTransactionHistory();
    });
}


// =========================
// REPORTS & FINANCIAL HEALTH
// =========================
function renderFinancialReport() {
    if (!reportsView) return;
    const month = reportMonthInput?.value || getLocalDateString().slice(0, 7);
    const items = getTransactions().filter(item => String(item.tanggal || "").slice(0, 7) === month);
    const income = items.filter(item => item.jenis === "pemasukan").reduce((sum, item) => sum + Number(item.nominal || 0), 0);
    const expense = items.filter(item => item.jenis === "pengeluaran").reduce((sum, item) => sum + Number(item.nominal || 0), 0);
    const net = income - expense;
    document.getElementById("reportIncome").textContent = formatRupiah(income);
    document.getElementById("reportExpense").textContent = formatRupiah(expense);
    const netEl = document.getElementById("reportNet");
    netEl.textContent = `${net < 0 ? "− " : "+ "}${formatRupiah(Math.abs(net))}`;
    netEl.className = net < 0 ? "negative" : "positive";

    const totals = {};
    items.filter(item => item.jenis === "pengeluaran").forEach(item => {
        totals[item.kategori] = (totals[item.kategori] || 0) + Number(item.nominal || 0);
    });
    const categoryRoot = document.getElementById("reportCategories");
    categoryRoot.replaceChildren();
    const sorted = Object.entries(totals).sort((a,b) => b[1] - a[1]);
    if (!sorted.length) {
        categoryRoot.innerHTML = '<div class="report-empty">Belum ada pengeluaran pada periode ini.</div>';
    } else {
        const max = sorted[0][1] || 1;
        sorted.forEach(([name, amount]) => {
            const row = document.createElement("div"); row.className = "report-category-row";
            const top = document.createElement("div"); top.className = "report-category-top";
            const label = document.createElement("strong"); label.textContent = name;
            const value = document.createElement("span"); value.textContent = formatRupiah(amount);
            top.append(label, value);
            const track = document.createElement("div"); track.className = "report-bar-track";
            const bar = document.createElement("div"); bar.className = "report-bar-fill"; bar.style.width = `${amount / max * 100}%`; track.append(bar);
            row.append(top, track); categoryRoot.append(row);
        });
    }

    const health = document.getElementById("financialHealthContent"); health.replaceChildren();
    const ratio = income > 0 ? expense / income : null;
    const budget = Object.values(getBudgets()[month] || {}).reduce((sum, value) => sum + Number(value || 0), 0);
    const tips = [];
    if (!items.length) tips.push(["info", "Belum ada catatan", "Tambahkan transaksi agar analisis keuanganmu lebih akurat."]);
    else if (income === 0 && expense > 0) tips.push(["alert", "Perhatikan sumber dana", "Pengeluaran tercatat tanpa pemasukan pada periode ini. Pastikan saldo awal atau sumber dananya sudah kamu catat."]);
    else if (ratio !== null && ratio <= 0.7) tips.push(["good", "Arus kas cukup terjaga", `Pengeluaran sekitar ${Math.round(ratio * 100)}% dari pemasukan. Pertahankan kebiasaan mencatat dan merencanakan kebutuhan.`]);
    else if (ratio !== null && ratio <= 1) tips.push(["info", "Ruang menabung terbatas", `Pengeluaran sekitar ${Math.round(ratio * 100)}% dari pemasukan. Coba tinjau kembali kategori yang bisa direncanakan.`]);
    else tips.push(["alert", "Pengeluaran melebihi pemasukan", "Periksa kembali transaksi dan prioritaskan kebutuhan penting pada periode berikutnya."]);
    if (budget > 0) tips.push([expense > budget ? "alert" : "good", expense > budget ? "Anggaran terlampaui" : "Anggaran masih terjaga", `${formatRupiah(expense)} pengeluaran dari total anggaran ${formatRupiah(budget)}.`]);
    else tips.push(["info", "Belum ada anggaran", "Buat anggaran bulanan agar kamu punya batas pengeluaran yang lebih jelas."]);
    tips.forEach(([type, title, description]) => {
        const card = document.createElement("div"); card.className = `health-tip ${type}`;
        const heading = document.createElement("strong"); heading.textContent = title;
        const text = document.createElement("p"); text.textContent = description;
        card.append(heading, text); health.append(card);
    });
}
function showReportsPage() {
    dashboardSelectors.forEach(selector => { const el = document.querySelector(selector); if (el) el.hidden = true; });
    [historyView, walletsView, budgetsView, savingsView].forEach(view => { if (view) view.hidden = true; });
    if (reportsView) reportsView.hidden = false;
    document.querySelectorAll(".sidebar-menu .menu-item").forEach(item => item.classList.remove("active"));
    reportsNav?.classList.add("active");
    document.querySelector(".page-title h2").textContent = "Laporan Keuangan";
    document.querySelector(".page-title p").textContent = "Lihat pola keuangan dan evaluasi kebiasaanmu.";
    closeSidebar(); renderFinancialReport();
}
if (reportsNav) reportsNav.addEventListener("click", event => { event.preventDefault(); showReportsPage(); });
if (reportMonthInput) { reportMonthInput.value = getLocalDateString().slice(0, 7); reportMonthInput.addEventListener("change", renderFinancialReport); }

// =========================
// BACKUP & RESTORE
// =========================
const WEEKLY_BUDGET_KEY = "finance-weekly-budgets";
const SMART_TOTAL_KEY = "finance-smart-budget-totals";
const NOTES_KEY = "finance-dashboard-notes";
const DATA_KEYS = [NOTES_KEY, TRANSACTION_KEY, WALLET_KEY, TRANSFER_KEY, BUDGET_KEY, SAVINGS_GOAL_KEY, WEEKLY_BUDGET_KEY, SMART_TOTAL_KEY];
const backupButton = document.getElementById("backupButton");
const restoreButton = document.getElementById("restoreButton");
const restoreFile = document.getElementById("restoreFile");
if (backupButton) backupButton.addEventListener("click", () => {
    const backup = { app: "Mahasiswa Finance", version: 1, exportedAt: new Date().toISOString(), data: {} };
    DATA_KEYS.forEach(key => { try { backup.data[key] = JSON.parse(localStorage.getItem(key) || ((key === BUDGET_KEY || key === WEEKLY_BUDGET_KEY || key === SMART_TOTAL_KEY) ? "{}" : "[]")); } catch { backup.data[key] = (key === BUDGET_KEY || key === WEEKLY_BUDGET_KEY || key === SMART_TOTAL_KEY) ? {} : []; } });
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const link = document.createElement("a");
    link.href = url; link.download = `mahasiswa-finance-backup-${getLocalDateString()}.json`;
    document.body.append(link); link.click(); link.remove(); URL.revokeObjectURL(url);
});
if (restoreButton && restoreFile) restoreButton.addEventListener("click", () => restoreFile.click());
if (restoreFile) restoreFile.addEventListener("change", async () => {
    const file = restoreFile.files?.[0]; if (!file) return;
    try {
        const parsed = JSON.parse(await file.text());
        if (!parsed || parsed.app !== "Mahasiswa Finance" || !parsed.data || typeof parsed.data !== "object") throw new Error("Format backup tidak dikenali.");
        const data = parsed.data;
        const arrayKeys = [NOTES_KEY, TRANSACTION_KEY, WALLET_KEY, TRANSFER_KEY, SAVINGS_GOAL_KEY];
        for (const key of arrayKeys) if (data[key] !== undefined && !Array.isArray(data[key])) throw new Error("Struktur data backup tidak valid.");
        if (data[SMART_TOTAL_KEY] !== undefined && (!data[SMART_TOTAL_KEY] || typeof data[SMART_TOTAL_KEY] !== "object" || Array.isArray(data[SMART_TOTAL_KEY]))) throw new Error("Format metadata anggaran tidak valid.");
        if (data[WEEKLY_BUDGET_KEY] !== undefined && (!data[WEEKLY_BUDGET_KEY] || typeof data[WEEKLY_BUDGET_KEY] !== "object" || Array.isArray(data[WEEKLY_BUDGET_KEY]))) throw new Error("Format anggaran mingguan tidak valid.");
        if (data[BUDGET_KEY] !== undefined && (!data[BUDGET_KEY] || typeof data[BUDGET_KEY] !== "object" || Array.isArray(data[BUDGET_KEY]))) throw new Error("Format anggaran pada backup tidak valid.");
        if (!window.confirm("Restore akan mengganti data keuangan yang tersimpan di browser ini. Lanjutkan?")) return;
        DATA_KEYS.forEach(key => { if (data[key] !== undefined) localStorage.setItem(key, JSON.stringify(data[key])); });
        ensureDefaultWalletAndMigrate(); populateWalletSelects(); loadDashboardNotes(); renderDashboard(); renderWallets(); renderBudgetPlanner(); renderSavingsGoals(); renderFinancialReport();
        window.alert("Data berhasil dipulihkan.");
    } catch (error) { window.alert(`Restore gagal: ${error.message || "File tidak dapat dibaca."}`); }
    finally { restoreFile.value = ""; }
});

// =========================
// WALLET CRUD & TRANSFERS
// =========================
function openSimpleModal(element) {
    element?.classList.add("show");
    element?.setAttribute("aria-hidden","false");
    document.body.classList.add("modal-open");
}
function closeSimpleModal(element, form) {
    element?.classList.remove("show");
    element?.setAttribute("aria-hidden","true");
    document.body.classList.remove("modal-open");
    form?.reset();
}
function openWalletForm() {
    editingWalletId=null; walletForm.reset(); walletError.textContent="";
    document.getElementById("walletModalTitle").textContent="Tambah Dompet";
    walletForm.querySelector('button[type="submit"] span').textContent="Simpan Dompet";
    openSimpleModal(walletModal); document.getElementById("walletName").focus();
}
function editWallet(id) {
    const wallet=getWallets().find(item=>String(item.id)===String(id)); if(!wallet)return;
    editingWalletId=id; document.getElementById("walletName").value=wallet.name;
    document.getElementById("walletType").value=wallet.type; walletError.textContent="";
    document.getElementById("walletModalTitle").textContent="Edit Dompet";
    walletForm.querySelector('button[type="submit"] span').textContent="Simpan Perubahan";
    openSimpleModal(walletModal); document.getElementById("walletName").focus();
}
function deleteWallet(id) {
    const wallets=getWallets(); const wallet=wallets.find(item=>String(item.id)===String(id)); if(!wallet)return;
    if(wallets.length<=1){window.alert("Minimal harus ada satu dompet.");return;}
    const hasTransactions=getTransactions().some(item=>String(item.walletId)===String(id));
    const hasTransfers=getTransfers().some(item=>String(item.fromWalletId)===String(id)||String(item.toWalletId)===String(id));
    if(hasTransactions||hasTransfers){window.alert("Dompet ini masih memiliki riwayat transaksi atau transfer. Pindahkan/catat ulang riwayatnya sebelum menghapus.");return;}
    if(!window.confirm(`Hapus dompet "${wallet.name}"?`))return;
    saveWallets(wallets.filter(item=>String(item.id)!==String(id))); renderWallets();
}
if(walletsNav) walletsNav.addEventListener("click",event=>{event.preventDefault();showWalletsPage();});
if (budgetsNav) budgetsNav.addEventListener("click", event => { event.preventDefault(); showBudgetsPage(); });
if (savingsNav) savingsNav.addEventListener("click", event => {
    event.preventDefault();
    showSavingsPage();
});
if(document.getElementById("openWalletModal")) document.getElementById("openWalletModal").addEventListener("click",openWalletForm);
if(document.getElementById("closeWalletModal")) document.getElementById("closeWalletModal").addEventListener("click",()=>closeSimpleModal(walletModal,walletForm));
if(document.getElementById("cancelWalletModal")) document.getElementById("cancelWalletModal").addEventListener("click",()=>closeSimpleModal(walletModal,walletForm));
if(walletModal) walletModal.addEventListener("click",event=>{if(event.target===walletModal)closeSimpleModal(walletModal,walletForm);});
if(walletForm) walletForm.addEventListener("submit",event=>{
    event.preventDefault(); walletError.textContent="";
    const name=document.getElementById("walletName").value.trim();
    const type=document.getElementById("walletType").value;
    if(!name){walletError.textContent="Nama dompet wajib diisi.";return;}
    const wallets=getWallets();
    const duplicate=wallets.some(item=>item.name.toLocaleLowerCase("id-ID")===name.toLocaleLowerCase("id-ID")&&String(item.id)!==String(editingWalletId));
    if(duplicate){walletError.textContent="Nama dompet tersebut sudah digunakan.";return;}
    if(editingWalletId){
        const index=wallets.findIndex(item=>String(item.id)===String(editingWalletId));
        if(index>=0)wallets[index]={...wallets[index],name,type};
    }else wallets.push({id:makeId(),name,type,createdAt:new Date().toISOString()});
    saveWallets(wallets); closeSimpleModal(walletModal,walletForm); renderWallets();
});
function openTransferForm(){
    transferForm.reset(); transferError.textContent=""; populateWalletSelects();
    document.getElementById("transferDate").value=getLocalDateString();
    openSimpleModal(transferModal);
}
if(document.getElementById("openTransferModal"))document.getElementById("openTransferModal").addEventListener("click",openTransferForm);
if(document.getElementById("closeTransferModal"))document.getElementById("closeTransferModal").addEventListener("click",()=>closeSimpleModal(transferModal,transferForm));
if(document.getElementById("cancelTransferModal"))document.getElementById("cancelTransferModal").addEventListener("click",()=>closeSimpleModal(transferModal,transferForm));
if(transferModal)transferModal.addEventListener("click",event=>{if(event.target===transferModal)closeSimpleModal(transferModal,transferForm);});
if(transferForm)transferForm.addEventListener("submit",event=>{
    event.preventDefault(); transferError.textContent="";
    const fromWalletId=document.getElementById("transferFrom").value;
    const toWalletId=document.getElementById("transferTo").value;
    const nominal=Number(document.getElementById("transferAmount").value);
    const tanggal=document.getElementById("transferDate").value;
    const keterangan=document.getElementById("transferNote").value.trim();
    if(!fromWalletId||!toWalletId){transferError.textContent="Pilih dompet asal dan tujuan.";return;}
    if(fromWalletId===toWalletId){transferError.textContent="Dompet asal dan tujuan harus berbeda.";return;}
    if(!Number.isSafeInteger(nominal)||nominal<=0){transferError.textContent="Nominal harus lebih dari Rp0.";return;}
    if(!tanggal){transferError.textContent="Pilih tanggal transfer.";return;}
    const balance=getWalletBalance(fromWalletId);
    if(nominal>balance){transferError.textContent=`Saldo tidak cukup. Saldo tersedia ${formatRupiah(balance)}.`;return;}
    const transfers=getTransfers();
    transfers.push({id:makeId(),fromWalletId,toWalletId,nominal,tanggal,keterangan,createdAt:new Date().toISOString()});
    saveTransfers(transfers); closeSimpleModal(transferModal,transferForm); renderWallets(); renderDashboard();
});
ensureDefaultWalletAndMigrate();
populateWalletSelects();

// =========================
// DASHBOARD NOTES
// =========================

const notesForm = document.getElementById("dashboardNotesForm");
const notesInput = document.getElementById("dashboardNotes");
const notesStatus = document.getElementById("notesStatus");
const savedNotesList = document.getElementById("savedNotesList");
const emptyNotes = document.getElementById("emptyNotes");

let editingNoteIndex = null;

// Membaca catatan lama maupun catatan baru
function getDashboardNotes() {
    const notes = JSON.parse(
        localStorage.getItem(NOTES_KEY) || "[]"
    );

    if (!Array.isArray(notes)) {
        throw new Error("Format catatan tidak valid.");
    }

    return notes;
}

// Menyimpan daftar catatan
function saveDashboardNotes(notes) {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

function resetNotesForm() {
    editingNoteIndex = null;
    notesInput.value = "";

    notesForm.querySelector('[type="submit"] span')
        .textContent = "Simpan Catatan";
}

// Menampilkan catatan tersimpan
function loadDashboardNotes() {
    if (!notesForm || !savedNotesList) return;

    try {
        const notes = getDashboardNotes();

        savedNotesList.replaceChildren();
        emptyNotes.hidden = notes.length > 0;

        resetNotesForm();
        notesStatus.textContent = "";

        notes.forEach((note, index) => {
            const card = document.createElement("div");
            card.className = "saved-note-card";

            const content = document.createElement("p");
            content.className = "saved-note-content";
            content.textContent = note;

            const actions = document.createElement("div");
            actions.className = "saved-note-actions";

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.className = "note-edit-button";
            editButton.textContent = "Edit";

            editButton.addEventListener("click", () => {
                editingNoteIndex = index;
                notesInput.value = note;

                notesForm.querySelector('[type="submit"] span')
                    .textContent = "Simpan Perubahan";

                notesStatus.textContent = "Sedang mengedit catatan.";
                notesInput.focus();
            });

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "note-delete-button";
            deleteButton.textContent = "Hapus";

            deleteButton.addEventListener("click", () => {
                if (!window.confirm("Hapus catatan ini?")) return;

                try {
                    const updatedNotes = getDashboardNotes();
                    updatedNotes.splice(index, 1);
                    saveDashboardNotes(updatedNotes);

                    loadDashboardNotes();
                    notesStatus.textContent = "Catatan berhasil dihapus.";
                } catch {
                    notesStatus.textContent = "Gagal menghapus catatan.";
                }
            });

            actions.append(editButton, deleteButton);
            card.append(content, actions);
            savedNotesList.append(card);
        });
    } catch {
        notesStatus.textContent = "Catatan tidak dapat dibaca.";
    }
}

if (notesForm && notesInput) {
    loadDashboardNotes();

    notesInput.addEventListener("input", () => {
        notesStatus.textContent = "Perubahan belum disimpan.";
    });

    notesForm.addEventListener("submit", event => {
        event.preventDefault();

        const note = notesInput.value.trim();

        if (!note) {
            notesStatus.textContent = "Tulis catatan terlebih dahulu.";
            return;
        }

        try {
            const notes = getDashboardNotes();

            if (editingNoteIndex === null) {
                notes.unshift(note);
            } else {
                notes[editingNoteIndex] = note;
            }

            saveDashboardNotes(notes);
            loadDashboardNotes();

            notesStatus.textContent = "Catatan berhasil disimpan.";
        } catch {
            notesStatus.textContent = "Gagal menyimpan catatan.";
        }
    });
}
// Current month label
const currentPeriod = document.getElementById("currentPeriod");
if (currentPeriod) {
    currentPeriod.textContent = new Intl.DateTimeFormat("id-ID", {
        month: "long", year: "numeric"
    }).format(new Date());
}

updateCategoryOptions();
renderDashboard();
renderWallets();
renderIcons();

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        if (modal?.classList.contains("show")) closeTransactionModal();
        if (walletModal?.classList.contains("show")) closeSimpleModal(walletModal,walletForm);
        if (transferModal?.classList.contains("show")) closeSimpleModal(transferModal,transferForm);
    }
});
