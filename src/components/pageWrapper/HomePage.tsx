"use client";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { usePagination } from "@/hooks/usePagination";
import { SortDirection, SortState, sortOptions } from "@/types/sorting";
import { SpaceXLaunch } from "@/types/launches";
import HeaderAction from "../ui/headerAction.tsx/HeaderAction";
import Pagination from "../form/pagination/Pagination";
import CardRender from "../ui/cardRender/CardRender";

const HomePage = ({ launches }: { launches: SpaceXLaunch[] }) => {
	const searchParams = useSearchParams();
	const router = useRouter();
	const [searchTerm, setSearchTerm] = useState(
		searchParams.get("search") || ""
	);
	const [filteredLaunches, setFilteredLaunches] =
		useState<SpaceXLaunch[]>(launches);
	const {
		currentPage,
		totalPages,
		totalItems,
		itemsPerPage,
		startIndex,
		endIndex,
		setCurrentPage,
	} = usePagination({
		totalItems: filteredLaunches.length,
		itemsPerPage: 12,
	});
	console.log("rendering homepage with launches:");
	const processLaunches = useCallback(
		(launchData: SpaceXLaunch[], searchQuery: string) => {
			let processed = [...launchData];

			// Filter by search term
			if (searchQuery.trim()) {
				processed = processed.filter(
					(launch) =>
						launch.mission_name
							.toLowerCase()
							.includes(searchQuery.toLowerCase()) ||
						launch.rocket.rocket_name
							.toLowerCase()
							.includes(searchQuery.toLowerCase()) ||
						launch.launch_site.site_name
							.toLowerCase()
							.includes(searchQuery.toLowerCase()) ||
						(launch.details &&
							launch.details.toLowerCase().includes(searchQuery.toLowerCase()))
				);
			}

			return processed;
		},
		[]
	);

	const sortState = useMemo<SortState>(
		() => ({
			sortBy: searchParams.get("sort") || "",
			direction: (searchParams.get("order") as SortDirection) || "asc",
		}),
		[searchParams]
	);
	const xyz = useMemo(() => {
		return {};
	}, []);

	useEffect(() => {
		console.log("xyz is here--------", xyz);
	}, [xyz]);

	useEffect(() => {
		const processed = processLaunches(launches, searchTerm);
		setFilteredLaunches(processed);
		setCurrentPage(1);
	}, [launches, searchTerm, processLaunches, setCurrentPage]);

	return (
		<div className="min-h-screen flex flex-col bg-gray-50">
			<HeaderAction
				searchTerm={searchTerm}
				onSearchChange={(value) => {
					setSearchTerm(value);
					const params = new URLSearchParams(searchParams.toString());
					if (value) {
						params.set("search", value);
					} else {
						params.delete("search");
					}
					router.push(`?${params.toString()}`);
				}}
				sortOptions={sortOptions}
				sortState={sortState}
			/>
			<main className="flex-1 w-full px-2 sm:px-4 py-6 sm:py-8 max-w-7xl mx-auto">
				<CardRender
					totalItems={totalItems}
					currentPage={currentPage}
					totalPages={totalPages}
					filteredLaunches={filteredLaunches}
					startIndex={startIndex}
					searchTerm={searchTerm}
					endIndex={endIndex}
				/>
				{totalPages > 1 && (
					<div className="mt-6 sm:mt-8 flex justify-center">
						<Pagination
							currentPage={currentPage}
							totalItems={totalItems}
							itemsPerPage={itemsPerPage}
							onPageChange={setCurrentPage}
						/>
					</div>
				)}
			</main>

			<footer className="w-full bg-white border-t py-4 mt-8">
				<div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
					&copy; {new Date().getFullYear()} SpaceX Launches. All rights
					reserved.
				</div>
			</footer>
		</div>
	);
};

export default HomePage;

