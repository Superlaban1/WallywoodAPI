import { getButtonConfig } from "../../../model/typeButton.js"

export const Navigation = () => {
	const navigation = document.createElement("nav")
	navigation.classList.add("headerNavigation")

	const links = document.createElement("ul")
	links.classList.add("headerLinks")

	// tilføj siden du færdig med til nedenstående href.
	const pages = [
		{ type: "home", href: "#" },
		{ type: "posters", href: "#" },
		{ type: "about", href: "#" },
		{ type: "contact", href: "#" },
		{ type: "header-login", href: "#" },
	]

	pages.forEach((page) => {
		const config = getButtonConfig(page.type)
		const item = document.createElement("li")
		const link = document.createElement("a")
		link.href = page.href
		link.textContent = config.text
		link.classList.add(config.className)
		item.append(link)
		links.append(item)
	})

	navigation.append(links)
	return navigation
}
