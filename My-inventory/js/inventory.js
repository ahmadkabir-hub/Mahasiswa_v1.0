
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. DOM ELEMENTS
    // ==========================================

    const addItemBtn = document.getElementById("add-item-btn");
    const inventoryModal = document.getElementById("inventory-modal");
    const modalTitle = document.getElementById("inventory-modal-title");

    const closeModalBtn = document.getElementById("close-inventory-modal");
    const cancelModalBtn = document.getElementById("cancel-inventory-modal");

    const inventoryForm = document.getElementById("inventory-form");
    const inventoryTableBody = document.getElementById("inventory-table-body");
    const emptyState = document.getElementById("inventory-empty");

    const searchInput = document.getElementById("inventory-search");
    const filterSelect = document.getElementById("inventory-filter");

    // Form fields
    const fields = {
        name: document.getElementById("item-name"),
        category: document.getElementById("item-category"),
        quantity: document.getElementById("item-quantity"),
        status: document.getElementById("item-status"),
        condition: document.getElementById("item-condition"),
        notes: document.getElementById("item-notes")
    };

    // Statistics
    const totalItems = document.getElementById("total-items");
    const storedItems = document.getElementById("stored-items");
    const borrowedItems = document.getElementById("borrowed-items");
    const issueItems = document.getElementById("issue-items");


    // ==========================================
    // 2. INITIAL DATA
    // ==========================================

    if (typeof InventoryStorage === "undefined") {
        console.error("InventoryStorage belum tersedia. Periksa storage.js.");
        return;
    }

    let inventoryData = InventoryStorage.getInventory();
    let editingId = null;

    function saveInventoryData() {
        InventoryStorage.saveInventory(inventoryData);
    }


    // ==========================================
    // 3. MODAL FUNCTIONS
    // ==========================================

    function openAddModal() {
        editingId = null;
        inventoryForm.reset();

        modalTitle.textContent = "Add Item";

        inventoryModal.classList.add("active");
        fields.name.focus();
    }

    function openEditModal(id) {
        const item = inventoryData.find(item => item.id === id);

        if (!item) return;

        editingId = id;

        modalTitle.textContent = "Edit Item";

        fields.name.value = item.name;
        fields.category.value = item.category;
        fields.quantity.value = item.quantity;
        fields.status.value = item.status;
        fields.condition.value = item.condition;
        fields.notes.value = item.notes || "";

        inventoryModal.classList.add("active");
    }

    function closeInventoryModal() {
        inventoryModal.classList.remove("active");
        inventoryForm.reset();
        editingId = null;
    }

    addItemBtn.addEventListener("click", openAddModal);

    closeModalBtn.addEventListener("click", closeInventoryModal);
    cancelModalBtn.addEventListener("click", closeInventoryModal);

    inventoryModal.addEventListener("click", event => {
        if (event.target === inventoryModal) {
            closeInventoryModal();
        }
    });


    // ==========================================
    // 4. ADD & EDIT ITEM
    // ==========================================

    inventoryForm.addEventListener("submit", event => {
        event.preventDefault();

        const itemData = {
            name: fields.name.value.trim(),
            category: fields.category.value,
            quantity: Number(fields.quantity.value),
            status: fields.status.value,
            condition: fields.condition.value,
            notes: fields.notes.value.trim()
        };

        // Basic validation
        if (
            !itemData.name ||
            !itemData.category ||
            !Number.isInteger(itemData.quantity) ||
            itemData.quantity < 1
        ) {
            alert("Please complete all required fields correctly.");
            return;
        }

        if (editingId) {

            // Update existing item
            inventoryData = inventoryData.map(item => {
                if (item.id === editingId) {
                    return {
                        ...item,
                        ...itemData,
                        updatedAt: new Date().toISOString()
                    };
                }

                return item;
            });

        } else {

            // Add new item
            const newItem = {
                id: crypto.randomUUID(),
                ...itemData,
                createdAt: new Date().toISOString()
            };

            inventoryData.push(newItem);
        }

        saveInventoryData();
        renderInventory();
        closeInventoryModal();
    });


    // ==========================================
    // 5. DELETE ITEM
    // ==========================================

    function deleteInventoryItem(id) {
        const confirmation = confirm(
            "Are you sure you want to delete this item?"
        );

        if (!confirmation) return;

        inventoryData = inventoryData.filter(item => item.id !== id);

        saveInventoryData();
        renderInventory();
    }


    // ==========================================
    // 6. RENDER INVENTORY TABLE
    // ==========================================

    function renderInventory() {

        const keyword = searchInput.value.trim().toLowerCase();
        const selectedStatus = filterSelect.value;

        const filteredData = inventoryData.filter(item => {

            const matchesSearch =
                item.name.toLowerCase().includes(keyword) ||
                item.category.toLowerCase().includes(keyword) ||
                (item.notes || "").toLowerCase().includes(keyword);

            const matchesStatus =
                selectedStatus === "all" ||
                item.status === selectedStatus;

            return matchesSearch && matchesStatus;
        });

        inventoryTableBody.replaceChildren();

        emptyState.style.display =
            filteredData.length === 0 ? "flex" : "none";

        filteredData.forEach(item => {

            const row = document.createElement("tr");

            // Item Name
            const nameCell = document.createElement("td");
            const nameWrapper = document.createElement("div");

            nameWrapper.className = "item-name-cell";

            const icon = document.createElement("i");
            icon.setAttribute("data-lucide", "box");

            const name = document.createElement("span");
            name.textContent = item.name;

            nameWrapper.append(icon, name);
            nameCell.appendChild(nameWrapper);

            // Category
            const categoryCell = document.createElement("td");
            categoryCell.textContent = item.category;

            // Quantity
            const quantityCell = document.createElement("td");
            quantityCell.textContent = item.quantity;

            // Status
            const statusCell = document.createElement("td");
            const statusBadge = document.createElement("span");

            const statusClasses = {
                "Tersimpan": "stored",
                "Digunakan": "used",
                "Meminjam": "borrowing",
                "Dipinjamkan": "lent",
                "Hilang": "missing"
            };

            statusBadge.className =
                `inventory-status ${statusClasses[item.status] || ""}`;

            statusBadge.textContent = item.status;
            statusCell.appendChild(statusBadge);

            // Condition
            const conditionCell = document.createElement("td");
            conditionCell.textContent = item.condition;

            // Notes
            const notesCell = document.createElement("td");
            notesCell.textContent = item.notes || "-";

            // Actions
            const actionsCell = document.createElement("td");
            const actionsWrapper = document.createElement("div");

            actionsWrapper.className = "actions-wrapper";

            const editBtn = document.createElement("button");
            editBtn.className = "edit-button";
            editBtn.type = "button";
            editBtn.title = "Edit";
            editBtn.setAttribute("aria-label", "Edit item");
            editBtn.innerHTML = '<i data-lucide="pencil"></i>';

            editBtn.addEventListener("click", () => {
                openEditModal(item.id);
            });

            const deleteBtn = document.createElement("button");
            deleteBtn.className = "delete-button";
            deleteBtn.type = "button";
            deleteBtn.title = "Delete";
            deleteBtn.setAttribute("aria-label", "Delete item");
            deleteBtn.innerHTML = '<i data-lucide="trash-2"></i>';

            deleteBtn.addEventListener("click", () => {
                deleteInventoryItem(item.id);
            });

            actionsWrapper.append(editBtn, deleteBtn);
            actionsCell.appendChild(actionsWrapper);

            // Append all cells
            row.append(
                nameCell,
                categoryCell,
                quantityCell,
                statusCell,
                conditionCell,
                actionsCell
            );

            inventoryTableBody.appendChild(row);
        });

        updateStatistics();

        if (typeof lucide !== "undefined") {
            lucide.createIcons();
        }
    }


    // ==========================================
    // 7. UPDATE STATISTICS
    // ==========================================

    function updateStatistics() {

        const totalQuantity = inventoryData.reduce(
            (total, item) => total + Number(item.quantity || 0),
            0
        );

        const storedQuantity = inventoryData
            .filter(item => item.status === "Tersimpan")
            .reduce((total, item) => total + Number(item.quantity || 0), 0);

        const borrowedQuantity = inventoryData
            .filter(item =>
                item.status === "Meminjam" ||
                item.status === "Dipinjamkan"
            )
            .reduce((total, item) => total + Number(item.quantity || 0), 0);

        const issueQuantity = inventoryData
            .filter(item =>
                item.status === "Hilang" ||
                item.condition !== "Baik"
            )
            .reduce((total, item) => total + Number(item.quantity || 0), 0);

        totalItems.textContent = totalQuantity;
        storedItems.textContent = storedQuantity;
        borrowedItems.textContent = borrowedQuantity;
        issueItems.textContent = issueQuantity;
    }


    // ==========================================
    // 8. SEARCH & FILTER
    // ==========================================

    searchInput.addEventListener("input", renderInventory);

    filterSelect.addEventListener("change", renderInventory);


    // ==========================================
    // 9. INITIAL RENDER
    // ==========================================

    renderInventory();

});
