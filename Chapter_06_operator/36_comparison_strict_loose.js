// comparing == and === operators

console.log(10 == "10"); // true, because the string "10" is converted to a number before comparison
console.log(10 === "10"); // false, because the types are different (number vs string)

console.log(10 != "10"); // false, because the string "10" is converted to a number before comparison
console.log(10 !== "10"); // true, because the types are different (number vs string)

console.log(0 == "");
console.log(0 === ""); // false, because the types are different (number vs string)

console.log(true == 1); // true, because true is converted to 1 before comparison
console.log(true === 1); // false, because the types are different (boolean vs number)

console.log(false == 0); // true, because false is converted to 0 before comparison
console.log(false === 0); // false, because the types are different (boolean vs number)