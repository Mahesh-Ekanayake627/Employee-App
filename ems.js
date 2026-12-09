let Employeearray = [];
function loadEmployees() {
    fetch("https://api.freeprojectapi.com/api/EmployeeLeave/GetEmployees")
        .then(response => response.json())
        .then(data => {
            // console.log("Employee API:", data);
            if (data.result === true) {
                Employeearray = data.data;
                displayEmployees();
            }
        })
}

function displayEmployees() {
    let tableBody = document.getElementById("employeeTableBody");
    tableBody.innerHTML = "";
    console.log(Employeearray);

    Employeearray.forEach((employee, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>EMP${employee.employeeId}</td>
                <td>
                    <div class="employee-info">
                        <strong>${employee.employeeName}</strong>
                    </div>
                </td>
                <td>${employee.deptId}</td>
                <td>${employee.deptName}</td>
                <td>${employee.contactNo}</td>
                <td>${employee.emailId}</td>
                <td>${employee.role}</td>
                <td>
                    <button class="action-btn edit-btn" data-bs-target="#updateEmployeeModal" data-bs-toggle="modal">
                        <i class="bi bi-pencil-square"></i>
                    </button>

                    <button class="action-btn delete-btn">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>
        `;
        document.getElementById("totelmployees").innerText = Employeearray.length;
    });
}

function loadDepartments() {
    fetch("https://api.freeprojectapi.com/api/EmployeeLeave/GetDepartments")
        .then(response => response.json())
        .then(data => {
            // console.log("Department API:", data);

            if (data.result === true) {
                let departments = data.data;
                let departmentSelect = document.getElementById("department");
                departmentSelect.innerHTML =
                    '<option value="">Select Department</option>';

                departments.forEach(department => {
                    departmentSelect.innerHTML += `
                        <option value="${department.deptId}">
                            ${department.deptName}
                        </option>
                    `;
                });
            }

            
        })
}

function addemployee(event) {
    event.preventDefault();
    let employee = {
        employeeId:0,
        employeeName: document.getElementById("employeeName").value,
        contactNo: document.getElementById("contactNumber").value,
        emailId: document.getElementById("email").value,
        deptId: Number(document.getElementById("department").value),
        password: document.getElementById("password").value,
        gender: document.getElementById("gender").value,
        role: document.getElementById("role").value

    };
    // console.log("Gender:", employee.gender);
    // console.log("Role:", employee.role);
    // console.log("Employee Request Body:", employee);

    fetch("https://api.freeprojectapi.com/api/EmployeeLeave/CreateEmployee", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
    })
        .then(response => response.json())
        .then(data => {
            // Swal.fire({
            //     title: "Good job!",
            //     text: "You clicked the button!",
            //     icon: "success"
            // });
            console.log("Create Employee Response:", data);
            if (data.result === true) {
                document.getElementById("addEmployeeForm").reset();

                let modalElement = document.getElementById("addEmployeeModal");
                let modal = bootstrap.Modal.getInstance(modalElement);
                if (modal) {
                    modal.hide();
                }
                loadEmployees();
            }
        })
}
loadEmployees();
loadDepartments();