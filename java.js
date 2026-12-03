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