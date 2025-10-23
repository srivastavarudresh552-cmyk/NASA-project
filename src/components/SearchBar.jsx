import React, { useState, useEffect } from "react";
import useDebounce from "../hooks/useDebounce";
import { useNasa } from "../context/NasaContext";

export default function SearchBar() {
  const { search } = useNasa();
  const [input, setInput] = useState("");
  const debounced = useDebounce(input, 600);

  useEffect(() => {
    // Trigger search when debounced input changes
    // Empty string will show preloaded results (handled by Gallery)
    search(debounced || "", 1);
  }, [debounced, search]);

  return (
    <div className="searchbar">
      <input
        aria-label="Search images"
        placeholder="Search NASA images, e.g. mars, galaxy, moon..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
    </div>
  );
}
