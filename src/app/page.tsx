import HomePage from "@/components/pageWrapper/HomePage";
import TestComponent from "@/components/ui/test/Test";
import { getAllLaunches } from "@/services/launchesService";

export default async function Home({
	searchParams,
}: {
	searchParams?: Promise<Record<string, string>> | null;
}) {
	const data = await searchParams;
	const allLaunches = await getAllLaunches(data ?? {});
	return (
		<div className="">
			<TestComponent />
			{/* <HomePage launches={allLaunches} /> */}
		</div>
	);
}

