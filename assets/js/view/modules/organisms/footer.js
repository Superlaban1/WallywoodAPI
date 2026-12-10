import { SoMe } from "../molecules/SoMe.js"
import { FooterInfo } from "../molecules/footerInfo.js"
export const Footer = () => {
    const footer = document.createElement("footer")
    footer.classList.add("frontpage__footer")
    const social = document.createElement("div")
    social.className = "footer-right"

    footer.appendChild(FooterInfo())
    social.appendChild(SoMe())
    footer.appendChild(social)

    return footer
}