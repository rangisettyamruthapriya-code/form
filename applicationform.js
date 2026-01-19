// let bgEl = document.getElementById("bg");
// let hexString = "0123456789abcdef";

// let randomColor = () => {
// 	let hexCode = "#";
// 	for (i = 0; i < 6; i++) {
// 		hexCode += hexString[Math.floor(Math.random() * hexString.length)];
// 	}
// 	return hexCode;
// };

// let generateGrad = () => {
// 	let colorOne = randomColor();
// 	let colorTwo = randomColor();
// 	// let angle = Math.floor(Math.random() * 360);
// 	// bgEl.style.background = `linear-gradient(${angle}deg, ${colorOne}, ${colorTwo})`;
// 	bgEl.style.background = `linear-gradient(${colorOne}, ${colorTwo})`;
// };

// window.onload = generateGrad;
// console.log(generateGrad);


const timeSlots = [
  "09:30AM - 10:30AM",
  "10:30AM - 11:30AM",
  "11:30AM - 12:30PM",
  "02:30PM - 03:30PM",
  "03:30PM - 04:30PM",
  "04:30PM - 05:30PM",
  "05:30PM - 06:30PM"
];

let appointments = JSON.parse(localStorage.getItem("appointments")) || [];


document.getElementById("date").min =
  new Date().toISOString().split("T")[0];


document.getElementById("date").addEventListener("change", function () {

  const selectedDate = this.value;
  const day = new Date(selectedDate).getDay(); // 0 = Sunday

  if (day === 0) {
    alert("Sunday is not available. Please pick another day.");
    this.value = "";
    document.getElementById("timeSlot").innerHTML =
      "<option value=''>Select Slot</option>";
    return;
  }

  loadSlots();
});



function loadSlots() {
  const selectedDate = date.value;
  const timeSlot = document.getElementById("timeSlot");

  timeSlot.innerHTML = "<option value=''>Select Slot</option>";
  if (!selectedDate) return;

  const blockedSlots = appointments
    .filter(a =>
      a.date === selectedDate &&
      a.status !== "Rejected"
    )
    .map(a => a.time);

  timeSlots.forEach(slot => {
    if (!blockedSlots.includes(slot)) {
      const opt = document.createElement("option");
      opt.value = slot;
      opt.textContent = slot;
      timeSlot.appendChild(opt);
    }
  });
}

function submitForm() {
 
  const namePattern = /^[A-Za-z ]+$/;
  if (!namePattern.test(name1.value.trim())) {
    alert("Name should contain only letters");
    return;
  }

  
  const emailPattern = /^[^\s@]+@[^\s@]+\.com$/;
  if (!emailPattern.test(mail.value.trim())) {
    alert("Enter a valid email (example@gmail.com)");
    return;
  }

  
  const phonePattern = /^[6-9]\d{9}$/;
  if (!phonePattern.test(number.value)) {
    alert("Give valid Mobile Number");
    return;
  }

  if (!meetingType.value || !date.value || !timeSlot.value || !reason.value) {
    alert("Please fill all required fields");
    return;
  }

  const alreadyBooked = appointments.some(a =>
    a.date === date.value &&
    a.time === timeSlot.value &&
    a.status !== "Rejected"
  );

  if (alreadyBooked) {
    alert("This slot is already booked");
    loadSlots();
    return;
  }

  appointments.unshift({
    name: name1.value.trim(),
    email: mail.value.trim(),
    phone: number.value,
    meeting: meetingType.value,
    reason: reason.value.trim(),
    date: date.value,
    time: timeSlot.value,
    status: "Pending"
  });

  localStorage.setItem("appointments", JSON.stringify(appointments));
  alert("Appointment submitted successfully");
  location.reload();
}


