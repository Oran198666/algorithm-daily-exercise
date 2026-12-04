// ===================== RECURSION DAY 5 =====================
// The skeleton almost every answer follows:
//
// function f(input) {
//   if (/* nothing left? */) return /* simple answer */;
//   return /* first piece */ /* + or * */ f(/* the rest */);
// }
//
// "The rest" of a list:   arr.slice(1)
// "The rest" of a word:   str.slice(1)
// "One smaller" number:   n - 1


// ---------- FILL IN THE BLANKS ----------

// 1. Add the numbers from 1 to n.
//    sumTo(4) gives 10   (4 + 3 + 2 + 1)
function sumTo(n) {
  if (n === 0) return 0;
  return n + sumTo(n-1);
}
console.log("recurse 1.1")
console.log(sumTo(4));

// 2. Print from n down to 1.
//    countDown(3) prints 3 2 1
function countDown(n) {
  if (n === 0) return;
  console.log(n);
  countDown(n-1);
}
console.log("recurse 1.2")
countDown(4)

// 3. Count the items in a list.
//    countItems([4, 5, 6]) gives 3
function countItems(arr) {
  if (arr.length === 0) return 0;
  return 1 + countItems(arr.slice(1));   // tip: each item counts as 1
}
console.log("recurse 1.3")
console.log(countItems([4, 5, 6]));

// // 4. Add up a list.
// //    sumList([2, 4, 6]) gives 12   (2 + 4 + 6)
function sumList(arr) {
  if (arr.length === 0) return 0;
  return arr[0] + sumList(arr.slice(1));
}
console.log("recurse 1.4")
console.log(sumList([2, 4, 6]));

// // 5. Count the letter "b" in a word.
// //    countB("bubble") gives 3
function countB(str) {
  if (str === "") return 0;
  const first = (str[0] === "b") ? 1 : 0;
  return first + countB(str.slice(1));
}
console.log("recurse 1.5")
console.log(countB("bubble"));

// ---------- WRITE IT YOURSELF ----------

// 6. Multiply every number in a list by 3.
//    tripleEach([1, 2]) gives [3, 6]
//    Tip: same shape as doubleEach from yesterday.
function tripleEach(arr){
    if(arr.length===0) return [];
    return [arr[0] *3, ...tripleEach(arr.slice(1))] 
}
console.log("recurse 1.6");
console.log(tripleEach([1, 2]));

// 7. Count the zeros in a list.
//    countZeros([0, 1, 0, 0]) gives 3
//    Tip: same shape as countB (question 5).
function countZeros(arr){
  if(arr.length===0) return 0;
  const zero = (arr[0]===0) ? 1 : 0;
  return zero + countZeros(arr.slice(1))
}
console.log("recurse 1.7")
console.log(countZeros([0, 1, 0, 0]));

// 8. Add up only the even numbers in a list.
//    sumEvens([1, 2, 3, 4]) gives 6   (2 + 4)
//    Tip: if the first is even, add it. If not, add 0.
function sumEvens(arr){
  if(arr.length===0) return 0;
  const even = (arr[0]%2===0) ? arr[0] : 0;
  return even + sumEvens(arr.slice(1)) ;
}
console.log("recurse 1.8")
console.log(sumEvens([1, 2, 3, 4]));

// 9. Check if a list has a zero.
//    hasZero([3, 0, 5]) gives true
//    hasZero([3, 5]) gives false
//    Tip: first is 0? return true. Empty list? return false. Otherwise check the rest.
function hasZero(arr){
  if(arr.length===0) return false;
  if(arr[0]===0) return true;
  return hasZero(arr.slice(1));

}
console.log("recurse 1.9")
console.log(hasZero([3, 0, 5]));
console.log(hasZero([3, 5]));

// ---------- ONE MID ----------

// 10. Find the biggest number in a list. No Math.max.
//     maxInList([3, 9, 2]) gives 9
//     Tip: one item left? That's the biggest.
//     Otherwise: find the biggest of the rest, then compare it with the first.
function maxInList(arr){
  if(arr.length===1) return 1;
  let max = maxInList(arr.slice(1));
  return max > arr[0] ? max : arr[0];
}
console.log("recurse 1.10")
console.log(maxInList([3, 9, 2]));