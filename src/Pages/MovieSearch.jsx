import { Pagination, Spinner, Typography } from "neetoui";
import { isEmpty } from "ramda";

import { PAGE_SIZE } from "./constants";

import MovieCard from "../Components/MovieCard";
import MovieDetailsModal from "../Components/MovieDetailsModal";
import SearchBar from "../Components/SearchBar";
import ViewHistory from "../Components/ViewHistory";
import useMoviesQuery from "../hooks/reactQuery/useMoviesQuery";
import useMovieSearchParams from "../hooks/useMovieSearchParams";

const MovieSearch = () => {
  const { debouncedQuery, page, handlePageChange } = useMovieSearchParams();
  const { data, isFetching, isError, error } = useMoviesQuery({
    query: debouncedQuery,
    page,
  });

  const movies = data?.movies || [];
  const totalResults = data?.totalResults || 0;

  return (
    <div className="min-h-screen w-full bg-[#f5f5f5] px-4 py-10 sm:px-8 lg:px-10">
      <MovieDetailsModal />
      <div className="mx-auto flex w-full max-w-screen-2xl flex-col gap-8 lg:flex-row lg:items-start">
        <div className="flex-1 lg:border-r lg:border-gray-200 lg:pr-8">
          <div className="mx-auto mb-10 flex w-full max-w-6xl justify-center">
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
            <Typography className="my-10 text-center text-gray-500" style="h4">
              Type a movie or series name to search
            </Typography>
          )}
          {!isFetching &&
            !isError &&
            !isEmpty(debouncedQuery) &&
            !isEmpty(movies) && (
              <div className="mx-auto w-full px-2 sm:px-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {movies.map(movie => (
                    <MovieCard key={movie.imdbID} movie={movie} />
                  ))}
                </div>
                {totalResults > PAGE_SIZE && (
                  <div className="mt-10 flex justify-center">
                    <Pagination
                      count={totalResults}
                      navigate={handlePageChange}
                      pageNo={page}
                      pageSize={PAGE_SIZE}
                    />
                  </div>
                )}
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
