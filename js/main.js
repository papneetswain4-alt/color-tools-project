const navItems=document.querySelectorAll(".nav");
const sections=document.querySelectorAll(".section");
const title=document.getElementById("section-title");

navItems.forEach(item=>{
item.addEventListener("click",()=>{

navItems.forEach(n=>n.classList.remove("active"));
item.classList.add("active");

sections.forEach(sec=>sec.classList.remove("active"));

document.getElementById(item.dataset.section)
.classList.add("active");

title.innerText=item.innerText;

});
});