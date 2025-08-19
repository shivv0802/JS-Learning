//Currying is a functional programming technique where a function with multiple arguments is transformed into a sequence of functions.
// Each function takes a single argument and returns another function that takes the next argument, until all arguments have been provided.

function currying(a) {
    return function(b) {
        return function(c) {
            return a + b + c;
        };
    };

}

//many ways to call currying function
//1st way
let result1 = currying(1)(2)(3); // Outputs: 6
console.log(result1); // Outputs: 6
//2nd way
let result2 = currying(1);
console.log(result2(2)(3)); // Outputs: 6
//3rd way
let a = currying(1);
let b = a(2);
let c = b(3);
console.log(c); // Outputs: 6
