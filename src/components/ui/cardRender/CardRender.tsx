import React from "react";
import { SpaceXLaunch } from "@/types/launches";
import Card from "../card/Card";
import NoDataFound from "../noDataFound/NoDataFound";

const CardRender = ({
	totalItems,
	currentPage,
	totalPages,
	filteredLaunches,
	startIndex,
	searchTerm,
	endIndex,
}: {
	totalItems: number;
	currentPage: number;
	totalPages: number;
	filteredLaunches: SpaceXLaunch[];
	startIndex: number;
	searchTerm: string;
	endIndex: number;
}) => {
	const paginatedLaunches = filteredLaunches.slice(startIndex, endIndex);
	return (
		<>
			<div className="mb-6 flex items-center justify-between">
				<h1 className="text-2xl font-bold text-gray-900">SpaceX Launches</h1>
				<p className="text-sm text-gray-600">
					Showing {paginatedLaunches.length} of {totalItems} launches
					{totalItems > 0 && ` (Page ${currentPage} of ${totalPages})`}
				</p>
			</div>
			{filteredLaunches.length > 0 ? (
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
					{paginatedLaunches.map((launch, index) => (
						<Card
							key={`${launch.flight_number}-${startIndex + index}`}
							launch={launch}
						/>
					))}
				</div>
			) : (
				<NoDataFound searchTerm={searchTerm} />
			)}
		</>
	);
};

export default CardRender;
