document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("theme-toggle");
    const iconEl = toggleBtn ? toggleBtn.querySelector(".icon") : null;
    const labelEl = toggleBtn ? toggleBtn.querySelector(".label") : null;
    const clearBtn = document.getElementById("clear-data");

    const dataKeys = [
        "myspace_clothing",
        "myspace_inventory",
        "myspace_attendance",
        "myspace_notes",
        "myspace_history"
    ];

    function getTheme() {
        if (window.MySpaceTheme && typeof window.MySpaceTheme.get === "function") {
            return window.MySpaceTheme.get();
        }
        return document.documentElement.getAttribute("data-theme") || "light";
    }

    function setTheme(theme) {
        if (window.MySpaceTheme && typeof window.MySpaceTheme.set === "function") {
            window.MySpaceTheme.set(theme);
        } else {
            document.documentElement.setAttribute("data-theme", theme);
            localStorage.setItem("theme-preference", theme);
        }
    }

    function renderThemeIcon(isDark) {
        if (!iconEl) return;
        const iconName = isDark ? "sun" : "moon";
        iconEl.innerHTML = `<i data-lucide="${iconName}"></i>`;

        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons({ root: iconEl });
        }
    }

    function syncToggleUI(theme) {
        if (!toggleBtn) return;
        const isDark = theme === "dark";
        toggleBtn.setAttribute("aria-pressed", String(isDark));
        if (labelEl) {
            labelEl.textContent = isDark ? "Mode Terang" : "Mode Gelap";
        }
        renderThemeIcon(isDark);
    }

    let currentTheme = getTheme();
    setTheme(currentTheme);
    syncToggleUI(currentTheme);

    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            currentTheme = currentTheme === "dark" ? "light" : "dark";
            setTheme(currentTheme);
            syncToggleUI(currentTheme);
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            const confirmed = confirm(
                "Delete all MySpace data? Export a backup first if needed."
            );

            if (!confirmed) return;

            for (const key of [
                ...dataKeys,
                "theme-preference",
                "myspace_theme"
            ]) {
                localStorage.removeItem(key);
            }

            alert("MySpace data cleared.");
            location.reload();
        });
    }
});