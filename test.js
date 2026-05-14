function countDuplicate(arr){
    for(let i = 0; i<arr.length; i++){
        var count = 0;
        for(let j = 0; j<arr.length; j++){
            if(arr[i] === arr[j]){
                count++;
            }
        }
        if(arr.indexOf(arr[i]) === i && count>=1){
            console.log(arr[i], count);
        }
    }
}


// function removeDuplicates(arr){
//     const unique = [...new Set(arr)]
//     console.log("Unique: ", unique);
// }

countDuplicate(["Apple", "Oranage", "Banana", "Apple", "Banana"]);