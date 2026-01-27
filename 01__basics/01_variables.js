const accountId = 1010
let accountEmail = "yash@gmail.com"
var accountPassword = "1221"
accountCity = "kolhapur"

//accountId = 2 // not allowed because this is constant

accountEmail = "sumit.com"
accountPassword = "0990"
accountCity = "pune"

console.log(accountId);

/*
prefer not to use  var
because of issue in block scope and functional scope
*/

console.table([accountPassword,accountEmail,accountCity])
