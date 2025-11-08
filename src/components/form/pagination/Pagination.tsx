"use client";
import { Pagination as FlowbitePagination } from "flowbite-react";

export interface PaginationProps {
	currentPage: number;
	totalItems: number;
	itemsPerPage: number;
	onPageChange: (page: number) => void;
	showInfo?: boolean;
	className?: string;
}

const Pagination = ({
	currentPage,
	totalItems,
	itemsPerPage,
	onPageChange,
	showInfo = true,
	className = "",
}: PaginationProps) => {
	const totalPages = Math.ceil(totalItems / itemsPerPage);
	const startItem = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
	const endItem = Math.min(currentPage * itemsPerPage, totalItems);

	if (totalItems === 0) {
		return null;
	}

	if (totalPages <= 1) {
		return showInfo ? (
			<div
				className={`text-sm text-gray-700 dark:text-gray-300 py-4 ${className}`}>
				Showing {totalItems} {totalItems === 1 ? "result" : "results"}
			</div>
		) : null;
	}

	return (
		<div
			className={`flex flex-col sm:flex-row items-center justify-between gap-4 py-4 ${className}`}>
			{showInfo && (
				<div className="text-sm text-gray-700 dark:text-gray-300">
					Showing {startItem} to {endItem} of {totalItems} results
				</div>
			)}

			<FlowbitePagination
				currentPage={currentPage}
				totalPages={totalPages}
				onPageChange={onPageChange}
				showIcons
				className=""
			/>
		</div>
	);
};

export default Pagination;
