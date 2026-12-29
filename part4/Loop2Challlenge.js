
//////skip one element in array 
let array =['UK',"USA",'EARTH',"MARS","SPACE"];
let newArray=[];

for(let i=0 ; i<=array.length ; i++){
    
    if(array[i] === 'USA' || array[i] === 'usa'){
        continue;
    }
    newArray.push(array[i])

}
console.log(newArray);


//