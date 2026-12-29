function isAnagram(str1, str2){
    if(str1.length !== str2.length) return false;

    const frequency1 = new Map();
    const frequency2 = new Map();
    for(let i=0; i<str1.length; i++){
        frequency1.set(str1[i], (frequency1.get(str1[i]) || 0) +1);
        frequency2.set(str2[i], (frequency2.get(str2[i]) || 0)+1);
    }
    if(frequency1.size !== frequency2.size){
        return false;
    }
    for(const [char, count] of frequency1){
        if(frequency2.get(char) !== count){
            return false;
        }
        return true;
    }
}
console.log(isAnagram('listen', 'silent'));
