function findEven(arr) {
    const arr2 = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 == 0) {
            arr2.push(arr[i])
        }
    }
    return arr2
}

const arr = [1,2,3,4,5,6];
console.log(findEven(arr))