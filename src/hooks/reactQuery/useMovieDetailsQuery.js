import { isNil } from "ramda";
import { useQuery } from "react-query";

import { fetchMovieDetails } from "../../apis";
import { showErrorToastr } from "../../utils/toastr";

const useMovieDetailsQuery = imdbID =>
  useQuery(
    ["movieDetails", imdbID],
    ({ signal }) => fetchMovieDetails({ imdbID, signal }),
    {
      enabled: !isNil(imdbID),
      onError: err => {
        showErrorToastr(err?.message || "Unable to load movie details.");
      },
    }
  );

export default useMovieDetailsQuery;
