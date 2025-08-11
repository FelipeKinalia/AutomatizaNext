// Animação de fade-in ao rolar a página
document.addEventListener("scroll", () => {
    const elements = document.querySelectorAll(".fade-in");
    const windowHeight = window.innerHeight;

    elements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 50) {
            el.classList.add("show");
        } else {
            el.classList.remove("show");
        }
    });
});
