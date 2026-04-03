const API_KEY = '458999678aae6486d82bba845240139f';
const urlParams = new URLSearchParams(window.location.search);
const MOVIE_ID = urlParams.get('id'); 

async function fetchMovieDetails() {
    if (!MOVIE_ID) {
        document.getElementById('movie-container').innerHTML = "<p>Film tidak ditemukan.</p>";
        return;
    }

    const container = document.getElementById('movie-container');
    const breadcrumb = document.getElementById('breadcrumb-title');

    try {
        const response = await axios.get(`https://api.themoviedb.org/3/movie/${MOVIE_ID}?api_key=${API_KEY}&append_to_response=credits`);
        const movie = response.data;
        
        const director = movie.credits.crew.find(c => c.job === 'Director')?.name || 'N/A';
        const cast = movie.credits.cast.slice(0, 3).map(c => c.name).join(', ');

        breadcrumb.innerText = movie.title;

        container.innerHTML = `
            <div class="w-full md:w-80">
                <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" class="rounded-xl shadow-2xl border border-gray-800" alt="Poster">
            </div>
            <div class="flex-1 space-y-6">
                <div class="flex gap-2">
                    ${movie.genres.map(g => `<span class="text-xs bg-blue-400 text-white px-2 py-1 rounded-2xl">${g.name}</span>`).join('')}
                </div>
                <h1 class="text-5xl font-bold">${movie.title}</h1>
                <div class="flex items-center gap-4">
                    <span class="text-amber-400 text-2xl font-bold flex gap-2">${movie.vote_average.toFixed(1)} <img src="../assets/starRate.svg" class="w-6"></img></span>
                    <img src="../assets/imdb.svg" class="w-12">
                </div>
                <p class="text-gray-400 leading-relaxed text-lg">${movie.overview}</p>
                <div class="text-sm space-y-2">
                    <p><span class="text-gray-500">Director :</span> ${director}</p>
                    <p><span class="text-gray-500">Cast :</span> ${cast}</p>
                </div>
                <button class="mt-4 border border-white px-8 py-3 rounded-full">
                    Add to Watchlist
                </button>
            </div>
        `;
    } catch (error) {
        container.innerHTML = `<p class="text-red-500">Gagal memuat data. Periksa API Key Anda.</p>`;
    }
}

fetchMovieDetails();