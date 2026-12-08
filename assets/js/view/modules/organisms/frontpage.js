import { getRandomPosters } from "../../../controller/posterController.js"
import { PosterPreview } from "../molecules/posterPreview"

export const Frontpage = async () => {
    const posters = await getRandomPosters()

    const frontpage = document.createElement("main")
    const heading = document.createElement("h1")
    heading.textContent = "fire tilfældige"
    frontpage.appendChild(heading)

    posters.forEach((poster) => frontpage.appendChild(PosterPreview(poster)))

    return frontpage
}