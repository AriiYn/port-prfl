document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah halaman reload

    // 1. Ambil data dari input
    const name = document.getElementById('senderName').value;
    const email = document.getElementById('senderEmail').value;
    const subject = document.getElementById('senderSubject').value;
    const message = document.getElementById('senderMessage').value;
    const time = new Date().toLocaleString('id-ID');

    // 2. Buat elemen HTML untuk pesan baru
    const messageList = document.getElementById('messageList');
    
    // Hapus tulisan "Belum ada pesan" jika ini pesan pertama
    if (messageList.innerHTML.includes("Belum ada pesan")) {
        messageList.innerHTML = '';
    }

    const newMessage = document.createElement('div');
    newMessage.className = 'card shadow-sm p-3 mb-3 border-start border-rose border-4 animate__animated animate__fadeInUp';
    newMessage.innerHTML = `
        <div class="d-flex justify-content-between border-bottom pb-2 mb-2">
            <strong class="text-rose">${name} <span class="text-muted fw-normal">(${email})</span></strong>
            <small class="text-muted">${time}</small>
        </div>
        <h6 class="fw-bold">${subject}</h6>
        <p class="mb-0 small text-secondary">${message}</p>
    `;

    // 3. Masukkan ke dalam daftar (pesan terbaru di atas)
    messageList.insertBefore(newMessage, messageList.firstChild);

    // 4. Reset Form
    this.reset();

    // 5. Opsional: Tampilkan notifikasi sukses (Toast atau Alert)
    alert("Terima kasih " + name + ", pesan Anda berhasil ditampilkan di bawah!");
});