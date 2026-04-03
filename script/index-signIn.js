const API_KEY = '458999678aae6486d82bba845240139f';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

const movieContainer = document.getElementById('movie-container');

const GENRE_MAP = {
    28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy", 80: "Crime",
    99: "Documentary", 18: "Drama", 10751: "Family", 14: "Fantasy", 36: "History",
    27: "Horror", 10402: "Music", 9648: "Mystery", 10749: "Romance", 878: "Science Fiction",
    10770: "TV Movie", 53: "Thriller", 10752: "War", 37: "Western"
};

// 1. Fungsi untuk mengambil data dari API
async function getMovies() {
    try {
        const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
        const data = await response.json();
        displayMovies(data.results);
    } catch (error) {
        console.error("Gagal mengambil data:", error);
    }
}

// 2. Fungsi untuk menampilkan data ke HTML (DOM Manipulation)
function displayMovies(movies) {
    movieContainer.innerHTML = ''; 

    movies.forEach(movie => {
        // 1. Logika Rating
        const ratingTampil = (movie.vote_average && movie.vote_average > 0) 
            ? `${movie.vote_average.toFixed(1)} <img class="w-4 h-4" src="../assets/starRate.svg">` 
            : "-";

        // 2. Logika Genre Dinamis
        // Mengambil nama genre berdasarkan ID dari GENRE_MAP
        const genreNames = movie.genre_ids.map(id => {
            return `<span class="text-xs bg-blue-400 text-white px-2 py-1 rounded-2xl">${GENRE_MAP[id] || 'Other'}</span>`;
        }).join('');

        const movieCard = document.createElement('div');
        movieCard.className = "flex border border-gray-700 rounded-lg overflow-hidden hover:border-blue-500 transition-all p-4 gap-6 max-md:grid";
        
        movieCard.innerHTML = `
            <img src="${IMG_URL + movie.poster_path}" alt="${movie.title}" class="w-40 rounded-md">
            <div class="flex flex-col justify-between">
                <div>
                    <h3 class="text-white text-xl font-bold">${movie.title}</h3>
                    
                    <div class="flex gap-2 my-2">
                        ${genreNames}
                    </div>

                    <p class="text-orange-400 font-bold flex items-center gap-2">
                        <img src="../assets/imdb.svg"> ${ratingTampil}
                    </p>
                    <p class="text-white text-sm mt-2">${movie.overview}</p>
                </div>
                <div class="flex gap-4 mt-4">
                    <a href="movieDetails-signIn.html?id=${movie.id}">
                    <button class="bg-white text-black px-4 py-2 rounded-full text-xs font-bold hover:bg-blue-600 hover:text-white transition hover:cursor-pointer">VIEW DETAILS</button>
                    </a>
                    <button class="border border-white text-white px-4 py-2 rounded-full text-xs font-bold">ADD TO WATCHLIST</button>
                </div>
            </div>
        `;
        movieContainer.appendChild(movieCard);
    });
}

const genreFilter = document.getElementById('genreFilter');
const sortFilter = document.getElementById('sortFilter');


let currentPage = 1;
const maxPages = 10; // Batasi hanya sampai 10 halaman
const paginationContainer = document.getElementById('pagination-container');

// Fungsi Utama Fetch Data
async function getMovies() {
    const genreId = genreFilter.value;
    const sortBy = sortFilter.value;

    const apiPage = Math.ceil(currentPage / 2);

    let url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&sort_by=${sortBy}&page=${apiPage}`;
    
    if (genreId) {
        url += `&with_genres=${genreId}`;
    }

    try {
        const response = await fetch(url);
        const data = await response.json();
        
        // LOGIKA BARU: Memotong data menjadi 10
        // Jika currentPage ganjil (1,3,5), ambil index 0-10
        // Jika currentPage genap (2,4,6), ambil index 10-20
        const isFirstHalf = currentPage % 2 !== 0;
        const slicedMovies = isFirstHalf 
            ? data.results.slice(0, 10) 
            : data.results.slice(10, 20);

        displayMovies(slicedMovies); // Tampilkan yang sudah dipotong
        renderPagination();
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
        console.error("Gagal mengambil data:", error);
    }
}

function renderPagination() {
    paginationContainer.innerHTML = ''; // Kosongkan kontainer
    
    const pageButton = document.createElement('text');
        let pageNow = currentPage-1;
        pageButton.innerText = 1 +(pageNow*10)+" - " +currentPage*10+ " of 100"; 
        pageButton.className = "w-fit h-10 s text-white font-bold transition-all flex items-center justify-center";
        paginationContainer.appendChild(pageButton);
    // --- 1. TOMBOL PREVIOUS (Panah Kiri) ---
    const prevBtn = document.createElement('button');
    prevBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>`;
    prevBtn.className = "w-10 h-10 flex items-center justify-center rounded-full text-white hover:bg-gray-800 disabled:text-gray-600 disabled:cursor-not-allowed transition-all";
    
    // Matikan tombol jika sudah di halaman 1
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => {
        currentPage--;
        getMovies();
    };
    paginationContainer.appendChild(prevBtn);
    
        

    // --- 3. TOMBOL NEXT (Panah Kanan) ---
    const nextBtn = document.createElement('button');
    nextBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`;
    nextBtn.className = "w-10 h-10 flex items-center justify-center rounded-full text-white hover:bg-gray-800 disabled:text-gray-600 disabled:cursor-not-allowed transition-all";

    // Matikan tombol jika sudah di halaman 10
    nextBtn.disabled = currentPage === maxPages;
    nextBtn.onclick = () => {
        currentPage++;
        getMovies();
    };
    paginationContainer.appendChild(nextBtn);
}

// Tambahkan Event Listener 'change' pada dropdown
// Setiap kali user memilih opsi lain, fungsi getMovies akan terpanggil otomatis
genreFilter.addEventListener('change', getMovies);
sortFilter.addEventListener('change', getMovies);

// Panggil pertama kali saat halaman dimuat
getMovies();