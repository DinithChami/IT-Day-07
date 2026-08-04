// let Num = Math.random() * 10 + 1;
// let randomNum = Math.floor(Num);
// console.log(randomNum);

// function btnGuessNumberOnAction() {
//     Swal.fire({
//         title: "Custom width, padding, color, background.",
//         width: 600,
//         padding: "3em",
//         color: "#716add",
//         background: "#fff url(/images/trees.png)",
//         backdrop: `
//     rgba(0,0,123,0.4)
//     url("won.gif")
//     left top
//     no-repeat  `
//     });
// }

//--------------------------------------------------------------

//  let : 
//  var : not use 
//  const : use the arrays

//--------------------------------------------------------------

// {
//     var studentName = "saman";
//     let age = 18;
// }

// console.log(studentName);
// console.log(age);

// ------------- const ---------------------------------------

// const customerList = [];

// customerList.push("saman");

// console.log(customerList);

// customerList = "saman"

// console.log(typeof customerList);

// --------------- Array method---------------------------------------

// const customerList = [];

// customerList.push(1);
// customerList.push(2);
// customerList.push(3);

// let revAr = customerList.reverse();

// console.log(revAr);

const products = [
    {name : "bun",inStock : true},
    {name : "car",inStock : false},
    {name : "bat",inStock : true},
    {name : "van",inStock : false},
];

// let inStockItems = products.filter(product => product.inStock == false)
// console.log(inStockItems);

let inStockItems = products.filter(
    function (product) {
        return productFilter(product)
    }
)

function productFilter(product) {
    return product.inStock == true;
}

console.log(inStockItems);



