Write a JavaScript function to find the second largest distinct number in an array.

Example:
const arr = [10, 5, 20, 8, 15, 20];

Expected output:
15

Why?
- Largest number = 20
- Second largest distinct number = 15
Notice that 20 appears twice, but we need the second largest distinct number.
2. More examples
Input	                  Expected output
[10, 5, 20, 8, 15]          15
[1, 2, 3, 4, 5]	            4
[10, 10, 8, 5]	            8
[-5, -2, -10, -1]	        -2

3. Requirements
1. Create a function named secondLargest.
2. Accept an array as an argument.
3. Use a for loop.
4. Do not use .sort() or Math.max().
5. Find the second largest distinct number.
6. Assume the array contains at least two distinct numbers for now.