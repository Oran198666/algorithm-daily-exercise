// ===================== DAY 9: ARRAYS + STRINGS =====================

const sentence = "the quick brown fox jumps over the lazy dog";

// 1. Split the sentence into a list of words.
//    Expected: ["the", "quick", "brown", "fox", "jumps", "over", "the", "lazy", "dog"]
function listOfWords(sentence) {
    return sentence.split(" ")
}
console.log("ARRAYS + STRINGS: 1.1");
console.log(listOfWords(sentence));


// 2. Count the words.
//    Expected: 9
function CountWords(sentence) {
    return sentence.split(" ").length;
}
console.log("ARRAYS + STRINGS: 1.2");
console.log(CountWords(sentence));

// 3. Find the total number of letters, without spaces.
//    Expected: 35
function totalNumberOfLetters(sentence) {
    return sentence.split(" ").reduce((sum, word) => sum + word.length, 0);
}
console.log("ARRAYS + STRINGS: 1.3");
console.log(totalNumberOfLetters(sentence));

// 4. Get the words longer than 3 letters.
//    Expected: ["quick", "brown", "jumps", "over", "lazy"]
function wordsLongerThan3Letters(sentence) {
    return sentence.split(" ").filter(word => word.length > 3);
}
console.log("ARRAYS + STRINGS: 1.4");
console.log(wordsLongerThan3Letters(sentence));
// 5. Find the position of the first word that has exactly 4 letters.
//    Expected: 5
function firstWordWith4Letters(sentence) {
    return sentence.split(" ").findIndex(w => w.length === 4)
}
console.log("ARRAYS + STRINGS: 1.5");
console.log(firstWordWith4Letters(sentence));
// 6. Check if any word starts with "z".
//    Expected: false   (careful: "lazy" has a z, but doesn't start with it)
function wordStartWithZ(sentence) {
    return sentence.split(" ").some(word => word[0] === "z");
}
console.log("ARRAYS + STRINGS: 1.6");
console.log(wordStartWithZ(sentence));

// 7. Find the first longest word.
//    Expected: "quick"
function firstLongestWord(sentence) {
    return sentence.split(" ").reduce((longest, current) =>
        current.length > longest.length ? current : longest);
}
console.log("ARRAYS + STRINGS: 1.7");
console.log(firstLongestWord(sentence));

// 8. Remove duplicate words.
//    Expected: ["the", "quick", "brown", "fox", "jumps", "over", "lazy", "dog"]
function removeDup(sentence) {
    return [...new Set(sentence.split(" "))];
}
console.log("ARRAYS + STRINGS: 1.8");
console.log(removeDup(sentence));

// 9. Sort the unique words alphabetically.
//    Expected: ["brown", "dog", "fox", "jumps", "lazy", "over", "quick", "the"]
function SortUniqueWordsAlphabetically(sentence) {
    return [...new Set(sentence.split(" "))].sort()
}
console.log("ARRAYS + STRINGS: 1.9");
console.log(SortUniqueWordsAlphabetically(sentence));

// 10. Make the first letter of every word a capital, then join back into a sentence.
//     Expected: "The Quick Brown Fox Jumps Over The Lazy Dog"
function firstLetterInEveryWordCapital(sentence) {
    return sentence.split(" ").map(w => w[0].toUpperCase() + w.slice(1)).join(" ")
}
console.log("ARRAYS + STRINGS: 1.10");
console.log(firstLetterInEveryWordCapital(sentence));

// 11. Reverse each word, but keep the words in the same order.
//     Expected: "eht kciuq nworb xof spmuj revo eht yzal god"
function reverseEachWords(sentence) {
    return sentence.split(" ").reverse().join(" ");
}
console.log("ARRAYS + STRINGS: 1.11");
console.log(reverseEachWords(sentence));

// 12. Use reduce to count how many times each word appears.
//     Expected: { the: 2, quick: 1, brown: 1, fox: 1, jumps: 1, over: 1, lazy: 1, dog: 1 }
function countWords(sentence) {
    return sentence.split(" ").reduce((acc, word) => {
        acc[word] = (acc[word] || 0) + 1;
        return acc;
    }, {});
}
console.log("ARRAYS + STRINGS: 1.12");
console.log(countWords(sentence));

// ---------- HASH MAP ----------

// a. Count each letter in a word.
//    letterCount("hello") gives { h: 1, e: 1, l: 2, o: 1 }
function letterCount(str) {
    let count = {};

    for (let char of str) {
        if (count[char]) {
            count[char]++;
        } else {
            count[char] = 1;
        }
    }
    return count;
}
console.log("HASH MAP 2.1: ");
console.log(letterCount("Yaalla"));


