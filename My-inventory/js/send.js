document.addEventListener("DOMContentLoaded", () => {
    const noteForm = document.getElementById("notes-form");
    const messageInput = document.getElementById("note-content");

    if (!noteForm || !messageInput) return;

    noteForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const tekstambahan = "\n\nFeedback ini dikirim melalui website. Terima kasih atas perhatian Anda.";
        const message = (messageInput.value + tekstambahan).trim();


        if (!message) {
            alert("Please write a feedback.");
            messageInput.focus();
            return;
        }

        // Gunakan nomor tujuan dengan kode negara, tanpa + atau spasi.
        const phoneNumber = "6281336198429";

        const whatsappURL =
            `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    });
});