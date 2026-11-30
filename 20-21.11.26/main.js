// ===================== DAY 6 =====================

// ---------- PART 1: RECURSION ----------

// 1. Write lengthOf(str) recursively, without using .length.
//    lengthOf("hello") returns 5
//    Hint: the base case is the empty string "".
function lengthOf(str) {
  if (str === "") return 0;

  return 1 + lengthOf(str.slice(1));
}
console.log("RECURSION 1.1: ");
console.log(lengthOf("Yallayalla"));

// 2. Write countEvens(arr) recursively.
//    countEvens([1, 2, 4, 7, 8]) returns 3
function countEvens(arr) {
  if (arr.length === 0) return 0;

  return (arr[0] % 2 === 0 ? 1 : 0) + countEvens(arr.slice(1));
}
console.log("RECURSION 1.2: ");
console.log(countEvens([1, 2, 4, 7, 8]));

// 3. Write minRecursive(arr) recursively, with no loops and no Math.min.
//    minRecursive([3, 9, 2, 7]) returns 2
function minRecursive(arr) {
  if (arr.length === 0) return 0;
  if (arr.length === 1) return arr[0];

  const item = arr[0];
  const min = minRecursive(arr.slice(1));
  return item < min ? item : min;
}

console.log("recurse 1.3: ");
console.log(minRecursive([5, 1, 9, 2]));

// ---------- PART 2: ARRAY METHODS ----------
const orders = [
  { id: 1, customer: "Dana", total: 250, status: "paid" },
  { id: 2, customer: "Avi", total: 80, status: "pending" },
  { id: 3, customer: "Dana", total: 420, status: "paid" },
  { id: 4, customer: "Noa", total: 150, status: "cancelled" },
  { id: 5, customer: "Avi", total: 300, status: "paid" }
];

// 1. Return the total revenue of the paid orders.
//    Expected: 970
function revenueFromOrders(orders) {
  return orders
    .filter(o => o.status === "paid")
    .reduce((sum, o) => sum + (o.total), 0)
}
console.log("METHODS 2.1: ");
console.log(revenueFromOrders(orders));

// 2. Return the unique customer names.
//    Expected: ["Dana", "Avi", "Noa"]
function uniqueCustomerNames(orders) {
  return [...new Set(orders.flatMap(o => o.customer))]
}
console.log("METHODS 2.2: ");
console.log(uniqueCustomerNames(orders));

// 3. Use reduce to sum the order totals per customer.
//    Expected: { Dana: 670, Avi: 380, Noa: 150 }
function totalOrdersPerCustomer(orders) {
  return orders.reduce((totals, order) => {
    if (totals[order.customer]) {
      totals[order.customer] += order.total;
    } else {
      totals[order.customer] = order.total
    }
    return totals;
  }, {})
}
console.log("METHODS 2.3: ");
console.log(totalOrdersPerCustomer(orders));

// 4. Return the ids of the orders above 200, sorted by total from highest to lowest.
//    Expected: [3, 5, 1]
function ordersAbove200(orders) {
  return orders
    .filter(o => o.total > 200)
    .sort((a, b) => b.total - a.total)
    .map(o => o.id)
};
console.log("METHODS 2.4: ");
console.log(ordersAbove200(orders));

// ---------- PART 3: FIBONACCI ----------

// a. Write lastFibUnder(limit): return the largest Fibonacci number smaller than limit.
//    lastFibUnder(50) returns 34
function lastFibUnder(limit) {
  if (limit < 0) return [];

  const fibUnder = [];
  let a = 0, b = 1;

  while (a < limit) {
    fibUnder.push(a);
    let next = a + b;
    a = b;
    b = next;
  }

  return fibUnder[fibUnder.length - 1];
}
console.log("FIBONACCI 3.1: ");
console.log(lastFibUnder(50));

// b. Write ways(n): you can climb 1 or 2 stairs at a time.
//    How many different ways are there to climb n stairs? Use a memo.
//    ways(1) = 1, ways(2) = 2, ways(3) = 3, ways(4) = 5, ways(5) = 8
//    ways(50) should run instantly.
const waysMemo = {};
function ways(n) {
  if (n === 0) return 1;
  if (n <= 2) return n;

  if (n in waysMemo) return waysMemo[n];
  const result = ways(n - 1) + ways(n - 2);
  waysMemo[n] = result;

  return result;
}
console.log("FIBONACCI 3.2: ");
console.log(ways(10));

// ---------- PART 4: STRINGS ----------

// 1. Write reverseWords(str): reverse the order of the words.
//    reverseWords("I love code") returns "code love I"
function reverseWords(str) {
  return str.split(" ").reverse().join(" ");
}
console.log("STRINGS 4.1: ");
console.log(reverseWords("I love my life"));

