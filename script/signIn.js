const tombolLogin = document.getElementById('btnLogin');
const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');

// Ambil elemen pesan error
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

tombolLogin.addEventListener('click', function(event) {
    event.preventDefault(); // Stop pindah halaman otomatis

    // 1. Ambil nilai input terbaru
    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    // 2. Variabel pembantu untuk mengecek status validasi format
    let isValidFormat = true;
    
    // --- VALIDASI FORMAT EMAIL ---
    if (emailValue === "") {
        emailError.innerText = "Email wajib diisi!";
        emailError.classList.remove('hidden');
        isValidFormat = false;
    } else if (!emailValue.includes('@') || !emailValue.includes('gmail.com')) {
        emailError.innerText = "Format email tidak valid!";
        emailError.classList.remove('hidden');
        isValidFormat = false;
    } else {
        emailError.classList.add('hidden');
    }

    // --- VALIDASI FORMAT PASSWORD ---
    if (passwordValue === "") {
        passwordError.innerText = "Password wajib diisi!";
        passwordError.classList.remove('hidden');
        isValidFormat = false;
    } else {
        passwordError.classList.add('hidden');
    }

    // 3. JIKA FORMAT SUDAH BENAR, CEK KE LOCALSTORAGE
    if (isValidFormat) {
        // 1. Ambil array userList dari LocalStorage
        const storedUsers = JSON.parse(localStorage.getItem('userList')) || [];

        // 2. Cari user yang email DAN passwordnya cocok
        const authenticatedUser = storedUsers.find(user => 
            user.email === emailValue && user.password === passwordValue
        );

        if (authenticatedUser) {
            alert("Login Berhasil! Selamat datang.");
            window.location.href = "./index-signIn.html";
        } else {
            alert("Email atau Password salah, atau akun tidak ditemukan!");
        }
    }
});