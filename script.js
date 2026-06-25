// ============================
// DARK / LIGHT MODE TOGGLE
// ============================

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", () => {

document.body.classList.toggle("light-mode");

const icon = themeBtn.querySelector("i");

if(document.body.classList.contains("light-mode")){
icon.classList.remove("fa-moon");
icon.classList.add("fa-sun");
}
else{
icon.classList.remove("fa-sun");
icon.classList.add("fa-moon");
}

});


// ============================
// ACTIVE NAVBAR ON SCROLL
// ============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop = section.offsetTop - 150;
const sectionHeight = section.clientHeight;

if(pageYOffset >= sectionTop){
current = section.getAttribute("id");
}

});

navLinks.forEach(link => {

link.classList.remove("active");

if(link.getAttribute("href") === "#" + current){
link.classList.add("active");
}

});

});


// ============================
// CARD REVEAL ANIMATION
// ============================

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity = "1";
entry.target.style.transform = "translateY(0px)";

}

});

},{
threshold:0.2
});

cards.forEach(card => {

card.style.opacity = "0";
card.style.transform = "translateY(50px)";
card.style.transition = "0.8s ease";

observer.observe(card);

});


// ============================
// SKILLS ANIMATION
// ============================

const skills = document.querySelectorAll(".skill");

skills.forEach(skill => {

skill.addEventListener("mouseenter", () => {

skill.style.transform = "scale(1.1)";

});

skill.addEventListener("mouseleave", () => {

skill.style.transform = "scale(1)";

});

});


// ============================
// SMOOTH SCROLL
// ============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href"))
.scrollIntoView({
behavior:"smooth"
});

});

});


// ============================
// HERO TEXT ANIMATION
// ============================

const heroTitle = document.querySelector(".hero h1");

heroTitle.style.opacity = "0";
heroTitle.style.transform = "translateY(50px)";

window.addEventListener("load", () => {

setTimeout(() => {

heroTitle.style.transition = "1s ease";
heroTitle.style.opacity = "1";
heroTitle.style.transform = "translateY(0px)";

},300);

});


// ============================
// BUTTON HOVER EFFECT
// ============================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

button.addEventListener("mouseenter", () => {

button.style.transform = "translateY(-5px)";

});

button.addEventListener("mouseleave", () => {

button.style.transform = "translateY(0px)";

});

});


// ============================
// NAVBAR BACKGROUND ON SCROLL
// ============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

if(window.scrollY > 50){

navbar.style.background =
"rgba(15,23,42,0.95)";

navbar.style.backdropFilter =
"blur(20px)";

}
else{

navbar.style.background =
"rgba(255,255,255,0.08)";

}

});


// ============================
// SOCIAL ICON EFFECTS
// ============================

const socialIcons =
document.querySelectorAll(".socials i");

socialIcons.forEach(icon => {

icon.addEventListener("mouseenter", () => {

icon.style.transform = "translateY(-8px) scale(1.2)";

});

icon.addEventListener("mouseleave", () => {

icon.style.transform = "translateY(0px) scale(1)";

});

});


// ============================
// CONSOLE MESSAGE
// ============================

console.log(
"SkillSphere Website Loaded Successfully 🚀"
);