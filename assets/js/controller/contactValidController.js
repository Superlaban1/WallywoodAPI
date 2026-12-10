import {
    isEmailValid,
    isNameValid,
    isPasswordValid,
} from "../model/contactValidModel.js"

export const validateContact = (name, email) => {
    const nameIsValid = isNameValid(name)
    const emailIsValid = isEmailValid(email)

    return {
        isValid: nameIsValid && emailIsValid,
        nameIsValid,
        emailIsValid,
    }
}

export const validateLogin = (email, password) => {
    const emailIsValid = isEmailValid(email)
    const passwordIsValid = isPasswordValid(password)

    return {
        isValid: emailIsValid && passwordIsValid,
        emailIsValid,
        passwordIsValid,
    }
}