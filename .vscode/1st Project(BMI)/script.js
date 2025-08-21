let bmiForm = document.querySelector(".bmi-form");
bmiForm.addEventListener("submit", function (e) {
  //To prevent the default behavior of the form submission
  e.preventDefault();
  // e.target refers to the form element
  const form = e.target;

  // Access individual form elements using e.target
  const name = (form.querySelector("#name").value);
  const weight = Number(form.querySelector("#weight").value);
  let height = +(form.querySelector("#height").value);

  height = height/100;
  let BMI = +((weight/height**2).toFixed(2));
  if(BMI<18.5?console.log("Thin"):BMI>25?console.log("Fat"):console.log("Normal"));
  //Uncomment below code after writing your logic
  form.querySelector("#result").textContent = `${name}, You are ${result}`;
});

//Below code is reset the form - will explain later
document.querySelector("#reset").addEventListener("click", function (e) {
  bmiForm.querySelector("#name").value = "";
  bmiForm.querySelector("#weight").value = "";
  bmiForm.querySelector("#height").value = "";
  bmiForm.querySelector("#result").textContent = "";
});

bmiForm.querySelector