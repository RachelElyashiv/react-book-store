// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const Register = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({ name: '', email: '', password: '' });
//   const [errors, setErrors] = useState<{ [key: string]: string }>({});

//   const validate = () => {
//     const newErrors: { [key: string]: string } = {};
//     if (!formData.name.trim()) newErrors.name = 'שם משתמש חובה';
//     if (!formData.email) newErrors.email = 'מייל חובה';
//     else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'אימייל לא חוקי';
//     if (!formData.password) newErrors.password = 'סיסמה חובה';
//     else if (formData.password.length < 6) newErrors.password = 'לפחות 6 תווים בסיסמה';
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!validate()) return;
//     try {
//       const res = await axios.get(`http://localhost:3001/users?email=${formData.email}`);
//       if (res.data.length > 0) {
//         alert('משתמש עם כתובת מייל זו כבר קיים');
//         return;
//       }
//       const newUser = { ...formData, isAdmin: false };
//       await axios.post('http://localhost:3001/users', newUser);
//       alert('נרשמת בהצלחה!');
//       navigate('/login');

//     } catch (err) {
//       console.error('שגיאה ברישום:', err);
//       alert('אירעה שגיאה, נסה שוב');
//     }
//   };

//   return (
//     <div className="container d-flex justify-content-center align-items-center vh-100">
//       <div className="card shadow p-4 w-100" style={{ maxWidth: '400px' }}>
//         <h3 className="text-center mb-4">הרשמה</h3>
//         <form onSubmit={handleSubmit} noValidate>
//           <div className="mb-3">
//             <label className="form-label">שם משתמש</label>
//             <input
//               type="text"
//               className={`form-control ${errors.name ? 'is-invalid' : ''}`}
//               name="name"
//               onChange={handleChange}
//               value={formData.name}
//             />
//             {errors.name && <div className="invalid-feedback">{errors.name}</div>}
//           </div>

//           <div className="mb-3">
//             <label className="form-label">מייל</label>
//             <input
//               type="email"
//               className={`form-control ${errors.email ? 'is-invalid' : ''}`}
//               name="email"
//               onChange={handleChange}
//               value={formData.email}
//             />
//             {errors.email && <div className="invalid-feedback">{errors.email}</div>}
//           </div>

//           <div className="mb-3">
//             <label className="form-label">סיסמה</label>
//             <input
//               type="password"
//               className={`form-control ${errors.password ? 'is-invalid' : ''}`}
//               name="password"
//               onChange={handleChange}
//               value={formData.password}
//             />
//             {errors.password && <div className="invalid-feedback">{errors.password}</div>}
//           </div>

//           <button type="submit" className="btn btn-success w-100">
//             הרשמה
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Register;

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    // ולידציה לשם משתמש
    if (!formData.name.trim()) {
      newErrors.name = 'שם משתמש חובה';
    }

    // ולידציה למייל
    if (!formData.email) {
      newErrors.email = 'מייל חובה';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'אימייל לא חוקי';
    }

    // ⭐️⭐️⭐️ ולידציה לסיסמה חזקה ⭐️⭐️⭐️
    if (!formData.password) {
      newErrors.password = 'סיסמה חובה';
    } else if (formData.password.length < 8) { // שינוי: לפחות 8 תווים
      newErrors.password = 'הסיסמה חייבת להיות לפחות 8 תווים';
    } else if (!/[A-Z]/.test(formData.password)) { // חייבת להכיל אות גדולה
      newErrors.password = 'הסיסמה חייבת להכיל לפחות אות גדולה אחת';
    } else if (!/[a-z]/.test(formData.password)) { // חייבת להכיל אות קטנה
      newErrors.password = 'הסיסמה חייבת להכיל לפחות אות קטנה אחת';
    } else if (!/[0-9]/.test(formData.password)) { // חייבת להכיל מספר
      newErrors.password = 'הסיסמה חייבת להכיל לפחות ספרה אחת';
    } else if (!/[!@#$%^&*]/.test(formData.password)) { // חייבת להכיל תו מיוחד
      newErrors.password = 'הסיסמה חייבת להכיל לפחות תו מיוחד אחד (!@#$%^&*)';
    }
    // ⭐️⭐️⭐️ סוף ולידציה לסיסמה חזקה ⭐️⭐️⭐️

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      const res = await axios.get(`http://localhost:3001/users?email=${formData.email}`);
      if (res.data.length > 0) {
        alert('משתמש עם כתובת מייל זו כבר קיים');
        return;
      }
      const newUser = { ...formData, isAdmin: false };
      await axios.post('http://localhost:3001/users', newUser);
      alert('נרשמת בהצלחה!');
      navigate('/login');

    } catch (err) {
      console.error('שגיאה ברישום:', err);
      alert('אירעה שגיאה, נסה שוב');
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow p-4 w-100" style={{ maxWidth: '400px' }}>
        <h3 className="text-center mb-4">הרשמה</h3>
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label">שם משתמש</label>
            <input
              type="text"
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              name="name"
              onChange={handleChange}
              value={formData.name}
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">מייל</label>
            <input
              type="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              name="email"
              onChange={handleChange}
              value={formData.email}
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">סיסמה</label>
            <input
              type="password"
              className={`form-control ${errors.password ? 'is-invalid' : ''}`}
              name="password"
              onChange={handleChange}
              value={formData.password}
            />
            {errors.password && <div className="invalid-feedback">{errors.password}</div>}
          </div>

          <button type="submit" className="btn btn-success w-100">
            הרשמה
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;