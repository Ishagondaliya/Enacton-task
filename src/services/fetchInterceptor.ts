import { API_BASE_URL } from "@/constant/envVariable";

interface ApiErrorResponse {
	message?: string;
	error?: string;
}

type FetchApiOptions = RequestInit 


async function fetchApi(
	endpoint: string,
	options: FetchApiOptions = {}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any> {
	const url = `${API_BASE_URL}${endpoint}`;
	const headers = {
		"Content-Type": "application/json",
		...(options.headers || {}),
	};

	console.log(`Making ${options.method?.toUpperCase() || "GET"} request to: ${url}`);

	try {
		const response = await fetch(url, {
			...options,
			headers,
		});

		console.log(`Response received from: ${url}`);

		if (!response.ok) {
			let data: ApiErrorResponse = {};
			try {
				data = await response.json();
			} catch {
				console.warn("Failed to parse error response as JSON");
			}

			switch (response.status) {
				case 401:
					console.log("Error: Unauthorized - redirecting to login");
					window.location.href = "/";
					break;
				case 403:
					console.log("Error: Forbidden - insufficient permissions");
					break;
				case 404:
					console.log("Error: Resource not found");
					break;
				case 429:
					console.log("Error: Too many requests - rate limited");
					break;
				case 500:
				case 502:
				case 503:
				case 504:
					console.log("Error: Server error - please try again later");
					break;
				default:
					console.log(`Error: HTTP Error ${response.status}:`, data);
			}

			const errorMessage =
				data?.message ||
				data?.error ||
				`Request failed with status ${response.status}`;
			throw new Error(errorMessage);
		}

		return response.json();
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	} catch (error: any) {
		console.log("Error: Request error:", error.message);
		throw error;
	}
}

export default fetchApi;
