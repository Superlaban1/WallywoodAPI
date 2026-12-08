import { getGenres } from "../model/typeGenre.js"

export const getGenreTitles = async () => {
    const genres = await getGenres()
    return genres.map((genre) => genre.title)
}