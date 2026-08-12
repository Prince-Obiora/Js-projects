//If statements

const userAge = 13;

if(userAge >= 18) {
    console.log("User can vote")
}

console.log ("User can not vote!")


//If else
const value = 19;
if (value % 2 === 0){
    console.log (`${value} is even`);
} else {
    console.log (`${value} is odd`)
}


//Else If 
const buttonType = "primary";

if (buttonType === "primary"){
    console.log ("Use the primary button")
} else if (buttonType === "outline"){
console.log("Use the outline button");
} else {
    console.log ("Use the normal button");
}


// 15-19 (Good score)
// 20 - 30 (Great score)
// 0 - 14 (Can do better) 

// const studentScore = 68;
// if (studentScore >30) {
//     console.log ("Above range!");
// } else if (studentScore >=20 && studentScore <= 30) {
//     console.log ("Great score");
// } else if (studentScore >=15 && studentScore <=19){
//     console.log ("Good score")
// } else {
//     console.log ("Can do better")
// }

for (let count =1; count<=12; count++) {
    console.log(`${count} * 12 = ${count * 12}`);
}

//Comparison with nullish coalescing (??)
// const productPrice = null;
// console.log(productPrice ?? "No product price is specified");

//Tenary operators
// const trafficColor = "green";
// const printTrafficAction = 
// trafficColor === "green" ? "Go" :
// trafficColor === "yello" ? "Get Ready" :
// trafficColor === "red" ? "Stop" : "Not a valid traffic colour";
// console.log(printTrafficAction);



// const num1 = 10;
// const num2 = 20;

// const sum = num1 + num2;
// const result = sum % 2 === 0 ? "Sum is even": "Sum is odd";

// console.log ("The total is: " + sum);
// console.log ("The result is: " +  result);

// const fruits = ["apple", "banana", "orange", "kiwi", "mango", "grapes", "pear", "watermelon"];

// for (let index = 0; index < fruits.length; index++) {
//     console.log (fruits[index]);
// }

// for (let index = fruits.length -1; index >= 0; index--) {
//     console.log (fruits[index]);
// }

// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// for (let index = 0; index < numbers.length; index++) {console.log (numbers[index]);}

// for (let i = 0; i<= 10; i++) {
//     console.log (i);
// }

// let count = 1;
// while (count <= 10) {
//     console.log (count);
//     count++;
// }

// let name = 1;
// while (name <= 5) {
//     console.log (name + ". Prince");
//     name++;}

//     let password = prompt("Enter your password");
//     console.log (password);
//     let attempts = 1;

//     while (password != "pass123" && attempts < 3) {
//         console.log (`Attempt ${attempts}`);
//         password = prompt("Enter your password");
//         attempts++;
//     }

//     if (password === "pass123") {
//         console.log ("Access granted");
//     } else {
//         console.log ("Too many attempts");
//     }

    /*do while loop
    ===== syntax =====
    do {
        // code to be executed
    } while (condition);
*/

// let password = "";
// do {
//     password = prompt("Enter your password");
//     console.log (password);
//     }
// while (password !== "travas20");


let num = 15;
do { 
    console.log (`Current num value is: ${num}`);
    num++;
} while (num <= 10);

//For of loop
const fruitsArray = ["banana", "apple", "kiwi", "mango", "grapes"];
for (let fruit of fruitsArray) {
    console.log (fruit);
}
console.log ("=====================");

const names = ["Prince", "John", "Mary", "Peter", "Paul"];
for (let name of names) {
    console.log (name);
}
console.log ("=====================");

const alphabetsArray = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"];
for (let alphabet of alphabetsArray) {
    console.log (alphabet);
}

//For in loop (Used for objects with key-value pairs)
const car = {
    make: "Toyota",
    model: "Hilux",
    year: 2020,
    color: "Black"
}
for (const key in car) {
    console.log (car[key]);}
