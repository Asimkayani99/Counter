document.getElementById("incrementbtn").addEventListener("click",incrementCounter);
document.getElementById("decrementbtn").addEventListener("click",decrementCounter);
document.getElementById("rest").addEventListener("click",resetCounter);
let counterdisplay=document.getElementById("display");
let countervalue=0;
function updatecounter(){
    counterdisplay.textContent=countervalue;
}
function incrementCounter(){
    countervalue++;
    updatecounter();
}
function decrementCounter(){
    countervalue--;
    updatecounter();
    if(countervalue===-10){
        alert("Warning")
    }
   
}
function resetCounter(){
    countervalue=0;
    updatecounter();
}