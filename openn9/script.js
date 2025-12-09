const input = document.querySelector("input");

input.addEventListener("input", function (ok) {
  if (ok.data !== null) {
    console.log(ok.data);
  } else if (ok.inputType === "deleteContentBackward") {
    console.log("Content deleted");
  } else {
    console.log(ok.data.space(0, 1));
  }
});

let h1 = document.querySelector("h1"); 
window.addEventListener("keydown", function (event){
       
    if (event.key === " "){h1.textContent = "space";} 
else{
    h1.textContent = event.key;
 }
});
