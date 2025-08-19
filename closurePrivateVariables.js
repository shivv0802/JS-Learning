function outer(){
    let count = 1;
    return {
        increment: function() {
            count += 1;
        },
        getCount: function() {
            return count;
        }
    }
}

const counter = outer();
console.log(counter.getCount()); // Outputs: 1
counter.increment(); // Increments counts
console.log(counter.getCount()); // Outputs: 2