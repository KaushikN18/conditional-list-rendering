import { useState } from "react";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const users = [
  {
    id: 1,
    name: "John Doe",
    age: 25,
    city: "New York",
    role: "Frontend Developer",
    contact: "9876543210"
  },
  {
    id: 2,
    name: "Sarah Smith",
    age: 28,
    city: "London",
    role: "UI Designer",
    contact: "9876543211"
  },
  {
    id: 3,
    name: "Michael Lee",
    age: 30,
    city: "Singapore",
    role: "Backend Developer",
    contact: "9876543212"
  },
  {
    id: 4,
    name: "Emma Watson",
    age: 26,
    city: "Paris",
    role: "QA Engineer",
    contact: "9876543213"
  },
  {
    id: 5,
    name: "David Miller",
    age: 32,
    city: "Toronto",
    role: "Project Manager",
    contact: "9876543214"
  }
];
return (
<div className="container">
    <h1>Conditional & List Rendering</h1>

    <button
  className="btn"
  onClick={() => setIsLoggedIn(!isLoggedIn)}
>
  {isLoggedIn ? "Logout" : "Login"}
</button>

{isLoggedIn ? (
  <h2>Welcome User 🎉</h2>
) : (
  <h2>Please Login</h2>
)}
{isLoggedIn && (
  <div className="card-container">
    {users.map((user) => (
    <div className = "card" key={user.id}>
      <h3>{user.name}</h3>
      <p>Age: {user.age}</p>
      <p>City: {user.city}</p>
      <p>Role: {user.role}</p>
      <p>Contact: {user.contact}</p>
    </div>
     ))}
  </div>
)}

  </div>
);

}
export default App;