// b. Check if a word has any letter more than once. Use an object.
//    hasRepeat("hello") gives true
//    hasRepeat("world") gives false
function hasRepeat(str) {
    let repeat = {};

    for (let i = 0; i < str.length; i++) {
        if (repeat[str[i]]) {
            return true;
        } else {
            repeat[str[i]] = 1;
        }
    }
    return false;
}
console.log("HASH MAP 2.2: ");
console.log(hasRepeat("hello"));
console.log(hasRepeat("world"));

// c. Find the letter that appears most often.
//    Step 1: count the letters (like a).
//    Step 2: find the letter with the biggest count.
//    mostCommonLetter("banana") gives "a"
function mostCommonLetter(str) {
    const common = {};

    for (let char of str) {
        if (common[char]) {
            common[char]++;
        } else {
            common[char] = 1;
        }
    }

    let max = 0, mostOftenAppears = null;

    for (let char in common) {
        if (common[char] > max) {
            max = common[char];
            mostOftenAppears = char;
        }
    }
    return mostOftenAppears;
}
console.log("HASH MAP 2.3: ");
console.log(mostCommonLetter("superfragilisticalidocious"));

// ---------- FIBONACCI ----------

// a. Write fib(n) with recursion (no memo this time).
//    fib(6) gives 8   (0, 1, 1, 2, 3, 5, 8)
function fib(n) {
    if (n < 0) return null;
    if (n === 1) return 1;

    return fib(n - 1) + fib(n - 2)

}
console.log("FIBONACCI 3.1");
console.log(fib(6))

// b. Get all the Fibonacci numbers below a limit, as a list.
//    fibUnder(15) gives [0, 1, 1, 2, 3, 5, 8, 13]
function fibUnder(limit) {
    if (limit < 0) return [];
    const countFibBelow = [];
    let a = 0, b = 1;

    while (a < limit) {
        countFibBelow.push(a);
        let next = a + b
        a = b;
        b = next;
    }
    return countFibBelow;
}
console.log("FIBONACCI 3.2: ");
console.log(fibUnder(8));

// c. Check if a number is a Fibonacci number.
//    isFib(13) gives true
//    isFib(14) gives false

function checkIfFibonacciNumber(n) {
    if (n < 0) return 0;
    if (n === 0 || n === 1);

    let a = 0, b = 1;
    while (b < n) {
        let next = a + b;
        a = b;
        b = next;
    }
    return b === n;
}
console.log("FIBONACCI 3.3");
console.log(checkIfFibonacciNumber(13));
console.log(checkIfFibonacciNumber(14));

// ---------- RECURSION ----------

// a. Add up the digits of a number.
//    sumDigits(357) gives 15
function sumDigits(n) {
    if (n === 0) return 0;

    return (n % 10) + sumDigits(Math.floor(n / 10));
}
console.log("RECURSION 4.1");
console.log(sumDigits(527));

// b. Reverse a string.
//    reverseString("abc") gives "cba"
function reverseString(str) {
    if (str.length === 0) return "";

    return reverseString(str.slice(1)) + str[0];
}
console.log("RECURSION 4.2");
console.log(reverseString("abc"));

// c. Check if every number in a list is positive.
//    allPositive([3, 1, 4]) gives true
//    allPositive([3, -1, 4]) gives false

function allPositive(arr) {
    if (arr.length === 0) return true;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] <= 0) {
            return false;
        }
    }
    return true;
}
console.log("RECURSION 4.3");
console.log(allPositive([3, 1, 4]));
console.log(allPositive([3, -1, 4]));

// ---------- STACK ----------

// a. Undo button.
//    You get a list of actions.
//    "type X" means: push X.
//    "undo" means: pop the last one.
//    Return what's left.
//    runActions(["type A", "type B", "undo", "type C"]) gives ["A", "C"]
function runActions(actions) {
    let stack = [];
    for (let i = 0; i < actions.length; i++) {
        let action = actions[i];
        if (action.startsWith("type ")) {
            let value = action.split(" ")[1];
            stack.push(value);
        } else if (action === "undo") {
            stack.pop();
        }
    }
    return stack;
}
console.log("STACK 5.1");
console.log(runActions(["type A", "type B", "undo", "type C"]));

// b. Check brackets, using only ( ) and [ ].
//    isValid("([])") gives true
//    isValid("([)]") gives false
//    isValid("[") gives false
function isValid(str) {
    const brackets = [];
    for (const char of str) {
        if (char === "(" || char === "[" || char === "{") {
            brackets.push(char);
        } else if (char === ")" || char === "]" || char === "}") {
            if (brackets.length === 0) return false;

            const last = brackets.pop();

            if (
                (char === ")" && last !== "(") ||
                (char === "]" && last !== "[") ||
                (char === "}" && last !== "{")
            ) {
                return false;
            }
        }
    }
    return brackets.length === 0;
}

