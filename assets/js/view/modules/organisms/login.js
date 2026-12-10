import { Button } from "../atoms/button.js"
import { InputField } from "../molecules/inputField.js"
import { validateLogin } from "../../../controller/contactValidController.js"

const setLoginFieldDetails = (field, name, placeholder) => {
    field.classList.add("login__field")
    const label = field.querySelector("label")
    const input = field.querySelector("input")
    const id = `login-${name}`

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
    return input
}

export const Login = () => {
    const login = document.createElement("main")
    login.className = "login"

    const heading = document.createElement("h2")
    heading.classList.add("login__title")
    heading.textContent = "Login"

    const email = setLoginFieldDetails(
        InputField("Din email", "email"),
        "email",
        "Indtast din email"
    )
    const password = setLoginFieldDetails(
        InputField("Din adgangskode", "password"),
        "password",
        "Indtast din adgangskode"
    )
    const actions = document.createElement("div")
    actions.classList.add("login__actions")

    const status = document.createElement("p")
    status.classList.add("login__status")
    status.setAttribute("aria-live", "polite")

    actions.append(
        Button("login", () => {
            const validation = validateLogin(email.value, password.value)
            if (validation.isValid) {
                status.textContent = "Login er ikke forbundet endnu."
            } else if (!validation.emailIsValid) {
                status.textContent = "Indtast en gyldig emailadresse."
            } else {
                status.textContent = "Indtast din adgangskode."
            }
        }),
        Button("cancel", () => {
            email.value = ""
            password.value = ""
            status.textContent = ""
        })
    )
    email.addEventListener("input", () => {
        status.textContent = ""
    })
    password.addEventListener("input", () => {
        status.textContent = ""
    })

    const links = document.createElement("div")
    links.classList.add("login__links")
    const forgotPassword = document.createElement("a")
    forgotPassword.href = "#login"
    forgotPassword.textContent = "Glemt adgangskode?"
    const createProfile = document.createElement("a")
    createProfile.href = "#login"
    createProfile.textContent = "Opret profil"
    links.append(forgotPassword, createProfile)

    login.append(heading, email.parentElement, password.parentElement, actions, status, links)
    return login
}