const upload=document.getElementById("imageUpload");
const canvas=document.getElementById("imageCanvas");
const ctx=canvas.getContext("2d");
const imageColors=document.getElementById("imageColors");

upload.addEventListener("change",e=>{

const file=e.target.files[0];
if(!file) return;

const img=new Image();

img.onload=()=>{

canvas.width=img.width;
canvas.height=img.height;

ctx.drawImage(img,0,0);

extractColors();
};

img.src=URL.createObjectURL(file);
});

function extractColors(){

imageColors.innerHTML="";

const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;

let colors=[];

for(let i=0;i<data.length;i+=5000){

let r=data[i];
let g=data[i+1];
let b=data[i+2];

let hex="#" + [r,g,b]
.map(v=>v.toString(16).padStart(2,"0"))
.join("");

colors.push(hex);
}

colors=[...new Set(colors)].slice(0,6);

colors.forEach(c=>{

let box=document.createElement("div");
box.className="harmony-box";
box.style.background=c;
box.innerText=c;

box.onclick=()=>{
picker.value=c;
updateColor(c);
};

imageColors.appendChild(box);
});
}