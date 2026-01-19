function duplicate(arr) {
    const arr2 = [];
    for (let i = 0; i < arr.length; i++) {
        if (!arr2.includes(arr[i])) {
            arr2.push(arr[[i]])
        }

    }
    return arr2
}

const arr = [1,2,2,3,4,4];
console.log(duplicate(arr));