console.log("STACK 5.2");
console.log(isValid("([])"));
console.log(isValid("([)]"));
console.log(isValid("["));

// c. Make an empty array. Push 1, then 2, then 3.
//    Pop once.
//    Print what came out, and what is left.
//    Expected: 3 came out, [1, 2] is left
function stackPushing(arr) {
    const pile = [];
    for (let i = 0; i < arr.length; i++) {
        pile.push(arr[i]);
    }
    const removed = pile.pop()
    return [pile, removed];
}
console.log("STACK 5.3");
console.log(stackPushing([1, 2, 3]))


// d. Look at the top item without removing it.
//    top([4, 7, 9]) gives 9
//    The list stays [4, 7, 9]
function lookAtLastNumber(arr) {
    if (arr.length === 0) return null;

    return arr[arr.length - 1];
}
console.log("STACK 5.4");
console.log(lookAtLastNumber([4, 7, 9]));

// e. Reverse a word using a stack.
//    Push every letter, then pop them all.
//    reverseWord("dog") gives "god"
function reverseWord(str) {
    let stack = [];
    for (let i = 0; i < str.length; i++) {
        stack.push(str[i]);
    }
    let reversed = "";
    while (stack.length > 0) {
        reversed += stack.pop();
    }
    return reversed;

}
console.log("STACK 5.5");
console.log(reverseWord("dog"));

// ---------- TWO POINTERS ----------

// a. Check if a word is a palindrome, with two pointers.
//    isPalindrome("racecar") gives true
//    isPalindrome("rocket") gives false
function isPalindrome(str) {
    let left = 0;
    let right = str.length - 1;
    while(left<right){
        if(str[left] !== str[right]){
            return false;
        }
        left++;
        right--;
    }
    return true;
}
console.log("TWO POINTERS 6.1: ");
console.log(isPalindrome("racecar"));
console.log(isPalindrome("rocket"));

// b. Check if two numbers in a sorted list add up to a target.
//    Put one pointer at the start and one at the end.
//    Sum too small? Move the left pointer right.
//    Sum too big? Move the right pointer left.
//    Equal? Found it.
//    hasPairWithSum([1, 2, 4, 7, 11], 9) gives true   (2 + 7)
//    hasPairWithSum([1, 2, 4, 7, 11], 20) gives false

function hasPairWithSum(arr, target){
    let left = 0;
    let right = arr.length - 1;

    while(left < right){
        const sum = arr[left] + arr[right];

        if(sum === target){
            return true;
        } else if(sum < target){
            left++;
        } else {
            right--;
        }
    }
    return false;
}

console.log("BINARY SEARCH 6.2: ");
console.log(hasPairWithSum([1, 2, 4, 7, 11], 9));  // Output: true (2 + 7 = 9)
console.log(hasPairWithSum([1, 2, 4, 7, 11], 20)); // Output: false
// ---------- BINARY SEARCH ----------

// a. Find a word in a list sorted alphabetically.
//    Give its position, or -1.
//    Tip: < and > also work on words ("apple" < "banana" is true).
//    findWord(["apple", "banana", "cherry", "grape", "mango"], "grape") gives 3
//    findWord(["apple", "banana", "cherry", "grape", "mango"], "kiwi") gives -1
function findWord(arr, target){
    let left = 0;
    let right = arr.length - 1;

    while(left<=right){
        const mid = Math.floor((left+right)/2);

        if(arr[mid]===target){
            return true;
        }
        else if(target<arr[mid]){
            right = mid-1;
        } else{
            left = mid+1;
        }
    }
    return false;
}
console.log("BINARY SEARCH 7: ");
console.log(findWord(["apple", "banana", "cherry", "grape", "mango"], "grape"));
console.log(findWord(["apple", "banana", "cherry", "grape", "mango"], "kiwi"));

// ---------- JS CONCEPTS — guess first, then run ----------

// a. What prints?
   let a = 1;
   {
     let a = 2;
   }
   console.log(a);
//a = 1

// b. What prints?
   function makeGreeter(name) {
     return () => "Hi " + name;
   }
   const greet = makeGreeter("Dana");
   console.log(greet());
//Hi Dana
// c. What order do the numbers print in?
   console.log(1);
   setTimeout(() => console.log(2), 0);
   console.log(3);
//132
// ---------- COMPLEXITY ----------

// a. Your letterCount (hash map a).
//O(n)
// b. Your fib with recursion (Fibonacci a).
//O(2ⁿ)
// c. Your hasPairWithSum (two pointers b).
//O(n)