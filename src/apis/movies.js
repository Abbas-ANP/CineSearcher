import axios from "axios";

const API_KEY = process.env.REACT_APP_OMDB_API_KEY || "9f3ad4ac";

const omdbApi = axios.create({
  baseURL: "https://omdbapi.com",
  params: {
    apikey: API_KEY,
  },
});

export const searchMovies = async ({ query, page = 1, signal }) => {
  const { data } = await omdbApi.get("", {
    params: {
      s: query,
      page,
    },
    signal,
  });

  if (data.Response === "False") {
    throw new Error(data.Error || "No results found.");
  }

  return {
    movies: data.Search || [],
    totalResults: Number(data.totalResults) || 0,
  };
};

export const fetchMovieDetails = async ({ imdbID, signal }) => {
  const { data } = await omdbApi.get("", {
    params: {
      i: imdbID,
      plot: "short",
    },
    signal,
  });

  if (data.Response === "False") {
    throw new Error(data.Error || "Failed to fetch movie details.");
  }

  return data;
};
