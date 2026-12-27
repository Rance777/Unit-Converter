function convert() {
let meters = document.getElementById("M").value;
let value = meters / 1000;
console.log(value);
document.getElementById("result").innerText = value + " km";
}

function convertTwo() {
let kiloMeters = document.getElementById("KM").value;
let valueTwo = kiloMeters * 1000;
console.log(valueTwo);
document.getElementById("result2").innerText = valueTwo + " m";
}