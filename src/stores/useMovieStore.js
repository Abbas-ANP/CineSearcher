import { create } from "zustand";

const useMovieStore = create(set => ({
  searchTerm: "",
  selectedMovieId: null,
  setSearchTerm: searchTerm => set({ searchTerm }),
  setSelectedMovieId: selectedMovieId => set({ selectedMovieId }),
  clearSelectedMovieId: () => set({ selectedMovieId: null }),
}));

export default useMovieStore;
