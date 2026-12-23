const div = document.querySelectorAll("div")
let container = "kosong"

div.forEach((val)=>{
    val.addEventListener("click", function(event){
        if(container === "kosong"){
            container = event.target.getAttribute("class")
            val.setAttribute("class","kosong")
        }else if(event.target.getAttribute("class")=== "kosong"){
            val.setAttribute("class", container)
            container = "kosong"
        }
        console.log(container)
    })
})


