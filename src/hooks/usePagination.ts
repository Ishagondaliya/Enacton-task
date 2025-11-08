import { useState, useMemo } from 'react';

interface UsePaginationProps {
	totalItems: number;
	itemsPerPage?: number;
}

interface UsePaginationReturn {
	currentPage: number;
	totalPages: number;
	totalItems: number;
	itemsPerPage: number;
	startIndex: number;
	endIndex: number;
	setCurrentPage: (page: number) => void;
}

export const usePagination = ({
	totalItems,
	itemsPerPage = 12
}: UsePaginationProps): UsePaginationReturn => {
	const [currentPage, setCurrentPage] = useState(1);

	const paginationData = useMemo(() => {
		const totalPages = Math.ceil(totalItems / itemsPerPage);
		const startIndex = (currentPage - 1) * itemsPerPage;
		const endIndex = startIndex + itemsPerPage;
		
		return {
			totalPages,
			startIndex,
			endIndex,
			canGoNext: currentPage < totalPages,
			canGoPrevious: currentPage > 1
		};
	}, [currentPage, totalItems, itemsPerPage]);

	useState(() => {
		setCurrentPage(1);
	});

	return {
		currentPage,
		totalPages: paginationData.totalPages,
		totalItems,
		itemsPerPage,
		startIndex: paginationData.startIndex,
		endIndex: paginationData.endIndex,
		setCurrentPage,
	};
};