let gameSeq = [];
let userSeq = [];
let btns = ["red","orange", "blue", "purple"];

let started = false;
let level = 0;

let h3 = document.querySelector("h3");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game has started");
        started = true;
        levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    },250);
}

function levelUp(){
    userSeq = [];
    level++;
    h3.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random()*4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.btn.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}   

function checkAns(idx){
    if (userSeq[idx] === gameSeq[idx]){
        if(userSeq.length === gameSeq.length){
            setTimeout(levelUp,1000)
        }
    }   else {

            h3.innerHTML = `Game over! Your score was <b>${level} </b> <br> Press enter to start.`;
            reset();
        }
    }

function btnPress(){
    
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1)
}

let allButtons = document.querySelectorAll(".btn");
for(btn of allButtons){
    btn.addEventListener("click",btnPress);
    }

function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;  
}