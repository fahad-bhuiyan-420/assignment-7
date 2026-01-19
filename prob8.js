function capitalize(str) {
    const arr = str.split(' ');
    const str2 = ''
    for (let i = 0; i < arr.length; i++) {
        arr[i] = arr[i][0].toUpperCase() + arr[i].slice(1)
    }
    return arr.join(' ')
}

const str = 'hello world';
console.log(capitalize(str))