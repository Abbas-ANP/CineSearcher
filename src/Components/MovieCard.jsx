import { useState } from "react";

import { Typography } from "neetoui";

import useMovieStore from "../stores/useMovieStore";
import { formatYear } from "../utils/formatters";

const MovieCard = ({ movie }) => {
  const { imdbID, Title, Poster, Year, Type } = movie;
  const [posterError, setPosterError] = useState(false);
  const addToHistory = useMovieStore(state => state.addToHistory);

  const hasPoster = Poster !== "N/A" && !posterError;

  const handleSelectMovie = () => {
    addToHistory({ imdbID, Title });
  };

  return (
    <div
      className="flex cursor-pointer flex-col rounded-xl bg-white p-4 shadow-md transition-shadow hover:shadow-lg"
      onClick={handleSelectMovie}
    >
      <div className="flex h-48 w-full items-center justify-center overflow-hidden rounded-lg bg-white">
        {hasPoster ? (
          <img
            alt={Title}
            className="h-full w-auto max-w-full rounded-md object-contain"
            src={Poster}
            onError={() => setPosterError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-md bg-gray-100">
            <Typography className="text-gray-400" style="body2">
              Poster unavailable
            </Typography>
          </div>
        )}
      </div>
      <div className="mt-3 flex flex-1 flex-col items-start justify-between">
        <div>
          <Typography
            className="line-clamp-2 font-bold text-gray-900"
            style="h4"
          >
            {Title}
          </Typography>
          <Typography
            className="mt-1 font-semibold capitalize text-gray-400"
            style="body2"
          >
            {Type} • {formatYear(Year)}
          </Typography>
        </div>
        <button
          className="mt-3 self-start rounded-md bg-gray-100 px-3 py-1.5 text-xs font-bold text-[#4a90e2] transition-colors ease-in-out hover:bg-gray-200"
          type="button"
          onClick={e => {
            e.stopPropagation();
            handleSelectMovie();
          }}
        >
          View details
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
