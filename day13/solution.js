const firstNonRepeting = (str) =>{
    for(let i=0; i<str.length; i++){
        let isUnique = true;
        for(let j=0; j<str.length; j++){
            if(i !== j && str[i] === str[j]){
                isUnique = false;
                break;
            }
        }
        if(isUnique) return str[i];
    }
    return null;
}
console.log(firstNonRepeting("aabbcc"));

// const firstNonRepeting = (str) =>{
//     const count = {};
//     for(const ch of str) count[ch] = (count[ch] || 0) + 1;
//     for(const ch of str) if(count[ch] === 1) return ch;
// }
// console.log(firstNonRepeting("JavaScript"));
