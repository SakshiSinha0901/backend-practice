// 1.  Write average(list), which returns the average of a list of numbers. average([40, 75, 90]) should give 68.333.... Hint: add them up with a loop, then divide by list.length.
// function average(list){
//     let total = 0;
//     for(let i=0; i<list.length; i++){
//         total += list[i];
//     }
//     return total/list.length;
// }
// console.log(average([40, 75, 90]));

//2. From [40, 75, 90, 30], use filter to keep only the scores of 50 or more. Expected: [75, 90].
// const scores = [40,75,90,30].filter((s) => s>=50);
// console.log(scores);

//3. From [40, 75, 90], use map to give every score 5 bonus marks. Expected: [45, 80, 95].
// const bonus = [40,75,90].map((s) => s+5);
// console.log(bonus);

//4. Write highest(list), which returns the biggest number without using Math.max. highest([40, 75, 90, 30]) should give 90. Hint: start with the first item as your best so far, then compare each other item against it.

// function highest(list){
//     let high = list[0];
//     for(let i=0; i<list.length; i++){
//         if(list[i] >list[0]){
//             high = list[i];
//         }
//     }
//     return high;

// }
// console.log(highest([40,75,90,30]));

//5. Write countPassed(list), which returns how many scores are 50 or more, using filter and .length. countPassed([40, 75, 90, 30]) should give 2.
// function countPassed(list){
//     const passed = list.filter((s) => s>=50);
//     return passed.length;
    
// }
// console.log(countPassed([40,75,90,30]));

//6.

const a = [1, 2, 3]; a.map((n) => n * 2); console.log(a);