
import React from "react";

export default function Pagination({ page = 1, onPrev, onNext, onGo }) {
  return (
    <div className="pagination">
      <button onClick={() => { onPrev(); onGo(page - 1); }} disabled={page <= 1}>Prev</button>
      <span>Page {page}</span>
      <button onClick={() => { onNext(); onGo(page + 1); }}>Next</button>
    </div>
  );
}
