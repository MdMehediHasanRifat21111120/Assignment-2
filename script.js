const nav__items=document.querySelector(".nav__items");
const menu__items=document.querySelector(".menu__items");

menu__items.addEventListener('click',()=>{
    nav__items.classList.toggle("hamburger");
    nav__items.classList.toggle("nav__items");
})


