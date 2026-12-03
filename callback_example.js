/*                                                      Esimerkki
 ÄsetTimeout(doSomething,2000);

function doSomething(){
    console.log("Demonstrating the callbacks");
}
console.log("The application is started");

setTimeout(doSomething, 2000);  //                       a)
    function doSomething() {
        console.log("Demonstrating the callbacks");
}
console.log("The application is started");
*/

setTimeout(function () {  //                             b)
    console.log("Demonstrating the callbacks");
}, 2000);
console.log("The application is started");