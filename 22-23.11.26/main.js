// ===================== DAY 7 =====================

// ---------- 1. ARRAY METHODS ----------
const books = [
  { title: "Dune", author: "Herbert", pages: 412, read: true },
  { title: "Emma", author: "Austen", pages: 474, read: false },
  { title: "Ubik", author: "Dick", pages: 202, read: true },
  { title: "Persuasion", author: "Austen", pages: 249, read: false }
];

// a. Get the titles of the books you have read.
//    Expected: ["Dune", "Ubik"]
function readBooks(books) {
  return books.filter(b => b.read === true).map(b => b.title);
}
console.log("ARRAY METHODS: 1.1");
console.log(readBooks(books));

// b. Add up the pages of all the books.
//    Expected: 1337
function totalPages(books) {
  return books.reduce((sum, b) => sum + b.pages, 0);
}
console.log("ARRAY METHODS: 1.2");
console.log(totalPages(books));

// c. Find the first book written by Austen.
//    Expected: the Emma object
function firstBookOfAusten(books) {
  return books.find(b => b.author === "Austen");
}
console.log("ARRAY METHODS: 1.3");
console.log(firstBookOfAusten(books));

// d. Check if any book has more than 450 pages.
//    Expected: true

function more450Pages(books) {
  return books.some(b => b.pages > 450);
}
console.log("ARRAY METHODS: 1.4");
console.log(more450Pages(books));

// e. Get the titles sorted by pages, from fewest to most.
//    Expected: ["Ubik", "Persuasion", "Dune", "Emma"]
function mostPagesDescending(books) {
  return [...books].sort((a, b) => a.pages - b.pages).map(b => b.title)
}
console.log("ARRAY METHODS: 1.5");
console.log(mostPagesDescending(books));

// ---------- 2. STRINGS ----------

// a. Reverse a string. You can use split, reverse and join.
//    reverseString("hello") gives "olleh"
function reverseStr(str) {
  return str.split("").reverse().join("");
}
console.log("STRINGS: 1.1");
console.log(reverseStr("yalllaa"));

// b. Get the first letter of every word, in capitals.
//    initials("john ronald reuel tolkien") gives "JRRT"
function capitalizeFirstWords(str) {
  return str.split(" ").map(word => word[0].toUpperCase() + word.slice(1)).join(" ");
}
console.log("STRINGS: 1.2");
console.log(capitalizeFirstWords("john ronald reuel tolkien"));

// ---------- 3. FIBONACCI ----------

// a. Write fib(n) with a loop. It gives the number at position n.
//    Positions start at 0: 0, 1, 1, 2, 3, 5, 8, 13, 21
//    fib(8) gives 21
function fib(n) {
  if (n < 0) return null;

  let a = 0, b = 1;
  for (let i = 0; i < n; i++) {
    [a, b] = [b, a + b]
  }
  return a;
}
console.log("FIBONACCI: 1.1");
console.log(fib(8));

// b. Add up the first n Fibonacci numbers.
//    sumFirstFib(6) gives 12   (0 + 1 + 1 + 2 + 3 + 5)
function sumFibN(n) {
  if (n < 0) return null;

  const fibSum = [];
  let a = 0, b = 1;

  while (a < n) {
    fibSum.push(a);
    let next = a + b;
    a = b;
    b = next;
  }
  return fibSum.reduce((sum, current) => sum + current, 0);
}
console.log("FIBONACCI: 1.2");
console.log(sumFibN(6));

// ---------- 4. HASH MAP / COUNTING ----------

// a. Count how many times each word appears.
//    wordCount("red blue red green blue red")
//    gives { red: 3, blue: 2, green: 1 }
function countWords(str) {
  const countRepeatingWords = {};

  for (let word of str.split(" ")) {
    if (countRepeatingWords[word]) {
      countRepeatingWords[word]++;
    } else {
      countRepeatingWords[word] = 1;
    }
  }
  return countRepeatingWords;
}
console.log("HASH MAP 4.1: ");
console.log(countWords("red blue red green blue red"));

// b. Check if a list has any number that appears twice. Use an object.
//    hasDuplicates([1, 2, 3, 2]) gives true
//    hasDuplicates([1, 2, 3]) gives false
function numberAppearance(list) {

  const numbers = {};

  for (let i = 0; i < list.length; i++) {
    if (numbers[list[i]]) {
      return true;
    } else {
      numbers[list[i]] = 1;
    }
  }
  return false;
}
console.log("HASH MAP 4.1: ");
console.log(numberAppearance([1, 2, 3, 2]));

