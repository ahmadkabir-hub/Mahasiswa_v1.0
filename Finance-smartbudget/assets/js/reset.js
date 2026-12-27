/* ========================================
   RESET FINANCE MANAGEMENT DATA
======================================== */

const resetAllDataButton =
    document.getElementById("resetAllData");

if (resetAllDataButton) {

    resetAllDataButton.addEventListener("click", () => {

        const confirmation = confirm(
            "RESET FINANCE MANAGEMENT\n\n" +
            "Seluruh data keuangan akan dihapus, Sebaiknya lakukan backup terlebih dahulu. Lanjutkan reset?"
        );

        if (!confirmation) return;

        const finalConfirmation = confirm(
            "Konfirmasi terakhir!\n\n" +
            "Data keuangan yang dihapus tidak dapat " +
            "dikembalikan tanpa backup.\n\n" +
            "Yakin ingin menghapus data keuangan?"
        );

        if (!finalConfirmation) return;

        try {

            // Hapus hanya key milik Finance Management
            DATA_KEYS.forEach(key => {
                localStorage.removeItem(key);
            });

            alert("Data Finance Management berhasil direset.");

            window.location.reload();

        } catch (error) {

            console.error("Reset Finance gagal:", error);

            alert("Data keuangan gagal direset.");

        }

    });

}