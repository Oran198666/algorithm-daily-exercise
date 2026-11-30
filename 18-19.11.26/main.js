// ===================== DAY 5 =====================
// ---------- PART 1: RECURSION (BASIC) ----------
// 1. Write printEvensDown(n): print the even numbers from n down to 0.
//    printEvensDown(8) prints 8 6 4 2 0  (assume n is even)
function printEvensDown(n) {
  if (n < 0) return;

  if (n % 2 !== 0) n--;

  console.log(n);
  printEvensDown(n - 2)

}
console.log("RECURSION 1.1: ");
printEvensDown(13);

// 2. Write sumArray(arr) recursively.
//    sumArray([1, 2, 3, 4]) returns 10
function sumArray(arr) {
  if (arr.length === 0) return 0;

  return arr[0] + sumArray(arr.slice(1));
}
console.log("RECURSION 1.2: ");
console.log(sumArray([0, 0, 1, 3, 6, 8]));

// 3. Write productArray(arr) recursively.
//    productArray([2, 3, 4]) returns 24
function productArray(arr) {
  if (arr.length === 0) return 1;

  return arr[0] * productArray(arr.slice(1));
}
console.log("RECURSION 1.3: ");
console.log(productArray([2, 1, 3, 6, 8]));

// 4. Write countOccurrences(arr, x) recursively.
//    countOccurrences([1, 2, 1, 3, 1], 1) returns 3
function countOccurrences(arr, x) {
  if (arr.length === 0) return 0;

  const isMatch = (arr[0] === x) ? 1 : 0;
  return isMatch + countOccurrences(arr.slice(1), x)
}

console.log("RECURSION 1.4: ");
console.log(countOccurrences([1, 2, 1, 3, 1], 1));

// 5. Write containsValue(arr, x) recursively: return true or false.
//    containsValue([4, 7, 9], 7) returns true
function containsValue(arr, x) {
  if (arr.length === 0) return false;

  return (arr[0] === x) || containsValue(arr.slice(1), x)
}
console.log("RECURSION 1.5: ");
console.log(containsValue([1, 2, 3, 4], 3));

// 6. Write reverseArray(arr) recursively.
//    reverseArray([1, 2, 3]) returns [3, 2, 1]
function reverseArray(arr) {
  if (arr.length === 0) return [];

  return reverseArray(arr.slice(1)).concat(arr[0]);
}
console.log("RECURSION 1.6: ");
console.log(reverseArray([5, 4, 2]));

// 7. Write a recursive function countVowels(str) that returns
// how many vowels (a, e, i, o, u) are in the string str.
function countVowels(str) {
  if (str.length === 0) return 0;
  const vowels = "aeiouAEIOU";

  const isVowel = vowels.includes(str[0]) ? 1 : 0;
  return isVowel + countVowels(str.slice(1))

}
console.log("RECURSION 1.7: ");
console.log(countVowels("banana"));
console.log(countVowels("dgidfgdfagfu"));

// 8. Write repeatString(str, n) recursively.
//    repeatString("ab", 3) returns "ababab"
function repeatString(str, n) {
  if (n <= 0) {
    return ""
  };

  return str + repeatString(str, n - 1)
}
console.log("RECURSION 1.8: ");
console.log(repeatString("yalla ", 3));

// 9. Write range(a, b) recursively: return an array from a to b.
//    range(2, 5) returns [2, 3, 4, 5]
function range(a, b) {
  if (a === b) return [a];

  return [a, ...range(a + 1, b)]
}
console.log("RECURSION 1.9: ");
console.log(range(4, 8));

// 10. Write isPalindrome(str) recursively.
//     isPalindrome("racecar") returns true
//     isPalindrome("hello") returns false

function palindrome(str) {
  if (String.length <= 1) {
    return str;
  }
  return str[str.length - 1] + palindrome(str.slice(0, -1));
}
console.log("RECURSION 1.9: ");
console.log(palindrome("madam"));

