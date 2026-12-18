import { useState } from "react";

import { Typography } from "neetoui";

import useMovieStore from "../stores/useMovieStore";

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
      <div className="flex h-72 w-full items-center justify-center overflow-hidden rounded-lg bg-white">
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
      <div className="mt-4 flex flex-1 flex-col items-start justify-between">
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
            {Type} • {Year}
          </Typography>
        </div>
        <button
          className="mt-4 self-start rounded-md bg-gray-50 px-3 py-1.5 text-xs font-bold text-blue-600 transition-colors transition-opacity ease-in-out hover:bg-gray-100 hover:opacity-90"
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
