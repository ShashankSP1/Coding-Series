function reverseString(string){
    let revArr="";
    for(let i=string.length-1; i>=0; i--){
        revArr += string[i];
    }
    return revArr;
}
console.log(reverseString("hello"));

// const reverseString = str => str.split("").reverse().join("");
// const reverseString = str => [...str].reverse().join("");
