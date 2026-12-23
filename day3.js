//1.
const issues = [
  { id: 1, title: "Pothole on Main Road", category: "road", status: "reported" },
  { id: 2, title: "Garbage not collected", category: "garbage", status: "resolved" },
  { id: 3, title: "Broken streetlight", category: "streetlight", status: "in_progress" },
  { id: 4, title: "Water leakage", category: "water", status: "reported" },
];

//2.
// function titlesOf(issues,status){
//     return issues.filter((i => i.status === status)).map((i) => i.title);
    
// }
// console.log(titlesOf(issues, "reported"));

//3.  IMPORTANT 

// Write countByStatus(issues), which returns an object like { reported: 2, resolved: 1, in_progress: 1 }.
// function countByStatus(issues){
//     const count = {};
//     for(const items of issues){
//         if(count[items.status] === undefined){
//             count[items.status] = 1;
//         }else{
//             count[items.status]+=1;
//         }
//     }
//     return count;
// }
// console.log(countByStatus(issues));

// 4. Write updateStatus(issues, id, newStatus), which finds the issue with that id, changes its status, and returns that issue. If no issue has that id, return null.
// function updateStatus(issues, id, newStatus){
//     const issue = issues.find((i)=>i.id===id);
//     if(issue === undefined){
//         return null;
//     }else{
//         issue.status = newStatus;
//     }
//     return issue;
// }
// console.log(updateStatus(issues, 1, "resolved"));

// 5. Write describe(issue), which returns a sentence like "Pothole (road) is reported".

// function describe(issue){
//     return `${issue.title} (${issue.category}) is ${issue.status}`;
// }
// console.log(describe(issues[0]));

//6.
const user = { name: "Sakshi" }; 
console.log(user.age); 
console.log(user.name.length);