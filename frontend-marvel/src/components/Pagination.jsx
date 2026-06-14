function Pagination({ page, totalPages, onPageChange }) {
  return (
    <div className="pagination">
      <button onClick={() => onPageChange(page - 1)} disabled={page === 1}>
        ← Précédent
      </button>
      <span>
        {page} / {totalPages}
      </span>
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
      >
        Suivant →
      </button>
    </div>
  );
}

export default Pagination;
