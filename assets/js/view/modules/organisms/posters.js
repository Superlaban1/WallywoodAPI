import { fetchPosters } from "../../../controller/productcontroller.js";
import { Product } from "../molecules/product.js";

export async function renderPosters() {
    try {
        const posters = await fetchPosters();
        const posterContainer = document.getElementById("appID");
        posterContainer.innerHTML = ""; // Clear existing content

        const heading = document.createElement("h1");
        heading.textContent = "Plakater";
        posterContainer.append(heading);

        posters.forEach((poster) => {
            const product = Product(poster);
            posterContainer.append(product);
        });
    } catch (error) {
        console.error("Error rendering posters:", error);
    }
}