// 2. Write capitalizeWords(str): make the first letter of every word uppercase.
//    capitalizeWords("hello big world") returns "Hello Big World"
function capitalizeWords(str) {
  return str.split(" ").map(word => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}
console.log("STRINGS 4.2: ");
console.log(capitalizeWords("yalla yalla"));
// ---------- PART 5: HASH MAP / FREQUENCY COUNTING ----------

// 1. Write firstNonRepeating(str): return the first character that appears only once.
//    firstNonRepeating("swiss") returns "w"
//    Hint: count first, then search.
function firstNonRepeating(str) {
  const charCount = {};

  for (let char of str) {
    if (charCount[char]) {
      charCount[char]++;
    } else {
      charCount[char] = 1;
    }
  }

  for (let char of str) {
    if (charCount[char] === 1) {
      return char;
    }
  }

  return null;
}
console.log("HASH MAP 5.1: ");
console.log(firstNonRepeating("yalla"));

// 2. Write twoSum(nums, target): return the indexes of the two numbers that add up to target.
//    Use an object, with one loop only.
//    twoSum([2, 7, 11, 15], 9) returns [0, 1]
function twoSum(nums, target) {
  const seen = {};

  for (let i = 0; i < nums.length; i++) {
    const missing = target - nums[i];

    if (missing in seen) {
      return [seen[missing], i]
    }
    seen[nums[i]] = i;
  }
  return null;
}
console.log("HASH MAP 5.2: ");
console.log(twoSum([3, 8, 4, 5], 12));

// ---------- PART 6: TWO POINTERS ----------

// 1. Write mergeSorted(a, b): merge two sorted arrays into one sorted array.
//    Don't use sort. Use one pointer for each array.
//    mergeSorted([1, 4, 7], [2, 3, 8]) returns [1, 2, 3, 4, 7, 8]
function mergeSorted(a, b) {
  let i = 0;
  let j = 0;
  const result = [];

  while (i < a.length && j < b.length) {
    if (a[i] < b[j]) {
      result.push(a[i]);
      i++;
    } else {
      result.push(b[j]);
      j++;
    }
  }

  while (i < a.length) {
    result.push(a[i]);
    i++;
  }

  while (j < b.length) {
    result.push(b[j]);
    j++;
  }

  return result;
}
console.log("pointers 6.1: ");
console.log(mergeSorted([9, 8, 7], [2, 3, 8]));



// ---------- PART 7: BINARY SEARCH ----------

// 1. Write binarySearch(sortedArr, target): return the index of target, or -1.
//    Check the middle, then search only the half where target can be.
//    binarySearch([1, 3, 5, 7, 9, 11], 7) returns 3
//    binarySearch([1, 3, 5, 7, 9, 11], 4) returns -1

function binarySearch(sortedArr, target){
  let left = 0;
  let right = sortedArr.length - 1;

  while (left <= right){
    const mid = Math.floor((left + right)/2);

    if (sortedArr[mid] === target){
      return mid;
    }else if(sortedArr[mid]< target){
      left = mid + 1;
    }else{
      right = mid - 1;
    }
  }
  return -1;
}
console.log("BINARY SEARCH 7: ");
console.log(binarySearch([1, 3, 5, 7, 9, 11], 7));
console.log(binarySearch([1, 3, 5, 7, 9, 11], 4));

// ---------- PART 8: STACK ----------

// 1. Write isValid(str): return true if the brackets are balanced and correctly closed.
//    isValid("({[]})") returns true
//    isValid("([)]") returns false
//    isValid("((") returns false
//    Hint: use an array as a stack (push / pop).
function isValid(str){
  const stack = [];

  for (const char of str){
    if (char === "(" || char === "[" || char === "{"){
      stack.push(char);
    }else if (char === ")" || char === "]" || char === "}"){
      if(stack.length === 0 ) return false;

      const last = stack.pop();

      if(
        (char === ")" && last !== "(") ||
        (char === "]" && last !== "[") ||
        (char === "}" && last !== "{")
      ){
        return false;
      }
    }
  }
  return stack.length === 0;
}

// ---------- PART 9: JS CONCEPTS — predict the output before you run it ----------

// 1. Hoisting:
//    console.log(x);
//    var x = 5;
//    What prints? Then replace var with let. What happens now?

  console.log(x1);
   var x1 = 5;
//undefined


// 2. Coercion:
//    console.log(0 == "0", 0 === "0", "" == 0, null == undefined);
//
// 3. Closure: write makeCounter() that returns a function.
//    Each call of the returned function returns the next number.
//    const counter = makeCounter();
//    counter(); // 1
//    counter(); // 2
//    counter(); // 3
function makeCounter() {
    let count = 0;
    return function() {
        return ++count; // Increment the count and return the new value
    };
}

const counter = makeCounter();
console.log(counter());
console.log(counter());
console.log(counter());


// 4. Loop + setTimeout:
//    for (var i = 0; i < 3; i++) {
//      setTimeout(() => console.log(i), 0);
//    }
//    What prints? Then replace var with let. What prints now?

// 5. Reference vs value:
   const a = [1, 2];
   const b = [...a];
   b.push(3);
   console.log(a);
//    What prints? How would you copy a so that b doesn't affect it?

// 6. Event loop order:
   console.log("A");
   setTimeout(() => console.log("B"), 0);
   Promise.resolve().then(() => console.log("C"));
   console.log("D");


// ---------- PART 10: COMPLEXITY ----------

// a. What is the complexity of your binarySearch?
// O(log n)
// b. What is the complexity of twoSum with nested loops,
//    and what is it with your object version?
//o(n)
// c. What is the complexity of your mergeSorted?
//O(n)