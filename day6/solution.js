// function reverseArray(arr){
//     let rev = [];
//     for(let i=arr.length-1; i>=0; i--){
//         rev.push(arr[i]);
//     }
//     return rev;
// }
// console.log(reverseArray([1, 2, 3, 4, 5, 6]));

// function reverseArray(arr){
//     for(let i=0, j=arr.length-1; i<j; i++, j--){
//         let temp = arr[i];
//         arr[i]= arr[j];
//         arr[j]= temp;
//     }
//     return arr;
// }
// console.log(reverseArray([1, 2, 3, 4, 5, 6]));

function reverseArray(arr){
    for(let i=0, j=arr.length-1; i<j; i++, j--){
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}
console.log(reverseArray([1, 2, 3 , 4, 5, 6]));
