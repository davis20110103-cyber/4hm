function doubleArray(arr) {
    return arr.map(num => num * 2);
}

console.log(doubleArray([1, 2, 3])); // [2, 4, 6]
console.log(doubleArray([4, 1, 1, 1, 4])); // [8, 2, 2, 2, 8]
console.log(doubleArray([2, 2, 2, 2, 2, 2])); // [4, 4, 4, 4, 4, 4]

function removeEverySecond(arr) {
    return arr.filter((_, index) => index % 2 === 0);
}

console.log(removeEverySecond(['Привет', 'Пока', 'Снова привет']));

console.log(removeEverySecond([1,2,3,4,5,6,7,8,9,10]));


console.log(removeEverySecond(['Пока', {'Цвет': 'Синий'}]));


function invertArray(arr) {
    return arr.map(num => -num);
}

console.log(invertArray([1, 2, 3, 4, 5]));


console.log(invertArray([1, -2, 3, -4, 5]));

console.log(invertArray([])); // []
console.log(invertArray([0])); // [0]

function firstElements(arr, n) {
    return arr.slice(0, n);
}

console.log(firstElements([0, 1, 2, 3, 5, 8, 13], 3));


console.log(firstElements([0, 1, 2, 3, 5, 8, 13], 5));

function divisibleByIndex(arr) {
    return arr.filter((num, index) => {
        return index !== 0 && num % index === 0;
    });
}

console.log(divisibleByIndex([22, -6, 32, 82, 9, 25]));


console.log(divisibleByIndex([68, -1, 1, -7, 10, 10]));


console.log(divisibleByIndex([11, -11]));


function replaceStrings(arr) {
    return arr.map(item => {
        return typeof item === 'string' ? null : item;
    });
}

console.log(replaceStrings([4, 6, 'Ivan', 5, 'Denis']));
