import { getGenreTitles } from "../../../controller/genreController.js"

export const Genre = async (onSelect, selectedGenre = null) => {
    const genreTitles = await getGenreTitles()
    const genreList = document.createElement("ul")
    genreList.classList.add("genre-filter__list")

    const addGenre = (title, label = title) => {
        const item = document.createElement("li")
        const button = document.createElement("button")
        button.type = "button"
        button.textContent = label
        if (title === selectedGenre) button.classList.add("active")
        button.addEventListener("click", () => {
            genreList.querySelectorAll("button").forEach((item) => {
                item.classList.toggle("active", item === button)
            })
            onSelect?.(title)
        })
        item.append(button)
        genreList.append(item)
    }

    addGenre(null, "Alle")
    genreTitles.forEach((title) => addGenre(title))

    return genreList
}