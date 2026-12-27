
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. DOM ELEMENTS
    // ==========================================

    const totalClothing = document.getElementById("total-clothing");
    const otherItems = document.getElementById("other-items");
    const borrowedItems = document.getElementById("borrowed-items");
    const issueItems = document.getElementById("issue-items");

    const notesForm = document.getElementById("notes-form");
    const noteContent = document.getElementById("note-content");
    const notesList = document.getElementById("notes-list");
    const notesEmpty = document.getElementById("notes-empty");

    const saveNoteBtn = document.getElementById("save-note-btn");
    const cancelNoteEdit = document.getElementById("cancel-note-edit");

    let editingNoteId = null;

    // ==========================================
    // 2. CHECK STORAGE
    // ==========================================

    if (typeof InventoryStorage === "undefined") {
        console.error("InventoryStorage is not available.");
        return;
    }


    // ==========================================
    // 3. UPDATE DASHBOARD STATISTICS
    // ==========================================

    function updateDashboardStatistics() {

        const clothingData = InventoryStorage.getClothing();
        const inventoryData = InventoryStorage.getInventory();

        // Total Clothing
        totalClothing.textContent = clothingData.length;

        // Other Items
        const inventoryTotal = inventoryData.reduce(
            (total, item) => total + Number(item.quantity || 0),
            0
        );

        otherItems.textContent = inventoryTotal;

        // Borrowed Items
        const clothingBorrowed = clothingData.filter(
            item => item.status === "Dipinjam"
        ).length;

        const inventoryBorrowed = inventoryData
            .filter(item =>
                item.status === "Meminjam" ||
                item.status === "Dipinjamkan"
            )
            .reduce(
                (total, item) => total + Number(item.quantity || 0),
                0
            );

        borrowedItems.textContent =
            clothingBorrowed + inventoryBorrowed;

        // Items with Issues
        const clothingIssues = clothingData.filter(
            item =>
                item.status === "Hilang" ||
                item.condition !== "Baik"
        ).length;

        const inventoryIssues = inventoryData
            .filter(item =>
                item.status === "Hilang" ||
                item.condition !== "Baik"
            )
            .reduce(
                (total, item) => total + Number(item.quantity || 0),
                0
            );

        issueItems.textContent =
            clothingIssues + inventoryIssues;
    }


    // ==========================================
    // 4. NOTES DATA
    // ==========================================

    let notesData = InventoryStorage.getNotes();

    function saveNotesData() {
        InventoryStorage.saveNotes(notesData);
    }


    // ==========================================
    // 5. ADD NEW NOTE
    // ==========================================

notesForm.addEventListener("submit", event => {
    event.preventDefault();

    const content = noteContent.value.trim();

    if (!content) return;

    if (editingNoteId !== null) {
        notesData = notesData.map(note =>
            note.id === editingNoteId
                ? {
                    ...note,
                    content,
                    updatedAt: new Date().toISOString()
                }
                : note
        );
    } else {
        notesData.unshift({
            id: crypto.randomUUID(),
            content,
            createdAt: new Date().toISOString()
        });
    }

    saveNotesData();
    resetNoteEditor();
    renderNotes();
});

function editNote(id) {
    const note = notesData.find(note => note.id === id);

    if (!note) return;

    editingNoteId = id;
    noteContent.value = note.content;

    saveNoteBtn.querySelector("span").textContent = "Update Note";
    cancelNoteEdit.hidden = false;

    noteContent.focus();
}

function resetNoteEditor() {
    editingNoteId = null;
    notesForm.reset();

    saveNoteBtn.querySelector("span").textContent = "Save Note";
    cancelNoteEdit.hidden = true;
}

cancelNoteEdit.addEventListener("click", resetNoteEditor);


    // ==========================================
    // 6. DELETE NOTE
    // ==========================================

    function deleteNote(id) {

        const confirmation = confirm(
            "Are you sure you want to delete this note?"
        );

        if (!confirmation) return;

        notesData = notesData.filter(
            note => note.id !== id
        );

        if (editingNoteId === id) {
        resetNoteEditor();
        }

        saveNotesData();
        renderNotes();
    }


    // ==========================================
    // 7. RENDER NOTES
    // ==========================================

    function renderNotes() {

        notesList.replaceChildren();

        notesEmpty.style.display =
            notesData.length === 0 ? "flex" : "none";

        notesData.forEach(note => {

            const noteCard = document.createElement("article");
            noteCard.className = "note-card";

            const noteContentElement = document.createElement("p");
            noteContentElement.className = "note-card__content";
            noteContentElement.textContent = note.content;

            const noteFooter = document.createElement("div");
            noteFooter.className = "note-card__footer";

            const noteDate = document.createElement("span");

            noteDate.textContent = new Date(
                note.createdAt
            ).toLocaleString("id-ID", {
                dateStyle: "medium",
                timeStyle: "short"
            });

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "note-delete-button";
            deleteButton.title = "Delete Note";
            deleteButton.setAttribute(
                "aria-label",
                "Delete note"
            );

            deleteButton.innerHTML =
                '<i data-lucide="trash-2"></i>';

            deleteButton.addEventListener("click", () => {
                deleteNote(note.id);
            });

            const noteActions = document.createElement("div");
            noteActions.className = "note-actions";

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.className = "note-edit-button";
            editButton.title = "Edit Note";
            editButton.setAttribute("aria-label", "Edit note");
            editButton.innerHTML = '<i data-lucide="pencil"></i>';

            editButton.addEventListener("click", () => {
            editNote(note.id);
            });

            noteActions.append(editButton, deleteButton);
            noteFooter.append(noteDate, noteActions);

            noteCard.append(
                noteContentElement,
                noteFooter
            );

            notesList.appendChild(noteCard);
        });

        if (typeof lucide !== "undefined") {
            lucide.createIcons();
        }
    }


    // ==========================================
    // 8. INITIALIZE DASHBOARD
    // ==========================================

    updateDashboardStatistics();
    renderNotes();

});
