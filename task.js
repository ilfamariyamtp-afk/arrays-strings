// Write a JavaScript function to reverse a string.
function ReverseString(str) {
  return str.split("").reverse().join("");
}
console.log(ReverseString("hello"));

// Write a JavaScript function to check for palindrome.
function CheckPalindrome(str) {
  return str === str.split("").reverse().join("");
}
console.log(CheckPalindrome("madam"));
console.log(CheckPalindrome("hello"));

// Write a JavaScript function to count character frequency.
function Countcharactersfrequency(str) {
  let frequency = {};
  for (let char of str) {
    frequency[char] = (frequency[char] || 0) + 1;
  }
  return frequency;
}
console.log(Countcharactersfrequency("banana"));

// Write a JavaScript function to find the longest word.
function FindLongestword(str) {
  let words = str.split(" ");
  let longest = "";
  for (let word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }
  return longest;
}
console.log(FindLongestword("JavaScript is an amazing language"));

// Write a JavaScript function to remove duplicate characters.
function removeDuplicateCharacters(str) {
  let result = "";

  for (let i = 0; i < str.length; i++) {
    if (result.indexOf(str[i]) == -1) {
      result += str[i];
    }
  }

  return result;
}

let str = "programming";
console.log(removeDuplicateCharacters(str));

// Write a JavaScript function to find the second largest number.
function secondLargest(arr) {
  arr.sort((a, b) => b - a);

  return arr.find((num) => num !== arr[0]);
}

console.log(secondLargest([5, 2, 8, 1, 8, 6]));

// Write a JavaScript function to remove duplicates from an array.
function removeDuplicates(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (result.indexOf(arr[i]) == -1) {
      result.push(arr[i]);
    }
  }

  return result;
}

let arr = [1, 2, 2, 3, 4, 4, 5];
console.log(removeDuplicates(arr));

// Write a JavaScript function to find missing number.
function findMissingNumber(arr) {
  let n = arr2.length + 1;
  let total = (n * (n + 1)) / 2;

  let sum = 0;
  for (let i = 0; i < arr2.length; i++) {
    sum += arr2[i];
  }

  return total - sum;
}

let arr2 = [1, 2, 3, 5];
console.log(findMissingNumber(arr));

// Write a JavaScript function to rotate an array.
function rotateArray(arr, k) {
  for (let i = 0; i < k; i++) {
    let last = arr.pop();
    arr.unshift(last);
  }
  return arr;
}

let numbers = [1, 2, 3, 4, 5];
let k = 2;

console.log(rotateArray(numbers, k));
