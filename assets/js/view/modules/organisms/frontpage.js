import { getRandomPosters } from "../../../controller/RNGposterController.js"
import { PosterPreview } from "../molecules/posterPreview.js"
import { Image } from "../atoms/image.js"
import { Header } from "./header.js"
import { Footer } from "./footer.js"

export const Frontpage = async () => {
    const posters = await getRandomPosters()

    const frontpage = document.createElement("div")
    frontpage.classList.add("frontpage")

    const header = await Header()

    const main = document.createElement("main")
    main.classList.add("frontpage__main")

    const curtain = Image()
    curtain.src = "assets/img/curtain.jpg"
    curtain.alt = "Rødt scenetæppe"
    curtain.classList.add("frontpage__curtain")

    const heading = document.createElement("h2")
    heading.classList.add("frontpage__heading")
    heading.textContent = "Fire tilfældige..."

    const posterGrid = document.createElement("div")
    posterGrid.classList.add("frontpage__posters")
    posters.forEach((poster) => posterGrid.append(PosterPreview(poster)))

    main.append(curtain, heading, posterGrid)
    frontpage.append(header, main, Footer())

    return frontpage
}