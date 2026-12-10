export const Input = (type = "text") => {
    const input = document.createElement("input")
    input.type = type
    return input
};