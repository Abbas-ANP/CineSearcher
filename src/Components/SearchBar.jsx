import { useEffect, useRef } from "react";

import { Search } from "neetoicons";
import { Input } from "neetoui";
import { shallow } from "zustand/shallow";

import useMovieStore from "../stores/useMovieStore";

const SearchBar = () => {
  const inputRef = useRef(null);

  const { searchTerm, setSearchTerm, selectedMovieId } = useMovieStore(
    state => ({
      searchTerm: state.searchTerm,
      setSearchTerm: state.setSearchTerm,
      selectedMovieId: state.selectedMovieId,
    }),
    shallow
  );

  useEffect(() => {
    const handleKeyDown = e => {
      const tagName = document.activeElement?.tagName;
      const isTyping =
        tagName === "INPUT" ||
        tagName === "TEXTAREA" ||
        document.activeElement?.isContentEditable;

      if (e.key === "/" && !isTyping && !selectedMovieId) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedMovieId]);

  return (
    <div className="w-full">
      <Input
        aria-label="Search for a movie or series"
        autoComplete="off"
        className="rounded-lg border border-[#ddd] bg-white shadow-sm"
        placeholder="Search for a movie or series..."
        prefix={<Search className="text-gray-400" size={18} />}
        ref={inputRef}
        size="large"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
