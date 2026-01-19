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
let editIndex = null;


function handleSearch() {
  const input = searchInput.value.toLowerCase();
  const icon = searchIcon;
  const clearBtn = clearbutton;

  input ? (icon.classList.add("hide"), clearBtn.classList.add("show"))
        : (icon.classList.remove("hide"), clearBtn.classList.remove("show"));

  if (!input) return render();

  data.innerHTML = "";

  appointments.forEach((a, i) => {
    if (
      a.name.toLowerCase().includes(input) ||
      a.phone.toLowerCase().includes(input)
    ) {
      createRow(a, i);
    }
  });
}

function clearSearch() {
  searchInput.value = "";
  searchIcon.classList.remove("hide");
  clearBtn.classList.remove("show");
  render();
}

function render() {
  data.innerHTML = "";
  appointments.forEach(createRow);
}

function createRow(a, i) {
  data.innerHTML += `
    <tr>
      <td>${a.name}</td>
      <td>${a.phone}</td>
      <td>${a.email}</td>
      <td>${a.meeting}</td>
      <td>${a.reason}</td>
      <td>${a.date}</td>
      <td>${a.time}</td>
      <td>
        ${
          a.status === "Pending"
            ? `<button class="approve" onclick="updateStatus(${i},'Approved')">Approve</button>
               <button class="reject" onclick="updateStatus(${i},'Rejected')">Reject</button>`
            : `<span class="${a.status.toLowerCase()}">${a.status}</span>`
        }
      </td>
      <td>
        <button class="edit" onclick="openEditModal(${i})">Edit</button>
        <button class="delete" onclick="deleteData(${i})">Delete</button>
      </td>
    </tr>
  `;
}


function updateStatus(i, status) {
  appointments[i].status = status;
  localStorage.setItem("appointments", JSON.stringify(appointments));
  render();
}

const editModal = document.getElementById("editModal");
const editName = document.getElementById("editName");
const editEmail = document.getElementById("editEmail");
const editPhone = document.getElementById("editPhone");
const editReason = document.getElementById("editReason");
const editDate = document.getElementById("editDate");
const editTime = document.getElementById("editTime");
const editStatus = document.getElementById("editStatus");


function openEditModal(index) {
    editIndex = index;
    const appointment = appointments[index];

    editModal.style.display = "flex";

    editName.value = appointment.name;
    editEmail.value = appointment.email;
    editPhone.value = appointment.phone;
    editReason.value = appointment.reason;

    editDate.value = appointment.date;
    loadEditSlots(appointment.date);
    editStatus.value = appointment.status;
}


function loadEditSlots(selectedDate) {
    const day = new Date(selectedDate).getDay();
    if (day === 0) {
        alert("Sunday is not allowed");
        editDate.value = "";
        editTime.innerHTML = "";
        return;
    }

    editTime.innerHTML = "";

    const blockedSlots = appointments
        .filter((a, i) =>
            a.date === selectedDate &&
            a.status !== "Rejected" &&
            i !== editIndex
        )
        .map(a => a.time);

    timeSlots.forEach(slot => {
        if (!blockedSlots.includes(slot)) {
            const opt = document.createElement("option");
            opt.value = slot;
            opt.textContent = slot;
            editTime.appendChild(opt);
        }
    });

    editTime.value = appointments[editIndex].time;
}



function closeModal() {
  editModal.style.display = "none";
}



function saveEdit() {
  const newDate = editDate.value;
  const newTime = editTime.value;
  const newStatus = editStatus.value;
  

  if (!newDate || !newTime) {
    alert("Please select date and time");
    return;
  }

  appointments[editIndex].date = newDate;
  appointments[editIndex].time = newTime;
  appointments[editIndex].status = newStatus; 

  localStorage.setItem("appointments", JSON.stringify(appointments));
  alert("Appointment updated successfully");

  closeModal();
  render();
}


function deleteData(i) {
  if (confirm("Delete this appointment?")) {
    appointments.splice(i, 1);
    localStorage.setItem("appointments", JSON.stringify(appointments));
    render();
  }
}

render();
window.onload = () => {
  editModal.style.display = "none";
};

