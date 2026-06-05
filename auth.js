function register(){

let name =
document.getElementById("name").value;

let email =
document.getElementById("email").value;

let password =
document.getElementById("password").value;

if(
name === "" ||
email === "" ||
password === ""
){
alert("Fill all fields");
return;
}

let user = {
name,
email,
password
};

localStorage.setItem(
"user",
JSON.stringify(user)
);

alert("Registration Successful");

window.location =
"index.html";
}

function login(){

let email =
document.getElementById("loginEmail").value;

let password =
document.getElementById("loginPassword").value;

let user =
JSON.parse(
localStorage.getItem("user")
);

if(
user &&
email === user.email &&
password === user.password
){

localStorage.setItem(
"loggedIn",
"true"
);

window.location =
"dashboard.html";
}
else{

alert("Invalid Credentials");
}
}

if(
window.location.pathname
.includes("dashboard.html")
){

let status =
localStorage.getItem("loggedIn");

if(status !== "true"){

window.location =
"index.html";
}

let user =
JSON.parse(
localStorage.getItem("user")
);

if(user){

document.getElementById(
"userName"
).innerText =
user.name;
}
}

function logout(){

localStorage.removeItem(
"loggedIn"
);

window.location =
"index.html";
}