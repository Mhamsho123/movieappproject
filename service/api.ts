


export const TMBD_CONFIG ={
    BASE_URL: 'https://api.themoviedb.org/3/',
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
    }
}

export const fetchPopularMovies = async ({query}: {query: string}) =>{
    const endpoint = '/discover/movie?sort_by=popularity.desc';
    const response = await fetch(endpoint, {
        method: 'GET',
        headers: TMBD_CONFIG.headers
    });

    if(!response.ok){
        throw new Error(`Failed to fetch movies: ${response.statusText}`);


    }
    const data = await response.json();

    return data.results;
}







/* const url = 'https://api.themoviedb.org/3/keyword/keyword_id/movies?include_adult=false&language=en-US&page=1';
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzMmY3MzYyNTE4YjBmYmEyOWE2YmMyNGVhZmIxNjkxYiIsIm5iZiI6MTc1OTMzOTYwMy4zMzUsInN1YiI6IjY4ZGQ2NDUzNDg3NDIxYzhjYjM4Y2ViZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.8elJ6uzmF3vLCB5_1taKOSFfvY--F1wVGkJBZnoCE1s'
  }
};

fetch(url, options)
  .then(res => res.json())
  .then(json => console.log(json))
  .catch(err => console.error(err)); */