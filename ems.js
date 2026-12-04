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
                     console.log(employee.name);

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
