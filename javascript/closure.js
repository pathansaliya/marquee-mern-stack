//scope chain
//lexical scope
//bind method allow to bind object with function and return a new function
//apply directly call the function and set the "this" context and any no of arguments passed to the function
//
function outer(){
    let count=0;
    function inner(){
       count++;
       return count
    }
    return inner;
}
outer()
const fun=outer()
console.log(fun())
console.log(fun())

function createArray() {
    let arr = [];
    return {
        push(value) {
            arr.push(value);
        },
        getElement(index) {
            if (index >= 0 && index < arr.length) {
                return {
                    index: index,
                    element: arr[index]
                };

            }

            return "Element NOT FOUND!";
        },

        getArray() {
            return arr;
        }

    };

}
let myArr=createArray()
myArr.push(5)
myArr.push(6)
myArr.push(7)
myArr.push(8)
console.log(myArr.getElement(1))
console.log(myArr.getArray())
