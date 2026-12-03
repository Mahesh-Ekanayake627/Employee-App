const loginForm=document.getElementById("employeeLoginForm");
loginForm.addEventListener("submit",async function name(event) {
    event.preventDefault();

    let email=document.getElementById("email").value;
    let password =document.getElementById("password").value;
    let errorMessage=document.getElementById("errorMessage");

    errorMessage.textContent="";

    fetch("https://api.freeprojectapi.com/api/EmployeeLeave/Login",{
        method:"POST",
        headers:{
           "Content-Type": "application/json"
        },
        body:JSON.stringify({
            email: email,
            password:password
        })
    })

    .then(response => response.json())
    .then(data => {
        if(data.result === true){
            window.location="employee_leave.html";
        }else{
            errorMessage.textContent = data.message || "Login Failed";
        }
    })  
})