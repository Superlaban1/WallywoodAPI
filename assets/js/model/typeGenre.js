const genreApiUrl = "http://localhost:3000/api/genres"

export const getGenres = async () => {
    const response = await fetch(genreApiUrl)
    if (!response.ok) {
        throw new Error(`Could not fetch genres: ${response.status}`)
    }

    const genres = await response.json()
    if (!Array.isArray(genres)) {
        throw new Error("Genre API returned an invalid response")
    }

    return genres
}