import HomePage from "@/components/pageWrapper/HomePage";
import { getAllLaunches } from "@/services/launchesService";

export default async function Home({
	searchParams,
}: {
	searchParams?: Record<string, string>;
}) {
	const allLaunches = await getAllLaunches(searchParams ?? {});
	return (
		<div className="">
			<HomePage launches={allLaunches} />
		</div>
	);
}

