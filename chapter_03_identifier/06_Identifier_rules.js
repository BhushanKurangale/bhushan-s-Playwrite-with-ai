// JavaScript Identifier Rules

// 1. Must start with a letter, underscore (_), or dollar sign ($)
let name = "John";
let _private = "hidden";
let $ = "dollar";
let $money = 100;

// 2. Cannot start with a digit
// let 1name = "invalid"; // SyntaxError

// 3. Case-sensitive
let myVar = 10;
let MyVar = 20;
console.log(myVar !== MyVar); // true

// 4. Cannot use reserved keywords
// let let = 5;    // SyntaxError
// let class = "x"; // SyntaxError
// let function = 1; // SyntaxError

// 5. Can contain letters, digits, underscores, dollar signs
let user_name = "Alice";
let userName2 = "Bob";
let valid$ = true;

// 6. Unicode letters are allowed
let ñoño = "funny";
let 名字 = "name in Chinese";

// 7. No spaces or hyphens allowed
// let my name = "bad";   // SyntaxError
// let my-name = "bad";   // SyntaxError

// 8. Conventions
let camelCase = "variables & functions";  // camelCase
let PascalCase = "classes";               // PascalCase
let UPPER_SNAKE = "constants";            // UPPER_SNAKE_CASE

// 9. Different naming case types

// camelCase (most common in JS for variables & functions)
let firstName = "John";
let lastName = "Doe";
function getUserData() {}

// PascalCase (used for classes, constructors, React components)
class UserProfile {}
function CarModel() {}
const AppComponent = () => {};

// snake_case (common in Python, databases, file names)
let user_email = "john@example.com";
let api_key = "abc123";

// UPPER_SNAKE_CASE (constants / environment variables)
const API_BASE_URL = "https://api.example.com";
const PI_VALUE = 3.14159;

// kebab-case (not valid in JS identifiers - used in CSS, HTML, URLs)
let cssClass = "btn-primary";
let htmlAttr = "data-user-id";

// Hungarian notation (prefix with type - outdated)
let strName = "John";
let intCount = 42;
let arrItems = [1, 2, 3];

console.log({ name, _private, $, $money, myVar, MyVar, user_name, userName2, valid$ });
console.log({ firstName, lastName, user_email, api_key, API_BASE_URL, PI_VALUE, cssClass, htmlAttr, strName, intCount, arrItems });
