import React, { useState } from 'react';
import './registrationform.css'; // Import the CSS file

function RegistrationForm() {
  // State variables
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [gender, setGender] = useState('');
  const [country, setCountry] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    let formErrors = {};

    if (!fullName.trim()) formErrors.fullName = 'Full Name is required';
    if (!email.trim()) formErrors.email = 'Email is required';
    if (!password) formErrors.password = 'Password is required';
    if (password !== confirmPassword) formErrors.confirmPassword = 'Passwords do not match';
    if (!gender) formErrors.gender = 'Please select a gender';
    if (!country) formErrors.country = 'Please select a country';
    if (!agreeTerms) formErrors.agreeTerms = 'You must agree to the terms';

    setErrors(formErrors);

    if (Object.keys(formErrors).length === 0) {
      setSubmitted(true);
      // Optionally, log the data
      console.log({
        fullName,
        email,
        password,
        gender,
        country,
        agreeTerms,
      });
      // Clear form
      setFullName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setGender('');
      setCountry('');
      setAgreeTerms(false);
      setTimeout(() => setSubmitted(false), 3000); // Hide success after 3s
    } else {
      setSubmitted(false);
    }
  };

  return (
    <div className="reg-bg">
      <form className="reg-card" onSubmit={handleSubmit}>
        <h2 className="reg-title">Registration Form</h2>
        <div className="reg-field">
          <label>Full Name</label>
          <input
            type="text"
            value={fullName}
            onChange={e => setFullName(e.target.value)}
            placeholder="Enter your full name"
          />
          {errors.fullName && <span className="reg-error">{errors.fullName}</span>}
        </div>
        <div className="reg-field">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
          {errors.email && <span className="reg-error">{errors.email}</span>}
        </div>
        <div className="reg-field">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter password"
          />
          {errors.password && <span className="reg-error">{errors.password}</span>}
        </div>
        <div className="reg-field">
          <label>Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            placeholder="Confirm password"
          />
          {errors.confirmPassword && <span className="reg-error">{errors.confirmPassword}</span>}
        </div>
        <div className="reg-field">
          <label>Gender</label>
          <div className="reg-radio-group">
            <label>
              <input
                type="radio"
                value="male"
                checked={gender === 'male'}
                onChange={e => setGender(e.target.value)}
              /> Male
            </label>
            <label>
              <input
                type="radio"
                value="female"
                checked={gender === 'female'}
                onChange={e => setGender(e.target.value)}
              /> Female
            </label>
            <label>
              <input
                type="radio"
                value="other"
                checked={gender === 'other'}
                onChange={e => setGender(e.target.value)}
              /> Other
            </label>
          </div>
          {errors.gender && <span className="reg-error">{errors.gender}</span>}
        </div>
        <div className="reg-field">
          <label>Country</label>
          <select value={country} onChange={e => setCountry(e.target.value)}>
            <option value="">Select Country</option>
            <option value="india">India</option>
            <option value="usa">USA</option>
            <option value="uk">UK</option>
            <option value="australia">Australia</option>
            <option value="other">Other</option>
          </select>
          {errors.country && <span className="reg-error">{errors.country}</span>}
        </div>
        <div className="reg-field reg-checkbox">
          <label>
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={e => setAgreeTerms(e.target.checked)}
            /> I agree to the <span className="reg-terms">Terms & Conditions</span>
          </label>
          {errors.agreeTerms && <span className="reg-error">{errors.agreeTerms}</span>}
        </div>
        <button className="reg-btn" type="submit">Register</button>
        {submitted && <div className="reg-success">Registration Successful!</div>}
      </form>
    </div>
  );
}

export default RegistrationForm;