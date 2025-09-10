var score =0;
var hitrn = 0;                  

function increaseScore(){
    score+= 10;
    document.querySelector("#scoreval").textContent = score;
}

function getNetHit(){
    hitrn = Math.floor(Math.random()*10);
    document.querySelector("#hitval").textContent = hitrn;
}


function makeBubble(){
    var clutter= "";
for (var i = 1;i<=207; i++){
    var rn =Math.floor(Math.random()*10);
clutter += `<div id="bubble">${rn}</div>`;
}
document.querySelector("#pbuttom").innerHTML = clutter;
}

var timer = 60;
function runTimer(){
   var timerint =  setInterval(function(){
        if(timer>0){
     timer--;
       document.querySelector("#timerval").textContent = timer;
        }
       else{
        clearInterval(timerint);
        document.querySelector("#pbuttom").innerHTML = `<h1>Game Over</h1>`
       }
    },1000);
     } 
document.querySelector("#pbuttom").addEventListener("click",function(dets){

    var clickednum = Number(dets.target.textContent);
    if(clickednum === hitrn){
        increaseScore();
        makeBubble();
         getNetHit();
     
        

    }
})
getNetHit();
runTimer();
makeBubble();
increaseScore();