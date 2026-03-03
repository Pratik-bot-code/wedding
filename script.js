/* PASSWORD */
function checkPassword(){
let pass=document.getElementById("passInput").value;
if(pass==="OurWedding"){
document.getElementById("passwordScreen").style.display="none";
document.getElementById("curtainLeft").classList.add("open-left");
document.getElementById("curtainRight").classList.add("open-right");

setTimeout(()=>{
document.getElementById("homeSection").style.display="flex";
startFireworks(); // 🎆 START FIREWORKS
},2000);

}
else{
alert("Wrong Password");
}
}

/* COUNTDOWN */
const weddingDate=new Date("Dec 14, 2034 18:00:00").getTime();
setInterval(()=>{
let now=new Date().getTime();
let diff=weddingDate-now;
let d=Math.floor(diff/(1000*60*60*24));
let h=Math.floor((diff%(1000*60*60*24))/(1000*60*60));
let m=Math.floor((diff%(1000*60*60))/(1000*60));
let s=Math.floor((diff%(1000*60))/1000);
document.getElementById("countdown").innerHTML=
d+" Days "+h+" Hours "+m+" Minutes "+s+" Seconds ";
},1000);

/* MUSIC */
function toggleMusic(){
let music=document.getElementById("bgMusic");
if(music.paused){
music.play();
}else{
music.pause();
}
}

/* FLOATING HEARTS */
setInterval(()=>{
let heart=document.createElement("div");
heart.className="heart";
heart.innerHTML="♥";
heart.style.left=Math.random()*100+"vw";
heart.style.fontSize=(Math.random()*20+20)+"px";
document.body.appendChild(heart);
setTimeout(()=>{heart.remove();},6000);
},700);

/* CINEMATIC LETTER REVEAL */
const text = "Niharika ❤️ Shibam";
const speed = 120;

let i = 0;

function typeWriter(){
if(i < text.length){
document.getElementById("cinematicText").innerHTML += text.charAt(i);
i++;
setTimeout(typeWriter, speed);
}
}

setTimeout(()=>{
typeWriter();
},2500);
/* ================= FIREWORKS EFFECT ================= */

const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function createFirework(x, y){
for(let i=0;i<80;i++){
particles.push({
x: x,
y: y,
radius: Math.random()*3+2,
color: `hsl(${Math.random()*360},100%,50%)`,
speedX: (Math.random()-0.5)*2,
speedY: (Math.random()-0.5)*2,
alpha: 1
});
}
}

function animateFireworks(){
ctx.clearRect(0,0,canvas.width,canvas.height);

particles.forEach((p,index)=>{
p.x += p.speedX;
p.y += p.speedY;
p.alpha -= 0.008;

ctx.beginPath();
ctx.arc(p.x,p.y,p.radius,0,Math.PI*2);
ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
ctx.fill();

if(p.alpha <= 0){
particles.splice(index,1);
}
});

requestAnimationFrame(animateFireworks);
}

animateFireworks();

/* START FIREWORKS WHEN PASSWORD CORRECT */
function startFireworks(){
for(let i=0;i<5;i++){
setTimeout(()=>{
createFirework(
Math.random()*canvas.width,
Math.random()*canvas.height/2
);
},i*400);
}
}
/* ================= RSVP FORM ================= */

document.getElementById("rsvpForm").addEventListener("submit",function(e){
  e.preventDefault();
  document.getElementById("rsvpMessage").innerHTML =
  "✨ Thank you for confirming! We eagerly await your presence 💍";
});
