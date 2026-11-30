// ===================== DAY 10 (LIGHTER) =====================
// Easiest first in every section.

// ---------- 1. ARRAYS (harder) ----------
const orders = [
  { id: 1, customer: "Dana", items: ["pen", "book"], total: 60 },
  { id: 2, customer: "Avi", items: ["book"], total: 45 },
  { id: 3, customer: "Dana", items: ["bag", "pen", "pen"], total: 130 }
];

// a. How much did Dana spend in total?
//    Expected: 190
function danaSpent(orders) {
  return orders.filter(o => o.customer === "Dana").reduce((sum, o) => sum + o.total, 0)
}
console.log("ARRAYS 1.1");
console.log(danaSpent(orders))

// b. Get all the items in one list, without duplicates.
//    Expected: ["pen", "book", "bag"]
function listWithoutDuplicates(orders) {
  return [...new Set(orders.flatMap(o => o.items))]
}
console.log("ARRAYS 1.2: ");
console.log(listWithoutDuplicates(orders));
// c. Count how many times each item was ordered.
//    Expected: { pen: 3, book: 2, bag: 1 }
function eachItemOrdered(orders) {
  return orders
    .flatMap(o => o.items)
    .reduce((acc, item) => {
      acc[item] = (acc[item] || 0) + 1;
      return acc;
    }, {})
}
console.log("ARRAYS 1.3: ");
console.log(eachItemOrdered(orders));
// ---------- 2. STRINGS ----------

// a. Make the whole string capital letters.
//    shout("hi there") gives "HI THERE"
function shout(str) {
  return str.toUpperCase();
}
console.log("STRINGS 2.1: ");
console.log(shout("hello there"));

// b. Count the words.
//    wordCount("I like green tea") gives 4
function wordCount(str) {
  return str.split(" ").reduce((acc, word) => acc + 1, 0)
}
console.log("STRINGS 2.2: ");
console.log(wordCount("I like green tea"))

// c. Check if a word starts with a vowel (a, e, i, o, u).
//    startsWithVowel("apple") gives true
//    startsWithVowel("tree") gives false
function startsWithVowel(str) {
  const vowels = "aeiouAEIOU";
  return vowels.includes(str[0]) ? true : false;
}
console.log("STRINGS 2.3: ");
console.log(startsWithVowel("apple"))
console.log(startsWithVowel("tree"))
// d. Remove all the spaces.
//    removeSpaces("a b c") gives "abc"
function removeSpaces(str) {
  return str.replaceAll(" ", "")
}
console.log("STRINGS 2.3: ");
console.log(removeSpaces("a b c"))
// e. Find the longest word.
//    longestWord("I love programming") gives "programming"
function longestWord(sentence) {
  return sentence.split(" ").reduce((current, longest) =>
    current.length > longest.length ? current : longest);
}
console.log("STRINGS 2.4: ");
console.log(longestWord("I love programming"));

// ---------- 3. FIBONACCI ----------

// a. Make a list of the first n Fibonacci numbers.
//    fibFirst(5) gives [0, 1, 1, 2, 3]
function fibLimit(n) {
  if (n < 0) return [];

  const limit = [];
  let a = 0, b = 1;

  while (a < n) {
    limit.push(a);
    let next = a + b;
    a = b;
    b = next;
  }
  return limit;
}
console.log("FIBONACCI 3.1: ");
console.log(fibLimit(5));

// b. Add up all the Fibonacci numbers below a limit.
//    fibSumUnder(10) gives 20   (0 + 1 + 1 + 2 + 3 + 5 + 8)
function fibSumUnder(n) {
  if (n < 0) return null;

  const fibSum = [];
  let a = 0, b = 1;

  while (a < n) {
    fibSum.push(a);
    let next = a + b;
    a = b;
    b = next;
  }
  return fibSum.reduce((sum, current) => sum + current, 0)
}
console.log("FIBONACCI 3.2: ");
console.log(fibSumUnder(10));

