const kopi = document.querySelector(".kopi")
const teh = document.querySelector(".teh")
const kosong = document.querySelector(".kosong")
let container = "kosong"

kopi.addEventListener("click", function(event){
    if(container === "kosong"){
        container = event.target.getAttribute("class")
        kopi.setAttribute("class","kosong")
    }else if(event.target.getAttribute("class")=== "kosong"){
        kopi.setAttribute("class", container)
        container = "kosong"
    }
    console.log(container)
})
teh.addEventListener("click", function(event){
    if(container === "kosong"){
        container = event.target.getAttribute("class")
        teh.setAttribute("class","kosong")
    }else if(event.target.getAttribute("class")=== "kosong"){
        teh.setAttribute("class", container)
        container = "kosong"
    }
    console.log(container)
})
kosong.addEventListener("click", function(event){
    if(container !== "kosong"){
        kosong.setAttribute("class", container)
        container = "kosong"
    }else{
        container = event.target.getAttribute("class")
        kosong.setAttribute("class", "kosong")
    }
    console.log(container)
})
