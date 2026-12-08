export const FooterInfo = () => {
    const info = document.createElement("div")
    info.className = "footer-left"
    info.innerHTML = `
        <div class="footer-shop-location">
            <p>WALLYWOOD</p>
            <p>Øster Uttrupvej 1</p>
            <p>9000 Aalborg</p>
        </div>
        <div class="footer-contact-info">
            <p>CVR: 12345678</p>
            <p>MAIL: info@wallywood.dk</p>
            <p>MOBIL: +45 9812 3456</p>
        </div>
    `

    return info
}