// c. Check if a number is a Fibonacci number AND even.
//    isEvenFib(8) gives true
//    isEvenFib(5) gives false   (Fibonacci, but odd)
//    isEvenFib(6) gives false   (even, but not Fibonacci)
function isEvenFib(n) {
  if (n < 0) return null;
  if (n === 0) return true;

  let a = 0, b = 1;
  while (a <= n) {
    if (a === n) {
      return n % 2 === 0;
    }
    let next = a + b;
    a = b;
    b = next;
  }
  return false;
}
console.log("FIBONACCI 3.2: ");
console.log(isEvenFib(8))
// ---------- 4. HASH MAP ----------

// a. Count each number.
//    countNumbers([1, 2, 2, 3, 3, 3]) gives { 1: 1, 2: 2, 3: 3 }
function countNumbers(arr) {
  let count = {};

  for (let num of arr) {
    if (count[num]) {
      count[num]++;
    } else {
      count[num] = 1
    }
  }
  return count;
}
console.log("HASH MAP 4.1: ");
console.log(countNumbers([1, 2, 2, 3, 3, 3]));

// b. Get the numbers that appear only once.
//    Step 1: count. Step 2: keep the ones with count 1.
//    onlyOnce([4, 5, 4, 6]) gives [5, 6]
function onlyOnce(arr) {
  let counts = {};

  for (let num of arr) {
    counts[num] = (counts[num] || 0) + 1;
  }
  let result = [];
  for (let key in counts) {
    if (counts[key] === 1) {
      result.push(Number(key));
    }
  }
  return result;
}
console.log("HASH MAP 4.2: ");
console.log(onlyOnce([4, 5, 4, 6]));

// c. Check if two words use exactly the same letters.
//    Step 1: count the letters of each word.
//    Step 2: compare the two counts.
//    sameLetters("listen", "silent") gives true
//    sameLetters("cat", "car") gives false
function sameLetters(word1, word2) {
  if (word1.length !== word2.length) return false;

  let count1 = {}
  let count2 = {}

  for (let letter of word1) {
    count1[letter] = (count1[letter] || 0) + 1;
  }
  for (let letter of word2) {
    count2[letter] = (count2[letter] || 0) + 1;
  }

  for (let letter in count1) {
    if (count1[letter] !== count2[letter]) {
      return false
    }
  }
  return true;
}
console.log("HASH MAP 4.2: ");
console.log(sameLetters("listen", "silent"))
console.log(sameLetters("cat", "car"))

// ---------- 5. RECURSION ----------
// No loops. For each one, answer first:
//   1. When do I stop?
//   2. How do I make it one step smaller?
//   3. What do I do with the first piece?

// a. Print a star n times, one per line.
//    printStars(3) prints:
//    *
//    *
//    *
function printStars(n) {
  if (n < 0) return;
  console.log("*");
  printStars(n - 1)
}
console.log("RECURSION 5.1: ");
printStars(4);

// b. Add up a list.
//    sumList([2, 4, 6]) gives 12
function sumList(arr) {
  if (arr.length === 0) return 0;

  return arr[0] + sumList(arr.slice(1));
}
console.log("RECURSION 5.2: ");
console.log(sumList([2, 4, 6]));

// c. Count the letter "x" in a word.
//    countX("xaxbx") gives 3
function countX(str) {
  if (str.length === 0) return 0;

  const match = (str[0] === "x" ? 1 : 0);

  return match + countX(str.slice(1));
}
console.log("RECURSION 5.2: ");
console.log(countX("xaxbx"))

// ---------- 6. STACK ----------

// a. Push "a", "b", "c". Then pop them all, one by one, into a new list.
//    Expected: ["c", "b", "a"]
function reverseStack(arr) {
  let stack = [];

  for (let i = 0; i < arr.length; i++) {
    stack.push(arr[i]);
  }

  let reversed = [];
  while (stack.length > 0) {
    reversed.push(stack.pop());
  }
  return reversed;
}
console.log("STACK 6.1: ");
console.log(reverseStack(["a", "b", "c"]))

// b. Check if a stack is empty.
//    isEmpty([]) gives true
//    isEmpty([1]) gives false
function isEmpty(arr) {
  return arr.length === 0;
}
console.log("STACK 6.2: ");
console.log(isEmpty([]));
console.log(isEmpty([1]));

