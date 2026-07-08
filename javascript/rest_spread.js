function collectValue(...args){
    //rest
    console.log(args)
}
let values=[1,2,3,4,'hello']
collectValue(...values) //spread

(function(val1,val2){
    console.log(`Hello`)
})()