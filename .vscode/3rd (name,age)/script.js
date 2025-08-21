let suressh,nareesh,rameesh;
let cuuurentAge = 0;
suressh = Number(prompt("What's your age?"));
thankyouMsg("vagdevi",suressh);

nareesh = Number(prompt("What is your age?"));
thankyouMsg("Nareesh",nareesh);

rameesh = Number(prompt("What is your age?"));
thankyouMsg("Rameesh",rameesh);



function thankyouMsg(name,age){
    
    console.log(`${name} : age is: ${age||"Not answered"}`);
    if(age>18){
        console.log(`${name} you got the driving license`);
        console.log("Noe FUCK OFF !!!")
    } else{
        console.log(`${name} you have to wait till ${18-age} years`);
    }
    cuuurentAge+=age;
    console.log(`Current Age is: ${cuuurentAge}`);
    console.log("Thank you for answering");
} 