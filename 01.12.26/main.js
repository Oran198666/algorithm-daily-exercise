// ===================== RECURSION DAY 3 =====================
// Before writing, answer:
// 1. When do I stop?
// 2. How do I make it smaller?
// 3. What do I do with the first piece?

// ---------- FILL IN THE BLANKS ----------

// 1. Print from n down to 1.
//    printDown(3) prints 3 2 1
function printDown(n) {
  if (n === 0) return;
  console.log(n);
  printDown(n-1);
}
console.log("recurse 1.1")
printDown(5);

// 2. Multiply all the numbers in a list.
//    productList([2, 3, 4]) gives 24   (2 × 3 × 4)
function productList(arr) {
  if (arr.length === 0) return 1;
  return arr[0] * productList(arr.slice(1));
}
console.log("recurse 1.2")
console.log(productList([2, 3, 4]))

// // 3. Count how many 7s are in a list.
// //    countSevens([7, 1, 7, 3]) gives 2
function countSevens(arr) {
  if (arr.length === 0) return 0;
  const first = (arr[0] === 7) ? 1 : 0;
  return first + countSevens(arr.slice(1));
}
console.log("recurse 1.3")
console.log(countSevens([7, 1, 7, 3]))
// ---------- WRITE IT YOURSELF ----------

// 4. Add up all the numbers from a to b.
//    sumBetween(3, 5) gives 12   (3 + 4 + 5)
function sumBetween(a,b){
    if (a>b)  return 0;
    return a + sumBetween(a+1,b)
}
console.log("recurse 1.4")
console.log(sumBetween(3, 5))

// 5. Count the letters in a word, without using .length.
//    countLetters("hello") gives 5
//    Tip: each letter adds 1. Stop at the empty string "".
function countLetters(str){
    if(str.length===0) return 0;

    return 1 + countLetters(str.slice(1))
}
console.log("recurse 1.5")
console.log(countLetters("yalla"))
// 6. Make a list counting down from n to 1.
//    listDown(3) gives [3, 2, 1]
function listDown(n){
    if(n<=0) return [];
    return [n].concat(listDown(n-1))
}
console.log("recurse 1.6")
console.log(listDown(3))

// 7. Change every 0 in a list to 1. Keep the other numbers.
//    zerosToOne([1, 0, 2, 0]) gives [1, 1, 2, 1]
function zerosToOne(arr){
    if(arr.length===0) return [];
    const current = arr[0] === 0 ? 1 : arr[0];
    return [current].concat(zerosToOne(arr.slice(1)))
}
console.log("recurse 1.7")
console.log(zerosToOne([1, 0, 2, 0]))
// 8. Check if a number is in a list.
//    containsNumber([4, 8, 15], 8) gives true
//    containsNumber([4, 8, 15], 3) gives false
function containsNumber(arr,n){
    if(arr.length===0) return false;
    if( arr[0]===n) return true;
    return containsNumber(arr.slice(1),n)
}
console.log("recurse 1.8")
console.log(containsNumber([4, 8, 15], 8));
console.log(containsNumber([4, 8, 15], 3));

// 9. Count how many times you can cut a number in half until it reaches 1.
//    halvings(8) gives 3   (8 → 4 → 2 → 1, three cuts)
function halvings(n){
    if(n<=1) return 0;
    return 1 + halvings(n/2)
}
console.log("recurse 1.9")
console.log(halvings(9));
// ---------- HARDER ----------

// 10. Check if a word reads the same forwards and backwards.
//     isPalindrome("level") gives true
//     isPalindrome("hello") gives false
//     Hint: compare the first and last letters.
//     If they match, check the middle part: str.slice(1, -1)
//     Stop when 0 or 1 letters are left.
function palindrome(str) {
    if(str.length <=1) return true;
    if (str[0] !== str[str.length - 1]) return false;
    return palindrome(str.slice(1,-1))
}
console.log("RECURSION 1.10: ");
console.log(palindrome("madam"));
console.log(palindrome("hello"));