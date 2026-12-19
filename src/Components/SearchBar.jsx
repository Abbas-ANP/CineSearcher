import { useEffect, useRef } from "react";

import { Search } from "neetoicons";
import { Input } from "neetoui";
import { shallow } from "zustand/shallow";

import useMovieStore from "../stores/useMovieStore";

const SearchBar = () => {
  const inputRef = useRef(null);
  const { searchTerm, setSearchTerm } = useMovieStore(
    state => ({
      searchTerm: state.searchTerm,
      setSearchTerm: state.setSearchTerm,
    }),
    shallow
  );

  useEffect(() => {
    const handleKeyDown = event => {
      const activeTag = document.activeElement?.tagName;
      const isTypingField =
        activeTag === "INPUT" ||
        activeTag === "TEXTAREA" ||
        document.activeElement?.isContentEditable;

      if (event.key === "/" && !isTypingField) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="w-full">
      <Input
        autoComplete="off"
        className="w-full rounded-lg border border-[#ddd] bg-white shadow-sm"
        placeholder="Search for a movie or series..."
        prefix={<Search className="text-gray-400" size={18} />}
        ref={inputRef}
        size="large"
        type="search"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
