let btnEl = document.getElementById("btn");
let birthdayEl = document.getElementById("birthday");
let resultEl = document.getElementById("result");

function calculateAge() {
  let birthdayValue = birthdayEl.value;
  if (birthdayValue === "") {
    alert("Please enter your birthday!!");
  } else {
    let age = getAge(birthdayValue);
    resultEl.innerText = `Your age is ${age} ${age > 1 ? "years" : "year"} old`;
  }
}

function getAge(birthdayValue) {
  let currentDate = new Date();
  let birthdayDate = new Date(birthdayValue);
  let age = currentDate.getFullYear() - birthdayDate.getFullYear();
  let month = currentDate.getMonth() - birthdayDate.getMonth();

  if (
    month < 0 ||
    (month === 0 && currentDate.getDate() < birthdayDate.getDate())
  ) {
    age--;
  }

  return age;
}

btnEl.addEventListener("click", calculateAge);