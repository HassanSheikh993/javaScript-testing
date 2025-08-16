// Lesson: Writing your first tests
export function max(a, b) {
  if (a > b) return a;
  else if (b > a) return b;
  return a;
}

// Exercise
export function fizzBuzz(n) {
  if (n % 3 === 0 && n % 5 === 0) return 'FizzBuzz';
  if (n % 3 === 0) return 'Fizz';
  if (n % 5 === 0) return 'Buzz';
  return n.toString();
}

// Even Odd
export function checkEvenOdd(num){
  if(num%2 === 0) return true;
  return false
}

// Reverse String
export function reverseString(txt){
 const split =txt.split('')
 const reverse = split.reverse()
 const result = reverse.join('')
 return result
}

// Find Max in Array
export function maxElement(arr){
  console.log(arr.length)
  let temp = arr[0];
  for(let i=0 ; i<arr.length; i++){
    if(temp < arr[i]){
      temp = arr[i]
    }
  }
  return temp
}





