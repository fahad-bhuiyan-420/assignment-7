function largest(arr) {
    let max = -99999
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i]
        }
    }
    return max
}

const numbers = [10, 5, 20, 88]
console.log(largest(numbers))