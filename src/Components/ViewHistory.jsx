import { useEffect, useRef } from "react";

import { Typography } from "neetoui";
import { isEmpty } from "ramda";
import { shallow } from "zustand/shallow";

import useMovieStore from "../stores/useMovieStore";

const ViewHistory = () => {
  const { history, lastSelectedMovieId, setSelectedMovieId, clearHistory } =
    useMovieStore(
      state => ({
        history: state.history,
        lastSelectedMovieId: state.lastSelectedMovieId,
        setSelectedMovieId: state.setSelectedMovieId,
        clearHistory: state.clearHistory,
      }),
      shallow
    );

  const listRef = useRef(null);
  const itemRefs = useRef({});

  useEffect(() => {
    const container = listRef.current;
    const activeElement = itemRefs.current[lastSelectedMovieId];

    if (!container || !activeElement) return;

    const itemTop = activeElement.offsetTop - container.offsetTop;
    const itemBottom = itemTop + activeElement.offsetHeight;
    const viewTop = container.scrollTop;
    const viewBottom = viewTop + container.clientHeight;

    if (itemTop < viewTop) {
      container.scrollTo({ top: itemTop, behavior: "smooth" });
    } else if (itemBottom > viewBottom) {
      container.scrollTo({
        top: itemBottom - container.clientHeight,
        behavior: "smooth",
      });
    }
  }, [lastSelectedMovieId]);

  return (
    <div className="flex h-full w-full flex-col">
      <div
        className={`mb-4 flex flex-shrink-0 items-center px-1 ${
          isEmpty(history) ? "justify-center" : "justify-between"
        }`}
      >
        <div className="flex items-center gap-2">
          <Typography className="font-bold text-gray-900" style="h4">
            View history
          </Typography>
          {!isEmpty(history) && (
            <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs font-semibold text-gray-700">
              {history.length}
            </span>
          )}
        </div>
        {!isEmpty(history) && (
          <button
            className="text-xs font-medium text-gray-500 transition-colors hover:text-red-500"
            type="button"
            onClick={clearHistory}
          >
            Clear
          </button>
        )}
      </div>
      <div
        className="history-scroll min-h-0 flex-1 space-y-2 overflow-y-auto pr-1"
        ref={listRef}
      >
        {isEmpty(history) ? (
          <div className="rounded-lg border border-solid border-gray-300 py-8 text-center">
            <Typography className="text-gray-400" style="body2">
              No movies viewed yet
            </Typography>
          </div>
        ) : (
          history.map(({ imdbID, Title }) => {
            const isActive = lastSelectedMovieId === imdbID;

            return (
              <button
                key={imdbID}
                title={Title}
                type="button"
                className={`w-full truncate rounded-lg px-4 py-1.5 text-center text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? "text-white shadow-sm"
                    : "text-gray-800 hover:opacity-90"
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
    </div>
  );
};

export default ViewHistory;
