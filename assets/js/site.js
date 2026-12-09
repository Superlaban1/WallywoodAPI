import("./view/modules/organisms/posters.js")
    .then(({ renderPosters }) => renderPosters())
    .catch((error) => console.error("Could not load posters view:", error));