import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  const [user, setUser] = useState({});
  const [list, setList] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const response = await axios.get('http://localhost:3000/users');
        setList(response.data);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    })();
  }, [])

  const getAllUsers = async () => {
    try {
      const response = await axios.get('http://localhost:3000/users');
      setList(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  }

  const createUser = async (user) => {
    try {
      const response = await axios.post('http://localhost:3000/users', user);
      console.log(response.data);
      getAllUsers();
    } catch (error) {
      console.error("Error creating user:", error);
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    createUser(user)
  }

  const deleteUser = async(id)=>{
    try {
      await axios.delete(`http://localhost:3000/users/${id}`);
      getAllUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  }

  return (
    <div className='container'>
      <h1 className="text-center my-4">User Management</h1>
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-3">
          <input type="text" name="name" placeholder="Name" onChange={handleChange} className="form-control" required />
        </div>
        <div className="mb-3">
          <input type="email" name="email" placeholder="Email" onChange={handleChange} className="form-control" required />
        </div>
        <button type="submit" className="btn btn-primary">Create User</button>
      </form>
      <h2 className="mb-3">User List</h2>
      <div className='table-responsive'>
        <table className='table table-dark table-striped table-hover'>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {list.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td><button className="btn btn-danger me-2" onClick={()=>{deleteUser(user.id)}}>Delete</button>
                  <button className="btn btn-warning">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App
