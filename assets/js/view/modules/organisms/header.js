

import { Navigation } from "../molecules/navigation.js"
import { Basket } from "../atoms/basket.js"

export const Header = async () => {
    const header = document.createElement("header")
    header.classList.add("header")

    const title = document.createElement("h1")
    title.classList.add("headeTitle")
    title.textContent = "WALLYWOOD"

    const navigation = Navigation()
    const basket = Basket()

    header.append(title, navigation, basket)
    return header
}






