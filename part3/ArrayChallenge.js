

//Array 


let fruits =['a' , 'b' , 'c' , 'd'];

const fruits2 =  fruits[0];
console.log(fruits2);


let city=['pp','ty','sr','ny'];

const favcity = city[2];
console.log(favcity);


/// change value of array
let color = ['red' , 'blue' , 'black' , 'green'];
color[1] = 'brown';
console.log(color);


// add element to array using PUSH method

let  array=['a' ,'b' , 'c' , 'd' , 'f' , 'e'];
array.push('x');
array[array.length] = 'z';
console.log(array);

console.log(array);


///remove last element of array using POP method and store in a variable name last 

let arrayz=['cat' , 'car','dog' , 'rat'];
const last = arrayz.pop();
console.log(last);


//create a soft copy of an array

let pptea =['ppp' , 'usa' ,'uk'];
let softcopy = pptea;
console.log(softcopy);


////create a hard copy of an array
let topf=['apple','banana','orange'];
let hardcopy =[...topf];
topf.pop();
console.log([...hardcopy]);


//Merge 2 array into one array

let europe =['uk' , 'LA'];
let asia =['beijing','pp'];

let world = europe.concat(asia)
console.log(world);


//find the length of array

let arraye =['tea','coffe','water','chai','wine'];

let arrayLength=arraye.length;
console.log(arrayLength);


//check element exist in array

let seen=['dog' , 'cat','fruit','hooman'];

let exist =seen.includes('Fruit');
console.log(exist);
