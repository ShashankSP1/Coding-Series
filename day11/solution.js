// function countVowels(str){
//     let count = 0;
//     for(let i=0; i<str.length; i++){
//         if(str[i] === 'a' || str[i] === 'e' || str[i] === 'i' || str[i] === 'o' || str[i] === 'u' || 
//             str[i] === 'A' || str[i] === 'E' || str[i] === 'I' || str[i] === 'O' || str[i] === 'U'){
//                 count++;
//             }
//     }
//     return count;
// }
// console.log(countVowels("JavaScript"));

function countVowels(str){
    let count = 0;
    for(let i=0; i<str.length; i++){
        let char = str[i].toLowerCase();
        if(char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u'){
            count++;
        }
    }
    return count;
}

console.log(countVowels("AididiE"));
