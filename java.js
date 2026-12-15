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

// operate function - take two values and add the operator, fixed to two decimal places. 

const operate = function (a, operator, b) {
    
  if (operator === "-") {
    return subtract(a,b).toFixed(2)
  }
    else if (operator === "+") {
      return add(a,b).toFixed(2)
    }

    else if (operator === "*") {
      return multiply(a,b).toFixed(2)
    }

    else if (operator === "/") {
        const numA = Number(a);
         const numB = Number(b);

        if (numB === 0) {
        return numA === 0 ? "NaN" : numA < 0 ? "-Infinity" : "Infinity";
  }

  return divide(numA, numB).toFixed(2);
}
};


// function to update display

const display = document.querySelector(".display");

const displayUpdate = function(newText) {
  display.textContent = newText;
};

//function to delete last character in a string, used to go back
const deleteLast = function(string) {
   let newString = string.slice(0, -1);
    return newString;
}



// event listener to listen for clicks and update display
const allButtons = document.querySelectorAll(".button");
const backSpace = document.getElementById("back");


let valueOne = [];
let valueTwo = [];
let calculator = [];
let solution = [];


// used gemini to help write this very last bit for keyboard support. Creates a map of keys and fires off a 'click' so the main function registers it as a mouse click.  

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;

  const keyMap = {
    0: "0", 1: "1", 2: "2", 3: "3", 4: "4",
    5: "5", 6: "6", 7: "7", 8: "8", 9: "9",
    ".": ".",
    "+": "+",
    "-": "-",
    "*": "*",
    "/": "/",
    Enter: "=",
    "=": "=",
    Backspace: "←", 
    Escape: "Clear", };

  const targetText = keyMap[event.key];
  if (!targetText) return;

  const matchingButton = Array.from(allButtons).find(
    (button) => button.textContent.trim() === targetText
  );

  if (matchingButton) {
    event.preventDefault();
    matchingButton.click();
  }
});

allButtons.forEach((button) => {
  button.addEventListener("click", () => {  

    // to clear everything, at the top before the logic gets too complicated, overrides anything below neatly. 
      if ((["Clear"].includes(button.textContent))) {
          valueOne = [];
          valueTwo = [];
          calculator = [];
          solution = [];
          period.disabled = false;
          displayUpdate(0);
        }

        // to delete last value
          else if (button.id === "back") {
                      if (valueTwo.length > 0) {
                        valueTwo = deleteLast(valueTwo);
                        displayUpdate(valueOne + calculator + valueTwo);
                      } else if (calculator.length > 0) {
                        calculator = "";
                        displayUpdate(valueOne + calculator);
                      } else if (valueOne.length > 0) {
                        valueOne = deleteLast(valueOne);
                        displayUpdate(valueOne);
                      }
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
            else if (calculator.length === 0) {
              if (["*", "+", "/", "-"].includes(button.textContent)) {
                calculator =  calculator + button.textContent;
              displayUpdate(valueOne + calculator + valueTwo);
              period.disabled = false;}
              else if
                ((["."].includes(button.textContent))) {
                  period.disabled = true;
                  valueOne = valueOne + button.textContent;
                  displayUpdate(valueOne + calculator + valueTwo)}
              else if (solution.length === 0 && (["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", ].includes(button.textContent))) {
                  valueOne = valueOne + button.textContent;
                displayUpdate(valueOne + calculator + valueTwo)}}

          // to get the second variable 
         else if (calculator.length > 0) {
          if (["."].includes(button.textContent)) {
            period.disabled = true;
            valueTwo = valueTwo + button.textContent;
            displayUpdate(valueOne + calculator + valueTwo)}
            else if ([".", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].includes(button.textContent)) {
                valueTwo = valueTwo + button.textContent
                 displayUpdate(valueOne + calculator + valueTwo)} 
              
          // to perform the calculation if variables present in all three slots - valueOne, valueTwo, calculator... 
          else if (["="].includes(button.textContent)) {
            period.disabled = true;
            solution = operate(Number(valueOne), calculator, Number(valueTwo));
            displayUpdate (solution);
            valueOne = operate(Number(valueOne), calculator, Number(valueTwo));
            valueTwo = [];
            calculator = [];
          }
          // to perform calculation if a second operator is inputted... 
          else if (calculator.length > 0 && ["*", "+", "/", "-"].includes(button.textContent)) {
            valueOne = operate(Number(valueOne), calculator, Number(valueTwo))
            valueTwo = [];
            calculator = button.textContent;
            period.disabled = false;
            displayUpdate(valueOne + calculator);
            }};
          
      });
});      


            /// finally the the back button... just need to stop it deleting display values when the sum is complete. 
  

    