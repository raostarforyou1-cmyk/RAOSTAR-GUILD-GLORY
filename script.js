function startSync(){

alert("Demo Sync Started")

}

let users = document.getElementById("users")

setInterval(()=>{

if(users){

let number = 4000 + Math.floor(Math.random()*500)

users.innerText = number

}

},3000)