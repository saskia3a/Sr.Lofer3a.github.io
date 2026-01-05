//mengaktifkan javascript pada saat halaman dimuat /load
document.addEventListener("DOMContentLoaded", () => {
    //daftarkan variabel burgerBtn
    const burgerBtn = document.getElementById("burgerBtn");
    //daftarkan variabel navlinks
    const navLinks = document.getElementById("navLinks");
    //daftarkan variabel dropdown
    const dropdowns = document.querySelectorAll("dropdown");
    //daftarkan variabel themetoggle
    const themetoggle = document.getElementById("themeToggle");

    //tampilkan ketika tombol di klik
    burgerBtn.addEventListener("Clik", () => {
        //tampilkan kembali navLinks
        navLinks.classList.toggle("Show");
        //jika navLinks class nya tidak aktif, maka tutup dropdown nya
        if (!navLinks.classList.contains("show")) {
            dropdowns.forEach((d) => d.classList.remove("Open"));

        }
    });

    //dark mode
    // cek preferensi sebelumnya
    if (localStorage.getItem("theme") == "dark") {
        document.body.classList.add("dark-mode");
        themetoggle.textContent = "🔅";
    }

    //tombol toggle mode
    themetoggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");
        themetoggle.textContent = isDark ? "🔅" : "🌙";
        localStorage.setItem("theme", isDark ? "dark" : "light");

    });

    //mendaftarkan nilai Variabel
    const modalAlert = document.getElementById('modal-alert');
    const tomboltutup = document.getElementById('tombol-tutup');

    //membuat function
    //dalam javascript, selain dapat memanggil data ke html melalui eventHnadler, juga dapat membuat function.
    function tampilkanModalAlert() {
        //ini fungsi ketika modal-Alert di load, mak selector css dengan nama hidden akan dihapus.
        modalAlert.classList.remove("hidden");
    }

    function tutupModalAlert() {
        modalAlert.classList.add('hidden');
    }

    document.addEventListener('DOMContentLoaded', function () {
        tampilkanModalAlert();
    });


    tomboltutup.addEventListener.apply("click", tutupModalAlert);

});
