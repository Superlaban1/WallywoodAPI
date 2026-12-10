import { Image } from "../atoms/image.js"
import { Button } from "../atoms/button.js"

export const PosterPreview = (poster) => {
    const preview = document.createElement("article")
    preview.classList.add("poster-preview")

    const image = Image()
    image.classList.add("poster-preview__image")
    const name = document.createElement("h2")
    name.classList.add("poster-preview__name")
    const description = document.createElement("p")
    description.classList.add("poster-preview__description")
    const genre = document.createElement("p")
    genre.classList.add("poster-preview__genre")

    image.src = poster.image
    image.alt = poster.name
    name.textContent = poster.name
    const descriptionHtml = poster.description || "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    description.textContent = new DOMParser()
        .parseFromString(descriptionHtml, "text/html")
        .body.textContent.trim()
    genre.textContent = poster.genrePosterRels
        .map((relation) => relation.genre.title)
        .join(", ")

    const details = document.createElement("div")
    details.classList.add("poster-preview__details")

    const actions = document.createElement("div")
    actions.classList.add("poster-preview__actions")
    actions.append(Button("read-more", () => {}), Button("favorite", () => {}))

    details.append(name, description, genre, actions)
    preview.append(image, details)

    return preview
}