// ---------- 5. RECURSION ----------
// a. Add up all the odd numbers from 1 to n.
//    sumOdds(7) gives 16   (1 + 3 + 5 + 7)
//    You can assume n is odd.
function sumOdds(n) {
  if (n <= 0) return 0;

  if (n % 2 === 0) return sumOdds(n - 1);

  return n + sumOdds(n - 2);
}
console.log("RECURSION 5.1: ");
console.log(sumOdds(7));

// b. Join the words of a list with a dash between them.
//    joinWithDash(["a", "b", "c"]) gives "a-b-c"
//    Don't use join.
function joinWithDash(arr) {
  if (arr.length === 0) return "";

  let result = arr[0];
  for (let i = 1; i < arr.length; i++) {
    result += " - " + arr[i]
  }
  return result;
}
console.log("RECURSION 5.2: ");
console.log(joinWithDash(["a", "b", "c"]));

// ---------- 6. STACK ----------

// a. Reverse a string using a stack.
//    Step 1: push every letter into an array.
//    Step 2: pop letters out one by one and add them to the result.
//    reverseWithStack("abc") gives "cba"
function reverseWithStack(str) {
  const stack = [];

  for (const char of str) {
    stack.push(char);
  }
  let result = "";
  while (stack.length > 0) {
    result += stack.pop()
  }
  return result;
}

console.log("RECURSION 6.1: ");
console.log(reverseWithStack("abc"));

// ---------- 7. TWO POINTERS ----------
// a. Check if a word is a palindrome (it reads the same in both directions).
//    Put one pointer at the start and one at the end.
//    Compare the two letters, then move both pointers toward the middle.
//    If two letters are ever different, it's not a palindrome.
//    isPalindrome("level") gives true
//    isPalindrome("hello") gives false
function isPalindrome(str) {
  let left = 0;
  let right = str.length - 1;
  while (left < right) {
    if (str[left] !== str[right]) {
      return false
    }
    left++;
    right--;
  }
  return true
}

console.log("RECURSION 7.1: ");
console.log(isPalindrome("level"));
console.log(isPalindrome("hello"));
// ---------- 8. BINARY SEARCH ----------
// a. Check if a number is in a list that is sorted from smallest to biggest.
//    Give true or false.
//    Step 1: look at the middle number.
//    Step 2: if it's the number you want, you're done.
//    Step 3: if your number is smaller, keep only the left half.
//            If it's bigger, keep only the right half.
//    Step 4: repeat until you find it, or until nothing is left.
//    containsSorted([2, 4, 6, 8, 10], 8) gives true
//    containsSorted([2, 4, 6, 8, 10], 5) gives false
function containsSorted(arr, target) {
  let left = 0
  let right = arr.length -1;

  while (left <= right){
    const sum = arr[left] + arr[right]

    if(sum === target){
      return true;
    }
    if(target<sum){
      left++;
    }else{
      right--;
    }
  }
  return false;
}
console.log("BINARY SEARCH 8.1: ");
console.log(containsSorted([2, 4, 6, 8, 10], 8));
console.log(containsSorted([2, 4, 6, 8, 10], 5));
// ---------- 9. JS CONCEPTS — guess first, then run ----------

// Here is the entire list of falsy values in JavaScript:

// false
// 0, -0, and 0n (BigInt zero)
// "" (an empty string)
// null
// undefined
// NaN (Not-a-Number)

// a. What happens here?
//    console.log(y);
//    let y = 5;
//     ReferenceError

// b. Which of these count as false in an if?
//    0, "0", "", [], null, "false"
if ([] && "hello") {
  console.log("Truthy!");
} else {
  console.log("Falsy!");
}


// c. What prints each time?
//    const a = { n: 1 };
//    const b = a;
//    b.n = 2;
//    console.log(a.n);
// First console.log: 2
//    const c = { ...a };
//    c.n = 3;
//    console.log(a.n);
// second console.log: 2

// ---------- 10. COMPLEXITY ----------

// a. Your hasDuplicates (part 4b).
//O(n)
// b. Your isPalindrome with two pointers (part 7a).
//O(n)
// c. Sorting the books by pages (part 1e).
//O(n log n)