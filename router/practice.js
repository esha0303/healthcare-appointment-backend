// // let details="swiss";
// // let arr2="";
// // for(let i=0;i<details.length;i++){
// //     let count=0;
// //     for(let j=0;j<details.length;j++){
// //         if(details[i]===details[j]){
// //             count++;
// //         }

// //     }
// //     if(count==1){
// //         console.log(details[i])
// //     }
// // }
// // export default details;

// let str="education"
// let vow=["a","e","i","o","u"]
// let res=""
// for(let i=0;i<str.length;i++){
// if(!vow.includes(str[i])){
//     res=res+str[i];
// }
// }
// console.log(res)

// // let isvow=false;
// // for(let j=0;j<vow.length;j++){
// //     if(str[i]===vow[j]){
// //         isvow=true;
// //         break;
// //     }
    
// // }
// // if(!isvow){
// //     res=res+str[i]
// // }
// // }
// // console.log(res);
// export default str;

// let str="1234"
// let res="";
// for(let i=str.length-1;i>=0;i--){
//     res=res+str[i]
// }
// console.log(res)
// export default str;

// let str=1234;
// let res=0;
// while ( str>0){
// let lastdigit= str%10;
// res=res*10+lastdigit
// str=Math.floor(str/10);
// }
// console.log(res);
// export default str;
let str=987654;
// console.log(str.length)
let count=0;
let i;
for(;str>0;str=Math.floor(str/10)){
    count++;
}
console.log(count);
export default str;