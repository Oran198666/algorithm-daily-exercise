// ===================== HASH MAP + TWO POINTERS (EASIER) =====================
// ---------- HASH MAP ----------

// 1. Count each color in a list.
//    countColors(["red", "blue", "red"]) gives { red: 2, blue: 1 }
function countColors(arr) {
    const count = [];

    for (let color of arr) {
        if (count[color]) {
            count[color]++;
        } else {
            count[color] = 1
        }
    }
    return count;
}
console.log("HASH MAP 1.1: ");
console.log(countColors(["red", "blue", "red"]));

// 2. You get a phone book object and a name. Return that person's number.
//    If the name isn't in the book, return "not found".
const book = { Dana: "050-111", Avi: "052-222" };
//    getPhone(book, "Avi") gives "052-222"
//    getPhone(book, "Noa") gives "not found"

function getPhone(book, name) {
    if (name in book) {
        return book[name]
    }
    return "not found"
}
console.log("HASH MAP 1.2: ");
console.log(getPhone(book, "Avi"));
console.log(getPhone(book, "Noa"));

// 3. Count how many numbers are even and how many are odd.
//    countEvenOdd([1, 2, 3, 4, 5]) gives { even: 2, odd: 3 }
function countEvenOdd(arr) {
    const countCounts = { even: 0, odd: 0 };
    for (let num of arr) {
        if (num % 2 === 0) {
            countCounts.even++;
        } else {
            countCounts.odd++
        }
    }
    return countCounts;
}
console.log("HASH MAP 1.3: ");
console.log(countEvenOdd([1, 2, 3, 4, 5]));

// 4. Count how many words start with each letter.
//    firstLetters(["apple", "avocado", "banana"]) gives { a: 2, b: 1 }
function firstLetters(arr) {
    const letters = { a: 0, b: 0 };

    for (let char of arr) {
        if (char[0] === "a") {
            letters.a++;
        } else {
            letters.b++;
        }
    }
    return letters;
}
console.log("HASH MAP 1.4: ");
console.log(firstLetters(["apple", "avocado", "banana"]));

// ---------- TWO POINTERS ----------

// 5. Print the numbers in pairs, one from the start and one from the end, 
// moving inward. The list always has an even length.
//    printPairs([1, 2, 3, 4]) prints:
//    1 4
//    2 3
function printPairs(arr) {
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        console.log(arr[left] + " " + arr[right]);
        left++;
        right--;
    }
}

console.log("TWO POINTERS 2.1: ");
printPairs([1, 2, 3, 4]);

// 6. Count how many pairs from the two ends are equal, moving inward.
//    mirrorCount([1, 2, 5, 2, 3]) gives 1
//    (1 and 3: not equal. 2 and 2: equal. 5 is in the middle alone, skip it.)
function mirrorCount(arr) {
    let left = 0, right = arr.length - 1;
    let count = 0;

    while (left < right) {
        if (arr[left] === arr[right]) {
            count++;
        }
        left++;
        right--;
    }
    return count;
}
// 7. Build a new list by taking from the start, then the end, then the start
//  again, moving inward. The middle number is added only once.
//    zigzag([1, 2, 3, 4, 5]) gives [1, 5, 2, 4, 3]
function zigzag(arr) {
    let left = 0, right = arr.length - 1;
    const result = [];

    while (left <= right) {
        result.push(arr[left]);
        left++;

        if (left <= right) {
            result.push(arr[right]);
            right--;
        }
    }
    return result;
}
console.log("TWO POINTERS 2.3: ");
console.log(zigzag([1, 2, 3, 4, 5]));

// ---------- COMPLEXITY ----------
// a. Your countColors (question 1).
//O(n)
// b. Your printPairs (question 5).
//O(n)