// ---------- PART 2: ARRAY METHODS — LEVEL 2 (combining) ----------
const students = [
  { name: "Dana", grade: 88, group: "A", hobbies: ["chess", "music"] },
  { name: "Avi", grade: 72, group: "B", hobbies: ["football"] },
  { name: "Noa", grade: 95, group: "A", hobbies: ["music", "art"] },
  { name: "Ron", grade: 60, group: "B", hobbies: ["chess"] },
  { name: "Maya", grade: 81, group: "A", hobbies: ["art", "football"] }
];

// 1. Return the names of students with grade >= 80, sorted alphabetically.
//    Expected: ["Dana", "Maya", "Noa"]
function studentsSorted(students) {
  return students
    .filter(s => s.grade >= 80).map(s => s.name).sort()
}
console.log("ARRAY METHODS 1.1: ");
console.log(studentsSorted(students));

// 2. Return the average grade of group A.
//    Expected: 88
function avgGradeGroupA(students) {
  const groupAGrade = students.filter(students => students.group === `A`);
  const grades = groupAGrade.map(students => students.grade);
  const sumGrades = grades.reduce((acc, grade) => acc + grade, 0);
  return sumGrades / grades.length;
}

console.log("ARRAY METHODS 1.2: ");
console.log(avgGradeGroupA(students));

// 3. Return the name of the top student, without using sort.
//    Expected: "Noa"
function topStudent(students) {
  if (!students || students.length === 0) return null;

  const top = students.reduce((currentStudent, maxStudent) => {
    return currentStudent.grade > maxStudent.grade ? currentStudent : maxStudent;
  })
  return top.name;
}
console.log("ARRAY METHODS 1.3: ");
console.log(topStudent(students));

// 4. Use reduce to count the students per group.
//    Expected: { A: 3, B: 2 }
function studentsPerGroup(students) {
  let countStudentsPerGroup = {};

  for (let student of students) {
    if (countStudentsPerGroup[student.group]) {
      countStudentsPerGroup[student.group]++;
    } else {
      countStudentsPerGroup[student.group] = 1
    }
  }
  return countStudentsPerGroup;
}
console.log("ARRAY METHODS 1.4: ");
console.log(studentsPerGroup(students));

// 5. Use reduce to group the student names by group.
//    Expected: { A: ["Dana", "Noa", "Maya"], B: ["Avi", "Ron"] }

function studentNamesByGroup(students) {
  return students.reduce((acc, s) => {
    if (!acc[s.group]) {
      acc[s.group] = [];
    }
    acc[s.group].push(s.name);
    return acc;
  }, {})
}
console.log("ARRAY METHODS 1.5: ");
console.log(studentNamesByGroup(students));

// 6. Return all the unique hobbies.
//    Expected: ["chess", "music", "football", "art"]
function uniqueHobbies(students) {
  return [...new Set(students.flatMap(s => s.hobbies))];
}
console.log("ARRAY METHODS 1.6: ");
console.log(uniqueHobbies(students));

// 7. Return the names of the students who have "chess" as a hobby.
//    Expected: ["Dana", "Ron"]
function chessHobby(students) {
  return students
    .filter(s => s.hobbies.includes("chess"))
    .map(s => s.name)
}
console.log("ARRAY METHODS 1.7: ");
console.log(chessHobby(students));


// 8. Return true if any student in group B has a grade above 70.
//    Expected: true
function groupBGradeAbove70(student) {
  return student
    .filter(s => s.group.includes("B"))
    .filter(s => s.grade > 70)
    .map(s => s.name)
}
console.log("ARRAY METHODS 1.8: ");
console.log(groupBGradeAbove70(students));

// 9. Return true if every student in group A has a grade above 80.
//    Expected: true
function everyStudentInGroupAGradeAbove80(students) {
  return students
    .filter(s => s.group === `A`)
    .every(s => s.grade > 80)
}
console.log("ARRAY METHODS 1.9: ");
console.log(everyStudentInGroupAGradeAbove80(students));

// 10. Return the index of the first student with a grade below 75.
//     Expected: 1
function firstGradeBelow75(students) {
  return students
    .findIndex(s => s.grade < 75)
}
console.log("ARRAY METHODS 1.10: ");
console.log(firstGradeBelow75(students));

