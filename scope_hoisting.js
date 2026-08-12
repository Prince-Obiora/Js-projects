//Scope creates boundaries
// Types of scope: Global and local (function scope and block scope)
// Global scope: a variable declared outside of any function or block. It can be accessed from anywhere.
// eg. 
const myName = "Prince O";
console.log(myName);

// Function scope: when a variable is declared within a function
// eg. 
function doSomething() {
const occupation = "Software Engineer";
console.log(myName)
}
doSomething();

// Block scope: codes inside a curly brace
// eg.
if (true){
const message = "Hello";
console.log(message);
}

// var, let, const
// var is function scoped
// let and const are block scoped
// eg.

function double(){
const num = 10;
console.log(num * 2);
}

const myNum = 16;
if (myNum < 17) {
const res = "Low number";

console.log(res);
}


//HOISTING/////
console.log(username);
var username = "Maxwell";
console.log(userName);

///Hoisting with let and const
//let role
console.log(role);
console.log(skills);
let role = "DevOps";
const skills = ["DevOps", "Frontend"];

//Hoisting with function declaration
{
    sayHello()
        function sayHello() {
            console.log("Hello world..");
        }
    }

    //Hoisting with functin expressions and arrow functions

    {
        sayHello();
        const sayHello = function() {
            console.log("Hello world");
        }
    }
    sayHello();
    const sayHello = () => console.log("Hello world");