const btnBaca = document.getElementById('btnBaca');
const btnTutup = document.getElementById('btnTutup');
const modal = document.getElementById('artikel-pop');

btnBaca.onclick = function() {
    modal.className = 'modal-show';
    document.body.style.overflow = 'hidden'; // Biar gak bisa di scroll pas baca
}

btnTutup.onclick = function() {
    modal.className = 'modal-hidden';
    document.body.style.overflow = 'auto';
}

// Menutup modal jika klik di luar box putih
window.onclick = function(event) {
    if (event.target == modal) {
        modal.className = 'modal-hidden';
        document.body.style.overflow = 'auto';
    }
}