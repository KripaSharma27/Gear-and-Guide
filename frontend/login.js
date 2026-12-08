function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())  
  .then(data => {
    document.getElementById("msg").innerText = data.message;

 localStorage.setItem("token", data.token);

    if (data.message === "Login successful") {
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    }
  });
}
function signup()
{

const name = document.getElementById("name").value;
const email = document.getElementById("signupEmail").value;
const password = document.getElementById("signupPassword").value;

fetch("http://localhost:5000/api/auth/signup", {

method: "POST",

headers: {
"Content-Type": "application/json"
},

body: JSON.stringify({
name,
email,
password
})

})
.then(res => res.json())
.then(data => {

document.getElementById("msg").innerText = data.message;

});

}