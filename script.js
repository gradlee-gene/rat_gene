async function calculate(){

let father=document.getElementById("father").value
let mother=document.getElementById("mother").value

let db=await fetch("rats.json")
db=await db.json()

let results=document.getElementById("results")

results.innerHTML=""

db.forEach(r=>{

if(father.includes(r.gene) || mother.includes(r.gene)){

results.innerHTML+=`

<div class="card">

<h3>${r.name}</h3>

<img src="${r.image}">

<p>${r.gene}</p>

</div>

`

}

})

}