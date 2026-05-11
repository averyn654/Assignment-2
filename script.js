const reviewBtn = document.getElementById("reviewBtn");
const priceRange = document.getElementById("priceRange");

const priceOutput = document.getElementById("priceOutput");
const reviewSection = document.getElementById("reviewSection");
document.addEventListener("DOMContentLoaded", function () {
showTodayDate();
updatePriceOutput();
});
priceRange.addEventListener("input", updatePriceOutput);
reviewBtn.addEventListener("click", buildReview);
function showTodayDate() {
const today = new Date();
const formattedDate =
String(today.getMonth() + 1).padStart(2, "0")
+ "/"
+ String(today.getDate()).padStart(2, "0")
+ "/"
+ today.getFullYear();
document.getElementById("todayDisplay").textContent = formattedDate;
}
function updatePriceOutput() {
priceOutput.textContent =
"$" + Number(priceRange.value).toLocaleString();
}
function buildReview() {
const firstName =
document.getElementById("firstName").value;
const middleInitial =

document.getElementById("middleInitial").value;
const lastName =
document.getElementById("lastName").value;
const dob =
document.getElementById("dob").value;
const email =
document.getElementById("email").value;
const phone =
document.getElementById("phone").value;
const address1 =
document.getElementById("address1").value;
const address2 =
document.getElementById("address2").value;
const city =
document.getElementById("city").value;
const state =
document.getElementById("state").value;
const zip =
document.getElementById("zip").value;
const comments =
document.getElementById("comments").value;
const userId =
document.getElementById("userId").value.toLowerCase();
document.getElementById("userId").value = userId;
const checkedConditions =
document.querySelectorAll('input[name="conditions"]:checked');
let conditionsList = "";
checkedConditions.forEach(function (item) {

conditionsList += item.value + ", ";
});
if (conditionsList.length > 0) {
conditionsList =
conditionsList.slice(0, -2);
}
const housing =
document.querySelector('input[name="housing"]:checked');
let housingValue = "Not selected";
if (housing) {
housingValue = housing.value;
}
reviewSection.innerHTML = `
<h2>PLEASE REVIEW THIS INFORMATION</h2>
<table class="review-table">
<tr>
<th>Field</th>
<th>Entered Value</th>
</tr>
<tr>
<td>Name</td>
<td>${firstName} ${middleInitial} ${lastName}</td>
</tr>
<tr>
<td>Date of Birth</td>
<td>${dob}</td>
</tr>
<tr>

<td>Email</td>
<td>${email}</td>
</tr>
<tr>
<td>Phone</td>
<td>${phone}</td>
</tr>
<tr>
<td>Address</td>
<td>
${address1}<br>
${address2}<br>
${city}, ${state} ${zip}
</td>
</tr>
<tr>
<td>Conditions</td>
<td>${conditionsList}</td>
</tr>
<tr>
<td>Housing Status</td>
<td>${housingValue}</td>
</tr>
<tr>
<td>Desired Home Price</td>
<td>${priceOutput.textContent}</td>
</tr>
<tr>
<td>Comments</td>
<td>${comments}</td>
</tr>
<tr>
<td>User ID</td>
<td>${userId}</td>
</tr>
</table>

`; }