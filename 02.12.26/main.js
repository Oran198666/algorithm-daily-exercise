// ===================== RECURSION DAY 4 =====================
// Before writing, answer:
// 1. When do I stop?
// 2. How do I make it smaller?
// 3. What do I do with the first piece?


// ---------- FILL IN THE BLANKS ----------

// 1. Double every number in a list.
//    doubleEach([1, 2, 3]) gives [2, 4, 6]
function doubleEach(arr) {
  if (arr.length === 0) return [];   // tip: what's an empty list doubled?
  return [arr[0] * 2, ...doubleEach(arr.slice(1))];
}
console.log("recurse 1.1")
console.log(doubleEach([1, 2, 3]));


// 2. Count the spaces in a string.
//    countSpaces("a b c") gives 2
function countSpaces(str) {
  if (str === "") return 0;
  const first = (str[0] === " ") ? 1 : 0;
  return first + countSpaces(str.slice(1));
}
console.log("recurse 1.2")
console.log(countSpaces("a b c"));

// // 3. Multiply a number by itself exp times.
// //    power(3, 2) gives 9   (3 × 3)
// //    power(2, 4) gives 16  (2 × 2 × 2 × 2)
function power(base, exp) {
  if (exp === 0) return 1;          // tip: anything to the power 0 is 1
  return base * power(base, exp-1);
}
console.log("recurse 1.3")
console.log(power(2, 4));
console.log(power(3, 2));

// ---------- BASIC ----------

// 4. Print the even numbers from 2 up to n. n is always even.
//    printEvensUpTo(6) prints 2 4 6
function printEvensUpTo(n) {
    if (n < 2) return;

    printEvensUpTo(n - 2);
    console.log(n);
}

console.log("recurse 1.4");
printEvensUpTo(6);

// 5. Add x to every number in a list.
//    addToEach([1, 2, 3], 10) gives [11, 12, 13]
function addToEach(arr,x){
    if(arr.length ===0) return [];
    return [arr[0]+x, ...addToEach(arr.slice(1), x)];
}
console.log("recurse 1.5");
console.log(addToEach([1, 2, 3], 10));


// 6. Count the numbers in a list that are bigger than x.
//    countBigger([5, 1, 8, 3], 4) gives 2   (5 and 8)
function countBigger(arr, x){
  if(arr.length ===0) return 0;
  const bigger = arr[0]>x ? 1:0;
  return bigger + countBigger(arr.slice(1),x)
}
console.log("recurse 1.6");
console.log(countBigger([5, 1, 8, 3], 4));

// 7. Glue letters from a list into one word. Don't use join.
//    joinLetters(["c", "a", "t"]) gives "cat"
function joinLetters(arr){
  if(arr.length ===0) return "";
  return arr[0] +  joinLetters(arr.slice(1))
}
console.log("recurse 1.7");
console.log(joinLetters(["c", "a", "t"]));

// 8. Get the last item of a list.
//    lastItem([4, 7, 9]) gives 9
//    Tip: stop when only 1 item is left.
function lastItem(arr){
  if(arr.length ===1) return arr[0];
  return lastItem(arr.slice(1))
}
console.log("recurse 1.8");
console.log(lastItem([4, 7, 9]));

// 9. Remove every copy of a letter from a word.
//    removeChar("banana", "a") gives "bnn"
function removeChar(str,x){
  if(str.length === 0) return "";
  if(str[0]===x){
    return removeChar(str.slice(1),x);
  }
  return str[0] + removeChar(str.slice(1),x);
}
console.log("recurse 1.9");
console.log(removeChar("banana", "a"));
// ---------- MID ----------

// 10. Find the smallest number in a list. No Math.min.
//     minInList([5, 2, 8, 1, 9]) gives 1
//     Tip: compare the first number with the smallest of the rest.
function minInList(arr) {
    if (arr.length === 0) return undefined;
    if (arr.length === 1) return arr[0];

    const minOfRest = minInList(arr.slice(1));

    return arr[0] < minOfRest ? arr[0] : minOfRest;
}
console.log("recurse 1.10");
console.log(minInList([5, 2, 8, 1, 9]));

// 11. Reverse a list.
//     reverseList([1, 2, 3]) gives [3, 2, 1]
//     Tip: reverse the rest, then put the first item at the end.
function reverseList(arr){
  if(arr.length===0) return [];
  return [...reverseList(arr.slice(1)), arr[0]];
}
console.log("recurse 1.11");
console.log(reverseList([1, 2, 3]));
// 12. Check if a list is sorted from small to big.
//     isSorted([1, 2, 2, 5]) gives true
//     isSorted([3, 1, 2]) gives false
//     Tip: if the first is bigger than the second, return false.
//     Otherwise, check the rest. Stop when 0 or 1 items are left (that's sorted).

function isSorted(arr) {
    if (arr.length <= 1) return true;
    if (arr[0] > arr[1]) return false;
    return isSorted(arr.slice(1));
}

console.log("recurse 1.12");
console.log(isSorted([1, 2, 2, 5]));
console.log(isSorted([3, 1, 2]));