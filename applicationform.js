
const timeSlots = [
 "09:30 - 10:30",
 "10:30 - 11:30",
 "11:30 - 12:30",
 "02:30 - 03:30",
 "03:30 - 04:30",
 "04:30 - 05:30",
 "05:30 - 06:30"
];

let appointments = JSON.parse(localStorage.getItem("appointments")) || [];


document.getElementById("date").min =  //Allow only today and future dates 
    new Date().toISOString().split("T")[0];


function loadSlots(){   // Load available slots 
    const selectedDate = date.value;
    timeSlot.innerHTML = "<option value=''>Select Slot</option>";
    if(!selectedDate) return;

    const blockedSlots = appointments
        .filter(a => a.date === selectedDate && a.status !== "Rejected")
        .map(a => a.time);

    timeSlots.forEach(slot=>{
        if(!blockedSlots.includes(slot)){
            const opt = document.createElement("option");
            opt.value = slot;
            opt.textContent = slot;
            timeSlot.appendChild(opt);
        }
    });
}


function submitForm(){    //Submit form
    if(!/^[0-9]{10}$/.test(phone.value)){
        alert("Mobile number must be exactly 10 digits");
        return;
    }

    if(!meetingType.value || !date.value || !timeSlot.value){
        alert("Please fill all required fields");
        return;
    }

    appointments.unshift({
        name: name1.value,
        phone: phone.value,
        meeting: meetingType.value,
        date: date.value,
        time: timeSlot.value,
        status: "Pending"
    });

    localStorage.setItem("appointments", JSON.stringify(appointments));
    alert("Appointment submitted successfully");
    location.reload();
}


