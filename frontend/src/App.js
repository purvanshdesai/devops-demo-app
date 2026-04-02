import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);

  const = ;

  useEffect(() => {
    fetch("http://54.175.116.50:5000/api/users")
      .then(res => res.json())
      .then(setUsers)
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>SaaS Demo</h1>
      {users.map(u => <p key={u.id}>{u.name}</p>)}
    </div>
  );
}

export default App;