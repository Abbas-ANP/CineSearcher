import { useEffect, useRef, useState } from "react";

import { isEmpty, trim } from "ramda";
import { shallow } from "zustand/shallow";

import useDebounce from "./useDebounce";

import useMovieStore from "../stores/useMovieStore";

const getInitialUrlParams = () => {
  const params = new URLSearchParams(window.location.search);

  return {
    query: params.get("s") || "",
    page: Number(params.get("page")) || 1,
  };
};

const useMovieSearchParams = () => {
  const { searchTerm, setSearchTerm } = useMovieStore(
    state => ({
      searchTerm: state.searchTerm,
      setSearchTerm: state.setSearchTerm,
    }),
    shallow
  );

  const initialParams = getInitialUrlParams();
  const [page, setPage] = useState(initialParams.page);
  const prevQueryRef = useRef(trim(initialParams.query));

  useEffect(() => {
    if (!isEmpty(initialParams.query)) {
      setSearchTerm(initialParams.query);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const debouncedQuery = useDebounce(trim(searchTerm));

  useEffect(() => {
    if (prevQueryRef.current !== debouncedQuery) {
      prevQueryRef.current = debouncedQuery;
      setPage(1);
    }
  }, [debouncedQuery]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (isEmpty(debouncedQuery)) {
      params.delete("s");
      params.delete("page");
    } else {
      params.set("s", debouncedQuery);
      if (page > 1) {
        params.set("page", String(page));
      } else {
        params.delete("page");
      }
    }

    const queryString = params.toString();
    const newUrl = queryString
      ? `${window.location.pathname}?${queryString}`
      : window.location.pathname;

    window.history.replaceState(null, "", newUrl);
  }, [debouncedQuery, page]);

  const handlePageChange = newPage => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return { debouncedQuery, page, handlePageChange };
};

export default useMovieSearchParams;
