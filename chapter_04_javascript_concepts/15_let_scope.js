let a = 10; //Global scope`
console.log(a);
//Definition of function
function printHello() {
    console.log("Hello, World!");
    let a = 20; //Local scope
    console.log(a);
    if (true) {
        let a = 30;
        console.log(a);
    }   
console.log("F ->" , a);
}       
console.log("G ->" , a);
printHello();