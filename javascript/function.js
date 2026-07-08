function greet() {
    return function () {
        console.log("Hello, Saliya!");
    };
}

const message = greet(); // Returns the inner function
message();               // Calls the returned function

//pure and impure function
//pure
function add(a, b) {
    return a + b;
}

console.log(add(5, 3));
console.log(add(5, 3));

//impure
let count = 10;

function increase() {
    count++;
    return count;
}

console.log(increase());
console.log(increase());

//factory function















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