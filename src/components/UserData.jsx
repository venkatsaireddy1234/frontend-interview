import React from 'react'

const UserData = ({ formData }) => {
  return (
    <div>
      <h2>User Data</h2>
      <p>Email: {formData.email}</p>
      <p>Full Name: {formData.fullName}</p>
      <p>Role: {formData.role}</p>
      <p>Terms Accepted: {formData.terms ? "Yes" : "No"}</p>
    </div>
  )
}

export default UserData