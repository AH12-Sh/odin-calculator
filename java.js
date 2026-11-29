// basic functions for a simple calculator

const add = function(a, b) {
  return a + b
	};

const subtract = function(a, b) {
	return a - b
};

const sum =  function sumAll(items) {
  return items.reduce((sum, item) => sum + item, 0); 
}; 

const multiply = function mulitplyAll(items) {
  return items.reduce((multiplier, item) => multiplier * item); 
};

const power = function(a, b) {
  return a ** b	
};

const factorial = function(value) {
  let totalValue = 1;
  let multiplier = value; 

  while (multiplier > 0) {
     totalValue = totalValue * multiplier;
     multiplier--;  
  };
      return totalValue; 
};
