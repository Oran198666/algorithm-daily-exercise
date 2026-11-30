// function sumTo(n){
//     if(n===0) return 0;

//     return n + sumTo(n-1);
// }

// console.log(sumTo(5));

// function factorial(n){
//     if(n<=1) return 1;

//     return n * factorial(n-1);
// }

// console.log(factorial(5));

// function fib(n){
//     return (n<=1) ? n : fib(n-2)+fib(n-1);
// }
// console.log(fib(9));

// const reduce = (fn, acc, [cur, ...rest]) =>
//   cur === undefined ? acc : reduce(fn, fn(acc, cur), rest);
// console.log(reduce((a, b) => a + b, 0, [1, 2, 3, 4, 5, 6, 7, 8, 9]));
// 45

// ===================== RECURSION DAY 2 =====================
// Recap — before writing, answer:
// 1. When do I stop?
// 2. How do I make it smaller?
// 3. What do I do with the first piece?


// ---------- FILL IN THE BLANKS ----------

// 1. Print 1 up to n.
//    printUp(3) prints 1 2 3
function printUp(n) {
  if (n === 0) return;
  printUp(n-1);
  console.log(n);
}
printUp(5);


// 2. Add up a list.
//    sumList([2, 4, 6]) gives 12
function sumList(arr) {
  if (arr.length === 0) return 0;
  return arr[0] + sumList(arr.slice(1));
}
console.log(sumList([2, 4, 6]));

// 3. Count the letter "a".
//    countA("banana") gives 3
function countA(str) {
  if (str === "") return 0;
  const first = (str[0] === "a") ? 1:0;
  return first + countA(str.slice(1));
}
console.log(countA("banana"))

// ---------- WRITE IT YOURSELF ----------

// 4. Print n, then every second number down, until you pass 0.
//    countDownBy2(7) prints 7 5 3 1
function countDownBy2(n){
    if(n<=0) return;
    console.log(n);
    countDownBy2(n-2);
}
countDownBy2(8)

// 5. Make a string of one character repeated n times.
//    repeatChar("*", 4) gives "****"
function repeatChar(char, n){
    if(n<=0) return "";
    return char + repeatChar(char, n-1)
}
console.log(repeatChar("* ",4));

// 6. For every number from 1 to n, multiply it by itself. Add up the results.
//    sumOfSquares(3) gives 14   (1×1 + 2×2 + 3×3 = 1 + 4 + 9)
function sumOfSquares(n){
    if (n === 0) return 0;
    return (n*n) +sumOfSquares(n-1)
}
console.log(sumOfSquares(3))

// 7. Count the positive numbers in a list.
//    countPositive([3, -1, 4, -5]) gives 2
function countPositive(arr){
    if(arr.length === 0) return 0;
    const positive = (arr[0]>0) ? 1:0;
    return positive + countPositive(arr.slice(1))
}
console.log(countPositive([3, -1, 4, -5]));
// 8. Add 1 to every number in a list.
//    addOne([1, 2, 3]) gives [2, 3, 4]
function addOne(arr){
    if(arr.length === 0) return [];
    return [arr[0] + 1, ...addOne(arr.slice(1))];
}
console.log(addOne([1, 2, 3]))

// 9. Check if a string has the letter "x".
//    hasX("abxc") gives true
//    hasX("abc") gives false
function hasX(str){
    if(str.length ===0) return false;
    if(str[0]==="x") return true;
    return hasX(str.slice(1));

}
console.log(hasX("abc"))
console.log(hasX("box"));
// ---------- HARDER ----------

// 10. Reverse a string.
//     reverseString("abc") gives "cba"
//     Hint: the last letter goes first. Or: reverse the rest, then put the first letter at the end.

function reverseString(str){
    if(str.length === 0) return "";

    return reverseString(str.slice(1))+str[0];
}
console.log(reverseString("abc"));