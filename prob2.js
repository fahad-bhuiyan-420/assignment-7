const input = 'programming';
let count = 0

for (let i = 0; i < input.length; i++) {
    if (input[i] == 'a' || input[i] == 'e' || input[i] == 'i' || input[i] == 'o' || input[i] == 'u') {
        count += 1
    }
}

console.log(count);