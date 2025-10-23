
import React, { useEffect } from "react";
import { useNasa } from "../context/NasaContext";
import SearchBar from "./SearchBar";
import ImageCard from "./ImageCard";
import Pagination from "./Pagination";

export default function Gallery() {
  const { results, loading, error, search, query, page, setPage } = useNasa();

  // Preload: on mount, fetch a default set (e.g., 'space' or 'mars')
  useEffect(() => {
    // if there is already a query or results, skip
    if (!query && (!results || results.length === 0)) {
      search("galaxy", 1); // choose a pleasant default
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="container">
      <header className="topbar">
        <h1>NASA Image Search</h1>
        <SearchBar />
      </header>

      {loading && <div className="loading">Loading...</div>}
      {error && <div className="error">Error: {error}</div>}

      <section className="grid">
        {results && results.length ? (
          results.map((item) => <ImageCard key={item.data[0].nasa_id} item={item} />)
        ) : (
          !loading && <div className="empty">No results</div>
        )}
      </section>

      <Pagination
        page={page}
        onPrev={() => setPage(Math.max(1, page - 1))} // local setPage to manage UI only
        onNext={() => setPage(page + 1)}
        onGo={(p) => search(query || "", p)}
      />
    </main>
  );
}
