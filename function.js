//Defining a function
function sayHello() {
    console.log ("Hello World");
}
//Calling the function
sayHello();

/*
- Function declaration
- Anonymous
- Arrow function */

function doThis () {
    let age = 23;
    if (age == 23) {
        console.log ("Age is 23");
    } else {
        console.log ("Age is not 23");
    }
} doThis();

//Hoisting
//This is a case where functions are hoisted to the top of the code. This means that you can call a function before it is defined in the code. eg. doThis() can be called before the actual function is declared and it will still work. This is because the function is hoisted to the top of the code during compilation. However, this is not the case for variables. If you try to access a variable before it is declared, you will get an error.

function getEvenNumbers() {
let evenNumbers = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20];
for (let number of evenNumbers) {
    console.log (number);
};};

getEvenNumbers();


//Functions with return keywords
function returnString() {
    return "My A-string";
} 
const fnResult = returnString();
//const fnResult = "my A-string"; 
console.log (fnResult);

//another example
function addTwoNumbers(){
    const num1 = 5;
    const num2 = 10;
    return num1 + num2;
    //the return keyword helps a function to return a value so that the user can use it in other parts of the code. Without the return keyword, the function will not return any value and the user will not be able to use it in other parts of the code.
}
function displayResult() {
    const result = addTwoNumbers();
    console.log ("The result is: " + result);
}
displayResult();

//another example
function doExponent(){
    const base = 9;
    const power = 2;
    return Math.pow(base, power);
}
const displayExponentResult = `The result of the exponent is: ${doExponent()}`
console.log (displayExponentResult);

//Functions with parameters
function sumTwoNumbers(num1, num2) {
    return num1 + num2;
}
console.log (sumTwoNumbers(5, 10));

//another example
function calculateAreaOfRectangle(length, width) {
    return length * width;
}
console.log ("The area is of the rectangle: " + calculateAreaOfRectangle(5, 10));

//another example
// function calculateTotal (x, y, z) {
//     return x + y + z;
// } calculateTotal (1500, 4000, 7000);

// if (calculateTotal > 10000) {
//     console.log ("Eligible for Free Delivery")
// } else (console.log ("Delivery Fee Applies"));

//A better approach
function calculateTotal (item1, item2, item3){
    const total = item1 + item2 + item3;
    console.log("Total price: N" + total);

    const deliveryStatus = total >= 10000
    ? "Eligible for Free Delivery"
    : "Delivery Fee Applies";

    console.log(deliveryStatus);
}
calculateTotal (3000,4000,1000);

// function calculateKelvinTemp(tempInDegree) {
//     return 273 + tempInDegree;
// }
// const tempInKelvin = calculateKelvinTemp (23);
// console.log (`${tempInKelvin}k`)

//Anonymous functions (functions with expressions)
const calcKelvinTemp = function(tempInCelsius) {
    console.log(273 + tempInCelsius)
};
calcKelvinTemp(35);

const subtractTwoNumbers = function(x, y) {
    console.log(x - y);
}
subtractTwoNumbers (78, 45);

const person = {
    name: "John Max",
    age: 22,
    getBirthYear: function(){
        return new Date().getFullYear() - this.age;
    }
}
console.log (person.getBirthYear());

const calcBmi = function(weight, height){
return weight / (height * height);
} 
console.log(`BMI is: ${calcBmi(65, 1.5)}`);
// console.log(`Weight is: ${weight}kg and height is: ${height}m.`);
// console.log(`BMI is: ${calcBmi}`);
// calcBmi(65, 1.5);


//Arrow functions
{
    const addTwoNumbers = () => {
    }
    const addTwoNumbersWithParams = (num1, num2) =>{
    }
}

//Implicit arrow functions
{
    const addTwoNumbers = (num1, num2) => num1 + num2;
    console.log(addTwoNumbers(10,9));

    const greetUser = (name) => console.log(`Hello ${name}`);
    greetUser("John");

    const sayHello = () => console.log ("Hello world");
    sayHello();

    const calcBMI = (weight, height) => weight / (height **2);
    console.log(calcBmi(75, 1.8));
}

const stringLength = ("Hello John");
console.log(stringLength.length);

//vs

const getStringLength = (string) => string.length;
console.log(getStringLength("Hello John"));

//Explicit arrow functions
/*
 Write a function called fizzbuzz that takes a number and prints:
 "Fizz" if divisible by 3
 "Buzz" if divisible by 5
 "Fizz" if divisible by both
 The number itself otherwise
   
*/

{
    const fizzBuzz = (number) => {
        if ((number % 3 === 0) && (number % 5 === 0)) {
            return "FizzBuzz";
        } else if (number % 3 === 0) {
            return "Fizz";
            } else if (number % 5 === 0) {
                return "Buzz";
            } else {
                return number;
            }
    }
    const fizzBuzzResult = fizzBuzz(38);
    console.log(fizzBuzzResult);
}

//Creare a function called rectanglePerimeter that takes length and width as parameters and prints the perimeter. Perimeter is = 2*(length + width)
{
    const rectanglePerimeter = (length, width) => (2 * (length + width));
    console.log ("Perimeter is: " + rectanglePerimeter(3,5));
}


///callBack functions
//Functions that are passed as arguements into other functions. It adds another layer of flexibility to the code. It allows the user to pass in a function as an arguement into another function and then call that function within the other function. This allows for more dynamic and flexible code.
{
    function sayHello() {
        console.log ("Hello World");
    }
    function greet(callback) {
        callback();
        console.log("Welcome to JS class");
    }
    greet(sayHello);
}

//Example of callback functions
function calculateTotal (price, taxRate) {
    return price + (price * taxRate);
}

function processOrder(callback, itemName, price) {
    const totalAmountPaid = callback(price, 0.1);

    console.log("Receipt of payment");
    console.log(`Item: ${itemName}`);
    console.log(`Total Amount Paid: ${totalAmountPaid}`);
    }

    processOrder(calculateTotal, "Laptop", 150000);