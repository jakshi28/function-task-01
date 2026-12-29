function calculateBill(units) {

    let bill = 0;

    if (units <= 60) {
        bill = units * 10;
    }
    else if (units <= 120) {
        bill = (60 * 10) + ((units - 60) * 15);
    }
    else {
        bill = (60 * 10) + (60 * 15) + ((units - 120) * 20);
    }

    return bill;
}

let result = calculateBill(100);

console.log("Electricity Bill: Rs. " + result);