// ===================== RECURSION DAY =====================
// For every question, first write the 3 answers as comments:
// 1. When do I stop?  2. How do I make it smaller?  3. What do I do with the first piece?


// ---------- LEVEL 1: FILL IN THE BLANKS ----------

// 1. Print n down to 1.
//    countDown(3) prints 3 2 1
function countDown(n) {
  if (n<0) return;
  console.log(n);
  countDown(n-1);
}
console.log("recurse 1.1")
console.log(countDown(5));

// 2. Add the numbers from 1 to n.
//    sumTo(4) gives 10
function sumTo(n) {
  if (n === 0) return 0;
  return n + sumTo(n-1);
}
console.log("recurse 1.2")
console.log(sumTo(4))

// ---------- LEVEL 2: NUMBERS ----------

// 3. Count the digits in a number.
//    countDigits(4821) gives 4
//    Hint: Math.floor(n / 10) removes the last digit.
function countDigits(n){
  if(n===0) return 0;
  return 1+ countDigits(Math.floor(n/10))
}
console.log("recurse 2.1")
console.log(countDigits(6329));

// 4. Calculate 2 to the power of n, using only multiplying.
//    powerOf2(5) gives 32   (2 * 2 * 2 * 2 * 2)
function powerOf2(n){
  if(n===0) return 1;
  return 2 * powerOf2(n-1)
}
console.log("recurse 2.2")
console.log(powerOf2(5));
// ---------- LEVEL 3: STRINGS ----------

// 5. Count the spaces in a string.
//    countSpaces("a b c") gives 2
function countSpaces(str){
  if(str.length===0) return 0;

  let space = (str[0]=== " ") ? 1 : 0;

  return space + countSpaces(str.slice(1))
}
console.log("recurse 3.1")
console.log(countSpaces("  a b c "));

// 6. Remove every "x" from a string.
//    removeX("axbxc") gives "abc"
function removeX(str){
  if(str.length === 0) return "";

  if(str[0]==="x"){
    return removeX(str.slice(1));
  }
  return str[0] + removeX(str.slice(1));
}
console.log("recurse 3.3")
console.log(countSpaces("  a b c "));


// ---------- LEVEL 4: LISTS ----------

// 7. Find the biggest number in a list. No Math.max.
//    maxInList([3, 9, 2, 7]) gives 9
function maxInList(arr){
  if(arr.length === 1) return 1;
  let max = maxInList(arr.slice(1));
  return max > arr[0] ? max : arr[0];
}
console.log("recurse 4.1")
console.log(maxInList([3, 9, 2, 7]));

// 8. Keep only the even numbers.
//    evensOnly([1, 2, 3, 4]) gives [2, 4]
function evensOnly(arr){
  if(arr.length === 0) return [];
  let evens = evensOnly(arr.slice(1));
  if(arr[0]%2===0){
    return [arr[0], ...evens]
  }else{
    return evens;
  }
}
console.log("recurse 4.2")
console.log(evensOnly([1, 2, 3, 4]));

// ---------- LEVEL 5: HARDER ----------

// 9. Check if a list is sorted from small to big.
//    isSorted([1, 2, 3]) gives true
//    isSorted([1, 3, 2]) gives false
//    Hint: compare the first two items, then check the rest.
function isSorted(arr) {
  if(arr.length <=1) return true;
  if(arr[0]> arr[1]) return false;

  return isSorted(arr.slice(1));
}
console.log("recurse 4.3");
console.log(isSorted([1, 2, 3]));
console.log(isSorted([1, 3, 2]));
// 10. Flatten a list that has lists inside it. No .flat().
//     flatten([1, [2, [3]], 4]) gives [1, 2, 3, 4]
//     Hint: Array.isArray(x) tells you if x is a list.
function flatten(arr){
  if(arr.length ===0) return [];

  let first = arr[0];
  let rest = arr.slice(1);

  if(Array.isArray(first)){
    return flatten(first).concat(flatten(rest));
  }else{
    return [first].concat(flatten(rest));
  }
}
console.log("recurse 4.4");
console.log(flatten([1, [2, [3]], 4]));