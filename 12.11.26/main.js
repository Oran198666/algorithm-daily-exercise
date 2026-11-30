//Fibonacci
//a. Print the first 10 Fibonacci numbers: 0 1 1 2 3 5 8 13 21 34.
function fib() {
    let a = 0, b = 1;
    const fibonacci = [];
    for (let i = 0; i < 10; i++) {
        fibonacci.push(a);
        [a, b] = [b, a + b];
    }
    return fibonacci;
}

console.log(fib().join(", "));

//b. Write fib(n) that returns the n-th number, so fib(6) returns 8.

function fib1(n){
    if(n<0) return null;
    let a=0,b=1;
    for(let i=0;i < n; i++){
        [a,b] = [b,a+b];
    }
    return a;
}

console.log(fib1(21));


// Loops, conditions, switch
// a. Print the numbers 1 to 20, writing "even" or "odd" next to each.

function oddEven(){
    for (let i=1; i<=20;i++){
        console.log(`${i} ${i%2===0  ? "even":"odd"}`);
    }
}

oddEven()

//b. Write grade(score): 90 and above returns "A", 80–89 returns "B",
//  70–79 returns "C", and anything below returns "F".

function grade(score){
    switch(true){
        case(grade >= 90): return "a";
        case(grade >= 80): return "b";
        case(grade >= 70): return "c";
        default: return "f"
    }
}

console.log(grade(66));

// c. Write dayName(n) that uses switch (or match in Python 3.10+)
// to return the day name for 1–7 and "Invalid" otherwise.

function day(n){
    switch(n){
        case(1): return "Sunday";
        case(2): return "Monday";
        case(3): return "Tuesday";
        case(4): return "Wednesday";
        case(5): return "Thursday";
        case(6): return "Friday";
        case(7): return "Saturday";
        default: return "Invalid";
    }
}

console.log(day(4));

// 3. Arrays
// a. Write sumArray(arr) that sums the numbers without built-in sum functions.

function sumArray(arr){
    let total = 0;
    for (let i=0;i < arr.length; i++){
        total += arr[i];
    }
    return total;
}

// b. Write findMax(arr) that returns the largest number without
// Math.max or max().

function findMax(arr){
    let max = arr[0];
    for (let i=0;i < arr.length; i++){
        if(arr[i] > max){
            max=arr[i]
        }
    }
    return max
}

//Write countEvens(arr), so [1, 2, 4, 7, 8] returns 3.

function countEvens(arr){
    let totalEvens = 0;
    for (let i=0;i<arr.length;i++){
        if(arr[i]%2===0){
            totalEvens++;
        }
    }
    return totalEvens;
}

//4a. Create a person object with name, age, and city. Use a for...in
//loop to print each key and value, like name: Dana.
const person = {
    name: "blabla",
    age: 34,
    city: "Eilat"
};

for (let key in person){
    console.log(` ${key}: ${person[key]}`);
}


// 4b. Write countChars(str) that returns how many times each letter appears.
//  "banana" returns { b: 1, a: 3, n: 2 }.

function countChars(str){
    let characters = {};

    for (let char in str){
        if(characters[char]){
            characters[char]++
        }else{
            characters[char]=1;
        }
    }
    return characters;
}

console.log(countChars("banana"));


// 4c. Given this object, add an email property, change age to 26, delete city,
//  then print the object:

const user = { name: "Dana", age: 25, city: "Tel Aviv" };

user.email = "dana@example.com";
user.age = 46;
delete user.city;

console.log(user);

//Write hasKey(obj, key) that returns true or
//false depending on whether the key exists in the object.
function hasKey(obj, key){
    return Object.hasOwn(obj,key);
}

//4e: return the names of everyone older than 20.

const people = [
  { name: "Dana", age: 25 },
  { name: "Avi", age: 17 },
  { name: "Noa", age: 31 }
];

const name = people.filter( p => p.age > 20).map(p => p.name);

//more like this
const products = [
  { name: "Laptop", price: 3500, inStock: true },
  { name: "Mouse", price: 80, inStock: false },
  { name: "Keyboard", price: 250, inStock: true },
  { name: "Monitor", price: 1200, inStock: true },
  { name: "Cable", price: 30, inStock: false }
];

//A. Return the names of products that are in stock.

const inStock = products.filter( p => p.inStock === true).map(p =>p.name);

//Return the names of products that cost under 300.
const productUnder300 = products.filter(p => p.price < 300).map(p => p.name);

//Return an array of prices with 18% VAT added.
const vat18 = products.map(p => p.price * 1.18);


//D. Return the names of products that are in stock and cost more than 1000.
const inStockAndPriceOver1000 = products
.filter(p => p.inStock && p.price >1000)
.map(p => p.name)


// 5. Recursion
// a. Write countdown(n) recursively, so countdown(3) prints 3 2 1.

function countdown(n){
    if (n <=0){
        return;
    }
    console.log(n);
    countdown(n-1)
}
countdown(5);


// b. Write factorial(n) recursively, so factorial(5) returns 120.

function factorial(n){
    if(n<=1){
        return 1;
    }
    return n * factorial(n-1);
}

console.log(factorial(7));



//Write sumTo(n) recursively, returning 1 + 2 + ... + n. sumTo(4) returns 10.

function sumTo(n){
    if( n <= 0){
        return 0;
    }
    return n + sumTo(n-1)
}
console.log(sumTo(6));


//Write power(base, exp) recursively, without ** or Math.pow. power(2, 5) returns 32.

function power(base, exp){
    if(exp <=0){
        return 1;
    }
    return base * power(base, exp -1)
}

console.log(power(3,4))


//Write reverse(str) recursively. reverse("hello") returns "olleh"

function palindrome(str){
    if(str.length <=1){
        return str;
    }
    return str[str.length-1] + palindrome(str.slice(0, -1))
}

console.log(palindrome("madam"));




// // Give the time complexity (O(1), O(n), or O(n²)) of each of these:
// // a. Accessing arr[0].
// o(1)
// // b. A single loop over an array of size n.
// o(n)
// // c. A loop inside a loop, both over the same array.
// O(n²)
// // d. Your findMax from 3b.
// O(n)