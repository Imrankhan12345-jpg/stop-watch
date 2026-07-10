var timer = document.getElementById("timer")
var second = 0
var interval = null

function start(){
       clearInterval(interval)
    interval = setInterval(function(){
      ++second
      updateDisplay()
     },1000)
}
function stopfunc(){
    clearInterval(interval)
}
function reset(){
    stopfunc
    second = 0
    timer.innerText = "00:00:00"
}
function updateDisplay(){
    var hours = String(Math.floor(second / 3600)).padStart(2, "0");
    var minutes = String(Math.floor((second % 3600) / 60)).padStart(2, "0");
    var sec = String(Math.floor(second % 60)).padStart(2, "0");
    
    timer.innerText = `${hours}:${minutes}:${sec}`
    }