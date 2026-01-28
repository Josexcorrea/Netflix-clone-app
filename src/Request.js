const key = process.env.REACT_APP_TMDB_API_KEY;

const requests = {
    requestPopular: `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=en-US&page=1`,
    requestTopRated: `https://api.themoviedb.org/3/movie/top_rated?api_key=${key}&language=en-US&page=1`,
    requestNowPlaying: `https://api.themoviedb.org/3/movie/now_playing?api_key=${key}&language=en-US&page=1`,
    requestUpcoming: `https://api.themoviedb.org/3/movie/upcoming?api_key=${key}&language=en-US&page=1`,
    requestTrending: `https://api.themoviedb.org/3/trending/movie/day?api_key=${key}&language=en-US`,
    requestActionMovies: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&with_genres=28&language=en-US&page=1`,
    requestComedyMovies: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&with_genres=35&language=en-US&page=1`,
    requestHorrorMovies: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&with_genres=27&language=en-US&page=1`,
    requestDramaMovies: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&with_genres=18&language=en-US&page=1`,
    requestRomanceMovies: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&with_genres=10749&language=en-US&page=1`
};

export default requests;