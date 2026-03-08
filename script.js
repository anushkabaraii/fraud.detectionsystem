document.addEventListener("DOMContentLoaded", function(){

// ----- FORM LOGIC -----

const form = document.getElementById("fraudForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

let amount = document.getElementById("amount").value;

let status;

if(amount > 20000){
status = "Fraud";
}else{
status = "Normal";
}

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let newTransaction = {
amount: amount,
time: new Date().toLocaleTimeString(),
status: status
};

transactions.push(newTransaction);

localStorage.setItem("transactions", JSON.stringify(transactions));

alert(status === "Fraud" ? "Fraudulent Transaction" : "Safe Transaction");

window.location.href = "dashboard.html";

});

}


// ----- DASHBOARD LOGIC -----

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let fraudCount = 0;
let normalCount = 0;

transactions.forEach(t => {
if(t.status === "Fraud"){
fraudCount++;
}else{
normalCount++;
}
});

let total = transactions.length;

// Update cards

let totalEl = document.getElementById("totalTransactions");
let fraudEl = document.getElementById("fraudTransactions");
let normalEl = document.getElementById("normalTransactions");

if(totalEl) totalEl.innerText = total;
if(fraudEl) fraudEl.innerText = fraudCount;
if(normalEl) normalEl.innerText = normalCount;


// Populate table

let table = document.getElementById("transactionTable");

if(table){

transactions.slice(-5).reverse().forEach(t => {

let row = table.insertRow();

row.insertCell(0).innerText = t.amount;

row.insertCell(1).innerText = t.time;

let statusCell = row.insertCell(2);

statusCell.innerText = t.status;

statusCell.className = t.status === "Fraud" ? "fraud" : "safe";

});

}


// Chart

let ctx = document.getElementById("fraudChart");

if(ctx){

new Chart(ctx,{
type:'pie',
data:{
labels:['Fraud','Normal'],
datasets:[{
data:[fraudCount, normalCount],
backgroundColor:['#ef4444','#22c55e']
}]
}
});

}

});