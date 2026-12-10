import { Button } from "../atoms/button.js"
import { InputField } from "../molecules/inputField"

export const Contact = () => {
    const contact = document.createElement("main")
    const heading = document.createElement("h1")

    contact.className = "contact"
    heading.textContent = "Kontakt os"

    contact.appendChild(heading)
    contact.appendChild(InputField("Navn"))
    contact.appendChild(InputField("Email"))
    contact.appendChild(InputField("Besked"))
    contact.appendChild(Button("send"))
    contact.appendChild(Button("cancel"))

    return contact
}