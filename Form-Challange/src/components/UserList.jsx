import React from 'react';
import "../styles/userList.css";

const UserList = ({ data, editUser, deleteUser }) => {
  return (
    <div className="userlist-container">
      <h2>Registered Users</h2>

      {!data?.length ? (
        <p>No users registered yet</p>
      ) : (
        <table className="user-table">
          <thead>
            <tr>
              <th>Username</th>
              <th>Full Name</th>
              <th>Address</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Educational</th>
              <th>Preferred Language</th>
              <th>Experience Level</th>
              <th>LinkedIn</th>
              <th>GitHub </th>
              <th>Reason</th>
              <th>Aditional</th>
                <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item, index) => (
              <tr key={index}>
                <td>{item.username}</td>
                <td>{item.fullname}</td>
                <td>{item.address}</td>
                <td>{item.phone}</td>
                <td>{item.email}</td>
                <td>{item.education}</td>
                <td>{item.language}</td>
                <td>{item.level}</td>
                <td>{item.linkedin}</td>
                <td>{item.github}</td>
                <td>{item.reason}</td>
                <td>{item.info}</td>
                <td>
                  <button onClick={() => editUser(index)}>Edit</button>
                  <button onClick={() => deleteUser(index)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default UserList;
