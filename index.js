
const words = ["perro", "gato","perro","vaca"];

let inpWord="";
let correctContent = 0;
let incorrectCount= 0;

const inputShow = document.getElementById("input")
const messageInfo = document.getElementById("verificar")
const correctM  = document.getElementById("verificar")
const incorrectM = document.getElementById("verificar")

function showResult() {
      console.log("Hombre")
 const inp = words.value.trim().toLowerCase()
 if (inp === inpWord) {
    correctM.textContent = "Extito"
    correctContent++;
    correctContent.textContent = "";
    inpWord.textContent = "";

 } else {
     incorrectCount.textContent = "intentalo mas tarde"
    incorrectCount++;
    incorrectCount.textContent = "";
 }



}


document.getElementById("showResult").addEventListener("click",'#boton')

