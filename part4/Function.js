function maketea(typeOftea){
    return `make me ${typeOftea} please brada`;
}
let teaOrder=maketea("coffee");
console.log(teaOrder);



function tea(teaOrder){
    function confirmOrder(){
        return `confirm this is coffee`;
    }
    return confirmOrder();
}
let confirm2Order = tea('coffe');
console.log(confirm2Order);


const calculate = (price , qty) => {
    return price * qty 

}
let total=calculate(20,2);
console.log(total);





