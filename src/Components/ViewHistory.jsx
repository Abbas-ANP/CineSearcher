import { useEffect, useRef } from "react";

import { Typography } from "neetoui";
import { isEmpty } from "ramda";
import { shallow } from "zustand/shallow";

import useMovieStore from "../stores/useMovieStore";

const ViewHistory = () => {
  const { history, lastSelectedMovieId, setSelectedMovieId } = useMovieStore(
    state => ({
      history: state.history,
      lastSelectedMovieId: state.lastSelectedMovieId,
      setSelectedMovieId: state.setSelectedMovieId,
    }),
    shallow
  );

  const itemRefs = useRef({});

  useEffect(() => {
    const activeElement = itemRefs.current[lastSelectedMovieId];
    if (activeElement) {
      activeElement.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [lastSelectedMovieId]);

  return (
    <aside className="flex w-full flex-col">
      <Typography
        className="mb-4 text-center font-bold text-gray-900"
        style="h3"
      >
        View history
      </Typography>
      <div className="max-h-[75vh] space-y-2.5 overflow-y-auto pr-1">
        {isEmpty(history) ? (
          <Typography className="py-6 text-center text-gray-400" style="body2">
            No movies viewed yet
          </Typography>
        ) : (
          history.map(({ imdbID, Title }) => {
            const isActive = lastSelectedMovieId === imdbID;

            return (
              <button
                key={imdbID}
                type="button"
                className={`w-full rounded-lg px-4 py-2.5 text-center text-sm font-medium transition-colors ${
                  isActive ? "text-white" : "text-gray-800"
                }`}
                ref={el => {
                  itemRefs.current[imdbID] = el;
                }}
                style={{
                  backgroundColor: isActive ? "#2f62ff" : "#E4E4F8",
                }}
                onClick={() => setSelectedMovieId(imdbID)}
              >
                {Title}
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
};

export default ViewHistory;
