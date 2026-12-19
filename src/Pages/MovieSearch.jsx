import { useEffect } from "react";

import { Spinner, Typography } from "neetoui";
import { isEmpty, trim } from "ramda";
import { useQuery } from "react-query";
import { shallow } from "zustand/shallow";

import { searchMovies } from "../apis";
import MovieCard from "../Components/MovieCard";
import MovieDetailsModal from "../Components/MovieDetailsModal";
import SearchBar from "../Components/SearchBar";
import ViewHistory from "../Components/ViewHistory";
import useDebounce from "../hooks/useDebounce";
import useMovieStore from "../stores/useMovieStore";
import { showErrorToastr } from "../utils/toastr";

const MovieSearch = () => {
  const { searchTerm, setSearchTerm } = useMovieStore(
    state => ({
      searchTerm: state.searchTerm,
      setSearchTerm: state.setSearchTerm,
    }),
    shallow
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get("s") || "";
    if (!isEmpty(initialQuery)) {
      setSearchTerm(initialQuery);
    }
  }, [setSearchTerm]);

  const debouncedQuery = useDebounce(trim(searchTerm));

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (isEmpty(debouncedQuery)) {
      params.delete("s");
    } else {
      params.set("s", debouncedQuery);
    }

    const queryString = params.toString();
    const newUrl = queryString
      ? `${window.location.pathname}?${queryString}`
      : window.location.pathname;

    window.history.replaceState(null, "", newUrl);
  }, [debouncedQuery]);

  const {
    data: movies = [],
    isFetching,
    isError,
    error,
  } = useQuery(
    ["movies", debouncedQuery],
    ({ signal }) => searchMovies({ query: debouncedQuery, signal }),
    {
      enabled: !isEmpty(debouncedQuery),
      onError: err => {
        showErrorToastr(err?.message || "Something went wrong.");
      },
    }
  );

  return (
    <div className="min-h-screen w-full bg-[#f5f5f5] px-4 py-10 sm:px-6 lg:px-8">
      <MovieDetailsModal />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 lg:flex-row lg:items-start">
        <div className="flex-1 lg:border-r lg:border-gray-200 lg:pr-8">
          <div className="mb-10 flex justify-center">
            <SearchBar />
          </div>
          {isFetching && (
            <div className="flex min-h-[60vh] w-full items-center justify-center">
              <Spinner size="large" />
            </div>
          )}
          {!isFetching && isError && (
            <Typography
              className="my-10 text-center text-gray-500"
              style="body2"
            >
              {error?.message || "Something went wrong."}
            </Typography>
          )}
          {!isFetching && !isError && isEmpty(debouncedQuery) && (
            <Typography className="my-10 text-center text-gray-500" style="h3">
              Type a movie or series name to search
            </Typography>
          )}
          {!isFetching && !isError && !isEmpty(movies) && (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {movies.map(movie => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>
          )}
        </div>
        <div
          className="w-full flex-shrink-0 lg:sticky lg:top-10 lg:w-96"
          style={{ height: "calc(100vh - 5rem)" }}
        >
          <ViewHistory />
        </div>
      </div>
    </div>
  );
};

export default MovieSearch;
