const removeDuplicates = (str) =>{
  let result = "";
  for(let i=0; i<str.length; i++){
    let repeat = false;
    for(let j=0; j<i; j++){
      if(str[i] === str[j]){
        repeat = true;
        break;
      }
    }
    if(!repeat) result += str[i];
  }
  return result;
};

console.log(removeDuplicates("Hello"));
