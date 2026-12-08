import { Image } from "../atoms/image"
import { Button } from "../atoms/button"

export const PosterPreview = async (posterId) => {
    const response = await fetch(`http://localhost:3000/api/posters/${posterId}`)
    if (!response.ok) {
        throw new Error(`Could not fetch poster: ${response.status}`)
    }

    const poster = await response.json()
    const preview = document.createElement("article")
    const image = Image()
    const name = document.createElement("h2")
    const description = document.createElement("p")
    const genre = document.createElement("p")

    image.src = poster.image
    image.alt = poster.name
    name.textContent = poster.name
    description.textContent = poster.description || "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    genre.textContent = poster.genrePosterRels.map((relation) => relation.genre.title).join(", ")

    preview.appendChild(image)
    preview.appendChild(name)
    preview.appendChild(description)
    preview.appendChild(genre)
    preview.appendChild(Button("læs mere", null))
    preview.appendChild(Button("favorit", null))

    return preview
}