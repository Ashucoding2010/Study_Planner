function addTask(){

let input = document.getElementById("taskInput")

let li = document.createElement("li")

li.textContent = input.value

li.onclick = function(){
li.style.textDecoration = "line-through"
}

document.getElementById("taskList").appendChild(li)

input.value=""
}
let time = 1500
let running = false

function startTimer(){

if(running) return
running = true

let interval = setInterval(function(){

time--

let minutes = Math.floor(time/60)
let seconds = time % 60

document.getElementById("timer").textContent =
minutes + ":" + (seconds<10?"0":"") + seconds

if(time <= 0){
clearInterval(interval)
running=false
alert("Focus session finished!")
}

},1000)

}