// 11. Return a new array where each student gets a +5 bonus, capped at 100.
//     Don't change the original array.
//     Expected grades: [93, 77, 100, 65, 86]
function plus5PointsBonus(students) {
  return students
    .map(student => ({
      ...student, grade: Math.min(100, student.grade + 5)
    }));
}
console.log("ARRAY METHODS 1.11: ");
console.log(plus5PointsBonus(students));

// 12. Return the names of the top 3 students by grade, without changing the original.
//     Expected: ["Noa", "Dana", "Maya"]
function top3Students(students) {
  return [...students]
    .sort((a, b) => b.grade - a.grade)
    .slice(0, 3)
    .map(s => s.name)
}
console.log("ARRAY METHODS 1.12: ");
console.log(top3Students(students));

// ---------- PART 3: FIBONACCI ----------

// a. Write countFibBelow(limit): return how many Fibonacci numbers are below limit.
//    countFibBelow(20) returns 8  (0 1 1 2 3 5 8 13)
function countFibBelow(limit) {
  if (limit < 0) return [];

  let fibUnder = [];
  let a = 0, b = 1;

  while (a < limit) {
    fibUnder.push(a);
    let next = a + b;
    a = b;
    b = next;
  }
  return fibUnder;
}

console.log("FIBONACCI 1.1: ");
console.log(countFibBelow(30));

// b. Write fibOddsUnder(limit): return an array of the odd Fibonacci numbers below limit.
//    fibOddsUnder(30) returns [1, 1, 3, 5, 13, 21]
function fibOddsUnder(limit){
  if (limit <0) return [];

  let a=0, b=1;
  const fibOdd = []
  while(a<limit){
    if(a%2 !==0){
      fibOdd.push(a)
    }
    let next = a+b;
    a=b;
    b = next;
  }
  return fibOdd;
}
console.log("FIBONACCI 1.2: ");
console.log(fibOddsUnder(20));

// c. Write nextFib(num): return the smallest Fibonacci number greater than num.
//    nextFib(10) returns 13
//    nextFib(13) returns 21
function nextFib(num){
  let a=0, b=1;
  while(a <= num){
    let next = a+b;
    a=b;
    b=next;
  }
  return a;
}
console.log("FIBONACCI 1.3: ");
console.log(nextFib(20));

// d. Write fibMemo(n): recursive Fibonacci with memoization
//    (store results you've already computed).
//    fibMemo(40) returns 102334155, and should run instantly.

// memo = a "notebook" that saves answers we already calculated.
// Key = n, value = the Fibonacci number at position n.
// It's outside the function so it keeps its saved answers between calls.
const memo = {};

function fibMemo(n) {
  // Base case: fib(0) = 0, fib(1) = 1.
  // For n = 0 or 1, the answer equals n, so return it directly.
  if (n <= 1) return n;

  // Check the notebook first:
  // if we already calculated fib(n), return the saved answer
  // instead of calculating it all over again.
  if (n in memo) return memo[n];

  // Not saved yet, so calculate it.
  // Each Fibonacci number = the sum of the two before it.
  const result = fibMemo(n - 1) + fibMemo(n - 2);

  // Save the answer in the notebook so we never calculate fib(n) again.
  memo[n] = result;

  return result;
}

console.log("FIBONACCI 1.4: ");
// Without memo: fib(40) takes ~330 million calls (slow).
// With memo: each n from 2 to 40 is calculated only once (instant).
// Complexity: O(n) instead of O(2^n).
console.log(fibMemo(40)); // 102334155

// ---------- PART 4: COMPLEXITY ----------

// a. What is the complexity of your fibMemo?
//O(n)
// b. What is the complexity of your reverseArray (Part 1, question 6)?
//    Think about what slice or spread costs on each call.
//O(n²)
// c. What is the complexity of your answer to Part 2, question 12?
//O(n \log n)
// d. What is the complexity of your countOccurrences (Part 1, question 4)?
//O(n²)