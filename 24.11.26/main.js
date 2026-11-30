// ===================== DAY 8 =====================
// Order: easiest first.

// ---------- 1. ARRAY METHODS ----------
const items = [
    { name: "Apple", price: 5, qty: 10, type: "fruit" },
    { name: "Milk", price: 7, qty: 0, type: "dairy" },
    { name: "Banana", price: 3, qty: 6, type: "fruit" },
    { name: "Cheese", price: 25, qty: 2, type: "dairy" }
];

// a. Get the names of the items in stock (qty more than 0).
//    Expected: ["Apple", "Banana", "Cheese"]
function itemsInStock(items) {
    return items.filter(i => i.qty > 0).map(i => i.name)
}
console.log("ARRAY METHODS: 1.1");
console.log(itemsInStock(items));

// b. Add up the qty of all the items.
//    Expected: 18
function itemSum(items) {
    return items.reduce((sum, i) => sum + i.qty, 0);
}
console.log("ARRAY METHODS: 1.2");
console.log(itemSum(items))

// c. Find the first dairy item.
//    Expected: the Milk object
function firstDairy(items) {
    return items.find(i => i.type === "dairy");
}
console.log("ARRAY METHODS: 1.3");
console.log(firstDairy(items));

// d. Check if every item costs less than 30.
//    Expected: true
function everyItemPriceLess30(items) {
    return items.every(i => i.price < 30)
}
console.log("ARRAY METHODS: 1.4");
console.log(everyItemPriceLess30(items));

// e. Get the names sorted by price, from most expensive to cheapest.
//    Don't change the original list.
//    Expected: ["Cheese", "Milk", "Apple", "Banana"]
function sortedByPrice(items) {
    return [...items].sort((a, b) => b.price - a.price).map(i => i.name)
}
console.log("ARRAY METHODS: 1.5");
console.log(sortedByPrice(items));
// ---------- 2. STRINGS ----------
// a. Count how many times a letter appears in a word.
//    countLetter("banana", "a") gives 3
function countLetterInWord(str, x) {
    if (str.length === 0) return 0;
    const countLetter = (str[0] === x) ? 1 : 0;
    return countLetter + countLetterInWord(str.slice(1), x);
}
console.log("string: 1.1");
console.log(countLetterInWord("banana", "x"));

// b. Make the first letter a capital.
//    capitalize("hello") gives "Hello"
function firstLetterCapital(str) {
    return str[0].toUpperCase() + str.slice(1);
}
console.log("STRINGS 2.2: ");
console.log(firstLetterCapital("hello"))

// ---------- 3. FIBONACCI ----------

// a. Count the even Fibonacci numbers below a limit.
//    evenFibCount(50) gives 4   (0, 2, 8, 34)
function evenFibBellowLimit(limit) {
    if (limit < 0) return [];

    const fib = [];
    let a = 0, b = 1;

    while (a < limit) {
        if (a % 2 === 0) {
            fib.push(a);
        }
        let next = a + b;
        a = b;
        b = next;
    }
    return fib;
}
console.log("FIBONACCI 3.1: ");
console.log(evenFibBellowLimit(30));

// b. Make a Fibonacci-style list that starts with your own two numbers.
//    Each new number is the sum of the two before it.
//    fibLike(2, 5, 5) gives [2, 5, 7, 12, 19]
//    (start with 2 and 5, make 5 numbers)
function fibArray(n) {
    let a = 0, b = 1;
    const fib = [];
    for (let i = 0; i < n; i++) {
        fib.push(a);
        [a, b] = [b, a + b]
    }
    return fib;
}
console.log("FIBONACCI 3.2: ");
console.log(fibArray(8));

// ---------- 4. HASH MAP / COUNTING ----------

// a. Count the votes.
//    countVotes(["yes", "no", "yes", "yes"]) gives { yes: 3, no: 1 }
function countVotes(str) {
    const votes = {};

    for (let vote of str) {
        if (votes[vote]) {
            votes[vote]++;
        } else {
            votes[vote] = 1;
        }
    }
    return votes;
}
console.log("HASH MAP 4.1: ");
console.log(countVotes(["yes", "no", "yes", "yes"]));

