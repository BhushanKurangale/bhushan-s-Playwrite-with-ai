// Different types of naming conventions (cases)
// 1. camelCase (most common in JS for variables & functions)
let firstName = "John";
let lastName = "Doe";
function getUserData() {}
// 2. PascalCase (used for classes, constructors, React components)
class UserProfile {}
function CarModel() {}
const AppComponent = () => {};
// 3. snake_case (common in Python, databases, file names)
let user_email = "john@example.com";
let api_key = "abc123";
const MAX_RETRY_COUNT = 5;
// 4. UPPER_SNAKE_CASE (used for constants / environment variables)
const API_BASE_URL = "https://api.example.com";
const DB_PASSWORD = "secret";
const PI_VALUE = 3.14159;
// 5. kebab-case (used in CSS class names, HTML attributes, URLs)
// Not valid in JS identifiers — only in strings / CSS
let cssClass = "btn-primary";    // string
let htmlAttr = "data-user-id";   // string
// 6. Hungarian notation (prefix with type — outdated, rarely used now)
let strName = "John";    // str = string
let intCount = 42;       // int = integer
let arrItems = [1, 2, 3]; // arr = array
console.log({
  firstName,
  lastName,
  user_email,
  api_key,
  API_BASE_URL,
  PI_VALUE,
  cssClass,
  htmlAttr,
  strName,
  intCount,
  arrItems,
});