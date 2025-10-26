var runSound= new Audio("run.mp3");
runSound.loop=true;
var jumpSound =new Audio("jump.mp3");
var deadSound =new Audio("dead.mp3");


//keyCheck
function keyCheck(event){
    if(event.which==13){
       if(runWorkerId==0){
       blockWorkerId=setInterval(createBlock,100); 
       moveBlockWorkerId=setInterval(moveBlock,100);
       runWorkerId=setInterval(run,100);

       runSound.play();

       backgroundWorkerId =setInterval(moveBackground,100);
       scoreWorkerId=setInterval(updateScore,100);

       document.getElementById("start").style.visibility="hidden";
       

      }
       } 

    if(event.which==32){
        if(jumpWorkerId==0){
        jumpWorkerId= setInterval(jump,100);
        jumpSound.play();

        clearInterval(runWorkerId);
        runSound.pause();
        
       
    }
    }
}

//player
var player=document.getElementById("player");

//run
var runImageNumber=1;
var runWorkerId=0;
function run(){
runImageNumber++;
   if(runImageNumber==9){
    runImageNumber=1;
    }
player.src ="Run ("+runImageNumber+").png";
}

//jump
var jumpImageNumber=1;
var jumpWorkerId=0;
var playerMarginTop=570;
function jump(){
jumpImageNumber++;
document.getElementById("start").style.visibility="hidden";
//fly
if(jumpImageNumber<=7){
   playerMarginTop= playerMarginTop-30;
   player.style.marginTop=playerMarginTop+"px";
}

//land
if(jumpImageNumber>=8){
    playerMarginTop=playerMarginTop+30;
    player.style.marginTop=playerMarginTop+"px";
}


if(jumpImageNumber==13){
    jumpImageNumber=1;
    clearInterval(jumpWorkerId);
    jumpWorkerId=0;

    runWorkerId= setInterval(run,100);
    runSound.play();

    if(backgroundWorkerId==0){
      backgroundWorkerId=setInterval(moveBackground,100);
    }
    if(scoreWorkerId==0){
      scoreWorkerId=setInterval(updateScore,100);
    }
    if(blockWorkerId==0){
      blockWorkerId=setInterval(createBlock,100);
    }
    if(moveBlockWorkerId==0){
       moveBlockWorkerId=setInterval(moveBlock,100);

       
    }
}

player.src="Jump ("+jumpImageNumber+").png";
}

//background
var background=document.getElementById("background"); 
var backgroundX=0;
var backgroundWorkerId=0;
//moveBackground
function moveBackground(){
    backgroundX=backgroundX-20;
    background.style.backgroundPositionX=backgroundX+"px";
    
}

//score
var score=document.getElementById("score");
var newScore =0;
var scoreWorkerId=0;
//update score
function updateScore(){
    newScore++;
    score.innerHTML=newScore;
}

//create blocks
var blockMarginLeft =150;
var blockWorkerId =0;
var blockId=1;

function createBlock(){
    var block =document.createElement("div");
    block.className="block";

    block.id="block"+blockId;
    blockId++;

var gap =Math.random()*(1000-400)+400;
    blockMarginLeft=blockMarginLeft+gap;
    block.style.marginLeft=blockMarginLeft+"px";

    background.appendChild(block);
}

//moveBlock
var moveBlockWorkerId = 0;
function moveBlock(){
    for(var i=1;i<=blockId;i++){

     var currentBlock= document.getElementById("block"+i);
     var currentMarginLeft= currentBlock.style.marginLeft;    
     var newMarginLeft =parseInt(currentMarginLeft)-20;
 
     currentBlock.style.marginLeft=newMarginLeft+"px";  
//alert(newMarginLeft);   
//157-57
if(newMarginLeft<157 & newMarginLeft>57){
    if(playerMarginTop>480){
   clearInterval(runWorkerId);
   runSound.pause();

   clearInterval(jumpWorkerId);
   jumpWorkerId=-1;

   clearInterval(blockWorkerId);
   clearInterval(moveBlockWorkerId);
   clearInterval(scoreWorkerId);
   clearInterval(backgroundWorkerId);
   
   score.style.visibility="hidden";

   deadWorkerId=setInterval(dead,100);
   deadSound.play();
   
}

}
}
}
//dead
var deadImageNumber=1;
var deadWorkerId=0;
function dead(){
deadImageNumber++;

if(deadImageNumber==11){

    //clearInterval(deadWorkerId);or

    deadImageNumber=10;

    player.style.marginTop=570+"px";

    document.getElementById("endscore").style.visibility="visible";
    document.getElementById("end").innerHTML=newScore;
}


player.src="Dead ("+deadImageNumber+").png";
}
//reload
function reload(){
    location.reload();
}


















