export const isNameValid = (name) => {
    return typeof name === "string" && name.trim().length > 0
}

export const isEmailValid = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return typeof email === "string" && emailRegex.test(email.trim())
}

export const isPasswordValid = (password) => {
    return typeof password === "string" && password.length > 0
}