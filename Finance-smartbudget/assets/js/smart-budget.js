// Smart Budget Planner: monthly budgets use finance-budgets; weekly budgets are separate.
(() => {
    const $ = id => document.getElementById(id);
    const period = $("smartPeriod"), week = $("smartWeek"), total = $("smartTotal");
    const rows = $("smartRows"), save = $("smartSave"), message = $("smartMessage");
    const defaults = {
        "Makan & Minum":35, "Transportasi":15, "Kebutuhan Kuliah":15,
        "Kebutuhan Pribadi":10, "Hiburan":5, "Tabungan":20
    };
    let draft = null, draftTotal = 0, draftKey = "";
    const money = n => formatRupiah(n);
    const month = () => getBudgetMonth();
    function weekStart(date) {
        if (!date) return "";
        const d = new Date(date + "T12:00:00");
        if (Number.isNaN(d.getTime())) return "";
        d.setDate(d.getDate() - (d.getDay() + 6) % 7);
        return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
    }
    function key() { return period.value === "monthly" ? month() : weekStart(week.value); }
    function label() {
        $("smartWeekWrap").hidden = period.value !== "weekly";
        $("smartPeriodLabel").textContent = period.value === "weekly"
            ? `Minggu dimulai Senin: ${key() || "pilih tanggal"}`
            : `Bulan: ${key()}`;
    }
    function clear() {
        draft = null; draftKey = ""; rows.replaceChildren(); save.disabled = true;
        $("smartSummary").textContent = ""; message.textContent = ""; label();
    }
    function validTotal() {
        const n = Number(total.value);
        return Number.isSafeInteger(n) && n > 0 && n <= 1000000000000;
    }
    function summary() {
        if (!draft) return;
        const pct = draft.reduce((s,r) => s + r.pct, 0);
        const amount = draft.reduce((s,r) => s + r.amount, 0);
        const valid = draft.every(r => Number.isFinite(r.pct) && r.pct >= 0 && Number.isSafeInteger(r.amount) && r.amount >= 0)
            && pct <= 100 + 1e-8 && amount <= draftTotal && draftKey === key() && draftTotal === Number(total.value);
        $("smartSummary").textContent = `Total alokasi: ${Number(pct.toFixed(4))}% · ${money(amount)} | Sisa dana: ${money(draftTotal - amount)}`;
        save.disabled = !valid;
        message.textContent = valid ? "" : "Periksa alokasi: persentase maksimal 100% dan nominal tidak boleh melebihi dana.";
    }
    function draw() {
        rows.replaceChildren();
        draft.forEach(r => {
            const row = document.createElement("div"); row.className = "smart-row";
            const name = document.createElement("strong"); name.textContent = r.name;
            const make = (caption, type, value, step) => {
                const label = document.createElement("label"); label.textContent = caption;
                const input = document.createElement("input"); input.type = "number"; input.min = "0"; input.step = step; input.value = value;
                label.append(input); return [label,input];
            };
            const [pl,p] = make("Persentase (%)","number",r.pct,"any");
            const [al,a] = make("Nominal (Rp)","number",r.amount,"1");
            p.addEventListener("input", () => {
                r.pct = p.value === "" ? 0 : Number(p.value);
                r.amount = Math.floor(draftTotal * r.pct / 100);
                a.value = String(r.amount); summary();
            });
            a.addEventListener("input", () => {
                r.amount = a.value === "" ? 0 : Number(a.value);
                r.pct = Number((r.amount / draftTotal * 100).toFixed(8));
                p.value = String(r.pct); summary();
            });
            row.append(name,pl,al); rows.append(row);
        });
        summary();
    }
    function weekly() {
        try {
            const data = JSON.parse(localStorage.getItem(WEEKLY_BUDGET_KEY) || "{}");
            return data && typeof data === "object" && !Array.isArray(data) ? data : {};
        } catch { return {}; }
    }
    $("smartGenerate").addEventListener("click", () => {
        clear();
        if (!validTotal() || !key()) { message.textContent = "Isi total dana dan periode yang valid terlebih dahulu."; return; }
        draftTotal = Number(total.value); draftKey = key();
        draft = budgetCategories.map(name => {
            const pct = defaults[name] || 0;
            return {name, pct, amount: Math.floor(draftTotal * pct / 100)};
        });
        draw();
    });
    $("smartLoad").addEventListener("click", () => {
        clear();
        const k = key();
        if (!k) { message.textContent = "Pilih periode terlebih dahulu."; return; }
        const record = period.value === "monthly" ? getBudgets()[k] : weekly()[k];
        if (!record || !Object.keys(record).length) { message.textContent = "Belum ada anggaran tersimpan untuk periode ini."; return; }
        // Total dana awal disimpan sebagai metadata terpisah; data lama memakai jumlah alokasi.
        let meta = {};
        try { meta = JSON.parse(localStorage.getItem("finance-smart-budget-totals") || "{}") || {}; } catch {}
        const sum = budgetCategories.reduce((s,n) => s + (Number(record[n]) || 0), 0);
        total.value = String(Math.max(sum, Number(meta[period.value + ":" + k]) || 0));
        if (!validTotal()) { message.textContent = "Total anggaran tersimpan tidak valid."; return; }
        draftTotal = Number(total.value); draftKey = k;
        draft = budgetCategories.map(name => {
            const amount = Number(record[name]) || 0;
            return {name, amount, pct:Number((amount / draftTotal * 100).toFixed(8))};
        });
        draw();
    });
    $("smartReset").addEventListener("click", () => { total.value = ""; clear(); });
    period.addEventListener("change", clear);
    week.addEventListener("change", clear);
    $("budgetMonth").addEventListener("change", clear);
    total.addEventListener("input", clear);
    save.addEventListener("click", () => {
        summary(); if (save.disabled || !draft) return;
        const values = Object.fromEntries(draft.map(r => [r.name,r.amount]).filter(([,v]) => v > 0));
        try {
            if (period.value === "monthly") {
                // Gunakan jalur simpan anggaran lama agar Dashboard dan laporan ikut diperbarui.
                renderBudgetPlanner();
                budgetCategoryList.querySelectorAll("input[data-category]").forEach(input => {
                    input.value = String(values[input.dataset.category] || 0);
                });
                budgetForm.requestSubmit();
            } else {
                const all = weekly(); all[draftKey] = values;
                localStorage.setItem(WEEKLY_BUDGET_KEY, JSON.stringify(all));
            }
            // Metadata dana awal diperlukan agar sisa alokasi tetap tersedia saat dimuat.
            let meta = {};
            try { meta = JSON.parse(localStorage.getItem("finance-smart-budget-totals") || "{}") || {}; } catch {}
            meta[period.value + ":" + draftKey] = draftTotal;
            localStorage.setItem("finance-smart-budget-totals", JSON.stringify(meta));
            message.textContent = "Anggaran " + (period.value === "monthly" ? "bulanan" : "mingguan") + " berhasil disimpan.";
        } catch (error) { message.textContent = "Gagal menyimpan anggaran: " + error.message; }
    });
    week.value = getLocalDateString();
    label();
})();
