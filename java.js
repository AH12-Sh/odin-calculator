// basic functions for a simple calculator

const add = function(a, b) {
  return a + b
	};

const subtract = function(a, b) {
	return a - b
};

const divide = function(a, b) {
	return a / b
};


const multiply = function(a,b) {
  return a * b
};

// operate function - take two values and add the operator

const operate = function (a, operator, b) {
    
  if (operator === "-") {
    return subtract(a,b)
  }
    else if (operator === "+") {
      return add(a,b)
    }

    else if (operator === "*") {
      return multiply(a,b)
    }

    else if (operator === "/" ) {
      return divide(a,b)
    }
};




// function to update display

const display = document.querySelector(".display");

const displayUpdate = function(newText) {
  display.textContent = newText;
};




// event listener to listen for clicks and update display
const allButtons = document.querySelectorAll(".button");


// event listener for period button so can disable it
const period = document.getElementById("period");

 function periodButton() {
        
            document.getElementById("period")
                .disabled = "true";
        } 

// allButtons.forEach((button) => {                       this function works to update display with number, leaving it her ein case I forget again
//   button.addEventListener("click", () => {
//   let text = button.textContent; 
//   displayUpdate(text);

// });
// });
let valueOne = [];
let valueTwo = [];
let calculator = [];

allButtons.forEach((button) => {
  button.addEventListener("click", () => {  

    // to clear everything, at the top before the logic gets too complicated, overrides anything below neatly. 
      if ((["Clear"].includes(button.textContent))) {
          valueOne = [];
          valueTwo = [];
          calculator = [];
          displayUpdate(0);
        }

       // to get the first variable to be added together. 
       // adding the "-" sign at the beginning of the sum to make it a negative. 
      else if (valueOne.length === 0 && button.textContent === "-") {
          valueOne = "-"
          displayUpdate(valueOne)}
          // if initial input is an operator (not negative) then the sum is 0 "operator" Value two (so 0*2 etc)
          else if (valueOne.length === 0 &&
                (button.textContent === "*" || button.textContent === "+" || button.textContent === "/"))
                {
                valueOne = 0;
                calculator = calculator + button.textContent;
               displayUpdate(valueOne + calculator)}

                // if  operator has not yet been input, add values to value one, or add operator to calculator function
          else if (calculator.length === 0) 
              if (["*", "+", "/", "-"].includes(button.textContent)) {
                calculator =  calculator + button.textContent;
              displayUpdate(valueOne + calculator + valueTwo);}
              else if
                ((["."].includes(button.textContent))) {
                  period.disabled = true;
                  valueOne = valueOne + button.textContent;
                  displayUpdate(valueOne + calculator + valueTwo)}
              else if (["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", ].includes(button.textContent)) {
                  valueOne = valueOne + button.textContent;
                displayUpdate(valueOne + calculator + valueTwo)}

          // to get the second variable 
          else if (calculator.length > 0) {
              if (["."].includes(button.textContent)){
              valueTwo = valueTwo + button.textContent;
              period.disabled = true;
              displayUpdate(valueOne + calculator + valueTwo)};
              else if (["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].includes(button.textContent)) {
                valueTwo = valueTwo + button.textContent}};  
              
          // to perform the calculation if variables present in all three slots - valueOne, valueTwo, calculator... 
          else if ((["="].includes(button.textContent))) {
            period.disabled = false;
            displayUpdate(operate(Number(valueOne), calculator, Number(valueTwo)));
          }
          // to perform calculation if a second operator is inputted... 
          else if (calculator.length > 0 && ["*", "+", "/", "-"].includes(button.textContent)) {
            valueOne = operate(Number(valueOne), calculator, Number(valueTwo))
            valueTwo = [];
            calculator = button.textContent;
            displayUpdate(valueOne + calculator);
            }
          
      

            /// what doesn't work at the momnet - the period . works in value one but not value two? button, the clear button, the back button... 
  
    
    console.log(`valueOne at the end of the function is ${valueOne}`);
    console.log(`valueTwo at the end of the function is ${valueTwo}`);
      console.log(`calculator at the end of the function is ${calculator}`);
    console.log(`The sum is ${operate(Number(valueOne), calculator, Number(valueTwo))}`);   
});
});      

// else if (valueOne.length === 0 && ["*", "+", "/"].includes(button.textContent))

// const checkEmpty = function() {
//   if (valueOne === "") {
//     console.log("empty") }
//     // else {
//       console.log("There is something here.")
//     }

// if first value is -
  // logi for first value ? valueOne is empty? 
//  then if first value is...
  //    an operator 
  //  "-" goes on to the string and makes the initial value a negative
  //  +/*  - first value is 0 and and the operator goes in the operator box
  //  first value is a number goes into the 

// empty values to be updated by user 

// const calculator = function {

// } 