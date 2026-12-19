import { useState } from "react";

import { Typography } from "neetoui";
import { isEmpty } from "ramda";

const SAMPLE_HISTORY = [
  { imdbID: "tt4154756", Title: "Avengers: Infinity War" },
  { imdbID: "tt10872600", Title: "Spider-Man: No Way Home" },
  { imdbID: "tt2395427", Title: "Avengers: Age of Ultron" },
  { imdbID: "tt0120737", Title: "The Lord of the Rings" },
  { imdbID: "tt1517268", Title: "Barbie" },
  { imdbID: "tt0108778", Title: "Friends" },
  { imdbID: "tt0119217", Title: "Good Will Hunting" },
  { imdbID: "tt0848228", Title: "The Avengers" },
  { imdbID: "tt4154796", Title: "Avengers: Endgame" },
  { imdbID: "tt4633694", Title: "Spider-Man: Into the Spider-Verse" },
  { imdbID: "tt15398776", Title: "Oppenheimer" },
  { imdbID: "tt1160419", Title: "Dune" },
  { imdbID: "tt15239678", Title: "Dune: Part Two" },
  { imdbID: "tt0816692", Title: "Interstellar" },
  { imdbID: "tt0137523", Title: "Fight Club" },
  { imdbID: "tt1345836", Title: "The Dark Knight Rises" },
  { imdbID: "tt0468569", Title: "The Dark Knight" },
  { imdbID: "tt0111161", Title: "The Shawshank Redemption" },
];

const ViewHistory = () => {
  const [activeId, setActiveId] = useState("tt4154796");

  return (
    <aside className="flex w-full flex-col">
      <Typography
        className="mb-4 text-center font-bold text-gray-900"
        style="h3"
      >
        View history
      </Typography>
      <div className="max-h-[75vh] space-y-2.5 overflow-y-auto pr-1">
        {isEmpty(SAMPLE_HISTORY) ? (
          <Typography className="py-6 text-center text-gray-400" style="body2">
            No movies viewed yet
          </Typography>
        ) : (
          SAMPLE_HISTORY.map(({ imdbID, Title }) => {
            const isActive = activeId === imdbID;

            return (
              <button
                key={imdbID}
                type="button"
                className={`w-full rounded-lg px-4 py-2.5 text-center text-sm font-medium transition-colors ${
                  isActive ? "text-white" : "text-gray-800"
                }`}
                style={{
                  backgroundColor: isActive ? "#2f62ff" : "#E4E4F8",
                }}
                onClick={() => setActiveId(imdbID)}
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
