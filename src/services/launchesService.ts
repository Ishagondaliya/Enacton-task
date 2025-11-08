import fetchApi from "./fetchInterceptor";

const getAllLaunches = async (searchParams: Record<string, string>) => {
    try {
        const stringParams: Record<string, string> = {};
        console.log('if(searchParams!=)', searchParams);
        if (searchParams!==null&& searchParams!==undefined) {
            Object?.entries(searchParams).forEach(([key, value]) => {
            stringParams[key] = String(value);
        });
        }
        const queryString = new URLSearchParams(stringParams).toString();
        const url = `/launches${queryString.length > 0 ? `?${queryString}` : ""}`;
        const data = await fetchApi(url);
        return data;
    } catch (error) {
        console.error("Failed to fetch launches:", error);
        throw error;
    }
};

 const getLaunches = async () => {
     try {
        const data = await fetchApi(`/launches`);
        return data;
    } catch (error) {
        console.error(`Failed to fetch launches:`, error);
        throw error;
    }
};

const getLaunchById = async (id: number) => {
    try {
        const data = await fetchApi(`/launches/${id}`);
        return data;
    } catch (error) {
        console.error(`Failed to fetch launch with ID ${id}:`, error);
        throw error;
    }
};

export { getAllLaunches, getLaunchById, getLaunches };