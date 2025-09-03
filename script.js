
const display = document.getElementById("display");

// input data
function appendToDisplay(input){
    display.value +=input;
}

// Clear Data
function clearDisplay(){
    display.value = "";
}
 
// Output The Result
function calculate(){
    try{
         display.value = eval(display.value);
    }
    catch(error){
        display.value = "Error";
    }
   
}