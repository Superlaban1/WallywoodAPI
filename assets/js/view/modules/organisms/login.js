import { Button } from "../atoms/button.js"
import { InputField } from "../molecules/inputField"

export const Login = () => {
    const login = document.createElement("main")
    const heading = document.createElement("h1")

    login.className = "login"
    heading.textContent = "Login"

    login.appendChild(heading)
    login.appendChild(InputField("Email", "email"))
    login.appendChild(InputField("Password", "password"))
    login.appendChild(Button("login"))
    login.appendChild(Button("cancel"))

    return login
}