import { getPosters } from "../model/posterModel.js";


export async function fetchPosters() {
    try {
        const posters = await getPosters();
        return posters;
    } catch (error) {
        console.error("Error fetching posters:", error);
        throw error;
    }
}
