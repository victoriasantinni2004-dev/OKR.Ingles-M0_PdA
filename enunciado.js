function sumArray(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }
  return total;
}

// Teste:
console.log(sumArray([1, 2, 3, 4])); // Output: 10
