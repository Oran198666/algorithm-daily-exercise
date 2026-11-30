// ===================== DAY 3 =====================

// ---------- PART 1: ARRAY METHODS ----------
const nums = [5, 12, 8, 3, 12, 20, 7];
const users = [
    { name: "Dana", age: 25, active: true },
    { name: "Avi", age: 17, active: false },
    { name: "Noa", age: 31, active: true },
    { name: "Ron", age: 19, active: true }
];
const nested = [[1, 2], [3, 4], [5]];

// 1. forEach: print each number in nums with its index, like "0: 5".
function forEach(nums) {
    nums.forEach((num, index) => {
        console.log(`${index}: ${num}`);
    });
}
console.log("question 1:");
forEach(nums);

// 2. map: return nums with each number doubled.
function doubleNums(nums) {
    return nums.map(n => n * 2);
}
console.log("question 2:");
console.log(doubleNums(nums));

// 3. filter: return the numbers in nums that are even.
function filterEvens(nums) {
    return nums.filter(n => n % 2 === 0);
}
console.log("question 3:");
console.log(filterEvens(nums));

// 4. find: return the first user younger than 18.
function findFirstYoungest(users) {
    const user = users.find(u => u.age > 18);
    return user;
}
console.log("question 4:");
console.log(findFirstYoungest(users));

// 5. findIndex: return the index of the user named "Noa".
function findUserName(users) {
    const userName = users.findIndex(n => n.name === "Noa");
    return userName;
}
console.log("question 5:");
console.log(findUserName(users));

// 6a. some: is any user inactive?
function someInactiveUser(users) {
    const someUsers = users.some(u => u.active === true);
    return someUsers;
}
console.log("question 6a:");
console.log(someInactiveUser(users));

// 6b. every: are all users at least 17?
function everyUserAtLeast17(users) {
    const everyUsers = users.every(u => u.age >= 17);
    return everyUsers;
}
console.log("question 6b:");
console.log(everyUserAtLeast17(users));

// 7. reduce: return the sum of all ages in users.
function someOfAges(users) {
    const sumAges = users.reduce((sum, u) => sum + u.age, 0);
    return sumAges;
}
console.log("question 7:");
console.log(someOfAges(users));

// 8. sort: sort nums from smallest to largest.
//    Check what happens without passing a function, then fix it.
function sortAscending(nums) {
    const sort = nums.sort((x, y) => x - y);
    return sort;
}
console.log("question 8:");
console.log(sortAscending(nums));


// 9. reverse: reverse nums, then print nums itself. Did the original change?
function reverseSort(nums) {
    return nums.reverse();
}
console.log("question 9:");
console.log(reverseSort(nums));

// 10a. includes: is 20 in nums?
function is20(nums) {
    return nums.includes(20);
}

console.log("question 10a:");
console.log(is20(nums));

// 10b. indexOf: at what index is the first 12?
function indexOf12(nums) {
    return nums.indexOf(12)
}
console.log("question 10b:");
console.log(indexOf12(nums));

// 11. slice: return the first 3 numbers of nums without changing nums.
function first3Numbers(nums) {
    return nums.slice(0, 3)
}
console.log("question 11:");
console.log(first3Numbers(nums));

// 12. splice: remove the item at index 2 of nums.
//     Print what splice returned and what nums looks like now.
function removeIndex2(nums) {
    const removedItems = nums.splice(2, 1);
    console.log("What splice returned:", removedItems);
    console.log("What nums looks like now:", nums);
}
console.log("question 12:");
removeIndex2(nums);

// 13. concat: combine nums with [100, 200] into a new array.
function combineArrays(nums) {
    return nums.concat([100, 200])
}

console.log("question 13:");
console.log(combineArrays(nums));

// 14. flat: turn nested into [1, 2, 3, 4, 5].
function flat(nested) {
    return nested.flat(Infinity);
}
console.log("question 14:");
console.log(flat(nested));

// 15. flatMap: from ["hi there", "good morning"],
//     return ["hi", "there", "good", "morning"].
const wording = ["hi there", "good morning"];
function flatMap() {
    return wording.flatMap(p => p.split(" "));
}
console.log("question 15:");
console.log(flatMap(wording));

// 16. Combination: return the names of active users, sorted alphabetically.
function sortActiveUsers(users) {
    return users
        .filter(u => u.active === true)
        .map(u => u.name)
        .sort();
}
console.log("question 16:");
console.log(sortActiveUsers(users));


// ---------- PART 2: FIBONACCI (EASIER) ----------
const fib = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34];

// a. Use filter to get only the even Fibonacci numbers.
const fib1 = fib.filter(f=>f%2==0);

console.log("FIBONACCI 1: " + fib1);

// b. Use reduce to sum them all.
const fib2 = fib.reduce((x,y)=>x+y,0);
console.log("FIBONACCI 2: " + fib2);

// c. Use findIndex to find the position of 13.
const fibFindIndex = fib.findIndex(f => f===13);
console.log("FIBONACCI 3: " + fibFindIndex);

// d. Without the array, write a loop that prints the first 10 Fibonacci numbers.
const fibFirst10 = fib.slice(0,10);
console.log("FIBONACCI 4: " + fibFirst10);

// ---------- PART 3: RECURSION ----------

// a. Write printUpTo(n) recursively, printing 1 2 3 ... n in increasing order.
function printUpTo(n){
    if (n<=0) return;
    printUpTo(n-1);
    console.log(n);

}
console.log("recurse 1: ");
printUpTo(7);

// b. Write multiply(a, b) recursively, using only +.
//    multiply(4, 3) returns 12.
function multiply(a, b){
    if (a===0 || b===0) return 0;
    return a +multiply(a, b-1);
}
console.log("recurse 2: ");
console.log(multiply(5,2));

// ---------- PART 4: COMPLEXITY ----------
// Give the time complexity of:
// a. forEach
O(n)
// b. find in the worst case
O(n)
// c. sort
O(n log n)
// d. nums.filter(...).map(...).reduce(...)
O(n)