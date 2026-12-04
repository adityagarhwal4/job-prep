const countOccurrences = (arr, tgtNum) => {
    let counter = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === tgtNum) {
            counter++;
        }
    }

    return counter;
}

console.log(countOccurrences([1, 2, 3, 4, 5, 3, 4, 5], 5));