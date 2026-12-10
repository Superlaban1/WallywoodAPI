import { isEmailValid, isNameValid } from "../model/contactValidModel.js"

export const validateContact = (name, email) => {
    const nameIsValid = isNameValid(name)
    const emailIsValid = isEmailValid(email)

    return {
        isValid: nameIsValid && emailIsValid,
        nameIsValid,
        emailIsValid,
    }
}