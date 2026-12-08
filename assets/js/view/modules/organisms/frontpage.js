import { getRandomPosters } from "../../../controller/RNGposterController.js"
import { PosterPreview } from "../molecules/posterPreview"
import { Image } from "../atoms/image.js"

export const Frontpage = async () => {
    const posters = await getRandomPosters()

    const image = Image()
    const frontpage = document.createElement("main")
    const heading = document.createElement("h1")
    heading.textContent = "fire tilfældige"

    image.src = "assets/img/curtain.jpg"

    frontpage.appendChild(image)
    frontpage.appendChild(heading)
    posters.forEach((poster) => frontpage.appendChild(PosterPreview(poster)))

    return frontpage
}