// b. Find the item that appears most often.
//    Step 1: count everything (like 4a).
//    Step 2: find the key with the biggest count.
//    mostCommon(["a", "b", "a", "c", "a", "b"]) gives "a"
function mostCommon(str) {
    const common = {};

    for (let item of str) {
        if (common[item]) {
            common[item]++;
        } else {
            common[item] = 1;
        }
    }
    let max = 0;
    let mostCommonItem = null;

    for (let item in common) {
        if (common[item] > max) {
            max = common[item];
            mostCommonItem = item;
        }
    }
    return mostCommonItem;
}
console.log("HASH MAP 4.1: ");
console.log(`most common item: `, mostCommon(["a", "b", "a", "c", "a", "b"]));

// ---------- 5. RECURSION ----------

// a. Add up the even numbers from 2 to n.
//    sumEvens(6) gives 12   (2 + 4 + 6)
//    n is always even.
function fibSumEvens(n) {
    if (n < 0) return 0;
    if (n % 2 !== 0) return fibSumEvens(n - 1);

    return n + fibSumEvens(n - 2)
}
console.log("RECURSION 5.1: ");
console.log(fibSumEvens(6));

// b. Double every number in a list.
//    doubleAll([1, 2, 3]) gives [2, 4, 6]
function doubleNumber(arr) {
    if (arr.length === 0) return [];

    return [arr[0] * 2, ...doubleNumber(arr.slice(1))];
}
console.log("RECURSION 5.2: ");
console.log(doubleNumber([1, 2, 3]));

// ---------- 6. STACK ----------

// a. Check if round brackets are balanced. Only ( and ) this time.
//    Push for "(".
//    For ")", pop. If the stack is empty, it's not balanced.
//    At the end, the stack must be empty.
//    isBalanced("(())") gives true
//    isBalanced("(()") gives false
//    isBalanced(")(") gives false
function bracketValidation(str) {
    const stack = [];
    for (const bracket of str) {
        if (bracket === "(") {
            stack.push(bracket);
        } else if (bracket === ")") {
            if (stack.length === 0) return false;
            stack.pop()
        }
    }
    return stack.length === 0;
}
console.log("STACK 6: ");
console.log(bracketValidation("(())"));
console.log(bracketValidation("(()"));
console.log(bracketValidation(")("));

// ---------- 7. TWO POINTERS ----------

// a. Reverse a list in place, without making a new list.
//    One pointer at the start, one at the end.
//    Swap the two items, then move both pointers toward the middle.
//    Stop when they meet.
//    reverseInPlace([1, 2, 3, 4]) changes the list to [4, 3, 2, 1]
function reverseInPlace(arr) {
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        [arr[left], arr[right]] = [arr[right], arr[left]];
        left++;
        right--;
    }
    return arr;
}
console.log("TWO POINTERS 7: ");
console.log(reverseInPlace([1, 2, 3, 4]));
// ---------- 8. BINARY SEARCH ----------

// a. Same as last time, but give the position instead of true or false.
//    If it's not there, give -1.
//    The list is always sorted from smallest to biggest.
//    indexSorted([1, 3, 5, 7, 9], 7) gives 3
//    indexSorted([1, 3, 5, 7, 9], 4) gives -1

function indexSorted(arr, target) {
    let left = 0
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if(arr[mid] === target){
            return mid;
        }
    if(target<arr[mid]){
      right = mid-1;
    }else{
      left = mid+1
    }
  }
  return -1;
}
console.log("BINARY SEARCH 8: ");
console.log(indexSorted([2, 4, 6, 8, 10], 8));
console.log(indexSorted([2, 4, 6, 8, 10], 5));
// ---------- 9. JS CONCEPTS — guess first, then run ----------

// a. What happens?
//    const x = 1;
//    x = 2;
// TypeError

// b. What does each one print?
   console.log(typeof null);
   //object
   console.log(typeof []);
   //object
   console.log(typeof undefined);
   //undefined

// c. What prints?
console.log([1, 2] === [1, 2]); ///false
//Because arrays are reference types, === compares memory addresses rather than contents.
//Since they are two separate array instances in memory, it evaluates to false.

// ---------- 10. COMPLEXITY ----------

// a. Your mostCommon (part 4b).
//O(n2)
// b. Your reverseInPlace (part 7a).
//O(n)
// c. Your indexSorted (part 8a).
//O(n)