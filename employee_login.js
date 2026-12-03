let loginForm=document.getElementById("employeeLoginForm");
function btnclick(event) {
    event.preventDefault();

    let email=document.getElementById("email").value;
    let password =document.getElementById("password").value;
    let errorMessage=document.getElementById("errorMessage");

    errorMessage.textContent="";

    console.log("Email:", email);
    console.log("Password:", password);

    fetch("https://api.freeprojectapi.com/api/EmployeeLeave/Login",{
        method:"POST",
        headers:{
           "Content-Type": "application/json"
        },
        body:JSON.stringify({
            emailId: email,
            password:password
        })
    })

    .then(response => response.json())
    .then(data => {
        console.log("API Response:", data);
        if(data.result === true){
            window.location.href="employee_leave.html";
        }else{
            errorMessage.textContent = data.message || "Login Failed";
        }
    })  
}
