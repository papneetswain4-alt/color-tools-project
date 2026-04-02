const picker=document.getElementById("picker");
const preview=document.getElementById("color-preview");
const bigPreview=document.getElementById("big-preview");
const hexValue=document.getElementById("hex-value");
const rgbValue=document.getElementById("rgb-value");

const harmonySelect=document.getElementById("harmony");
const harmonyContainer=document.getElementById("harmony-colors");

const historyContainer=document.getElementById("colorHistory");
let colorHistory=[];

picker.addEventListener("input",()=>updateColor(picker.value));

function updateColor(hex){

hexValue.textContent=hex;
preview.style.background=hex;
bigPreview.style.background=hex;
bigPreview.innerText=hex;

let r=parseInt(hex.substr(1,2),16);
let g=parseInt(hex.substr(3,2),16);
let b=parseInt(hex.substr(5,2),16);

rgbValue.textContent=`rgb(${r}, ${g}, ${b})`;

if(harmonySelect.value!=="") generateHarmony(hex);

addToHistory(hex);
}

document.getElementById("copy-btn").onclick=()=>{
navigator.clipboard.writeText(hexValue.textContent);
};

harmonySelect.addEventListener("change",()=>generateHarmony(picker.value));

function generateHarmony(hex){

harmonyContainer.innerHTML="";
let colors=[hex,"#ff0000","#00ff00"];

colors.forEach(c=>{
let box=document.createElement("div");
box.className="harmony-box";
box.style.background=c;
box.innerText=c;

box.onclick=()=>{
picker.value=c;
updateColor(c);
};

harmonyContainer.appendChild(box);
});
}

/* history */
function addToHistory(hex){

if(colorHistory[0]===hex) return;

colorHistory.unshift(hex);
colorHistory=colorHistory.slice(0,8);

renderHistory();
}

function renderHistory(){

historyContainer.innerHTML="";

colorHistory.forEach(c=>{

let box=document.createElement("div");
box.className="history-box";
box.style.background=c;
box.innerText=c;

box.onclick=()=>{
picker.value=c;
updateColor(c);
};

historyContainer.appendChild(box);
});
}

updateColor("#000000");