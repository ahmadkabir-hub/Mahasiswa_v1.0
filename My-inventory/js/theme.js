(function () {
    const STORAGE_KEY = "theme-preference";

    function getPreferredTheme() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === "light" || saved === "dark") {
                return saved;
            }
        } catch (err) {
            // Abaikan jika localStorage tidak dapat diakses
        }

        if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
            return "dark";
        }
        return "light";
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
    }

    const initialTheme = getPreferredTheme();
    applyTheme(initialTheme);

    // Expose helper kecil jika dibutuhkan oleh halaman lain/setting.js
    window.MySpaceTheme = {
        key: STORAGE_KEY,
        get: getPreferredTheme,
        apply: applyTheme,
        set(theme) {
            try {
                localStorage.setItem(STORAGE_KEY, theme);
            } catch (err) {
                // Abaikan jika localStorage tidak dapat diakses
            }
            applyTheme(theme);
        }
    };
})();