let number = [4, 2, 5, 1, 3];
number.sort();
console.log(number); // Output: [1, 2, 3, 4, 5]

let nums = [10, 5, 20, 15];
nums.sort((a, b) => a - b);
console.log(nums); // Output: [5, 10, 15, 20]

let num = [10, 5, 20, 15];
num.sort((a, b) => b - a);
console.log(num); // Output: [20, 15, 10, 5]    