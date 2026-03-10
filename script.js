function nextPage(){
window.location="page2.html"
}

function goCake(){
window.location="page3.html"
}

function growYes(){

let yes=document.getElementById("yesBtn")

let size=parseInt(window.getComputedStyle(yes).fontSize)

yes.style.fontSize=(size+10)+"px"

}

/* floating hearts */

setInterval(function(){

let heart=document.createElement("div")

heart.className="heart"

heart.innerHTML="💖"

heart.style.left=Math.random()*100+"vw"

document.body.appendChild(heart)

setTimeout(()=>{heart.remove()},6000)

},500)

/* stars */

for(let s=0;s<60;s++){

let star=document.createElement("div")

star.className="star"

star.style.left=Math.random()*100+"vw"
star.style.top=Math.random()*100+"vh"

document.body.appendChild(star)

}

/* candle blow */

setTimeout(()=>{

let flame=document.querySelector(".flame")

if(flame){
flame.style.display="none"

let msg=document.getElementById("message")
if(msg) msg.innerHTML="cut the cake baccha 🎂"
}

},2000)

/* cake click */

document.addEventListener("click",function(){

let msg=document.getElementById("message")

if(msg){

msg.innerHTML="HBD love ..... I love you 😘"

/* confetti */

for(let i=0;i<60;i++){

let conf=document.createElement("div")

conf.className="confetti"

conf.style.left=Math.random()*100+"vw"

conf.style.background=
["red","yellow","blue","green","pink"][Math.floor(Math.random()*5)]

document.body.appendChild(conf)

setTimeout(()=>{conf.remove()},3000)

}

/* love pop */

for(let i=0;i<8;i++){

let love=document.createElement("div")

love.className="lovePop"

love.innerHTML="I LOVE YOU 💖"

love.style.left=Math.random()*80+"vw"
love.style.top=Math.random()*80+"vh"

document.body.appendChild(love)

setTimeout(()=>{love.remove()},3000)

}

setTimeout(function(){
window.location="page4.html"
},3500)

}

})

/* typing letter */

const text=`From the moment you came into my life,
everything became more beautiful.

You are my happiness,
my comfort,
my favourite person.

No matter how far we are,
my heart always belongs to you.

I hope this small surprise
makes your day special.

Happy Birthday my love ❤️
I love you endlessly.`

let i=0

function typeLetter(){

let el=document.getElementById("loveLetter")

if(el && i<text.length){

el.innerHTML+=text.charAt(i)

i++

setTimeout(typeLetter,40)

}

else{

let p=document.getElementById("proposal")

if(p) p.style.display="block"

}

}

typeLetter()