import { useEffect } from "react";

import { Close } from "neetoicons";
import { Spinner, Typography } from "neetoui";
import {
  compose,
  either,
  equals,
  isEmpty,
  isNil,
  map,
  split,
  trim,
} from "ramda";
import { useQuery } from "react-query";
import { formatYear } from "utils/formatters";
import { shallow } from "zustand/shallow";

import { FALLBACK_POSTER, DETAIL_FIELDS } from "./constants";

import { fetchMovieDetails } from "../apis";
import useMovieStore from "../stores/useMovieStore";
import { showErrorToastr } from "../utils/toastr";

const isMissingValue = either(either(isNil, isEmpty), equals("N/A"));
const parseGenres = compose(map(trim), split(","));

const MovieDetailsModal = () => {
  const { selectedMovieId, clearSelectedMovieId } = useMovieStore(
    state => ({
      selectedMovieId: state.selectedMovieId,
      clearSelectedMovieId: state.clearSelectedMovieId,
    }),
    shallow
  );

  useEffect(() => {
    if (isNil(selectedMovieId)) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = e => {
      if (e.key === "Escape") clearSelectedMovieId();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedMovieId, clearSelectedMovieId]);

  const {
    data: movie,
    isLoading,
    isError,
    error,
  } = useQuery(
    ["movieDetails", selectedMovieId],
    ({ signal }) => fetchMovieDetails({ imdbID: selectedMovieId, signal }),
    {
      enabled: Boolean(selectedMovieId),
      onError: err => {
        showErrorToastr(err?.message || "Unable to load movie details.");
      },
    }
  );

  if (isNil(selectedMovieId)) return null;

  const genres = isMissingValue(movie?.Genre) ? [] : parseGenres(movie.Genre);
  const posterSrc = isMissingValue(movie?.Poster)
    ? FALLBACK_POSTER
    : movie.Poster;

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4"
      role="dialog"
      onClick={clearSelectedMovieId}
    >
      <div
        className="shadow-4xl relative w-full max-w-4xl overflow-y-auto rounded-2xl bg-white sm:p-8"
        onClick={e => e.stopPropagation()}
      >
        <button
          aria-label="Close modal"
          className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-md border border-solid border-gray-200 bg-white text-gray-400 transition-colors hover:bg-gray-50 hover:text-gray-600"
          type="button"
          onClick={clearSelectedMovieId}
        >
          <Close size={16} />
        </button>
        {isLoading && (
          <div className="flex h-80 items-center justify-center">
            <Spinner size="large" />
          </div>
        )}
        {!isLoading && isError && (
          <div className="flex h-60 items-center justify-center">
            <Typography className="text-gray-500" style="body2">
              {error?.message || "Unable to load movie details."}
            </Typography>
          </div>
        )}
        {!isLoading && !isError && movie && (
          <div className="">
            <Typography className="pr-10 font-bold text-gray-900" style="h2">
              {movie.Title}
            </Typography>
            {!isEmpty(genres) && (
              <div className="mt-2.5 flex flex-wrap gap-2">
                {genres.map(genre => (
                  <span
                    className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600"
                    key={genre}
                  >
                    {genre}
                  </span>
                ))}
              </div>
            )}
            <div className="mt-6 flex flex-col gap-8 p-4 sm:flex-row">
              <div className="w-full flex-shrink-0 sm:w-48">
                <img
                  alt={movie.Title}
                  className="h-80 w-full rounded-lg object-cover shadow-sm sm:h-full"
                  src={posterSrc}
                  onError={e => {
                    e.currentTarget.src = FALLBACK_POSTER;
                  }}
                />
              </div>
              <div className="flex flex-1 flex-col justify-around py-0.5">
                <Typography
                  className="italic leading-relaxed text-gray-500"
                  style="body2"
                >
                  {isMissingValue(movie.Plot)
                    ? "No description available."
                    : movie.Plot}
                </Typography>
                <div className="mt-6 space-y-2.5 text-sm text-gray-700">
                  {DETAIL_FIELDS.map(({ label, key }) => {
                    const rawValue = movie[key];
                    const displayValue = isMissingValue(rawValue)
                      ? "N/A"
                      : key === "Year"
                      ? formatYear(rawValue)
                      : rawValue;

                    return (
                      <p key={key}>
                        <span className="font-bold text-gray-900">
                          {label}:
                        </span>{" "}
                        <span className="text-gray-600">{displayValue}</span>
                      </p>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetailsModal;
