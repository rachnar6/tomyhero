const photos = [
"photos/photo1.jpg",
"photos/photo2.jpg",
"photos/photo3.jpg",
"photos/photo4.jpg",
"photos/photo5.jpg",
"photos/photo6.jpg",
"photos/photo7.jpg",
"photos/photo8.jpg",
"photos/photo9.jpg",
"photos/photo10.jpg"
];

const quotes = [
"Every smile starts with you ❤️",
"My safe place.",
"Childhood made beautiful.",
"Love without conditions.",
"Always my hero.",
"Moments I’ll carry forever.",
"Home is you.",
"Grateful for everything.",
"Pure memories.",
"Forever thankful."
];

let current = 0;
let slideshow;

function start(){
document.querySelector(".hero").style.display="none";
document.getElementById("content").style.display="block";
}

function showMemories(){

document.getElementById("firstReveal").style.display="none";
document.getElementById("slideshowSection").style.display="flex";

showPhoto();

clearInterval(slideshow);

slideshow = setInterval(()=>{
nextPhoto();
},4000);
}

function showPhoto(){
const img = document.getElementById("slideImage");
const quote = document.getElementById("photoQuote");

img.src = photos[current];
quote.innerText = quotes[current];
}

function nextPhoto(){
current = (current + 1) % photos.length;
showPhoto();
}

function openVideo(){
document.getElementById("videoModal").style.display="flex";
document.getElementById("memoryVideo").play();
}

function closeVideo(){
document.getElementById("videoModal").style.display="none";
document.getElementById("memoryVideo").pause();
}

