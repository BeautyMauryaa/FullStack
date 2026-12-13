// 1. Reverse a string. (using loop)
let str= "beauty"
let Reverse="";
for(let i=str.length-1;i>=0;i--){
    Reverse+=str[i];
}
console.log (Reverse);

// 2. Check whether a string is a palindrome.
function palindrom(str){ 
    let left=0;
    let right=str.length-1;
    for(let j=0;j<=right;j++)  {
        if (str[left]==str[right]){
            return true;
        }
        left++;
        right--;
    }
    return false;
}
console.log(palindrom("mam"))

// 3. Find the factorial of a number.
let num;
function fac(num){
    if (num <0) return -1;
    let result=1;
    for(let k=2;k<=num;k++){
        result*=k;
    }
    return result;
}
console.log(fac(5));


// 4. Print the Fibonacci series.
// function printfib(n) {
//   if (n <= 0) return [0];
//   if (n === 1) return;

//   const series =;
//   for (let m = 2; m < n; m++) {
//     series.push(series[m - 1] + series[m - 2]);
//   }
//   return series;
// }
// console.log(printfib(7)); 


// 5. Check whether a number is prime.
let number;
function checkprime(){
    if(number<=1){
        return false;
    }
    
}
// 6. Find the largest of three numbers.
// 7. Find the sum of digits of a number.
// 8. Count the number of vowels in a string.
// 9. Check whether a number is even or odd.
// 10. Find the second-largest number in an array.
// 11. Find the largest and smallest elements in an array.
// 12. Remove duplicate elements from an array.
// 13. Find the sum and average of array elements.
// 14. Count the frequency of each character in a string.
// 15. Swap two variables without using a third variable.