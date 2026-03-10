let height = "";
let weight = "";
let bmi = 0;

document.querySelector(".js-form").addEventListener("submit", (e) => {
  e.preventDefault();
  height = document.getElementById("height").value;
  weight = document.getElementById("weight").value;

  const bmi = calculateBMI(height / 100, weight);
  document.querySelector(".bmi-result-container").innerHTML = `
    <p>Your BMI is ${bmi}</p>
    `;
});

function calculateBMI(heightM, weightKg) {
  return (weightKg / heightM ** 2).toFixed(1);
}
