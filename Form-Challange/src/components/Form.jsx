import React, { useState } from "react";
import UserList from "./UserList";
import "../styles/form.css";

const Form = () => {
  const [user, setUser] = useState({
    username: "",
    fullname: "",
    address: "",
    phone: "",
    email: "",
    education: "",
    language: "",
    level: "",
    linkedin: "",
    github: "",
    reason: "",
    info: ""
  });

  const [data, setData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });

    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const requiredFields = [
      "username",
      "fullname",
      "address",
      "phone",
      "email",
      "education",
      "language",
      "level",
      "reason"
    ];

    let newErrors = {};

    requiredFields.forEach((field) => {
      if (!user[field].trim()) {
        newErrors[field] = "This field is required";
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (editIndex === null) {
      setData([...data, user]);
    } else {
      const updated = [...data];
      updated[editIndex] = user;
      setData(updated);
      setEditIndex(null);
    }

    setUser({
      username: "",
      fullname: "",
      address: "",
      phone: "",
      email: "",
      education: "",
      language: "",
      level: "",
      linkedin: "",
      github: "",
      reason: "",
      info: ""
    });

    setErrors({});
  };

  const deleteUser = (index) => {
    const newData = data.filter((item, i) => i !== index);
    setData(newData);
  };

  const editUser = (index) => {
    setUser(data[index]);
    setEditIndex(index);
  };

  return (
    <div className="form-container">
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>

        <label>Username *</label>
        <input
          type="text"
          name="username"
          value={user.username}
          onChange={handleChange}
          className={errors.username ? "error" : ""}
          placeholder="Enter your preferred username."
        />
        {errors.username && <p className="error-text">{errors.username}</p>}


        <label>Full Name *</label>
        <input
          type="text"
          name="fullname"
          value={user.fullname}
          onChange={handleChange}
          className={errors.fullname ? "error" : ""}
          placeholder="Please provide your full name."
        />
        {errors.fullname && <p className="error-text">{errors.fullname}</p>}


        <label>Address *</label>
        <input
          type="text"
          name="address"
          value={user.address}
          onChange={handleChange}
          className={errors.address ? "error" : ""}
          placeholder="Enter your current residential address."
        />
        {errors.address && <p className="error-text">{errors.address}</p>}


        <label>Phone *</label>
        <input
          type="number"
          name="phone"
          value={user.phone}
          onChange={handleChange}
          className={errors.phone ? "error" : ""}
          placeholder="Provide a contact number"
        />
        {errors.phone && <p className="error-text">{errors.phone}</p>}


        <label>Email *</label>
        <input
          type="email"
          name="email"
          value={user.email}
          onChange={handleChange}
          className={errors.email ? "error" : ""}
          placeholder="Enter your email"
        />
        {errors.email && <p className="error-text">{errors.email}</p>}


        <label>Educational Background *</label>
        <input
          type="text"
          name="education"
          value={user.education}
          onChange={handleChange}
          className={errors.education ? "error" : ""}
          placeholder="Briefly describe your educational background."
        />
        {errors.education && <p className="error-text">{errors.education}</p>}


        <label>Preferred Coding Language(s) *</label>
        <select
          name="language"
          value={user.language}
          onChange={handleChange}
          className={errors.language ? "error" : ""}
        >
          <option value="">Select</option>
          <option value="React">React</option>
          <option value="JavaScript">JavaScript</option>
          <option value="Python">Python</option>
          <option value="C++">C++</option>
          <option value="Java">Java</option>
        </select>
        {errors.language && <p className="error-text">{errors.language}</p>}


        <label>Experience Level *</label>
        <select
          name="level"
          value={user.level}
          onChange={handleChange}
          className={errors.level ? "error" : ""}
        >
          <option value="">Select</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
        {errors.level && <p className="error-text">{errors.level}</p>}


        <label>LinkedIn Profile (optional):</label>
        <input
          type="text"
          name="linkedin"
          value={user.linkedin}
          onChange={handleChange}
          placeholder="LinkedIn profile link"
        />

        <label>GitHub Profile (optional):</label>
        <input
          type="text"
          name="github"
          value={user.github}
          onChange={handleChange}
          placeholder="GitHub profile link"
        />

        <label>Reason for Participating *</label>
        <input
          type="text"
          name="reason"
          value={user.reason}
          onChange={handleChange}
          className={errors.reason ? "error" : ""}
          placeholder="Tell us why you are interested"
        />
        {errors.reason && <p className="error-text">{errors.reason}</p>}


        <label>Additional Information</label>
        <input
          type="text"
          name="info"
          value={user.info}
          onChange={handleChange}
          placeholder="Any additional information"
        />

        <button type="submit">
          {editIndex === null ? "Register" : "Update"}
        </button>

      </form>

      <UserList
        data={data}
        editUser={editUser}
        deleteUser={deleteUser}
      />
    </div>
  );
};

export default Form;
