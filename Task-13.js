function checkPalindrome(text) {

    let reverse = "";

    for (let i = text.length - 1; i >= 0; i--) {

        reverse = reverse + text[i];

    }

    if (text == reverse) {
        return "Palindrome";
    }
    else {
        return "Not Palindrome";
    }
}

let result = checkPalindrome("madam");

console.log(result);