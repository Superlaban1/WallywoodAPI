export function renderAboutUs() {
    const aboutUs = document.createElement("main");
    aboutUs.className = "about-us";
    aboutUs.innerHTML = `
        <h2>Om os</h2>
        <div class="about-us__content">
            <div class="about-us__text">
                <p>Her kan I fortælle om Wallywood og jeres udvalg af plakater.</p>
                <p>Beskriv, hvordan virksomheden begyndte, og hvad der inspirerede jer.</p>
                <p>Fortæl om jeres fokus på film, kunst og de historier, plakaterne fortæller.</p>
                <p>Del, hvad I gerne vil give kunderne, når de besøger jeres butik.</p>
                <p>I kan også fortælle om jeres værdier og hvordan I vælger plakater.</p>
                <p>Afslut med information om, hvordan kunderne kan komme i kontakt med jer.</p>
            </div>
            <img
                class="about-us__image"
                src="assets/img/57faac94274259226e3724d2a74262754d8fee2e.png"
                alt="En lysende rød og gul stjerne på sort baggrund"
            >
        </div>`;

    return aboutUs;
}