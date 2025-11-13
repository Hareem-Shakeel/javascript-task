// Write a function that filters all even numbers, then doubles them, using method chaining (filter, map)
function evenno(){
    let array=[2,6,3,7,15,8,9];
    let num;
    let newarr=array
.filter(value=> value%2==0)
.map(value=> value *value)
    return newarr;
}
evenno();