// c. Back button.
//    You visited pages in this order: ["home", "shop", "cart"].
//    Press back once: remove the current page.
//    Return the page you land on.
//    goBack(["home", "shop", "cart"]) gives "shop"
function goBack(history) {
  history.pop();

  return history[history.length - 1];
}
console.log("STACK 6.3: ");
console.log(goBack(["home", "shop", "cart"]));
// ---------- 7. TWO POINTERS ----------

// a. Find the middle item by walking in from both ends.
//    Left pointer at the start, right pointer at the end.
//    Move both one step toward each other until they meet.
//    middleItem([1, 2, 3, 4, 5]) gives 3
//    (The list always has an odd length.)

function middleItem(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    left++;
    right--;
  }
  return arr[left];
}
console.log("pointers 7.1: ");
console.log(middleItem([1, 2, 3, 4, 5]));

// b. Do any two numbers in the sorted list add up to the target?
// Start one pointer at each end. Too small: move left up. Too big: move right down.
// hasPairWithSum([1, 2, 4, 7, 11], 9) gives true
// hasPairWithSum([1, 2, 4, 7, 11], 20) gives false
function hasPairWithSum(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    let sum = arr[left] + arr[right];

    if (sum === target) {
      return true;
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
  return false;
}
console.log("pointers 7.1: ");
console.log(hasPairWithSum([1, 2, 4, 7, 11], 9))
console.log(hasPairWithSum([1, 2, 4, 7, 11], 20))
// ---------- 8. BINARY SEARCH ----------

// a. Count how many middle checks it takes to find a number.
//    stepsToFind([1, 3, 5, 7, 9, 11, 13, 15], 13) gives 3
//    (Check 7 → go right. Check 11 → go right. Check 13 → found.)
function stepsToFind(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let steps = 0;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    steps++;

    if (arr[mid] === target) {
      return steps;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return -1;
}
console.log("BINARY SEARCH 8.1: ");
console.log(stepsToFind([1, 3, 5, 7, 9, 11, 13, 15], 13));

// b. Find a word in a list sorted alphabetically. Give its position, or -1.
//    findWord(["apple", "banana", "cherry", "grape", "mango"], "grape") gives 3
//    findWord(["apple", "banana", "cherry", "grape", "mango"], "kiwi") gives -1
function findWord(arr,target){
  let left = 0;
  let right = arr.length - 1;

    while(left<=right){
        const mid = Math.floor((left+right)/2);

        if(arr[mid]===target){
            return mid;
        }
        else if(target<arr[mid]){
            right = mid-1;
        } else{
            left = mid+1;
        }
    }
    return -1;
}
console.log("BINARY SEARCH 8.2: ");
console.log(findWord(["apple", "banana", "cherry", "grape", "mango"], "grape"))
console.log(findWord(["apple", "banana", "cherry", "grape", "mango"], "kiwi"))
// ---------- 9. COMPLEXITY — spot the pattern ----------
// Patterns:
//   one loop                       → O(n)
//   a loop inside a loop           → O(n^2)
//   cut in half each step          → O(log n)
//   each call makes two calls      → O(2^n)
//   sort                           → O(n log n)

// a.
//    for (const x of arr) {
//      total += x;
//    }
//O(n)
// b.
//    for (const x of arr) {
//      for (const y of arr) {
//        console.log(x, y);
//      }
//    }
//O(n^2)
// c.
//    while (n > 1) {
//      n = Math.floor(n / 2);
//    }
//O(log n)
// d.
//    arr.sort((a, b) => a - b);
//O(n log n)

// ---------- 10. JS CONCEPTS — guess first, then run ----------

// a. What prints?
   console.log(typeof NaN);
   console.log(NaN === NaN);
//number
//false
// b. What prints?
   function makeCounter() {
     let count = 0;
     return () => ++count;
   }
   const c1 = makeCounter();
   const c2 = makeCounter();
   c1();
   c1();
   console.log(c1(), c2());