Write a JavaScript function to find the second smallest distinct number in an array.

Example:
const arr = [10, 5, 20, 8, 15, 5];

Expected output:
8

Explanation:
- Smallest number = 5
- Second smallest distinct number = 8

2. More examples
    Input            Expected output
[10, 5, 20, 8, 15]	     8
[1, 2, 3, 4, 5]	         2
[10, 10, 8, 5]	         8
[-5, -2, -10, -1]	     -5

3. Requirements
1. Create a function named secondSmallest.
2. Accept an array as an argument.
3. Use a loop (for or for...of).
4. Don't use .sort() or Math.min().
5. Find the second smallest distinct number.
6. Assume the array contains at least two distinct numbers.