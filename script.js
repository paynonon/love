const canvas=document.getElementById("fireworks");
const ctx=canvas.getContext("2d");

canvas.width=innerWidth;
canvas.height=innerHeight;

let fireworks=[];

class Firework{

constructor(){

this.x=Math.random()*canvas.width;
this.y=canvas.height;

this.tx=Math.random()*canvas.width;
this.ty=Math.random()*canvas.height/2;

this.radius=2;

this.color=`hsl(${Math.random()*360},100%,50%)`;

this.exploded=false;

this.particles=[];

}

update(){

if(!this.exploded){

this.x+=(this.tx-this.x)*0.03;
this.y+=(this.ty-this.y)*0.03;

if(Math.abs(this.x-this.tx)<5){

this.exploded=true;

for(let i=0;i<80;i++){

this.particles.push({

x:this.x,
y:this.y,

dx:(Math.random()-0.5)*8,
dy:(Math.random()-0.5)*8,

life:100

});

}

}

}else{

this.particles.forEach(p=>{

p.x+=p.dx;

p.y+=p.dy;

p.dy+=0.05;

p.life--;

ctx.beginPath();

ctx.arc(p.x,p.y,2,0,Math.PI*2);

ctx.fillStyle=this.color;

ctx.fill();

});

}

}

draw(){

if(!this.exploded){

ctx.beginPath();

ctx.arc(this.x,this.y,3,0,Math.PI*2);

ctx.fillStyle=this.color;

ctx.fill();

}

}

}

function animate(){

ctx.fillStyle="rgba(0,0,0,.2)";
ctx.fillRect(0,0,canvas.width,canvas.height);

if(Math.random()<0.05){

fireworks.push(new Firework());

}

fireworks.forEach(f=>{

f.update();
f.draw();

});

requestAnimationFrame(animate);

}

animate();



// Hearts

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=4+Math.random()*4+"s";

document.body.appendChild(heart);

setTimeout(()=>heart.remove(),8000);

}

setInterval(createHeart,300);



// Balloons

function balloon(){

const b=document.createElement("div");

b.className="balloon";

b.innerHTML="🎈";

b.style.left=Math.random()*100+"vw";

b.style.animationDuration=8+Math.random()*5+"s";

document.body.appendChild(b);

setTimeout(()=>b.remove(),13000);

}

setInterval(balloon,1000);



// Confetti

const colors=["red","yellow","cyan","orange","pink","lime","white"];

function confetti(){

const c=document.createElement("div");

c.className="confetti";

c.style.left=Math.random()*100+"vw";

c.style.background=colors[Math.floor(Math.random()*colors.length)];

c.style.animationDuration=3+Math.random()*3+"s";

document.body.appendChild(c);

setTimeout(()=>c.remove(),6000);

}

setInterval(confetti,70);

// Put this inside script.js

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

// Try autoplay
music.volume = 0.5;

music.play().catch(() => {
    musicBtn.innerHTML = "🎵 Play Music";
});

// Play/Pause Button
musicBtn.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        musicBtn.innerHTML = "🎵 Pause Music";
    } else {
        music.pause();
        musicBtn.innerHTML = "🎵 Play Music";
    }
});

// If browser blocks autoplay, start music on first click anywhere
document.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        musicBtn.innerHTML = "🎵 Pause Music";
    }
}, { once: true });