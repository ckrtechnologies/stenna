import React from 'react';
import './Pagination.css';

const PAGE_SIZE_OPTIONS = [50, 100, 200, 500];

const Pagination = ({
    totalItems,
    currentPage,
    itemsPerPage,
    onPageChange,
    onItemsPerPageChange
}) => {
    if (!totalItems || totalItems <= 0) return null;

    const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
    const safePage = Math.min(Math.max(1, currentPage), totalPages);
    const startItem = (safePage - 1) * itemsPerPage + 1;
    const endItem = Math.min(safePage * itemsPerPage, totalItems);

    const visiblePages = Array.from({ length: totalPages }, (_, i) => i + 1)
        .filter((p) => p === 1 || p === totalPages || Math.abs(p - safePage) <= 1);

    return (
        <div className="admin-pagination">
            <div className="admin-pg-info">
                Showing <strong>{startItem}</strong> – <strong>{endItem}</strong> of{' '}
                <strong>{totalItems.toLocaleString()}</strong> records
            </div>
            <div className="admin-pg-controls">
                <div className="admin-pg-size">
                    <label>Per page:</label>
                    <select
                        value={itemsPerPage}
                        onChange={(e) => {
                            onItemsPerPageChange(Number(e.target.value));
                            onPageChange(1);
                        }}
                    >
                        {PAGE_SIZE_OPTIONS.map((n) => (
                            <option key={n} value={n}>{n}</option>
                        ))}
                    </select>
                </div>
                <div className="admin-pg-btns">
                    <button
                        type="button"
                        className="admin-pg-btn"
                        disabled={safePage === 1}
                        onClick={() => onPageChange(safePage - 1)}
                    >
                        Previous
                    </button>
                    {visiblePages.map((p, i, arr) => (
                        <React.Fragment key={p}>
                            {i > 0 && p - arr[i - 1] > 1 && (
                                <span className="admin-pg-dots">…</span>
                            )}
                            <button
                                type="button"
                                className={`admin-pg-num ${safePage === p ? 'active' : ''}`}
                                onClick={() => onPageChange(p)}
                            >
                                {p}
                            </button>
                        </React.Fragment>
                    ))}
                    <button
                        type="button"
                        className="admin-pg-btn"
                        disabled={safePage === totalPages}
                        onClick={() => onPageChange(safePage + 1)}
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Pagination;
