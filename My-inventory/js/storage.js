
const InventoryStorage = {

    // Clothing storage methods
    getClothing() {
        return JSON.parse(
            localStorage.getItem("myspace_clothing") || "[]"
        );
    },

    saveClothing(data) {
        localStorage.setItem(
            "myspace_clothing",
            JSON.stringify(data)
        );
    },

    // Attendance storage methods
    getAttendance() {
    return JSON.parse(localStorage.getItem("myspace_attendance") || "[]");
    },

    saveAttendance(data) {
    localStorage.setItem("myspace_attendance", JSON.stringify(data));
    },

    // Inventory storage methods
    getInventory() {
        return JSON.parse(localStorage.getItem("myspace_inventory") || "[]");
    },

    saveInventory(data) {
        localStorage.setItem("myspace_inventory", JSON.stringify(data));
    },

    // Daily Notes storage methods
    getNotes() {
        return JSON.parse(localStorage.getItem("myspace_notes") || "[]");
    },

    saveNotes(data) {
        localStorage.setItem("myspace_notes", JSON.stringify(data));
    }


};


