
import React, { createContext, useContext, useState, useCallback } from "react";
import { searchImages } from "../api";

const NasaContext = createContext();

export function useNasa() {
  return useContext(NasaContext);
}

export function NasaProvider({ children }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [results, setResults] = useState([]); // last search items
  const [meta, setMeta] = useState(null); // collection.metadata if exists
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [cache] = useState(new Map()); // simple in-memory cache: key = `${q}|${page}`

  const search = useCallback(async (q, p = 1) => {
    setLoading(true);
    setError(null);
    const key = `${q}|${p}`;
    try {
      if (cache.has(key)) {
        const cached = cache.get(key);
        setResults(cached.items);
        setMeta(cached.metadata);
      } else {
        const collection = await searchImages(q, p);
        const items = collection?.items || [];
        const metadata = collection?.metadata || null;
        setResults(items);
        setMeta(metadata);
        cache.set(key, { items, metadata });
      }
      setQuery(q);
      setPage(p);
    } catch (err) {
      console.error(err);
      setError(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [cache]);

  return (
    <NasaContext.Provider
      value={{
        query,
        setQuery,
        page,
        setPage,
        results,
        meta,
        loading,
        error,
        search,
      }}
    >
      {children}
    </NasaContext.Provider>
  );
}
