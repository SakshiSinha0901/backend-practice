//const name = "Sakshi";
//    let count =0;
//  count = count+1;
//console.log(name,count);

// for (let i = 1; i <= 3; i++) {
//   console.log("Task " + i);
// }

// function greet(name){
//     return ("Hello,"+ name);
// }
// console.log(greet("Sakshi"));

// function isAdult(age){
//     if(age>=18){
//         return true;
//     }else{
//         return false;
//     }
// }
// console.log(isAdult(20));

// function canEditIssue(role){
//     if(role ==="admin"){
//         return true;
//     }else{
//         return false;
//     }
// }

// console.log(canEditIssue("admin"));

// for(let i=0;i<=5;i++){
//     console.log("Task" +i); 
// }  

const issues = [
  { id: 1, title: "Pothole", status: "reported" },
  { id: 2, title: "Garbage", status: "resolved" },
];
// console.log(issues[0].title);                    // "Pothole"
// const done   = issues.filter((i) => i.status === "resolved");
const titles = issues.map((i) => i.title); 
console.log(titles);

const found  = issues.find((i) => i.id === 2);
console.log(found);