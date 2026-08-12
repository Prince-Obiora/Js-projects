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



function getDiscountPrice(price, discountRate) {
    return price - (price * discountRate);
}

function handleOrder(callback, price, discountRate, itemName) {
    const totalAmount = callback(price, discountRate, itemName);

    console.log("Black friday sales");
    console.log(`Discount amount: ${totalAmount}`);
    console.log(`Item: ${itemName}`);
}

handleOrder(getDiscountPrice, 350000, 0.3, "55 inch TV");

//Why we need callback functions?
//Flexibility
//They can be used to handle asynchronours waiting
//They play key role in event handling

function sumTwoNumbers(num1, num2){
    return num1 + num2;
    }

function subtractTwoNumbers(num1, num2){
    return num1 - num2;
}

    function getResult (cb, num1, num2){
        const result = cb(num1, num2);
        console.log(result);
    }

    getResult (sumTwoNumbers, 50, 79);
    getResult (subtractTwoNumbers, 50, 79);

    function getName (name1, name2) {
        console.log (name1 + name2);
    }

    function displayGetName (cb, name1, name2) {
        cb(name1, name2);
    }
    
    displayGetName(getName, "John", "Doe");