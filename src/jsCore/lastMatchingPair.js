const inputArray = [3, 5, 2, 9, 6, 1, 7, 4, 8, 2, 5, 9, 10, 3, 6, 7, 1, 8, 4, 9];;
let matchingPair = [];
let found = false;

for(i=inputArray.length-1;i>0;i--){
    for(j=i-1;j>=0;j--){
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
    console.log("Last Matching pair in an array ", matchingPair)
}
else{
    console.log("No Matching Pairs")
}
