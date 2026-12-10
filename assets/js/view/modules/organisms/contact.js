import { Button } from "../atoms/button.js"
import { InputField } from "../molecules/inputField.js"

const setFieldDetails = (field, name, placeholder) => {
    field.classList.add("contact__field")
    const label = field.querySelector("label")
    const input = field.querySelector("input, textarea")
    const id = `contact-${name}`

    label.htmlFor = id
    label.append(document.createTextNode(": "))

    const requiredMark = document.createElement("span")
    requiredMark.classList.add("contact__required")
    requiredMark.textContent = "*"
    label.append(requiredMark)

    input.id = id
    input.name = name
    input.placeholder = placeholder
    input.required = true
    return field
}

export const Contact = () => {
    const contact = document.createElement("main")
    contact.classList.add("contact")

    const heading = document.createElement("h2")
    heading.classList.add("contact__title")
    heading.textContent = "Kontakt os"

    const form = document.createElement("form")
    form.classList.add("contact__form")

    const actions = document.createElement("div")
    actions.classList.add("contact__actions")

    const status = document.createElement("p")
    status.classList.add("contact__status")
    status.setAttribute("aria-live", "polite")

    const sendButton = Button("send", () => form.requestSubmit())
    const cancelButton = Button("cancel", () => {
        form.reset()
        status.textContent = ""
    })

    actions.append(sendButton, cancelButton)
    form.append(
        setFieldDetails(InputField("Dit navn"), "name", "Indtast dit navn"),
        setFieldDetails(InputField("Din email", "email"), "email", "Indtast din email"),
        setFieldDetails(InputField("Din besked", "textarea"), "message", "Indtast en besked"),
        actions,
        status
    )
    form.addEventListener("submit", (event) => {
        event.preventDefault()
        status.textContent = "Kontaktformularen er ikke forbundet endnu."
    })
    form.addEventListener("input", () => {
        status.textContent = ""
    })

    contact.append(heading, form)
    return contact
}