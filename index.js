/* IIFE syntax: (funtion {

})()  */
let x = function () {
    new promise((resolve, reject) => {


    })
    setTimeout(() => {
        resolve(234);
    }, 3000)
}
    (async () => {
        let a = await x();
        console.log(a)
        let b = await x();
        console.log(b)
        let c = await x();
        console.log(c)
    })()