// ===================== RECURSION DAY 4 =====================
// Before writing, answer:
// 1. When do I stop?
// 2. How do I make it smaller?
// 3. What do I do with the first piece?


// ---------- FILL IN THE BLANKS ----------

// 1. Double every number in a list.
//    doubleEach([1, 2, 3]) gives [2, 4, 6]
function doubleEach(arr) {
  if (arr.length === 0) return /* ??? */;   // tip: what's an empty list doubled?
  return [arr[0] * 2, ...doubleEach(/* ??? */)];
}

// 2. Count the spaces in a string.
//    countSpaces("a b c") gives 2
function countSpaces(str) {
  if (str === "") return 0;
  const first = (str[0] === " ") ? /* ??? */ : /* ??? */;
  return first + countSpaces(/* ??? */);
}

// 3. Multiply a number by itself exp times.
//    power(3, 2) gives 9   (3 × 3)
//    power(2, 4) gives 16  (2 × 2 × 2 × 2)
function power(base, exp) {
  if (exp === 0) return /* ??? */;          // tip: anything to the power 0 is 1
  return base * power(base, /* ??? */);
}


// ---------- BASIC ----------

// 4. Print the even numbers from 2 up to n. n is always even.
//    printEvensUpTo(6) prints 2 4 6

// 5. Add x to every number in a list.
//    addToEach([1, 2, 3], 10) gives [11, 12, 13]

// 6. Count the numbers in a list that are bigger than x.
//    countBigger([5, 1, 8, 3], 4) gives 2   (5 and 8)

// 7. Glue letters from a list into one word. Don't use join.
//    joinLetters(["c", "a", "t"]) gives "cat"

// 8. Get the last item of a list.
//    lastItem([4, 7, 9]) gives 9
//    Tip: stop when only 1 item is left.

// 9. Remove every copy of a letter from a word.
//    removeChar("banana", "a") gives "bnn"


// ---------- MID ----------

// 10. Find the smallest number in a list. No Math.min.
//     minInList([5, 2, 8, 1, 9]) gives 1
//     Tip: compare the first number with the smallest of the rest.

// 11. Reverse a list.
//     reverseList([1, 2, 3]) gives [3, 2, 1]
//     Tip: reverse the rest, then put the first item at the end.

// 12. Check if a list is sorted from small to big.
//     isSorted([1, 2, 2, 5]) gives true
//     isSorted([3, 1, 2]) gives false
//     Tip: if the first is bigger than the second, return false.
//     Otherwise, check the rest. Stop when 0 or 1 items are left (that's sorted).