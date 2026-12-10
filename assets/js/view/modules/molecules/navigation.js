import { getButtonConfig } from "../../../model/typeButton.js"

export const Navigation = () => {
	const navigation = document.createElement("nav")
	navigation.classList.add("headerNavigation")

	const links = document.createElement("ul")
	links.classList.add("headerLinks")

	// tilføj siden du færdig med til nedenstående href.
	const pages = [
		{ type: "home", href: "#home" },
		{ type: "posters", href: "#posters" },
		{ type: "about", href: "#about" },
		{ type: "contact", href: "#contact" },
		{ type: "header-login", href: "#login" },
	]
	const currentHash = window.location.hash
	const isPostersPage =
		currentHash === "#posters" || /^#poster\/\d+$/.test(currentHash)
	const activePage = currentHash === "#about"
		? "about"
		: currentHash === "#contact"
			? "contact"
			: currentHash === "#login"
				? "header-login"
		: isPostersPage
			? "posters"
			: "home"

	pages.forEach((page) => {
		const config = getButtonConfig(page.type)
		const item = document.createElement("li")
		const link = document.createElement("a")
		link.href = page.href
		link.textContent = config.text
		link.classList.add(config.className)
		if (page.type === activePage) link.classList.add("active")
		item.append(link)
		links.append(item)
	})

	navigation.append(links)
	return navigation
}
