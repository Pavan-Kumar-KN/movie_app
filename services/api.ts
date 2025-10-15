export const OMDB_CONFIG = {
  BASE_URL: "https://www.omdbapi.com/",
  API_KEY: process.env.EXPO_PUBLIC_OMDB_API_KEY, // use your key here
};

type FetchMoviesParams = {
  query?: string;
  page?: number;
};

export const fetchMovies = async ({
  query = "avengers",
  page = 1,
}: FetchMoviesParams) => {
  // OMDb search endpoint
  const endpoint = `${OMDB_CONFIG.BASE_URL}?s=${encodeURIComponent(query)}&type=movie&page=${page}&apikey=${OMDB_CONFIG.API_KEY}`;

  const response = await fetch(endpoint, {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch movies");
  }

  const data = await response.json();

  // OMDb returns `Search`, not `results`
  return data.Search || [];
};

export const fetchMovieDetails = async (imdbID: string) => {
  try {
    const endpoint = `${OMDB_CONFIG.BASE_URL}?i=${imdbID}&apikey=${OMDB_CONFIG.API_KEY}`;
    const response = await fetch(endpoint, {
      method: "GET",
    });
    if (!response.ok) {
      throw new Error("Failed to fetch movie details");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to fetch movie details");
  }
};
