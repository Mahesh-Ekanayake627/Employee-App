function loadEmployees() {

    fetch("https://api.freeprojectapi.com/api/EmployeeLeave/GetEmployees")
        .then(response => response.json())
        .then(data => {
            // console.log("Employee API Response:", data);

            if (data.result === true) {
                let employees = data.data;
                let tableBody = document.getElementById("employeeTableBody");
                tableBody.innerHTML = "";
                employees.forEach(employee => {
                    //  console.log(employee.name);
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
                        </tr>
                    `;
                });
            }
        })
}
loadEmployees();

// loard Department
function loadDepartments() {
    fetch("https://api.freeprojectapi.com/api/EmployeeLeave/GetDepartments")
        .then(response => response.json())
        .then(data => {
            console.log("Department API Response:", data);
            if (data.result === true) {
                let departments = data.data;
                let departmentSelect = document.getElementById("department");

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
loadDepartments();

function addemployee(){
    let employeeName=document.getElementById("employeeName").value;
    let employeeId=document.getElementById("employeeId").value;
    let departmentId=document.getElementById("departmentId").value;
    let department=document.getElementById("department").value;
    let contactNumber=document.getElementById("contactNumber").value;
    let email=document.getElementById("email").value;
    let gender=document.getElementById("gender").value;
    let role=document.getElementById("role").value;
    let password=document.getElementById("password").value;

    fetch("https://api.freeprojectapi.com/api/EmployeeLeave/CreateEmployee")

}
