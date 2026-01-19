const variable = 'madam';
let string = '' 
for (let i = variable.length-1; i >= 0; i--) {
    string += variable[i]
}
console.log(string === variable)