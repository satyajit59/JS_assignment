let N = parseInt(prompt("Enter N:"));
let K = parseInt(prompt("Enter K:"));
let resultX = -1;

for (let X = 0; X <= 100000; X++) {
    let num = N + X;
    if (num % K === 0) {
        let strNum = num.toString();
        let reversedStr = strNum.split('').reverse().join('');
        if (strNum === reversedStr) {
            resultX = X;
            break;
        }
    }
}
alert(resultX);
