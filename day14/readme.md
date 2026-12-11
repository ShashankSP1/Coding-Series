Write a function that removes duplicate characters from a string while preserving the original order.

Examples:
Input	               Expected output
"programming"	         "progamin"
"javascript"	         "javscript"
"aabbcc"	             "abc"
"hello"	                 "helo"
"aaaa"	                 "a"

Requirements
1. Create a function named removeDuplicates(str).
2. Use loops and conditions.
3. Do not use Set, Map, or built-in methods that directly remove duplicates.
4. Preserve the original order.
5. Treat uppercase and lowercase as different characters.

Hint: Think about your Day 13 solution. You checked whether a character appeared elsewhere. Here, you need to check whether a character has already been added to your new string.
