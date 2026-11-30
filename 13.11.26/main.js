function random() {
    return Math.floor(Math.random() * 20) + 1;
}

// 1. Fibonacci
// a. Write fibArray(n) that returns an array of the first n Fibonacci numbers.
//fibArray(7) returns [0, 1, 1, 2, 3, 5, 8].

function fibArray(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    const arr = [0, 1];

    for (let i = 2; i < n; i++) {
        arr.push(arr[i - 1] + arr[i - 2]);
    }
    return arr;
}
const fib1 = random()
console.log("Fibonacci arr: " + fibArray(fib1))

function fibArray1(n1) {
    let a = 0, b = 1;
    const result = [];

    for (let i = 0; i < n1; i++) {
        result.push(a);
        [a, b] = [b, a + b]
    }
    return result;
}
const fib2 = random();
console.log("Fibonacci arr: " + fibArray1(fib2));


// b. Write isFib(num) that returns true if num is in the Fibonacci sequence.
function isFib(num) {
    if (num < 0) return null;
    let a = 0, b = 1;
    while (true) {
        if (a === num) return true;
        if (a > num) return false;

        [a, b] = [b, a + b]
    }
}
const fib3 = random();
console.log(`isFib(${fib3}): ${isFib(fib3)}`)

//Write fibIndex(num) that returns the position of num in the Fibonacci sequence,
//or -1 if it isn’t there. Positions start at 0.

function fibIndex(num) {
    if (num < 0) return -1;

    let a = 0, b = 1;
    let index = 0;
    while (a <= num) {
        if (a === num) return index;
        [a, b] = [b, a + b];
        index++;
    }
    return -1;
}
const fib4 = random();
console.log(`index location: ${fib4}`);
console.log(fibIndex(fib4));


// Array methods and Set

const nums = [4, 7, 2, 9, 7, 12, 4, 15];
// a. Use map to return each number squared.
const exponent = nums.map(n => n ** 2);
console.log(exponent);

// b. Use filter to return only the numbers greater than 5.
const filter = nums.filter(n => n > 5);
console.log(filter);

// c. Use findIndex to return the index of the first number divisible by 3. The answer is 3.
const divisible3 = nums.findIndex(n => n % 3 === 0);
console.log(divisible3);

// d. Use includes to check whether 12 is in the array.
const include = nums.includes(12)
console.log(include);

// e. Use some and every: is any number above 10? Are all numbers positive?
const some = nums.some(n => n > 10);
const every = nums.every(n => n > 0);

console.log(some);
console.log(every);

// f. Use reduce to sum all the numbers.
const reduce = nums.reduce((sum, n) => sum + n, 0)
console.log(reduce);

// g. Use Set to remove duplicates, returning [4, 7, 2, 9, 12, 15]. Hint: [...new Set(arr)].
const removeDup = [...new Set(nums)]
console.log(removeDup);


// h. Chain methods to get the sum of the unique even numbers. The answer is 18.
function chanMethods(arr) {
    return [...new Set(arr)]
        .filter(n => n % 2 === 0)
        .reduce((sum, n) => sum + n, 0);
}
console.log(chanMethods(nums));

// 3. Arrays
// a. Write secondLargest(arr). [5, 1, 9, 3] returns 5.
function secondLargest(nums) {
    const removeDup = [...new Set(nums)].sort((a, b) => b - a);
    return removeDup.length >= 2 ? removeDup[1] : null;
}
console.log(secondLargest(nums))
// b. Write removeAt(arr, index) that returns a new array without the item at that index, using a loop and no splice.
function removeAt(arr, index) {
    const newArr = [];

    for (let i = 0; i < arr.length; i++) {
        if (i !== index) {
            newArr.push(arr[i]);
        }
    }
    return newArr
}

console.log(removeAt(nums, 6));
console.log(nums);


// 4. Objects
const scores = { Dana: 85, Avi: 92, Noa: 78 };
// a. Return the name with the highest score.

const maxScore = Math.max(...Object.values(scores));
const highestScorer = Object.keys(scores).filter(name => scores[name] === maxScore)
console.log(highestScorer);

function highest(scores){
    let highest = -Infinity;
    let name = "";

    for( let key in scores){
        if(scores[key] > highest){
            highest = scores[key];
            name = key;
        }
    }
    return name;
}
console.log(highest(scores));


// b. Return the average score. Hint: Object.values.
function avgScores(scores){

}
console.log(avgScores(scores));


// c. Return a new object with every score increased by 5.
function scorePlus5(scores){
    return Object.fromEntries(
        Object.entries(scores).map(([name,scores]) => [name,scores+5])
    );
}

// 5. Recursion
// a. Write countDigits(n) recursively. countDigits(4821) returns 4. Hint: Math.floor(n / 10).
function countDigits(n){
    if (n===0) return 0;
    return 1 + countDigits(Math.floor(n/10))
}
// b. Write sumArray(arr) recursively, with no loops. [1, 2, 3, 4] returns 10.
function sumArray(arr){
    if (arr.length===0) return 0;

    return arr[0] + sumArray(arr.slice(1))
}
console.log(sumArray(nums));

// 6. Complexity
// Give the time complexity of each:
// fibArray O(n)
// fibArray1 O(n)
// isFib O(log n)
// fibIndex O(log n)
// all consts are O(1)
//chanMethods O(n)
//secondLargest O(n)
//removeAt O(n)
//highestScorer O(n)
// highest O(n)
// avgScores O(n)
// scorePlus5 O(n)
// countDigits O(log n)
// sumArray O(n)


// a. arr.includes(x)
// b. set.has(x)
// c. nums.filter(...).map(...)
// d. Your isFib from 1b.