import React from "react";
import { getLaunchById, getLaunches } from "@/services/launchesService";
import CardDetail from "@/components/ui/cardDetail/CardDetail";
import NoDataFound from "@/components/ui/noDataFound/NoDataFound";

interface PageProps {
	params: { flight_number: string };
}

// Enable ISR: revalidate every 30 min
export const revalidate = 1800;

// Generate static params for all flight numbers
export async function generateStaticParams() {
	try {
		const launches = await getLaunches();
		// Remove duplicates by flight_number
		const uniqueLaunchesMap = new Map();
		for (const launch of launches) {
			if (
				launch &&
				launch.flight_number !== undefined &&
				launch.flight_number !== null &&
				!uniqueLaunchesMap.has(launch.flight_number)
			) {
				uniqueLaunchesMap.set(launch.flight_number, launch);
			}
		}
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		return Array.from(uniqueLaunchesMap.values()).map((launch: any) => ({
			flight_number: String(launch.flight_number),
		}));
	} catch (error) {
		console.error("Failed to fetch launches in generateStaticParams:", error);
		return [];
	}
}

const Page = async ({ params }: PageProps) => {
	const { flight_number } = params;
	const launch = await getLaunchById(Number(flight_number));
	return (
		<div>
			{!launch || !launch.rocket || !launch.links ? (
				<NoDataFound searchTerm={`Flight ${flight_number}`} />
			) : (
				<CardDetail launch={launch} />
			)}
		</div>
	);
};

export default Page;
