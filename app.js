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

// const products = [
//     {name : "bun",inStock : true},
//     {name : "car",inStock : false},
//     {name : "bat",inStock : true},
//     {name : "van",inStock : false},
// ];

// let inStockItems = products.filter(product  => product.inStock == false)
// console.log(inStockItems);

// let inStockItems = products.filter(
//     function (product) {
//         return productFilter(product)
//     }
// )

// function productFilter(product) {
//     return product.inStock == true;
// }

// console.log(inStockItems);

//------------------step 01 ------------------------

// function getsum(num1,num2){
//     return num1 + num2;
// }

// getsum(10,20)

//------------------step 02 ------------------------

// let getsum = function(num1,num2){
//     return num1 + num2;
// }

// console.log(getsum(10,20));

//------------------step 03 ------------------------

// let getSum = (num1, num2) => {
//     return num1+num2;
// }

// console.log(getSum(10,20));

//------------------step 04 ------------------------

// let getSum = (num1, num2) => num1+num2;

// console.log(getSum(10,20));

//------------------step 05 ------------------------

// let sample = txtvalue => {
//     return txtvalue;
// }

// console.log(sample("Hi saman"))

//------------------step 06 ------------------------

// let sample = txtvalue => txtvalue;
// console.log(sample("Hi saman"))

//---------------------------------------------------------------

// const productsList = [
//     { name: "bun", inStock: true },
//     { name: "car", inStock: false },
//     { name: "bat", inStock: true },
//     { name: "van", inStock: false },
// ];

// for(product of productsList){
//     console.log(product);
// }

// productsList.forEach(product => console.log(product));

//-----------------------------------------------------------------

// const latterLirst =["B","A","D","C"];
// let sortAr = latterLirst.toSorted();
// console.log(sortAr);

//-----------------------------------------------------------------

// const employeSalary = [75000,25000,45000,55000];
// let newSalaryArry = employeSalary.map(salary=>salary*2);
// console.log(newSalaryArry);

//-----------------------------------------------------------------

// const studentList = [
//     {id:"001",name:"saman"},
//     {id:"002",name:"kamal"},
//     {id:"003",name:"wimal"},
//     {id:"004",name:"ranil"}
// ];


// let student = studentList.find(student=>student.id==="003");
// console.log(student);

//----------------------------------------------------------------
//                          Josn
//----------------------------------------------------------------

fetch("https://jsonplaceholder.typicode.com/todos").then(res=>res.json()).then(data=>{
    console.log(data);

    let tblTodoList = document.getElementById("tblTodoList");

    let body=""

    data.forEach(element => {
        body+= `
                <tr>
            <td>${element.id}</td>
            <td>${element.title}</td>
            <td>${element.userId}</td>
            <td>${element.completed}</td>
        </tr>
        `
    });

    tblTodoList.innerHTML=body;


})
