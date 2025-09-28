let gameseq=[];
let userseq=[];

let started=false;
let level=0;
let maxscore=0;

let btns=["yellow","red","purple","green"];

let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started==false){
        started=true;

        levelup();
    }
});


function flashbymachine(btn){
    btn.classList.add("blink");

    setTimeout(function() {
        btn.classList.remove("blink");
    },250);
}

function flashbyuser(btn){
    btn.classList.add("blink1");

    setTimeout(function() {
        btn.classList.remove("blink1");
    },250);
}

function levelup(){
    userseq=[];
    level++;
    h2.innerText=`level ${level}`;

    let rnidx=Math.floor(Math.random()*4);
    let rnele=btns[rnidx];
    gameseq.push(rnele);

    let box1=document.querySelector(`.${rnele}`);

    flashbymachine(box1);
}


function checkans(idx){
    if(gameseq[idx]===userseq[idx]){
        if(userseq.length==gameseq.length){
            setTimeout(levelup,1000);
        }
    }
    else {
        h2.innerHTML=`Game over ! your score was <b>${level-1}</b>
        press any key to start again`;
        if(level-1>maxscore) {
            maxscore=level-1;
            h3.innerText=`maxscore:${maxscore}`;
        }

        reset1();
    }
}
function btnpress(){
     let btn=this;

    let usercolor=btn.getAttribute("id");
    userseq.push(usercolor);

    if(level>0) {
         checkans(userseq.length-1);
          flashbyuser(btn);
    }
}

    function reset1(){
            started=false;
            level=0;
            gameseq=[];
            userseq=[];

            let body=document.querySelector("body");
            body.style.backgroundColor="red";

            setTimeout(function(){
                body.style="";
            },200);
    }


let allbtn=document.querySelectorAll(".box");

for(btn1 of allbtn){
    btn1.addEventListener("click",btnpress);
}

let h3=document.createElement("h3");
let body=document.querySelector("body");
h3.innerText=`maxscore:${maxscore}`;
body.prepend(h3);
h3.classList.add("maxscore");