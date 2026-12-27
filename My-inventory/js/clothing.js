
document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("clothing-form");
    const modal = document.getElementById("clothing-modal");

    const addButton = document.getElementById("add-clothing-btn");
    const closeButton = document.getElementById("close-modal");
    const cancelButton = document.getElementById("cancel-modal");

    const tableBody = document.getElementById("clothing-table-body");
    const emptyState = document.getElementById("clothing-empty");

    const searchInput = document.getElementById("clothing-search");
    const statusFilter = document.getElementById("status-filter");

    let clothingData = InventoryStorage.getClothing();
    let editingId = null;

    const fields = {
        name: document.getElementById("clothing-name"),
        category: document.getElementById("clothing-category"),
        color: document.getElementById("clothing-color"),
        status: document.getElementById("clothing-status"),
        condition: document.getElementById("clothing-condition"),
        notes: document.getElementById("clothing-notes")
    };


    // Open modal
    function openModal() {
        modal.classList.add("active");
    }


    // Close modal
    function closeModal() {
        modal.classList.remove("active");
        form.reset();
        editingId = null;

        document.getElementById("modal-title").textContent =
            "Add Clothing";
    }


    // Save data
    function saveData() {
        InventoryStorage.saveClothing(clothingData);
    }


    // Update statistics
    function updateStatistics() {

        document.getElementById("total-clothing").textContent =
            clothingData.length;

        document.getElementById("stored-clothing").textContent =
            clothingData.filter(item =>
                item.status === "Tersimpan"
            ).length;

        document.getElementById("washing-clothing").textContent =
            clothingData.filter(item =>
                item.status === "Dicuci"
            ).length;

        document.getElementById("borrowed-clothing").textContent =
            clothingData.filter(item =>
                item.status === "Dipinjam"
            ).length;

    }


    // menampilkan data pakaian
    function renderClothing() {

        const keyword = searchInput.value.toLowerCase();
        const selectedStatus = statusFilter.value;

        const filteredData = clothingData.filter(item => {

            const matchesSearch =
                item.name.toLowerCase().includes(keyword) ||
                item.category.toLowerCase().includes(keyword);

            const matchesStatus =
                selectedStatus === "all" ||
                item.status === selectedStatus;

            return matchesSearch && matchesStatus;

        });

        tableBody.replaceChildren();

        emptyState.style.display =
            filteredData.length === 0 ? "flex" : "none";

        filteredData.forEach(item => {

            const row = document.createElement("tr");

            const nameCell = document.createElement("td");
            const nameWrapper = document.createElement("div");
            nameWrapper.className = "clothing-name-cell";

            const icon = document.createElement("i");
            icon.setAttribute("data-lucide", "shirt");

            const name = document.createElement("span");
            name.textContent = item.name;

            nameWrapper.append(icon, name);
            nameCell.appendChild(nameWrapper);

            const categoryCell = document.createElement("td");
            categoryCell.textContent = item.category;

            const colorCell = document.createElement("td");
            colorCell.textContent = item.color;

            const statusCell = document.createElement("td");
            const statusBadge = document.createElement("span");
            statusBadge.className = "status-badge";
            statusBadge.textContent = item.status;
            statusCell.appendChild(statusBadge);

            const conditionCell = document.createElement("td");
            conditionCell.textContent = item.condition;

            const actionCell = document.createElement("td");
            const actionWrapper = document.createElement("div");
            actionWrapper.className = "action-buttons";

            const editButton = document.createElement("button");
            editButton.className = "edit-button";
            editButton.type = "button";
            editButton.innerHTML = '<i data-lucide="pencil"></i>';
            editButton.title = "Edit";

            editButton.addEventListener("click", () => {
                editClothing(item.id);
            });

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-button";
            deleteButton.type = "button";
            deleteButton.innerHTML = '<i data-lucide="trash-2"></i>';
            deleteButton.title = "Delete";

            deleteButton.addEventListener("click", () => {
                deleteClothing(item.id);
            });

            actionWrapper.append(editButton, deleteButton);
            actionCell.appendChild(actionWrapper);

            row.append(
                nameCell,
                categoryCell,
                colorCell,
                statusCell,
                conditionCell,
                actionCell
            );

            tableBody.appendChild(row);

        });

        updateStatistics();

        lucide.createIcons();

    }


    // Add or update clothing
    form.addEventListener("submit", event => {

        event.preventDefault();

        const clothing = {
            name: fields.name.value.trim(),
            category: fields.category.value,
            color: fields.color.value.trim(),
            status: fields.status.value,
            condition: fields.condition.value,
            notes: fields.notes.value.trim()
        };

let savedClothingId;

if (editingId) {

    clothingData = clothingData.map(item => {
        if (item.id === editingId) {
            return { ...item, ...clothing };
        }

        return item;
    });

    savedClothingId = editingId;

} else {

    savedClothingId = crypto.randomUUID();

    clothingData.push({
        id: savedClothingId,
        ...clothing,
        createdAt: new Date().toISOString()
    });

}

// Automatic Attendance
if (clothing.status === "Dipakai") {
    recordAttendance(savedClothingId);
}

        saveData();
        renderClothing();
        closeModal();

    });


    // Edit clothing
    function editClothing(id) {

        const item = clothingData.find(item => item.id === id);

        if (!item) return;

        editingId = id;

        fields.name.value = item.name;
        fields.category.value = item.category;
        fields.color.value = item.color;
        fields.status.value = item.status;
        fields.condition.value = item.condition;
        fields.notes.value = item.notes || "";

        document.getElementById("modal-title").textContent =
            "Edit Clothing";

        openModal();

    }


    // Delete clothing
    function deleteClothing(id) {

        const confirmation = confirm(
            "Are you sure you want to delete this clothing?"
        );

        if (!confirmation) return;

        clothingData = clothingData.filter(item =>
            item.id !== id
        );

        saveData();
        renderClothing();

    }


    // Event listeners
    addButton.addEventListener("click", () => {
        editingId = null;
        form.reset();

        document.getElementById("modal-title").textContent =
            "Add Clothing";

        openModal();
    });

    closeButton.addEventListener("click", closeModal);
    cancelButton.addEventListener("click", closeModal);

    searchInput.addEventListener("input", renderClothing);
    statusFilter.addEventListener("change", renderClothing);

    modal.addEventListener("click", event => {
        if (event.target === modal) closeModal();
    });

    renderClothing();

});

function recordAttendance(clothingId) {
    const attendance = InventoryStorage.getAttendance();

    const today = new Date().toISOString().split("T")[0];

    const alreadyRecorded = attendance.some(record =>
        record.clothingId === clothingId &&
        record.date === today
    );

    if (alreadyRecorded) return;

    attendance.push({
        id: crypto.randomUUID(),
        clothingId: clothingId,
        date: today,
        createdAt: new Date().toISOString()
    });

    InventoryStorage.saveAttendance(attendance);
}