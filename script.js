'use strict';
var randomVar = Math.floor((Math.random()*20))+1
var score = 20;
var highscore = 0;
document.querySelector('.check').addEventListener('click', function(){
    const userGuess = Number(document.querySelector('.guess').value)
    
    console.log(randomVar)
    
    if (!userGuess){
         document.querySelector('.message').textContent='enter a valid number !!!'}
    else if(userGuess===randomVar){
        document.querySelector('.message').textContent='CORRECT !!!'
        score++
        document.querySelector('.score').textContent=score
        document.querySelector('body').style.backgroundColor='green';
        document.querySelector('.number').textContent=randomVar
        highscore = score
    }
    else if (userGuess>randomVar) {
        document.querySelector('.message').textContent='Too high!!!'
        if (score > 0) score--;
    document.querySelector('.score').textContent = score;
       
        
    }
    else if (userGuess<randomVar){
         document.querySelector('.message').textContent='Too low!!!'
         if (score > 0) score--;
    document.querySelector('.score').textContent = score;
    }
    
})

document.querySelector('.again').addEventListener('click', function(){
    var randomVar = Math.floor((Math.random()*20))+1;
    var score = 20;
    document.querySelector('.message').textContent='Start guessing...';
  document.querySelector('.score').textContent = score;
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';
  document.querySelector('body').style.backgroundColor = '#222';
})