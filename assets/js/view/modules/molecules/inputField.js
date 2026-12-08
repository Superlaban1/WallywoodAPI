import { Input } from "../atoms/input"
export const InputField = (labelText) => {
    const field = document.createElement("div")
    const text = document.createElement("p")

    text.textContent = labelText
    field.appendChild(text)
    field.appendChild(Input())

    return field
}