
var a = 10; // Globasl scope 

console.log(a); // Output: 10

function printHello(){
    console.log("Hello, World!");

    var a = 20; // Local scope
    console.log(a); // Output: 20

    if(true){
        var a = 30; // Still in the same function scope, so it will overwrite the previous 'a'
        console.log(a); // Output: 30
    }   
}
printHello();

console.log(a); // Output: 10 (Global 'a' is unaffected by the local 'a' in the function)   