alert("Hello Abdul hadi");
var message = "Hello, this is a string variable!";
alert(message);
var num1 = 10;
var num2 = 5;
var sum = num1 + num2;
alert("The sum is: " + sum);
// Legal variable names
var userName;
var $price;
var _value;

// Illegal variable names (example - don’t use these)
// var 123name;
// var user name;
// var @price;
var a = 10;
var b = 5;
var sum = a + b;
var diff = a - b;
var prod = a * b;
var div = a / b;

console.log("Sum: " + sum);
console.log("Difference: " + diff);
console.log("Product: " + prod);
console.log("Division: " + div);
var a = 5;
a++;
console.log("After increment: " + a);
a--;
console.log("After decrement: " + a);
var firstName = "A.Hadi";
var lastName = "Furqan";
var fullName = firstName + " " + lastName;
alert("My name is " + fullName);
var userName = prompt("What is your name?");
alert("Hello, " + userName + "!");
var age = prompt("Enter your age:");
if (age >= 14) {
  alert("You are an adult.");
}
var num1 = 10;
var num2 = 20;

if (num1 < num2) {
  console.log("num1 is less than num2");
}
var marks = prompt("Enter your marks:");

if (marks >= 80) {
  alert("Grade: A");
} else if (marks >= 60) {
  alert("Grade: B");
} else {
  alert("Grade: C");
}
var num1 = +prompt("Enter first number:");
var num2 = +prompt("Enter second number:");
var operator = prompt("Enter operator (+, -, *, /):");

var result;
if (operator === "+") {
  result = num1 + num2;
} else if (operator === "-") {
  result = num1 - num2;
} else if (operator === "*") {
  result = num1 * num2;
} else if (operator === "/") {
  result = num1 / num2;
} else {
  result = "Invalid operator";
}

alert("Result: " + result);
var num1 = 50;
var num2 = 20;
var result = num1 - num2;
alert("The result is: " + result);
