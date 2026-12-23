const div = document.querySelectorAll("div")
let container = "kosong"

div.forEach((val)=>{
    val.addEventListener("click", function(event){
        if(container === "kosong"){
            container = event.target.getAttribute("class")
            val.classList.remove(event.target.getAttribute("class"))
            val.classList.add("kosong")
        }else if(event.target.getAttribute("class")=== "kosong"){
            val.classList.remove(event.target.getAttribute("class"))
            val.classList.add(container)
            container = "kosong"
        }
        console.log(container)
    })
})


