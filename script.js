// --- Menu Mobile Alternador (Toggle) ---
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
mobileMenu.addEventListener('click', () => {
mobileMenu.classList.toggle('active');
navLinks.classList.toggle('active');
});
// Fecha o menu ao clicar em qualquer link (Mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
link.addEventListener('click', () => {
mobileMenu.classList.remove('active');
navLinks.classList.remove('active');
});
});
// --- Animação de Surgimento ao Rolar (Scroll Reveal) ---
const revealElements = document.querySelectorAll('.scroll-reveal');
const revealOnScroll = () => {
const triggerBottom = window.innerHeight * 0.85;
revealElements.forEach(element => {
const elementTop = element.getBoundingClientRect().top;
if (elementTop < triggerBottom) {
element.classList.add('active');
}
});
};
window.addEventListener('scroll', revealOnScroll);
// Executa uma vez no início caso haja elementos visíveis logo ao carregar
revealOnScroll();
// --- Efeito de Contagem Crescente Dinâmica (Estatísticas) ---
const counters = document.querySelectorAll('.counter');
const startCounters = () => {
counters.forEach(counter => {
const target = +counter.getAttribute('data-target');
const isNegative = target < 0;
const absoluteTarget = Math.abs(target);
let count = 0;
const speed = absoluteTarget / 50; // Velocidade proporcional ao número
const updateCount = () => {
count += speed;
if (count < absoluteTarget) {
counter.innerText = (isNegative ? '-' : '+') + Math.ceil(count) + '%';
setTimeout(updateCount, 20);
} else {

counter.innerText = (isNegative ? '-' : '+') + absoluteTarget + '%';
}
};
updateCount();
});
};
// Dispara os contadores apenas quando a seção de estatísticas entra na tela
const statsSection = document.getElementById('estatisticas');
let animated = false;
const checkStatsScroll = () => {
if (!statsSection) return;
const sectionTop = statsSection.getBoundingClientRect().top;
const triggerBottom = window.innerHeight * 0.9;
if (sectionTop < triggerBottom && !animated) {
startCounters();
animated = true; // Impede que repita a animação infinitamente
}
};
window.addEventListener('scroll', checkStatsScroll);
// --- Validação Simples de Envio de Formulário ---
const contactForm = document.getElementById('contact-form');
if (contactForm) {
contactForm.addEventListener('submit', (e) => {
e.preventDefault();
alert('Obrigado pelo contato! Nossa equipe de engenharia e suporte rural responderá em breve.');
});
}