import { getPosters } from "../model/posterModel.js"

export const getRandomPosters = async () => {
    const posters = await getPosters()

    for (let index = posters.length - 1; index > 0; index--) {
        const randomIndex = Math.floor(Math.random() * (index + 1))
        const poster = posters[index]
        posters[index] = posters[randomIndex]
        posters[randomIndex] = poster
    }

    return posters.slice(0, 4)
}