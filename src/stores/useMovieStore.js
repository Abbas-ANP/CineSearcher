import { any, prepend } from "ramda";
import { create } from "zustand";

const useMovieStore = create(set => ({
  searchTerm: "",
  selectedMovieId: null,
  lastSelectedMovieId: null,
  history: [],
  setSearchTerm: searchTerm => set({ searchTerm }),
  setSelectedMovieId: selectedMovieId =>
    set({ selectedMovieId, lastSelectedMovieId: selectedMovieId }),
  clearSelectedMovieId: () => set({ selectedMovieId: null }),
  addToHistory: movie =>
    set(state => {
      const exists = any(
        ({ imdbID }) => imdbID === movie.imdbID,
        state.history
      );

      return {
        selectedMovieId: movie.imdbID,
        lastSelectedMovieId: movie.imdbID,
        history: exists
          ? state.history
          : prepend(
              { imdbID: movie.imdbID, Title: movie.Title },
              state.history
            ),
      };
    }),
}));

export default useMovieStore;
