// function sortArr(arr){
//     for(let i=0; i<arr.length-1; i++){
//         for(let j=i+1; j<arr.length; j++){
//             if(arr[i]<arr[j]){
//             let temp=arr[i];
//             arr[i]=arr[j];
//             arr[j]=temp;
//         }
//         }
//     }
//     return arr;
// }
// console.log(sortArr([10, 5, 20, 8, 15, 20]));

function secondLargest(arr){
    let first = -Infinity, second = -Infinity;
    for(const n of arr){
        if(n>first){
            second = first;
            first = n;
        }
        else if(n> second && n!== first){
            second =n;
        }
    }
    return second;
}
console.log(secondLargest([10, 5, 20, 8, 15, 20]));

