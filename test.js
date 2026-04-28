//*************************POST */

fetch("http://localhost:3000/users", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: "Sofya",
    age: 30,
    email: "vardazaryansofia123@gmail.com",
    password: "Sofya123.",
    confirmPassword: "Sofya123."
  }),
})
  .then((res) => res.text())
  .then((res) => console.log(res))
  .catch((err) => console.log(err));

//*******************DELETE */
fetch('http://localhost:3000/1', {
    method : "DELETE",
    headers : {
        'Content-Type': 'application/json'
    }, 
}).then((res) => res.json())
  .then((res) => console.log(res))