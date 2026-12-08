import { getPosters } from "../model/posterModel.js"

export const getRandomPosters = async () => {
    const posters = await getPosters()
    if (posters.length < 4) {
        throw new Error("At least four posters are required to show random previews")
    }

    for (let index = posters.length - 1; index > 0; index--) {
        const randomIndex = Math.floor(Math.random() * (index + 1))
        const poster = posters[index]
        posters[index] = posters[randomIndex]
        posters[randomIndex] = poster
    }

    return posters.slice(0, 4)
}