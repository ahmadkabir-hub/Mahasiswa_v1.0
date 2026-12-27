const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const menuButton = document.getElementById('mobileMenu');
const navigation = document.querySelector('.main-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.innerHTML = `<i data-lucide="${isOpen ? 'x' : 'menu'}"></i>`;
    if (window.lucide) window.lucide.createIcons();
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.innerHTML = '<i data-lucide="menu"></i>';
    if (window.lucide) window.lucide.createIcons();
  }));
}
if (window.lucide) window.lucide.createIcons();

/* ========================================
   FEEDBACK DEVELOPER
======================================== */

const feedbackModal = document.getElementById("feedbackModal");
const openFeedback = document.getElementById("openFeedback");
const closeFeedback = document.getElementById("closeFeedback");
const feedbackForm = document.getElementById("feedbackForm");

// Nomor WhatsApp developer
const developerWhatsApp = "6281336198429";

if (feedbackModal && openFeedback && closeFeedback && feedbackForm) {

    // Membuka popup
    openFeedback.addEventListener("click", () => {
        feedbackModal.showModal();
    });

    // Menutup popup melalui tombol X
    closeFeedback.addEventListener("click", () => {
        feedbackModal.close();
    });

    // Menutup popup ketika area luar ditekan
    feedbackModal.addEventListener("click", (event) => {

        const rect = feedbackModal.getBoundingClientRect();

        const clickedOutside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (event.target === feedbackModal && clickedOutside) {
            feedbackModal.close();
        }

    });

    // Mengirim feedback ke WhatsApp
    feedbackForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document
            .getElementById("feedbackName")
            .value.trim();

        const category = document
            .getElementById("feedbackCategory")
            .value;

        const note = document
            .getElementById("feedbackNote")
            .value.trim();

        if (!name || !category || !note) {
            alert("Silakan lengkapi seluruh data feedback.");
            return;
        }

        const message = [
            "*MAHASISWA.APP — FEEDBACK*",
            "",
            `Nama: ${name}`,
            `Kategori: ${category}`,
            "",
            "*Catatan:*",
            note,
            "",
            "Terima kasih telah mengembangkan Mahasiswa.App."
        ].join("\n");

        const whatsappURL =
            `https://wa.me/${developerWhatsApp}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");

    });
}
/* ========================================
   DEVELOPER NOTES
======================================== */

const developerNotes =
    document.getElementById("developerNotes");

const closeDeveloperNotes =
    document.getElementById("closeDeveloperNotes");

const confirmDeveloperNotes =
    document.getElementById("confirmDeveloperNotes");

// Versi pengumuman developer
const notesVersion = "1.0";

const notesSessionKey =
    `mahasiswa-app-developer-notes-${notesVersion}`;

if (developerNotes) {

    let alreadyShown = false;

    try {
        alreadyShown =
            sessionStorage.getItem(notesSessionKey) === "shown";
    } catch (error) {
        console.warn("Session storage tidak tersedia.", error);
    }

    // Tampilkan hanya jika belum pernah muncul
    if (!alreadyShown) {

        developerNotes.showModal();

        try {
            sessionStorage.setItem(notesSessionKey, "shown");
        } catch (error) {
            console.warn("Status popup tidak dapat disimpan.", error);
        }

    }

    // Tombol X
    closeDeveloperNotes?.addEventListener("click", () => {
        developerNotes.close();
    });

    // Tombol Mengerti
    confirmDeveloperNotes?.addEventListener("click", () => {
        developerNotes.close();
    });

}