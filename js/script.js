// Menu no celular
const botao = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");

botao.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  botao.setAttribute("aria-expanded", aberto);
});
menu.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => {
    menu.classList.remove("aberto");
    botao.setAttribute("aria-expanded", "false");
  })
);

// Destaca no menu a seção que está na tela
const links = menu.querySelectorAll("a");
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle("ativo", l.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach(s => observador.observe(s));

// Ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();
