// components/Pagination.tsx
"use client";

import { FC } from "react";

interface PaginationProps {
    totalItems: number;
    itemsPerPage: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    rowsPerPageOptions?: number[];
    onRowsPerPageChange?: (rows: number) => void;
}

const Pagination: FC<PaginationProps> = ({
    totalItems,
    itemsPerPage,
    currentPage,
    onPageChange,
    rowsPerPageOptions = [5, 10, 16, 20],
    onRowsPerPageChange,
}) => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    return (
        <div className="flex items-center justify-between mt-4">
            {/* Rows per page */}
            <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Rows per page:</span>
                <select
                    value={itemsPerPage}
                    onChange={(e) =>
                        onRowsPerPageChange && onRowsPerPageChange(Number(e.target.value))
                    }
                    className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    {rowsPerPageOptions.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            </div>

            {/* Page info */}
            <div className="text-sm text-gray-600 flex items-center gap-4">
                {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems}
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => onPageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className={`w-8 h-8 flex items-center  justify-center rounded-full border border-gray-300 text-gray-600  `}
                    >
                        &lt;
                    </button>
                    <button
                        onClick={() => onPageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className={`w-8 h-8 flex items-center justify-center bg-primary text-white rounded-full border border-gray-300 text-gray-600 `}
                    >
                        &gt;
                    </button>
                </div>
            </div>

            {/* Pagination buttons */}

        </div>
    );
};

export default Pagination;
