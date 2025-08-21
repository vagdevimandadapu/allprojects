// let userName = prompt("is seat available?");
// let userAge = prompt("is your age above 50?");
// let userCard = prompt("Do you have an adharCard?");

// if(userName=="yes" && userAge>=50 && userCard=="yes"){
//     console.log("Come, and take your seat");
// } else{
//     console.log("You are not allowed , fuck off!!!");
// }


const seatAvailable = document.getElementById("seatAvailable");
const ageAbove50 = document.getElementById("ageAbove50");
const hasAadhar = document.getElementById("hasAadhar");
const checkButton = document.getElementById("checkStatus");
const passengerStatus = document.getElementById("status");

checkButton.addEventListener("click", function () {
  let isSeatAvailable = seatAvailable.checked;
  let isAgeAbove50 = ageAbove50.checked;
  let hasAadharCard = hasAadhar.checked;
  if(isSeatAvailable){
    console.log("seat is available");
    if(isAgeAbove50>=50){
        console.log("passanger is above 50");
        if(hasAadharCard){
            console.log("Has AadharCard");
            alert("Please have your seat");
        } else{
            console.log("You dont have Aadhar card");
        }
    } else{
        console.log("Seat is available , but your not 50 years");
    }
  } else{
    console.log("Seat is not available");
    passengerStatus.textContent = "Seat is not available"
  }
});



