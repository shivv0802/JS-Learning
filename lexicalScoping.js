//it define the scope of the variable and func from where it is defined not where it is called
//it first check its outer func then  goes towards global scope
let a = "outer";
function outer() {
    let a = "inner";
    function inner() {
        let c = "innermost";
        console.log(a); // access ineer bcoz it comes first.
        console.log(c); // Accessing innermost variable
    }
    inner();
}

outer(); // Calling the outer function to execute the inner function