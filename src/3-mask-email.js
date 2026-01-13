const maskEmail = (email) => {
    let stringIntoArray = email.split('');
    let removeEmptySting = stringIntoArray.filter((element) => element !== ' ')
    let indexOfEmail = removeEmptySting.indexOf("@");
    if (indexOfEmail <= 2) {
        return removeEmptySting.join('');
    } else if (indexOfEmail > 2) {
        removeEmptySting.splice(1, indexOfEmail - 1, '*', '*', '*')
        return removeEmptySting.join('')
    }

}
console.log(maskEmail("maya.rodriguez@example.com"));
// "m***@example.com"

console.log(maskEmail("  abc@example.com"));
// "a***@example.com"

console.log(maskEmail("j@example.com"));