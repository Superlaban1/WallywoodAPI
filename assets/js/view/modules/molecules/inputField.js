import { Input } from "../atoms/input.js"

export const InputField = (labelText, inputType = "text") => {
    const field = document.createElement("div")
    const text = document.createElement("label")
    const input = inputType === "textarea"
        ? document.createElement("textarea")
        : Input(inputType)

    text.textContent = labelText
    field.append(text, input)

    return field
}