import { getGenreTitles } from "../../../controller/genreController.js"

export const Genre = async () => {
    const genreTitles = await getGenreTitles()
    const genreList = document.createElement("ul")

    genreTitles.forEach((title) => {
        const genre = document.createElement("li")
        genre.textContent = title
        genreList.appendChild(genre)
    })

    return genreList
}