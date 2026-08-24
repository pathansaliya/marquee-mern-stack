// function greet() {
//     return function () {
//         console.log("Hello, Saliya!");
//     };
// }

// const message = greet(); // Returns the inner function
// message();               // Calls the returned function

// //pure and impure function
// //pure
// function add(a, b) {
//     return a + b;
// }

// console.log(add(5, 3));
// console.log(add(5, 3));

// //impure
// let count = 10;

// function increase() {
//     count++;
//     return count;
// }

// console.log(increase());
// console.log(increase());

//factory function

function hello(){
    console.log("hy");
    onwaiting()
}
function exe(own){
    console.log("Exe function");
    own()
}
exe(hello)

function greeting(){
    console.log("Hello")
    
}
function ref(greet){
    console.log("hi saliya");
    greet()
}
ref(greeting())

let x=Number.reduce((sum,num)=>{
    return sum+num
},0)
const greeting=()=>{
    console.log("hello")
}
const second=(callback)=>{
    console.log("Second is running")
    callback()
}
second(greeting)









function outer() {
    console.log("Outer function executed");

    function inner() {
        console.log("Inner function executed");
    }

    return inner; // Returning the function itself
}

const result = outer();

console.log(result); // Shows the function definition

result(); // Calling the returned function