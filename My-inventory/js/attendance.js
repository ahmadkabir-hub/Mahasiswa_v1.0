
document.addEventListener("DOMContentLoaded", () => {

    const tableHead = document.getElementById("attendance-table-head");
    const tableBody = document.getElementById("attendance-table-body");
    const emptyState = document.getElementById("attendance-empty");
    const weekRange = document.getElementById("week-range");

    const prevButton = document.getElementById("prev-week");
    const nextButton = document.getElementById("next-week");
    const todayButton = document.getElementById("today-week");

    let currentDate = new Date();


    // Get Monday of selected week
    function getMonday(date) {

        const result = new Date(date);
        result.setHours(0, 0, 0, 0);

        const day = result.getDay();
        const difference = day === 0 ? -6 : 1 - day;

        result.setDate(result.getDate() + difference);

        return result;
    }


    // Format date
    function formatDate(date) {

        return date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short"
        });

    }


    // Get date key
    function getDateKey(date) {

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;

    }


    // Render attendance
    function renderAttendance() {

        const monday = getMonday(currentDate);

        const weekDates = [];

        for (let i = 0; i < 7; i++) {

            const date = new Date(monday);
            date.setDate(monday.getDate() + i);

            weekDates.push(date);

        }


        const sunday = weekDates[6];

        weekRange.textContent =
            `${formatDate(monday)} - ${formatDate(sunday)}`;


        const clothing = InventoryStorage.getClothing();
        const attendance = InventoryStorage.getAttendance();


        // Create table header
        tableHead.replaceChildren();

        const headerRow = document.createElement("tr");

        const clothingHeader = document.createElement("th");
        clothingHeader.textContent = "Clothing";

        headerRow.appendChild(clothingHeader);


        weekDates.forEach(date => {

            const th = document.createElement("th");

            th.textContent = date.toLocaleDateString("en-US", {
                weekday: "short"
            });

            headerRow.appendChild(th);

        });

        tableHead.appendChild(headerRow);


        // Create table body
        tableBody.replaceChildren();

        emptyState.hidden = clothing.length > 0;

        clothing.forEach(item => {

            const row = document.createElement("tr");

            const nameCell = document.createElement("td");
            nameCell.textContent = item.name;

            row.appendChild(nameCell);


            weekDates.forEach(date => {

                const cell = document.createElement("td");

                const dateKey = getDateKey(date);

                const isUsed = attendance.some(record =>
                    record.clothingId === item.id &&
                    record.date === dateKey
                );

                const mark = document.createElement("span");

                if (isUsed) {

                    mark.className = "attendance-mark";
                    mark.textContent = "✓";

                } else {

                    mark.className = "attendance-missing";
                    mark.textContent = "—";

                }

                cell.appendChild(mark);
                row.appendChild(cell);

            });

            tableBody.appendChild(row);

        });

    }


    // Previous week
    prevButton.addEventListener("click", () => {

        currentDate.setDate(currentDate.getDate() - 7);

        renderAttendance();

    });


    // Next week
    nextButton.addEventListener("click", () => {

        currentDate.setDate(currentDate.getDate() + 7);

        renderAttendance();

    });


    // Return to current week
    todayButton.addEventListener("click", () => {

        currentDate = new Date();

        renderAttendance();

    });


    renderAttendance();

});
