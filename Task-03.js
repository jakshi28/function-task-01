function findLargest(a, b, c) {

    if (a >= b && a >= c) {
        return a;
    }
    else if (b >= a && b >= c) {
        return b;
    }
    else {
        return c;
    }
}

let result = findLargest(10, 25, 15);

console.log("Largest Number: " + result);