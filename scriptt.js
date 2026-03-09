// if we click on start reset button
   // if we are playing or not
       // Then there will be a reset button/ reload
   // if we are not playing
       // Then we will start the game by start button
            // score to 0
            //reduce time countdown by 1 sec
                 // any time left
                    // yes->continue
                    // no->game over  
            //change start button to reset button
            //generate new q and ans
        
            
// click on answer box
  // if we are playing
    // ans correct?
      // yes->score++, correct box 1sec, generate new question;
      //no -> try again for 1 sec
var playing = false;
var score;
var action;
var timeremain;
var correctans;
document.getElementById("startreset").onclick=function(){
    if(playing==true){
        // to reload the page in javascript
        location.reload(); 
    }
    else{
        playing=true;
        score=0;
        document.getElementById("scoreval").innerHTML=score;
        document.getElementById("time").style.display="block";
        timeremain=60;
        document.getElementById("timeval").innerHTML=timeremain;
        document.getElementById("gameover").style.display="none";
        document.getElementById("startreset").innerHTML="Reset game";
        // start countdown
        startcountdown();
       // generate q and multiple ans
         generateq();        
        
    }
}
for(i=1;i<5;i++){
    document.getElementById("option"+i).onclick=function(){
    // if we are playing
    if(playing==true){
        if(this.innerHTML==correctans){
            score+=1;
            document.getElementById("scoreval").innerHTML=score;
            //hide wrong box
            document.getElementById("try").style.display="none";
            document.getElementById("correct").style.display="block";
            setTimeout(function(){document.getElementById("correct").style.display="none";},1000);
            // generate new q
            generateq();
        }
          else{
             document.getElementById("try").style.display="block";
               setTimeout(function(){document.getElementById("try").style.display="none";},1000);
     }
    }
}
}
function startcountdown(){
    action=setInterval(function(){timeremain-=1;document.getElementById("timeval").innerHTML=timeremain;
                                 if(timeremain==0){
                                     clearInterval(action);
                                     document.getElementById("gameover").style.display="block";
                                     document.getElementById("gameover").innerHTML="<p>Game Over!</p><p>Your score is " + score +".</p>";
                                     document.getElementById("time").style.display="none";
                                     document.getElementById("correct").style.display="none";
                                     document.getElementById("try").style.display="none";
                                     playing=false;
                                     document.getElementById("startreset").innerHTML="Start Game";
                                 }},1000);
    
}

function generateq(){
    var x=1+Math.round(Math.random()*9);
    var y=1+Math.round(Math.random()*9);
    correctans=x*y;
    document.getElementById("question").innerHTML=x+"x"+y;
    var correctpos=1+Math.round(Math.random()*3);
    // one option with correct ans
    document.getElementById("option"+correctpos).innerHTML=correctans;
    // fill other with wrong ans
    var answers=[correctans];
    for(i=1;i<5;i++){
        if(i!=correctpos){
             var wrongans;
             do{
                 wrongans=(1+Math.round(Math.random()*9))*(1+Math.round(Math.random()*9));
             }while(answers.indexOf(wrongans)>-1);
             document.getElementById("option"+i).innerHTML=wrongans;
            answers.push(wrongans);
        }
    }
    
}