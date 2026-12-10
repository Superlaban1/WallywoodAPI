import { fetchPosters } from "../../../controller/productcontroller.js";
import { Product } from "../molecules/product.js";
import { Genre } from "../molecules/genre.js";
import { Header } from "./header.js";
import { Footer } from "./footer.js";
import { FullPoster } from "../molecules/fullPoster.js";

export async function renderPosters(posterId = null) {
    try {
        const posters = await fetchPosters();
        const container = document.getElementById("appID");
        const page = document.createElement("div");
        page.classList.add("posters-page");

        const main = document.createElement("main");
        main.classList.add("posters-page__main");

        const title = document.createElement("h1");
        title.classList.add("posters-page__title");
        title.textContent = "Plakater";

        const layout = document.createElement("div");
        layout.classList.add("posters-page__layout");

        const filter = document.createElement("aside");
        filter.classList.add("genre-filter");
        const filterTitle = document.createElement("h2");
        filterTitle.textContent = "Filtre";
        const genreTitle = document.createElement("h3");
        genreTitle.textContent = "Genre";
        const favoritesTitle = document.createElement("h3");
        favoritesTitle.classList.add("genre-filter__favorites");
        favoritesTitle.textContent = "Favoritter";
        filter.append(filterTitle, genreTitle);

        const content = document.createElement("section");
        content.classList.add("posters-page__content");

        const toolbar = document.createElement("div");
        toolbar.classList.add("posters-page__toolbar");

        const sortSelect = document.createElement("select");
        sortSelect.classList.add("posters-page__sort");
        sortSelect.setAttribute("aria-label", "Sorter plakater");
        [
            ["default", "Sorter efter"],
            ["name", "Navn"],
            ["price-asc", "Pris: lav til høj"],
            ["price-desc", "Pris: høj til lav"],
        ].forEach(([value, label]) => {
            const option = document.createElement("option");
            option.value = value;
            option.textContent = label;
            sortSelect.append(option);
        });

        const heading = document.createElement("h2");
        heading.classList.add("posters-page__result-heading");
        const grid = document.createElement("div");
        grid.classList.add("posters-page__grid");

        let selectedGenre = "Adventure";
        const renderProducts = () => {
            let visible = posters.filter((poster) =>
                !selectedGenre || poster.genrePosterRels?.some(
                    (relation) => relation.genre.title === selectedGenre
                )
            );
            if (sortSelect.value === "name") {
                visible = [...visible].sort((a, b) => a.name.localeCompare(b.name, "da"));
            } else if (sortSelect.value === "price-asc") {
                visible = [...visible].sort((a, b) => Number(a.price) - Number(b.price));
            } else if (sortSelect.value === "price-desc") {
                visible = [...visible].sort((a, b) => Number(b.price) - Number(a.price));
            }

            heading.textContent = `${selectedGenre || "Alle plakater"} - ${visible.length} plakater`;
            grid.replaceChildren(...visible.map((poster) => Product(poster)));
        };

        const genreList = await Genre((genre) => {
            selectedGenre = genre;
            if (posterId === null) renderProducts();
        }, selectedGenre);
        filter.append(genreList, favoritesTitle);

        if (posterId === null) {
            sortSelect.addEventListener("change", renderProducts);
            toolbar.append(sortSelect);
            content.append(toolbar, heading, grid);
        } else {
            const poster = posters.find((item) => item.id === posterId);
            if (!poster) throw new Error(`Poster ${posterId} was not found`);
            content.append(FullPoster(poster));
        }

        layout.append(filter, content);
        main.append(title, layout);
        page.append(await Header(), main, Footer());
        container.replaceChildren(page);

        if (posterId === null) renderProducts();
    } catch (error) {
        console.error("Error rendering posters:", error);
    }
}
