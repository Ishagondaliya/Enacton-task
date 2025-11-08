import React, { useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SortDirection, SortOption, SortState } from "@/types/sorting";
import SearchBox from "@/components/form/searchBox/SearchBox";
import Sorting from "@/components/form/sorting/Sorting";

interface HeaderActionProps {
	searchTerm: string;
	onSearchChange: (term: string) => void;
	sortOptions: SortOption[];
	sortState: SortState;
}

const HeaderAction = ({
	searchTerm,
	onSearchChange,
	sortOptions,
	sortState,
}: HeaderActionProps) => {
	const router = useRouter();
	const searchParams = useSearchParams();

	// Handle sort change by directly updating URL
	const handleSortChange = useCallback(
		(sortBy: string, direction: SortDirection) => {
			const params = new URLSearchParams(searchParams.toString());

			if (sortBy && direction) {
				params.set("sort", sortBy);
				params.set("order", direction);
			} else {
				params.delete("sort");
				params.delete("order");
			}

			router.push(`?${params.toString()}`, { scroll: false });
		},
		[searchParams, router]
	);

	return (
		<div className="w-full bg-white shadow-sm px-4 py-6 md:px-8">
			<div className="max-w-7xl mx-auto flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
				<div className="w-full">
					<SearchBox
						placeholder="Search launches by name, rocket, site and details..."
						value={searchTerm}
						onChange={onSearchChange}
						className="w-full"
					/>
				</div>
				<div className="w-full md:w-auto flex justify-end md:justify-center">
					<Sorting
						options={sortOptions}
						currentSort={sortState}
						onSortChange={handleSortChange}
						placeholder="Choose how to sort..."
						className="w-full md:w-80"
					/>
				</div>
			</div>
		</div>
	);
};

export default HeaderAction;
