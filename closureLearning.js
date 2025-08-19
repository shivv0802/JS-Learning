//Closure : the inner func. have the access to outer func variables even after the outer function has finished executing.
// Closure is a powerful feature in JavaScript that allows functions to maintain access to their lexical scope even when the function is executed outside of that scope.
// This is often used to create private variables or functions, and to maintain state in asynchronous operations.
//Example of closure in JavaScript

function one(){
    let count = 1;
    function two(){
        count+=2;
        return count;
    }
    return two();
}

console.log(one())