function secondSmallest(arr){
    let first = Infinity, second = Infinity;
    for(const n of arr){
        if(n<first){
            second = first;
            first = n;
        }
        else if(n<second && n!== first){
            second =n;
        }
    }
    return second;
}
console.log(secondSmallest([10, 5, 20, 8, 15, 20]));

console.log(Infinity > Number.MAX_VALUE);
// true

console.log(Number.MAX_VALUE);
// 1.7976931348623157e+308

console.log(Infinity - 100);
// Infinity

console.log(Number.MAX_VALUE + Number.MAX_VALUE);
// Infinity
