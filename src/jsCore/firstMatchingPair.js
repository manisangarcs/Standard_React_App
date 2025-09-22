const inputArray = [4, 5, 6, 7, 5, 8,2,2];
let matchingPair = [];
let found = false;

for(i=0;i<inputArray.length-1;i++){
    for(j=i+1;j<inputArray.length;j++){
        console.log("i ",i," j ",j)
        if(inputArray[i] === inputArray[j]){
            matchingPair.push(inputArray[i],inputArray[j])
            found = true
            break;
        }
    }
    if(found){
      break;  
    } 
}
if(matchingPair.length > 0){
    console.log("first Matching pair in an array ", matchingPair)
}
else{
    console.log("no matching pairs")
}
console.log("Try programiz.pro");