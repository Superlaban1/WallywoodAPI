import { SoMe } from "../molecules/SoMe"
import { FooterInfo } from "../molecules/footerInfo"
export const Footer = () => {
    const footer = document.createElement("footer")
    const social = document.createElement("div")
    social.className = "footer-right"

    footer.appendChild(FooterInfo())
    social.appendChild(SoMe())
    footer.appendChild(social)

    return footer
}