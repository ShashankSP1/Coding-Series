const mostFrequentChar = (str) => {
    if(str.length === 0) return null;

    const freq = {};
    let maxCount = 0;
    let maxChar = "";

    for(let i=0; i<str.length; i++){
        let char = str[i];

        freq[char] = (freq[char] || 0)+1;

        if(freq[char]>maxCount){
            maxCount = freq[char];
            maxChar = char;
        }
    }
    return maxChar;
}
console.log(mostFrequentChar("JavaScriipt"));