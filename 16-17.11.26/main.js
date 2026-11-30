// ===================== DAY 4 — LEVEL 2 =====================

// ---------- PART 1: ARRAY METHODS (chaining + objects) ----------
const products = [
    { name: "Laptop", category: "tech", price: 3500, stock: 4 },
    { name: "Mouse", category: "tech", price: 80, stock: 0 },
    { name: "Desk", category: "furniture", price: 900, stock: 2 },
    { name: "Chair", category: "furniture", price: 450, stock: 0 },
    { name: "Monitor", category: "tech", price: 1200, stock: 7 },
    { name: "Lamp", category: "furniture", price: 120, stock: 10 }
];

// 1. Return the names of products that are in stock (stock > 0).
function productsInStock(products) {
    return products.filter(p => p.stock > 0).map(p => p.name);
}
console.log("question 1.1: ");
console.log(productsInStock(products));

// 2. Return the total value of all stock (price × stock, summed).
//    Expected: 26820
function stockCost(products) {
    return products.reduce((sum, p) => sum + (p.price * p.stock), 0);

}
console.log("question 1.2: ");
console.log(stockCost(products));

// 3. Return the products sorted by price, from most expensive to cheapest.
//    Don't change the original array.
function sortByPrice(products) {
    return [...products].sort((a, b) => b.price - a.price);
}
console.log("question 1.3: ");
console.log(sortByPrice(products));

// 4. Return the name of the cheapest product.
function cheapestProduct(products) {
    const cheapest = products.reduce((current, min) =>
        current.price < min.price ? current : min
    );
    return cheapest;
}
console.log("question 1.4: ");
console.log(cheapestProduct(products));

// 5. Return the names of the tech products, sorted alphabetically.
function techSorted(products) {
    return products
        .filter(p => p.category === "tech")
        .map(p => p.name)
        .sort((a, b) => a.localeCompare(b))
}
console.log("question 1.5: ");
console.log(techSorted(products));

// 6. Return the unique categories as an array.
//    Expected: ["tech", "furniture"]

function getUniqueCategories(products) {
    return [... new Set(products.map(p => p.category))];
}
console.log("question 1.6: ");
console.log(getUniqueCategories(products));

// 7. Use reduce to count the products per category.
//    Expected: { tech: 3, furniture: 3 }
function countProductsPerCategory(products) {
    let countCategories = {};

    for (let product of products) {
        if (countCategories[product.category]) {
            countCategories[product.category]++;
        } else {
            countCategories[product.category] = 1;
        }
    }
    return countCategories
}
console.log("question 1.7: ");
console.log(countProductsPerCategory(products));

// 8. Use reduce to group the product names by category.
//    Expected: { tech: ["Laptop", "Mouse", "Monitor"], furniture: ["Desk", "Chair", "Lamp"] }
function productNamesByCategory(products) {
    return products.reduce((acc, p) => {
        if (!acc[p.category]) {
            acc[p.category] = [];
        }
        acc[p.category].push(p.name);
        return acc;
    }, {})
}
console.log("question 1.8: ");
console.log(productNamesByCategory(products));

// 9. Return true if every furniture product costs under 1000.
function productCostUnder1000(products) {
    return products.filter(p => p.price < 1000 === true).map(p => p.name)
}
console.log("question 1.9: ");
console.log(productCostUnder1000(products));

// 10. Return a new array of products with a 10% discount applied to the price.
//     Keep all the other properties unchanged.
function percentDiscount(products) {
    return products.map(p => ({ ...p, price: p.price * 0.9 }));
}
console.log("question 1.10: ");
console.log(percentDiscount(products));

// ---------- PART 2: FIBONACCI ----------

// a. Write fibUnder(limit): return all Fibonacci numbers smaller than limit.
//    fibUnder(30) returns [0, 1, 1, 2, 3, 5, 8, 13, 21]
function fibUnder(limit) {
    if (limit < 0) return [];

    const fibUnder = [];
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
console.log(fibUnder(50));

// b. Write sumEvenFib(limit): return the sum of the even Fibonacci numbers below limit.
//    sumEvenFib(100) returns 44 (0 + 2 + 8 + 34)
function sumEvenFib(limit) {
    if (limit < 0) return 0;

    const fibSum = [];
    let a = 0, b = 1;

    while (a < limit) {
        fibSum.push(a);
        let next = a + b;
        a = b;
        b = next;
    }
    return fibSum.filter(f => f % 2 === 0).reduce((sum, current) => sum + current, 0)
}
console.log("FIBONACCI 1.2: ");
console.log("O log limit")
console.log(sumEvenFib(50));

///Complexity O(1)
function sumEvenFibBetterComplexity(limit) {
    if (limit < 0) return 0;

    let sum = 0;
    let a = 0, b = 1;

    while (a < limit) {
        if (a % 2 === 0) {
            sum += a;
        }
        let next = a + b;
        a = b;
        b = next;
    }
    return sum;
}
console.log("FIBONACCI 1.2: ");
console.log("O(1) lesser")
console.log(sumEvenFib(50));

//// better complexity

function sumEvenBetterFib(limit) {
    if (limit < 0) return 0;

    let a = 0, b = 1, sum =0;

    while (a<limit){
        if(a%2===0) sum += a;
        [a,b] = [b, a + b]
    }
    return sum;
}
console.log("FIBONACCI 1.2: ");
console.log("O(1) better")
console.log(sumEvenBetterFib(50));

// c. Write fibRecursive(n): return the n-th Fibonacci number using recursion.
//    fibRecursive(7) returns 13
function fibRecursive(n){
    if (n<0) return 0;
    if (n===1) return 1;

    return fibRecursive(n-1) + fibRecursive(n-2);

}
console.log("FIBONACCI 1.3: ");
console.log(fibRecursive(7));

// ---------- PART 3: RECURSION ----------

// a. Write sumDigits(n) recursively.
//    sumDigits(4821) returns 15
function sumDigits(n){
    if(n===0) return 0;
    return(n%10) + sumDigits(Math.floor(n/10));
}
console.log("recurse 1.1: ");
console.log(sumDigits(5102));

// b. Write maxRecursive(arr) recursively, with no loops and no Math.max.
//    maxRecursive([3, 9, 2, 7]) returns 9
function maxRecursive(arr){
    if(arr.length ===0) return null;
    if(arr.length === 1) return arr[0];
    const first = arr[0];
    const max = maxRecursive(arr.slice(1));
    return first > max ? first : max;
}
console.log("recurse 1.2: ");
console.log(maxRecursive([5, 1, 0, 2]));

// c. Write flatten(arr) recursively, with no .flat().
//    flatten([1, [2, [3, 4]], 5]) returns [1, 2, 3, 4, 5]
function flatten(arr){
    let result = [];

    for (let i = 0; i<arr.length;i++){
        let current = arr[i];

        if(Array.isArray(current)){
            result = result.concat(flatten(current))
        }else{
            result.push(current)
        }
    }
    return result;
}
console.log("recurse 1.3: ");
console.log(flatten([1, [2, [3, 4]], 5]));


// ---------- PART 4: COMPLEXITY ----------

// a. What is the complexity of your fibRecursive from 2c?

// b. What is the complexity of your answer to question 3 (sort by price)?

// c. Checking whether each of n items exists in another array using includes.
//    What is the complexity?

// d. The same as c, but the other array is converted to a Set first and you use has.
//    What is the complexity?