// ===================== DAY: HASH MAP + TWO POINTERS =====================
// ---------- HASH MAP ----------
// Pattern: walk once, save things in an object, look them up later.

// 1. Group words by how many letters they have.
//    The key is the number of letters. The value is a list of the words.
//    groupByLength(["cat", "apple", "dog"]) gives { 3: ["cat", "dog"], 5: ["apple"] }
function groupByLength(arr) {
    const sortedGroup = {}

    for (let word of arr) {
        const len = word.length;

        if (!sortedGroup[len]) {
            sortedGroup[len] = [];
        }
        sortedGroup[len].push(word);
    }
    return sortedGroup;
}
console.log("HASH MAP 1.1: ");
console.log(groupByLength(["cat", "apple", "dog"]));

// 2. Return the numbers that are in BOTH lists.
//    Step 1: save every number of the first list in an object.
//    Step 2: go over the second list and keep the numbers found in the object.
//    commonItems([1, 2, 3, 4], [3, 4, 5]) gives [3, 4]
function commonItems(arr1, arr2) {
    const lookup = {};
    const common = [];

    for (let num of arr1) {
        lookup[num] = true;
    }
    for (let num of arr2) {
        if (lookup[num]) {
            common.push(num);

            delete lookup[num];
        }
    }
    return common;
}
console.log("HASH MAP 1.2: ");
console.log(commonItems([1, 2, 3, 4], [3, 4, 5]));

// 3. Return the first number that shows up a second time.
//    Walk the list. If you already saw the number, return it. If not, save it.
//    If nothing repeats, return null.
//    firstDuplicate([3, 1, 4, 1, 3]) gives 1   (the second 1 comes before the second 3)
//    firstDuplicate([1, 2, 3]) gives null
function firstDuplicate(arr) {
    const duplicates = [];

    for (let num of arr) {
        if (duplicates.includes(num)) {
            return [num];
        } else {
            duplicates.push(num);
        }
    }
    return [];
}
console.log("HASH MAP 1.3: ");
console.log(firstDuplicate([3, 1, 4, 1, 3]));

// 4. Scrabble: can you play this word with the tiles in your hand?
//    Each tile can be used only once.
//    Return true or false.
//    canPlay("cat", "tack")  gives true
//      (you need c, a, t. Your hand has t, a, c, k. The k is left over.)
//    canPlay("tool", "lotx") gives false
//      (you need two o's. Your hand has only one o.)
function canPlay(word, hand) {
    const counts = {};

    for (let char of hand) {
        counts[char] = (counts[char] || 0) + 1;
    }

    for (let char of word) {
        if (!counts[char]) {
            return false;
        }
        counts[char]--;
    }
    return true;
}
console.log("HASH MAP 1.4: ");
console.log(canPlay("cat", "tack"));
console.log(canPlay("tool", "lotx"));

// ---------- TWO POINTERS ----------
// 5. Add the numbers from both ends, moving inward. Return the sums as a list.
//    The list always has an even length.
//    Left pointer at the start, right pointer at the end. Add them, then move both one step in.
//    pairSums([1, 2, 3, 4]) gives [5, 5]   (1+4, 2+3)

function pairSums(arr){
    let left = 0;
    let right = arr.length -1;
    const result = [];

    while(left<right){
        result.push(arr[left] + arr[right]);
        left++;
        right--;
    }
    return result;
}
console.log("TWO POINTERS 2.1: ");
console.log(pairSums([1, 2, 3, 4]));

// 6. Are the letters of the short word inside the long word, in the same order? Other letters in between are fine.
//    One pointer on each word. If the letters match, move both pointers. If not, move only the long word's pointer.
//    isInOrder("ace", "abcde") gives true
//    isInOrder("aec", "abcde") gives false   (in "abcde", c comes before e)
function isInOrder(shortWord, longWord){
    let left = 0;
    let right = 0;

    while(left < shortWord.length && right < longWord.length){
        if(shortWord[left] === longWord[right]){
            left++;
        }
        right++;
    }
    return left === shortWord.length;
}
console.log("TWO POINTERS 2.2: ");
console.log(isInOrder("ace", "abcde"));
console.log(isInOrder("aec", "abcde"));

// 7. Count the pairs that add up to the target. The list is sorted from small to big, with no repeats.
//    Left pointer at the start, right pointer at the end. Too small: move left in. Too big: move right in.
//    Equal: count it and move both in.
//    countPairs([1, 2, 3, 4, 5, 6], 7) gives 3   (1+6, 2+5, 3+4)

function countPairs(arr,target){
    let left = 0
    let right = arr.length - 1;
    let count = 0;

    while (left < right) {
        let sum = arr[left] + arr[right];
        if(sum<target){
            left++;
        }else if(sum>target){
            right--;
        }else{
            count++;
            left++;
            right--;
        }
    }
    return count;
}
console.log("TWO POINTERS 2.2: ");
console.log(countPairs([1, 2, 3, 4, 5, 6], 7));

// ---------- COMPLEXITY ----------
// a. Your commonItems (question 2). List 1 has n items, list 2 has m items.
//O(n^2)
// b. Your isInOrder (question 6).
//O(log n)