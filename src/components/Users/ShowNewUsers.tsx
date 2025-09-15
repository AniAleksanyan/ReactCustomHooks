import { useEffect, useState } from "react";
import { useGet } from "../../hooks/useGet";
import { usePost } from "../../hooks/usePost";
import { usePut } from "../../hooks/usePut";
import { useDelete } from "../../hooks/useDelete";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function Users() {
  const { data: usersData, loading, error } = useGet<User[]>("https://jsonplaceholder.typicode.com/users");
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    if (usersData) {
        setUsers(usersData)
    };
  }, [usersData]);

  const { postData } = usePost<User>("https://jsonplaceholder.typicode.com/users");
  const { putData } = usePut<User>("https://jsonplaceholder.typicode.com/users");
  const { deleteData } = useDelete("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  const addUser = async () => {
    const newUser = await postData({ name, email });
    if (newUser) {
        setUsers([...users, newUser]);
    }
    setName("");
    setEmail("");
  };

  const updateUser = async (id: number) => {
    if (!editId) return;
    const updatedUser = await putData({ id, name, email }, `https://jsonplaceholder.typicode.com/users/${id}`);
    if (updatedUser) {
      setUsers(users.map(u => (u.id === id ? updatedUser : u)));
      setEditId(null);
      setName("");
      setEmail("");
    }
  };

  const deleteUser = async (id: number) => {
    await deleteData(`https://jsonplaceholder.typicode.com/users/${id}`);
    setUsers(users.filter(u => u.id !== id));
  };

  if (loading) {
    return <p>Loading users...</p>;
  }
  
  if (error){
    return <p style={{ color: "red" }}>{error}</p>;
  } 

  return (
    <div>
      <h1>Users</h1>

      <div style={{ marginBottom: "1rem" }}>
        <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        {editId ? (
          <button onClick={() => updateUser(editId)}>Update User</button>
        ) : (
          <button onClick={addUser}>Add User</button>
        )}
      </div>

      <ul>
        {users.map(u => (
          <li key={u.id} style={{ marginBottom: "0.5rem" }}>
            <strong>{u.name}</strong> ({u.email}){" "}
            <button onClick={() => { setEditId(u.id); setName(u.name); setEmail(u.email); }}>Edit</button>
            <button onClick={() => deleteUser(u.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
