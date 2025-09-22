const inputArray = [3, 5, 2, 9, 6, 1, 7, 4, 8, 2, 5, 9, 10, 3, 6, 7, 1, 8, 4, 9];
let matchingPair = [];
let found = false;

for(i=0;i<inputArray.length-2;i++){
    for(j=i+1;j<inputArray.length;j++){
        if(inputArray[i] === inputArray[j]){
            inputArray.splice(j,1)
        }
    }
}
console.log("Unique array ",inputArray)