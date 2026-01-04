let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

function render(){
    data.innerHTML = "";
    appointments.forEach((a,i)=>{
        data.innerHTML += `
        <tr>
            <td>${a.name}</td>
            <td>${a.phone}</td>
            <td>${a.meeting}</td>
            <td>${a.date}</td>
            <td>${a.time}</td>
            <td>
                ${a.status === "Pending" ? `
                    <button class="approve" onclick="updateStatus(${i},'Approved')">Approve</button>
                    <button class="reject" onclick="updateStatus(${i},'Rejected')">Reject</button>
                ` : `<span class="${a.status.toLowerCase()}">${a.status}</span>`}
            </td>
            <td>
                <button class="edit" onclick="editStatus(${i})">Edit</button>
                <button class="delete" onclick="deleteData(${i})">Delete</button>
            </td>
        </tr>`;
    });
}


function updateStatus(i,status){
    appointments[i].status = status;
    localStorage.setItem("appointments", JSON.stringify(appointments));
    render();
}  //Approve or Reject

 
function editStatus(i){  
    let newStatus = prompt(
        "Enter new status:Approved / Rejected / Pending",
        appointments[i].status
    );

    if(newStatus === null) return;

    newStatus = newStatus.trim();

    if(!["Approved","Rejected","Pending"].includes(newStatus)){
        alert("Invalid status");
        return;
    }

    appointments[i].status = newStatus;
    localStorage.setItem("appointments", JSON.stringify(appointments));
    render();
}  //Edit

 
function deleteData(i){
    if(confirm("Delete this appointment?")){
        appointments.splice(i,1);
        localStorage.setItem("appointments", JSON.stringify(appointments));
        render();
    }
}    //delete

render();
