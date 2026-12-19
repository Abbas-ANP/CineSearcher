import { isEmpty } from "ramda";
import { useQuery } from "react-query";

import { searchMovies } from "../../apis";
import { showErrorToastr } from "../../utils/toastr";

const useMoviesQuery = ({ query, page }) =>
  useQuery(
    ["movies", query, page],
    ({ signal }) => searchMovies({ query, page, signal }),
    {
      enabled: !isEmpty(query),
      keepPreviousData: !isEmpty(query),
      onError: err => {
        showErrorToastr(err?.message || "Something went wrong.");
      },
    }
  );

export default useMoviesQuery;
