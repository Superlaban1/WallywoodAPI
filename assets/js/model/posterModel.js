const posterApiUrl = "http://localhost:3000/api/posters"

export const getPosters = async () => {
    const response = await fetch(posterApiUrl)
    if (!response.ok) {
        throw new Error(`Could not fetch posters: ${response.status}`)
    }

    const posters = await response.json()
    if (!Array.isArray(posters)) {
        throw new Error("Poster API returned an invalid response")
    }

    return posters
}
