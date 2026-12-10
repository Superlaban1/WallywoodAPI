const renderPage = async () => {
    try {
        const posterRoute = window.location.hash.match(/^#poster\/(\d+)$/);
        if (window.location.hash === "#about") {
            const [{ renderAboutUs }, { Header }, { Footer }] = await Promise.all([
                import("./view/modules/organisms/about-us.js"),
                import("./view/modules/organisms/header.js"),
                import("./view/modules/organisms/footer.js"),
            ]);
            const page = document.createElement("div");
            page.classList.add("about-page");
            page.append(await Header(), renderAboutUs(), Footer());
            document.getElementById("appID").replaceChildren(page);
        } else if (window.location.hash === "#contact") {
            const [{ Contact }, { Header }, { Footer }] = await Promise.all([
                import("./view/modules/organisms/contact.js"),
                import("./view/modules/organisms/header.js"),
                import("./view/modules/organisms/footer.js"),
            ]);
            const page = document.createElement("div");
            page.classList.add("contact-page");
            page.append(await Header(), Contact(), Footer());
            document.getElementById("appID").replaceChildren(page);
        } else if (window.location.hash === "#login") {
            const [{ Login }, { Header }, { Footer }] = await Promise.all([
                import("./view/modules/organisms/login.js"),
                import("./view/modules/organisms/header.js"),
                import("./view/modules/organisms/footer.js"),
            ]);
            const page = document.createElement("div");
            page.classList.add("login-page");
            page.append(await Header(), Login(), Footer());
            document.getElementById("appID").replaceChildren(page);
        } else if (window.location.hash === "#posters" || posterRoute) {
            const { renderPosters } = await import("./view/modules/organisms/posters.js");
            await renderPosters(posterRoute ? Number(posterRoute[1]) : null);
        } else {
            const { Frontpage } = await import("./view/modules/organisms/frontpage.js");
            document.getElementById("appID").replaceChildren(await Frontpage());
        }
    } catch (error) {
        console.error("Could not load page:", error);
    }
};

window.addEventListener("hashchange", renderPage);
renderPage();