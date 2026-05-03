import { useState, useEffect } from "react";
import UserCard from "./components/user_card";

const url = "https://api.freeapi.app/api/v1/public/randomusers";
const options = { method: "GET", headers: { accept: "application/json" } };

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await fetch(url, options);
        const data = await response.json();
        setUsers(data.data.data);
        console.log(data.data.data);
      } catch (error) {
        console.error(error);
      }
    }
    fetchUser();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="grid grid-cols-3 gap-6">
        {users.map((user, index) => (
          <UserCard key={index} user={user} />
        ))}
      </div>
    </div>
  );
}

export default App;
