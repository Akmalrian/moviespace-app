document.getElementById('btnSignUp').addEventListener('click', function(e) {
    e.preventDefault();

    // Ambil elemen input
    const emailInput = document.getElementById('regEmail');
    const passwordInput = document.getElementById('regPassword');
    const confirmInput = document.getElementById('regConfirmPassword');

    // Ambil elemen error
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmError = document.getElementById('confirmError');

    // Nilai input
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const confirmPassword = confirmInput.value.trim();

    let isValid = true;

    // 1. Validasi Email (harus ada @ dan .com)
    if (email === "") {
        emailError.innerText = "Email wajib diisi!";
        emailError.classList.remove('hidden');
        isValid = false;
    } else if (!email.includes('@') || !email.includes('gmail.com')) {
        emailError.innerText = "Format email tidak valid!";
        emailError.classList.remove('hidden');
        isValid = false;
    } else {
        emailError.classList.add('hidden');
    }

    // 2. Validasi Password (minimal 6 karakter)
    if (password === "") {
        passwordError.innerText = "Password wajib diisi!";
        passwordError.classList.remove('hidden');
        isValid = false;
    } else if (password.length < 6) {
        passwordError.innerText = "Password minimal 6 karakter!";
        passwordError.classList.remove('hidden');
        isValid = false;
    } else {
        passwordError.classList.add('hidden');
    }

    // 3. Validasi Confirm Password (harus sama)
    if (confirmPassword === "") {
        confirmError.innerText = "Konfirmasi password wajib diisi!";
        confirmError.classList.remove('hidden');
        isValid = false;
    } else if (confirmPassword !== password) {
        confirmError.innerText = "Password tidak cocok!";
        confirmError.classList.remove('hidden');
        isValid = false;
    } else {
        confirmError.classList.add('hidden');
    }

    // 4. Jika semua valid, simpan ke LocalStorage 
    // (Gunakan logika validasi yang sudah kita buat sebelumnya di sini)

    if (isValid) {
        // 1. Ambil data lama dari LocalStorage (jika belum ada, buat array kosong [])
        const existingUsers = JSON.parse(localStorage.getItem('userList')) || [];

        // 2. Cek apakah email sudah terdaftar sebelumnya
        const isEmailExist = existingUsers.some(user => user.email === email);
        
        if (isEmailExist) {
            alert("Email sudah terdaftar! Gunakan email lain.");
            return;
        }

        // 3. Tambahkan user baru ke array
        const newUser = {
            email: email,
            password: password
        };
        existingUsers.push(newUser);

        // 4. Simpan kembali array yang sudah diperbarui ke LocalStorage
        localStorage.setItem('userList', JSON.stringify(existingUsers));
        
        alert("Registrasi Berhasil! Data tersimpan di sistem.");
        window.location.href = "signIn.html"; 
    }
});

fetch('url-api')
  .then(response => response.json())
  .then(data => console.log(data));