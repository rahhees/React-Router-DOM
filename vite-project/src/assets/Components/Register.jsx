import React from 'react';
import { Link } from 'react-router-dom';

function Register() {
  return (
    <div>
      <h2>Register</h2>
      <form>
        <input type="text" placeholder="Username" /><br /><br />
        <input type="password" placeholder="Password" /><br /><br />
   <Link to="/login">
   <button type='button'>Register</button>
   </Link>
      </form>
    </div>
  );
}

export default Register;
