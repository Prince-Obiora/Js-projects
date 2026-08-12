//Primitive data types//Strings
const userName = "John Doe";
const sentence = "I am 26 years old.";
console.log(typeof sentence);

//Number
const number = 60;
console.log(typeof number);

//Boolean
const isLoggedIn = true;
console.log(typeof isLoggedIn);

//null
let person = null;
//usually used to pass a value that is expected to be an object but currently has no value

//undefined
let countVal;
console.log(countVal); //undefined

const amount = 87655567889965889996557n;

//Non-primitive data types
const user = {
    firstName: "John",
    lastName: "Peters"
}
user.firstName = "Andrew";
user.age = 30;

console.log(user);

//Arrays
const stringArray = ["John", 26, {name: "Maxwell"}, 6];
console.log(stringArray);

//Addition
const sumTwoNumbers = 3 + 5;
console.log(sumTwoNumbers);

//Multiplication
const salary = 100000;
const lateFee = 5000;
const numberOfLateness = 2;
const totalLatenessFee = lateFee * numberOfLateness;
console.log(totalLatenessFee);

//Subtraction
const netSalary = salary - totalLatenessFee;
console.log(netSalary); 

//Division
console.log(netSalary / 12);

//Modulus (Remainder)
console.log(11 % 2);

//Exponentiation
console.log(5 ** 2);

//Increment
let count = 0;
count++;
//count = count + 1
console.log(count);

//Decrement
count--;
// count = count - 1
console.log(count);


//Assignment Operators

//Addition assignment
let countValue = 10;
countValue += 15;
//countValue = countValue + 15
console.log(countValue);

//Subtraction assignment
countValue -= 16;
//countValue = countValue - 16
console.log(countValue); 

//Division assignment
countValue /= 3;
//countValue = countValue / 3
console.log(countValue);

//Multiplication assignment
countValue *= 2;
//countValue = countValue * 2
console.log(countValue);

//Modulus assignment
countValue %= 5;
//countValue = countValue % 5
console.log(countValue);    

//exponentiation assignment
countValue **= 2;
//countValue = countValue ** 2
console.log(countValue);


//Logical Operators

//Not operator
console.log(!false); //true

//1,2,33, " ", true, etc evaluates to true when converted to boolean
//null,undefined, "", 0, etc are falsy values
console.log(Boolean(null)); //false

let truthyValue = Boolean(5);
console.log(truthyValue);

//And operator (multiplication mode)
console.log(true && true); //true
console.log(true && false); //false
console.log(false && true); //false
console.log(false && false); //false

console.log((2*3) && (2+2)) //it returns the last truthy value which is 4. If there is a falsy value, it returns the falsy value instead of evaluating the rest of the expression.

//Or operator (addition mode)
console.log(true || true); //true
console.log(true || false); //true
console.log(false || true); //true
console.log(false || false); //false

console.log(null || (2+4));

let userAge = 17;

if (userAge === 17 || userAge >= 18) {
    console.log("User is 17 years and above");
}
//Nullish coalescing (??)
console.log(null ?? "Use this data when null");
console.log(underfined ?? "Use this data when undefined");


