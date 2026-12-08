import { PosterPreview } from "../molecules/posterPreview"

export const Frontpage = async () => {
    const response = await fetch("http://localhost:3000/api/posters")
    if (!response.ok) {
        throw new Error(`Could not fetch posters: ${response.status}`)
    }

    const posters = await response.json()
    const posterIds = posters.map((poster) => poster.id)
    if (posterIds.length < 4) {
        throw new Error("At least four posters are required to show random previews")
    }

    for (let index = posterIds.length - 1; index > 0; index--) {
        const randomIndex = Math.floor(Math.random() * (index + 1))
        const posterId = posterIds[index]
        posterIds[index] = posterIds[randomIndex]
        posterIds[randomIndex] = posterId
    }

    const frontpage = document.createElement("main")
    const heading = document.createElement("h1")
    heading.textContent = "fire tilfældige"
    frontpage.appendChild(heading)

    const previews = await Promise.all(
        posterIds.slice(0, 4).map((posterId) => PosterPreview(posterId))
    )
    previews.forEach((preview) => frontpage.appendChild(preview))

    return frontpage
}