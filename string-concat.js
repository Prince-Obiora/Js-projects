//string interpolation
// let name = "John";
// let print = `Hello ${name}`
// console.log(print);

const firstName = "John";
const lastName = "Doe";
const intro = "I am a fast growing developer";
// const message = "I am " + firstName + " " + lastName + ". " + intro + ".";
const message = `I am ${firstName} ${lastName}. ${intro}.`;
console.log(message);

// const surName = "Obiora";
// const age = 26;
// message = `Welcome ${surName}, you are ${age} years old`;
// console.log(message);//

//Multi line literals
console.log(`
I am Prince.
What is yours?
    `)

console.log ("I am Blessing.\nNice to meet you.")


//Explicit conversion
// 1. Number
let userAge = 75;
console.log(typeof userAge);

userAge = Number(userAge);
console.log(typeof userAge);
console.log(Number("75"));

// 2. parseInt()
console.log("ParseInt()")
console.log(parseInt("45"));
console.log(parseInt("5.432"));

// 3. parseFloat()
console.log("ParseFloat()")
console.log(parseFloat("5.432"));

//String conversion
// 1. String()
console.log(String(true)); // "true"
console.log(String(42)); // "42"

// 2. toString()
console.log((13).toString()); // "13"
let isActive = true;
console.log(isActive.toString()); // "true"

//Boolean conversion
// 1. Boolean()
console.log ("Boolean()")
console.log(Boolean(1)); // true
console.log(Boolean(98 > 977)); //true

//2. Double NOT operator (!!)
console.log (!!"hello"); // true
console.log (!!0); // false

//Object conversion
// 1. Stringify()
const person = {
    firstName: "Jenny",
    lastName: "Nelly",
    age: 42,
    role: "Developer"
};

const personString = JSON. stringify(person);
console.log(typeof personString); 

// 2. parse()
console.log("Parse()")
const personObj = JSON.parse(personString);
console.log(typeof personObj);
console.log(personObj.role);