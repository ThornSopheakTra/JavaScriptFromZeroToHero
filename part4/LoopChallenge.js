//loop sum of all num from 1 to 5

let sum = 0;
let i = 0;

while (i <= 5) {
  sum += 1;
  i++;
}
console.log(sum);

///use while loop to countdown from 5 to 1 and sotre into array
let r = 5;
let countdown = [];
while (r > 0) {
  countdown.push(r);
  r--;
}
console.log(countdown);

// ///use do-while

//  let collection =[];
//  let promptUser;

//  do {

//     promptUser = prompt("enter value:");

//     if(promptUser !== 'stop'){
//         collection.push(promptUser);
//     }
//  } while (promptUser !== 'stop');

// //use do-while add number from 1 to 3 and store in total

// let j = 1;
// let total = 0;

// do {
//   total += j;
//   i++;
// } while (j <= 3);

//use for Loop to multiple element in array and store in new array

let newArray = [];
let number = [2, 4, 6];

for (let l = 0; l <= number.length; l++) {
//   cal = number[l] * 2;

//   newArray.push(cal);

  newArray.push(number[l]*2);
}
console.log(newArray);


//use for loop list all element in array and store in a new array

let oldList=['pp','sr','btb'];
let newList=[];

for(let i=0 ;i<=oldList.length ; i++){
    newList.push(oldList[i]);
}
console.log(newList);


