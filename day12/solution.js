// const isPalindrome = (str) => {
//   let newStr = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     newStr += str[i];
//   }
//   return newStr === str;
// };
// console.log(isPalindrome("Madam"));


const isPalindrome = (str) => {
    for(let i=0, j=str.length -1; i<j; i++, j--){
        if(str[i] === str[j]){
            return true;
        }
        else{
            return false
        }
    }
}
console.log(isPalindrome("madam"));