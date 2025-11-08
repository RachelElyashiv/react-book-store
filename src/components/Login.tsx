import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage, FormikProps } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDispatch } from 'react-redux';

import { loginSuccess } from '../components/redux/userSlice';

interface LoginFormValues {
  email: string;
  password: string;
  isAdmin: boolean;
}

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('אימייל לא חוקי').required('שדה חובה'),
  password: Yup.string().min(6, 'לפחות 6 תווים').required('שדה חובה'),
});

const Login: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const initialValues: LoginFormValues = { email: '', password: '', isAdmin: false };

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (values: LoginFormValues) => {
    try {
      setErrorMsg(null);
      
      const response = await axios.get(`http://localhost:3001/users?email=${values.email}`);
      const users = response.data;
      if (users.length > 0) {
        const user = users[0];
        if (user.password === values.password) {
          // ⭐️ וודא ש-User interface ב-userSlice.ts תואם לאובייקט הזה.
          // אם אין "password" ב-User interface, הסר אותו מכאן:
          dispatch(loginSuccess({ id: user.id, email: user.email, name: user.name, isAdmin: user.isAdmin }));
          navigate('/'); // ניווט לדף הבית הראשי לאחר התחברות מוצלחת
        } else {
          setErrorMsg('סיסמה שגויה, נסה שוב');
        }
      } else {
        setErrorMsg('המשתמש לא קיים, אנא עבור למסך הרשמה');
        navigate('/register'); // ניווט לדף הרשמה
      }
    } catch (error) {
      console.error('שגיאה בהתחברות:', error);
      setErrorMsg('אירעה שגיאה בשרת, נסה שוב מאוחר יותר');
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow p-4 w-100" style={{ maxWidth: '400px' }}>
        <h3 className="text-center mb-4">כניסה למערכת</h3>

        {errorMsg && (
          <div className="alert alert-danger text-center" role="alert">
            {errorMsg}
          </div>
        )}

        <Formik
          initialValues={initialValues}
          validationSchema={LoginSchema}
          onSubmit={handleSubmit}
        >
          {/* ⭐️ תיקון 2: הוסף טיפוס ספציפי לפרמטר של פונקציית ה-render prop */}
          {({ isSubmitting }: FormikProps<LoginFormValues>) => (
            <Form>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">אימייל</label>
                <Field
                  type="email"
                  name="email"
                  id="email"
                  className="form-control"
                />
                <div className="text-danger small mt-1">
                  <ErrorMessage name="email" />
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">סיסמה</label>
                <Field
                  type="password"
                  name="password"
                  id="password"
                  className="form-control"
                />
                <div className="text-danger small mt-1">
                  <ErrorMessage name="password" />
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-100" disabled={isSubmitting}>
                התחבר
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Login;

