// P1
// var name=window.prompt("Enter your name");
// var age=+window.prompt("Enter your age");
// var dateOfBirth=2026-age;
// console.log(`Hello ${name}! You are ${age} years old and you were born around ${dateOfBirth}`);


//P2
// Math.floor(10/4)==>2
// Math.round(2/3)==>1
// value.toFixed(amount of digits after the .)==>  gets the round, get exactly the amount of zeros we want after the . , converts to string
//
// var egp=+window.prompt("Enter the amount in egyptian pounds");
// var usd=(egp/47.22).toFixed(2);
// var eur=(egp/54.35).toFixed(2);
// var gbp=(egp/61.95).toFixed(2);
// console.log(`${egp} EGP = $${usd} USD, €${eur} EUR, £${gbp} GBP`);


//P3
// var num=+window.prompt("Give me a number");
// if(num%2===0)console.log(`${num} is an even number`);
// else console.log(`${num} is an odd number`);


//P4
// var date =+window.prompt("Enter the hour between 0 and 23");
// while(date<0||date>23){
//     date=+window.prompt("Incorrect hour   enter the hour between 0 and 23")
// }
// if(date<=11){
//     console.log("Good morning!");
// }
// else if(date<=17){
//     console.log("Good afternoon!");
// }
// else{
//     console.log("Good evening!");
// }


//P5
// var score1=+window.prompt("Enter score for the first subject");
// var score2=+window.prompt("Enter score for the second subject");
// var score3=+window.prompt("Enter score for the third subject");
// var avg=(score1+score2+score3)/3;
// avg =avg.toFixed(2);
// if(avg>=50){
// console.log(`Average: ${avg}, Status: Pass`);
// }
// else{
//     console.log(`Average: ${avg}, Status: Fail`);
// }


//P6
// var num1=+window.prompt('Enter the first number');
// var num2=+window.prompt('Enter the second number');
// var op=window.prompt('Enter the operator');
// switch (op) {
//     case '+':
//         console.log(`${num1}+${num2} = ${num1+num2}`);
//         break;
//     case '-':
//         console.log(`${num1}-${num2} = ${num1-num2}`);
//         break;
//     case '*':
//         console.log(`${num1}*${num2} = ${num1*num2}`);
//         break;
//     case '/':
//         console.log(`${num1}/${num2} = ${num1/num2}`);
//         break;

//     default:
//         console.log('U entered a wrong operator')
//         break;
// }


//P7
// var num =+window.prompt('Enter a num');
// for(var i=1;i<11;i++)
//     console.log(`${num}*${i} = ${num*i}`);


//P8
// var output='';
// for(var i=2;i<=10;i++)
//     if(i%2===0)
//         output+=i;
// console.log(output) ;   


//P9
// var num=+window.prompt('Enter the num');
// for(var i=num-1;i>1;i--)
//     num*=i;
// console.log(num);


//P10
//Math.log(num)==> finds its log with e
// Math.log10(num)==>finds its log with 10
// var i=2;
// while(i*i<=50*Math.log10(i)){
//     i++;
// }
// console.log(i);


//P11
// var num1=+window.prompt("Enter the first number");
// var num2=+window.prompt("Enter the second number");
// num1+=num2;
// num2-=num1;
// if(num2<0)num2*=-1;
// num1-=num2;
// if(num1<0)num1*=-1;
// console.log(`After swapping : num1:${num1} num2:${num2}`);


//P12
// var age =+window.prompt('Enter your age');
// var hasTicket =window.prompt('Do you have a ticket?');
// while(hasTicket.toLowerCase()!=='no'&&hasTicket.toLowerCase()!=='yes'){
//     var hasTicket =window.prompt('wrong input for the ticket');
// }
// if(age>=18||hasTicket.toLowerCase()==='yes')
//     console.log("Access granted: true");
// else
//     console.log("Access granted: false");


//P13
// var num1=+window.prompt("Enter the first number");
// var num2=+window.prompt("Enter the second number");
// var num3=+window.prompt("Enter the third number");
// if(num1>=num2){
//     if(num1>=num3){
//         console.log(`Largest number is : ${num1}`);
//     }
//     else{
//         console.log(`Largest number is : ${num3}`);
//     }
// }
// else if(num2>num1){
//     if(num2>=num3){
//         console.log(`Largest number is : ${num2}`);
//     }
//     else{
//         console.log(`Largest number is : ${num3}`);
//     }
// }


//P14
// var hours=+window.prompt("Working hours");
// var rate =+window.prompt("Money per hour");
// if(hours>40){
//     console.log(`Regular: $${(40)*rate}, Overtime: $${(hours-40)*rate*1.5}, Total: $${(3*(hours/2)-20)*rate}`);
// }
// else{
//     console.log(`Regular: $${(hours)*rate}, Overtime: $0, Total: $${hours*rate}`);
// }2


//P15
// var weight=+window.prompt('Enter your weight in kg');
// var height=+window.prompt('Enter your height in meter');
// var bmi=Number((weight/(height**2)).toFixed(2));
// if(bmi<18.5){
// console.log(`BMI: ${bmi} - Underweight`)
// }
// else if(bmi<24.9){
//     console.log(`BMI: ${bmi} - Normal weight`)
// }
// else if(bmi<29.9){
//     console.log(`BMI: ${bmi} - Overweight`)
// }
// else{
//     console.log(`BMI: ${bmi} - Obese`)
// }


//P16
// var purchase =+window.prompt("Enter th amount purchased");
// var tax =Number((purchase/10).toFixed(2));
// var discount=0;
// if(purchase>100)discount=Number((purchase/20).toFixed(2));
// var total=purchase+tax-discount;
// console.log(`Subtotal: $${purchase}, Tax: $${tax}, Discount: $${discount}, Final: $${total}`);


//P17
// var state =+window.prompt("Enter the number of the operation");
// switch(state){
//     case 1:
//         var balance=+window.prompt("Enter your balance");
//         console.log(`Your balance is: $${balance}`);
//         break;
//     case 2:
//         var withdraw=+window.prompt("Enter the amount you want to withdraw");
//         var balance=+window.prompt("Enter your balance");
//         if(withdraw>balance){
//             console.log("Your balance isn't enough :(");
//         }
//         else{
//          balance-=withdraw;
//             console.log(`Withdrew $${withdraw}. New balance: $${balance}`);
//         }
//         break;
//     case 3:
//         var deposit=+window.prompt("Enter the amount you want to deposit");
//         var balance=+window.prompt("Enter your balance");
//         console.log(`Deposited $${deposit}. New balance: $${deposit+balance}`);
//         break;
//     default:
//         console.log("Wrong operation select between 1,2 and 3");
//         break;    
// }


//P18
// var output='';
// for(var i=1;i<=100;i++){
//     if(i%3===0)
//         output+='Fizz';
//     if(i%5===0){
//         output+='Buzz'
//         output+=" ";
//         continue;
//     }
//     if(i%3!==0&&i%5!==0){
//         output+=i;
//     }
//     output+=" ";

// }
// console.log(output);


//P19
// var output='';
// var num=+window.prompt("Enter the amount of stars");
// for(var i=1;i<=num;i++){
//     output+='*';
//     console.log(output);
// }
//using nested loops 
// var num=+window.prompt("Enter the amount of stars");
// for(var i=1;i<=num;i++){
//     var output='';
//     for(var j=1;j<=i;j++){
//         output+='*';
//     }
//     console.log(output);
// }
// Both works


//P20
// var num=+window.prompt("Enter your number");
// var output=0;
// while(num){
//     output+=(num)%10;
//     num=Math.floor(num/10);
// }
// console.log(output);


