const greetUser = (name) => {
    console.log("Welcome, " + name);
}
greetUser("Emeka");

const subtract = (a,b) => a - b
console.log(subtract(10, 4))


///MATH HELPER
const percentageToDecimal = (percentage) => percentage / 100
console.log("The decimal is: " + percentageToDecimal(25));

const areaOfRectangle = (length, width) => length * width
console.log("Area of Rectangle is: " + areaOfRectangle(4, 9));
console.log("Area of Rectangle is: " + areaOfRectangle(10, 5));

const celsiusToFarenheit = (celsius) => (celsius * 1.8) + 32
console.log ("The Farenheit is: " + celsiusToFarenheit(35) + " °F");
console.log ("The Farenheit is: " + celsiusToFarenheit(100) + " °F");

const FarenheitToCelsius = (farenheit) => (farenheit - 32) / 1.8
console.log ("The Celsius is: " + FarenheitToCelsius(95) + " °C");
console.log ("The Celsius is: " + FarenheitToCelsius(212) + " °C");