function calculateTotal(p1, p2, p3, p4, p5) {

    let total = p1 + p2 + p3 + p4 + p5;

    return total;
}

function calculateFinalAmount(total) {

    if (total > 10000) {

        let discount = total * 10 / 100;

        let finalAmount = total - discount;

        return finalAmount;
    }
    else {

        return total;
    }
}

let total = calculateTotal(3000, 2500, 2000, 1500, 2000);

let finalAmount = calculateFinalAmount(total);

console.log("Total Price: Rs. " + total);

console.log("Final Amount: Rs. " + finalAmount);