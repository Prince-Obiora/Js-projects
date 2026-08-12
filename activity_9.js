//1.	Converting a percentage to a decimal


const percentageToDecimal = (percentage) => percentage / 100
console.log("The decimal is: " + percentageToDecimal(25));

//2.	Calculating a rectangle's area
const areaOfRectangle = (length, width) => length * width
console.log("Area of Rectangle is: " + areaOfRectangle(4, 9));
console.log("Area of Rectangle is: " + areaOfRectangle(10, 5));

//3.	Converting Celsius to Fahrenheit
const celsiusToFarenheit = (celsius) => (celsius * 1.8) + 32
console.log ("The Farenheit is: " + celsiusToFarenheit(35) + " °F");
console.log ("The Farenheit is: " + celsiusToFarenheit(100) + " °F");


//Part 5: Extension Challenge
const FarenheitToCelsius = (farenheit) => (farenheit - 32) / 1.8
console.log ("The Celsius is: " + FarenheitToCelsius(95) + " °C");
console.log ("The Celsius is: " + FarenheitToCelsius(212) + " °C");

