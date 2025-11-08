import React from "react";

const NoDataFound = ({ searchTerm }: { searchTerm: string }) => {
	return (
		<div className="flex flex-col items-center justify-center py-12">
			<div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-4">
				<svg
					className="w-10 h-10 text-gray-400"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
					/>
				</svg>
			</div>
			<h3 className="text-lg font-medium text-gray-900 mb-2">
				{searchTerm ? "No launches found" : "No launches available"}
			</h3>
			<p className="text-gray-500 text-center">
				{searchTerm
					? `No launches match "${searchTerm}". Try a different search term.`
					: "Please check back later for launch data."}
			</p>
		</div>
	);
};

export default NoDataFound;
