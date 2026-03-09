let totalBookings = 0;

function updateTotal(){
document.getElementById("total").innerText = totalBookings;
}

function addBooking(){

let username = document.getElementById("username").value;
let seat = document.getElementById("seat").value;

if(username === "" || seat === ""){
alert("Please fill all fields");
return;
}

let bookingList = document.getElementById("bookingList");

let div = document.createElement("div");
div.className = "booking";

div.innerHTML =
username + " - Seat " + seat +
" <button onclick='editBooking(this)'>Edit</button>" +
" <button onclick='deleteBooking(this)'>Delete</button>";

bookingList.appendChild(div);

totalBookings++;
updateTotal();

document.getElementById("username").value="";
document.getElementById("seat").value="";
}

function deleteBooking(btn){
btn.parentElement.remove();
totalBookings--;
updateTotal();
}

function editBooking(btn){

let booking = btn.parentElement.innerText.split(" - Seat ");

let username = booking[0];
let seat = booking[1].split(" ")[0];

document.getElementById("username").value = username;
document.getElementById("seat").value = seat;

btn.parentElement.remove();

totalBookings--;
updateTotal();
}