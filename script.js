let game = {

money:1500,
engineers:2,
floors:[]

}

function updateUI(){

document.getElementById("money").textContent = game.money
document.getElementById("engineers").textContent = game.engineers

drawHospital()

}

function drawHospital(){

const hospital = document.getElementById("hospital")

hospital.innerHTML = ""

game.floors.forEach((floor,floorIndex)=>{

const floorDiv = document.createElement("div")
floorDiv.className = "floor"

floor.forEach((room,roomIndex)=>{

const roomDiv = document.createElement("div")
roomDiv.className = "room"

if(room.status === "broken"){
roomDiv.classList.add("broken")
}

if(room.status === "repairing"){
roomDiv.classList.add("repairing")
}

roomDiv.innerHTML = `
<strong>Sala</strong><br>
Estado: ${room.status}<br>
<button onclick="repairRoom(${floorIndex},${roomIndex})">Reparar</button>
<button onclick="replaceRoom(${floorIndex},${roomIndex})">Reemplazar</button>
`

floorDiv.appendChild(roomDiv)

})

hospital.appendChild(floorDiv)

})

}

function buildRoom(){

if(game.money < 400){

alert("No tienes dinero")
return

}

game.money -= 400

if(game.floors.length === 0){
game.floors.push([])
}

let floor = game.floors[game.floors.length-1]

if(floor.length >= 4){

floor = []
game.floors.push(floor)

}

floor.push({

status:"working",
production:20

})

updateUI()

}

function repairRoom(f,r){

let room = game.floors[f][r]

if(room.status === "broken" && game.engineers > 0){

game.engineers--

room.status="repairing"

updateUI()

setTimeout(()=>{

room.status="working"
game.engineers++

updateUI()

},4000)

}

}

function replaceRoom(f,r){

if(game.money >= 250){

game.money -= 250
game.floors[f][r].status = "working"

updateUI()

}

}

updateUI()