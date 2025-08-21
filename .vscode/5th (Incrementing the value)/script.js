"use strict";
let increment = document.getElementById("increment");
let decrement = document.getElementById("decrement");
let value = document.getElementById("value");
let counter = 1;
increment.addEventListener("click",function(){
    counter = counter+5;
    value.textContent = counter;

});

decrement.addEventListener("click",function(){
    counter = counter-1;
    value.textContent = counter;
});
