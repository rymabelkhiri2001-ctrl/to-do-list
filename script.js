let btnAjouter = document.getElementById("btnAjouter");
let inputTache = document.getElementById("inputTache");
let listeTaches = document.getElementById("listeTaches");

btnAjouter.addEventListener("click", function(){
    let tache = inputTache.value ;
    let li = document.createElement("li") ;
    li.textContent = tache;
    let btnSupprimer = document.createElement("button");
    btnSupprimer.textContent = "Supprimer";

    btnSupprimer.addEventListener("click", function(){

    li.remove();
}
)
    li.appendChild(btnSupprimer);
    listeTaches.appendChild(li);
    inputTache.value = "";
    
})

