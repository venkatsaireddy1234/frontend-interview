import React, { useState } from "react";
import UserData from "./userData";

const Form = () => {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("");
  const [terms, setTerms] = useState(false);
  const [step, setStep] = useState(1);
  const [showFormData, setShowFormData] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    role: "",
    terms: false,
  });
  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormData({
      email: email,
      fullName: fullName,
      role: role,
      terms: terms,
    });
    setEmail("");
    setFullName("");
    setRole("");
    setTerms(false);
    setShowFormData(true);
  };

  const handleNext = (e) => {
    e.preventDefault();
    console.log("Next button clicked");
    setStep(2);
  };

  const handleBack = (e) => {
    e.preventDefault();
    setStep(1);
  };

  return (
    <div>
      {!showFormData && (
        <>
          <h2>Registration Form</h2>
          <form>
            {step === 1 ? (
              <div>
                <div> Step 1</div>
                <div>
                  <label htmlFor="fullName">Full Name:</label>
                  <input
                    type="text"
                    id="fullName"
                    value={fullName}
                    required
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="email">Email:</label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    required
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                {email && fullName && (
                  <button onClick={handleNext}>Next</button>
                )}
              </div>
            ) : (
              <div>
                <div> Step 2</div>
                <div>
                  <label htmlFor="role">Role:</label>
                  <select
                    id="role"
                    value={role}
                    required
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option value="">Select a role</option>
                    <option value="developer">Developer</option>
                    <option value="designer">Designer</option>
                    <option value="manager">Manager</option>
                  </select>
                </div>
                <div className="checkbox">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={terms}
                    required
                    onChange={(e) => setTerms(e.target.checked)}
                  />
                  <label htmlFor="terms">
                    I agree to the terms and conditions
                  </label>
                </div>
                <button onClick={handleBack}>Back</button>
                {role && terms && (
                  <button type="submit" onClick={handleFormSubmit}>
                    Submit
                  </button>
                )}
              </div>
            )}
          </form>
        </>
      )}
      {showFormData && <UserData formData={formData} />}
    </div>
  );
};

export default Form;
