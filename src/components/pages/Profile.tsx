// import React, { useEffect, useState } from 'react';
// import useApi from '../hooks/useApi.hook';
// import { useSelector, useDispatch } from 'react-redux'; // ⭐️ ייבוא useDispatch
// import { RootState } from '../redux/store';

// import { UserProfile, User } from '../../types';
// import { setMessage } from '../redux/messageSlice'; // ⭐️ ייבוא setMessage

// const Profile = () => {
//   const currentUser = useSelector((state: RootState) => state.user.currentUser);
//   const isLoggedIn = useSelector((state: RootState) => state.user.isLoggedIn);
//   const dispatch = useDispatch(); // ⭐️ כדי לשגר פעולות

//   const [profile, setProfile] = useState<UserProfile | null>(null);
//   const [editMode, setEditMode] = useState<boolean>(false);
//   const [formData, setFormData] = useState<UserProfile | null>(null);
//   const [updateSuccess, setUpdateSuccess] = useState<boolean>(false);
//   const [updateError, setUpdateError] = useState<string | null>(null);

//   const { loading: apiLoading, error: apiError, sendRequest } = useApi();

//   useEffect(() => {
//     const fetchUserProfile = async () => {
//       if (isLoggedIn && currentUser?.id) {
//         const res = await sendRequest<UserProfile>(`http://localhost:3001/users/${currentUser.id}`, 'GET');
//         if (res.data) {
//           setProfile(res.data);
//           setFormData(res.data);
//         } else if (res.error) {
//           dispatch(setMessage({ type: 'error', text: 'שגיאה בטעינת פרופיל: ' + res.error })); // ⭐️ שגר הודעה
//         }
//       }
//     };
//     fetchUserProfile();
//   }, [isLoggedIn, currentUser?.id, sendRequest]);

//   const handleEditClick = () => {
//     setEditMode(true);
//     setUpdateSuccess(false);
//     setUpdateError(null);
//   };

//   const handleCancelClick = () => {
//     setEditMode(false);
//     setFormData(profile);
//     setUpdateSuccess(false);
//     setUpdateError(null);
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData((prevData) => ({
//       ...prevData!,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!formData || !currentUser?.id) return;

//     try {
//       setUpdateError(null);
//       const res = await sendRequest<UserProfile>(
//         `http://localhost:3001/users/${currentUser.id}`,
//         'PUT',
//         formData
//       );

//       if (res.error) throw new Error(res.error);
//       const updatedProfile = res.data;

//       if (updatedProfile) {
//         setProfile(updatedProfile);
//         setFormData(updatedProfile);
//         setEditMode(false);
//         setUpdateSuccess(true);
//         dispatch(setMessage({ type: 'success', text: 'הפרופיל עודכן בהצלחה!' })); // ⭐️ שגר הודעת הצלחה
//         setTimeout(() => setUpdateSuccess(false), 3000);
//       } else {
//         throw new Error("לא התקבלו נתונים מעודכנים מהשרת.");
//       }

//     } catch (err: any) {
//       console.error('Error updating profile:', err);
//       setUpdateError(err.message || 'שגיאה בעדכון הפרופיל. נסה שוב מאוחר יותר.');
//       dispatch(setMessage({ type: 'error', text: 'שגיאה בעדכון הפרופיל: ' + (err.message || 'אירעה שגיאה לא ידועה.') })); // ⭐️ שגר הודעת שגיאה
//       setUpdateSuccess(false);
//     }
//   };

//   if (apiLoading) {
//     return (
//       <div className="container mt-5 d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
//         <div className="text-center">
//           <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
//             <span className="visually-hidden">טוען...</span>
//           </div>
//           <p className="mt-3 fs-4 fw-semibold text-muted">טוען פרופיל...</p>
//         </div>
//       </div>
//     );
//   }

//   if (apiError) {
//     return (
//       <div className="container mt-5">
//         <div className="alert alert-danger text-center shadow-sm" role="alert">
//           <h4 className="alert-heading">שגיאה!</h4>
//           <p>{apiError}</p>
//           <hr />
//           <p className="mb-0">אנא נסה לרענן את העמוד או צור קשר עם התמיכה.</p>
//         </div>
//       </div>
//     );
//   }

//   if (!isLoggedIn || !profile) {
//     return (
//       <div className="container mt-5">
//         <div className="alert alert-info text-center shadow-sm" role="alert">
//           <h4 className="alert-heading">אין פרופיל להצגה</h4>
//           <p>אנא התחבר כדי לצפות בפרופיל שלך.</p>
//           <hr />
//           <p className="mb-0">אם אין לך חשבון, תוכל להירשם.</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container mt-5">
//       <div className="card shadow-lg p-4 border-0 rounded-3">
//         <div className="card-body">
//           <h2 className="card-title text-center mb-4 text-primary fw-bold">
//             <i className="bi bi-person-circle me-2"></i>
//             פרטי משתמש
//           </h2>
//           <hr className="mb-4" />

//           {updateSuccess && (
//             <div className="alert alert-success alert-dismissible fade show text-center mb-4" role="alert">
//               <strong>הצלחה!</strong> הפרופיל עודכן בהצלחה!
//               <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close" onClick={() => setUpdateSuccess(false)}></button>
//             </div>
//           )}
//           {updateError && (
//             <div className="alert alert-danger alert-dismissible fade show text-center mb-4" role="alert">
//               <strong>שגיאה!</strong> {updateError}
//               <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close" onClick={() => setUpdateError(null)}></button>
//             </div>
//           )}

//           {editMode ? (
//             <form onSubmit={handleSubmit}>
//               <div className="row justify-content-center">
//                 <div className="col-md-8 col-lg-6">
//                   <div className="mb-3">
//                     <label htmlFor="name" className="form-label fw-bold text-muted">שם מלא:</label>
//                     <input
//                       type="text"
//                       className="form-control form-control-lg"
//                       id="name"
//                       name="name"
//                       value={formData?.name || ''}
//                       onChange={handleChange}
//                       required
//                     />
//                   </div>
//                   <div className="mb-3">
//                     <label htmlFor="email" className="form-label fw-bold text-muted">אימייל:</label>
//                     <input
//                       type="email"
//                       className="form-control form-control-lg"
//                       id="email"
//                       name="email"
//                       value={formData?.email || ''}
//                       onChange={handleChange}
//                       required
//                     />
//                   </div>
//                   <div className="mb-3">
//                     <label htmlFor="password" className="form-label fw-bold text-muted">קוד משתמש:</label>
//                     <input
//                       type="password"
//                       className="form-control form-control-lg"
//                       id="password"
//                       name="password"
//                       value={formData?.password || ''}
//                       onChange={handleChange}
//                     />
//                   </div>
//                   {formData?.address !== undefined && (
//                     <div className="mb-3">
//                       <label htmlFor="address" className="form-label fw-bold text-muted">כתובת:</label>
//                       <input
//                         type="text"
//                         className="form-control form-control-lg"
//                         id="address"
//                         name="address"
//                         value={formData?.address || ''}
//                         onChange={handleChange}
//                       />
//                     </div>
//                   )}
//                   <div className="d-grid gap-2 d-md-flex justify-content-md-end mt-4 pt-3 border-top">
//                     <button type="submit" className="btn btn-success btn-lg px-4">
//                       <i className="bi bi-save me-2"></i>שמור שינויים
//                     </button>
//                     <button type="button" className="btn btn-secondary btn-lg px-4" onClick={handleCancelClick}>
//                       <i className="bi bi-x-circle me-2"></i>ביטול
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </form>
//           ) : (
//             <div className="row justify-content-center">
//               <div className="col-md-8 col-lg-6">
//                 <div className="mb-3">
//                   <label className="form-label fw-bold text-muted">שם מלא:</label>
//                   <p className="form-control-static fs-5">{profile.name}</p>
//                 </div>
//                 <div className="mb-3">
//                   <label className="form-label fw-bold text-muted">אימייל:</label>
//                   <p className="form-control-static fs-5">{profile.email}</p>
//                 </div>
//                 {profile.password && (
//                   <div className="mb-3">
//                     <label className="form-label fw-bold text-muted">קוד משתמש:</label>
//                     <p className="form-control-static fs-5">{profile.password}</p>
//                   </div>
//                 )}
//                 {profile.address && (
//                   <div className="mb-3">
//                     <label className="form-label fw-bold text-muted">כתובת:</label>
//                     <p className="form-control-static fs-5">{profile.address}</p>
//                   </div>
//                 )}
//                 {profile.createdAt && (
//                   <div className="mb-3">
//                     <label className="form-label fw-bold text-muted">תאריך הצטרפות:</label>
//                     <p className="form-control-static fs-5">{new Date(profile.createdAt).toLocaleDateString()}</p>
//                   </div>
//                 )}
//                 <div className="text-center mt-4 pt-3 border-top">
//                   <button className="btn btn-success btn-lg px-4" onClick={handleEditClick}>
//                     <i className="bi bi-pencil-square me-2"></i>ערוך פרופיל
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile;


import React, { useEffect, useState } from 'react';
import useApi from '../hooks/useApi.hook';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../redux/store';

import { UserProfile, User } from '../../types';
import { setMessage } from '../redux/messageSlice';

const Profile = () => {
  const currentUser = useSelector((state: RootState) => state.user.currentUser);
  const isLoggedIn = useSelector((state: RootState) => state.user.isLoggedIn);
  const dispatch = useDispatch();

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [editMode, setEditMode] = useState<boolean>(false);
  const [formData, setFormData] = useState<UserProfile | null>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({}); // ⭐️ נוסף סטייט לניהול שגיאות
  const [updateSuccess, setUpdateSuccess] = useState<boolean>(false);
  const [updateError, setUpdateError] = useState<string | null>(null);

  const { loading: apiLoading, error: apiError, sendRequest } = useApi();

  useEffect(() => {
    const fetchUserProfile = async () => {
      if (isLoggedIn && currentUser?.id) {
        const res = await sendRequest<UserProfile>(`http://localhost:3001/users/${currentUser.id}`, 'GET');
        if (res.data) {
          setProfile(res.data);
          setFormData(res.data);
        } else if (res.error) {
          dispatch(setMessage({ type: 'error', text: 'שגיאה בטעינת פרופיל: ' + res.error }));
        }
      }
    };
    fetchUserProfile();
  }, [isLoggedIn, currentUser?.id, sendRequest, dispatch]); // נוסף dispatch לתלויות

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData) return false; // לוודא ש-formData קיים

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

    // ⭐️ ולידציה לסיסמה חזקה - מופעלת רק אם הסיסמה שונתה (כלומר, השדה לא ריק)
    // ובמערכת אמיתית - לא היינו מעדכנים סיסמה ללא אימות סיסמה ישנה, ובטח לא מציגים אותה
    // כאן, מאחר ואתה עובד עם JSON Server וזה לצורך תרגיל, נאפשר עדכון
    if (formData.password) { // רק אם יש ערך בשדה הסיסמה (המשתמש הזין סיסמה חדשה)
      if (formData.password.length < 8) {
        newErrors.password = 'הסיסמה חייבת להיות לפחות 8 תווים';
      } else if (!/[A-Z]/.test(formData.password)) {
        newErrors.password = 'הסיסמה חייבת להכיל לפחות אות גדולה אחת';
      } else if (!/[a-z]/.test(formData.password)) {
        newErrors.password = 'הסיסמה חייבת להכיל לפחות אות קטנה אחת';
      } else if (!/[0-9]/.test(formData.password)) {
        newErrors.password = 'הסיסמה חייבת להכיל לפחות ספרה אחת';
      } else if (!/[!@#$%^&*]/.test(formData.password)) {
        newErrors.password = 'הסיסמה חייבת להכיל לפחות תו מיוחד אחד (!@#$%^&*)';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // מחזיר true אם אין שגיאות
  };

  const handleEditClick = () => {
    setEditMode(true);
    setUpdateSuccess(false);
    setUpdateError(null);
    setErrors({}); // ⭐️ איפוס שגיאות כשנכנסים למצב עריכה
  };

  const handleCancelClick = () => {
    setEditMode(false);
    setFormData(profile); // איפוס הנתונים לערכים המקוריים
    setUpdateSuccess(false);
    setUpdateError(null);
    setErrors({}); // ⭐️ איפוס שגיאות כשמבטלים עריכה
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData!,
      [name]: value,
    }));
    setErrors((prev) => ({ ...prev, [name]: '' })); // ⭐️ מנקה שגיאה ספציפית כשמשתמש מתחיל להקליד
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // ⭐️ קריאה לפונקציית הוולידציה לפני שליחת הטופס
    if (!validate()) {
      return; // אם יש שגיאות, עוצר את שליחת הטופס
    }

    if (!formData || !currentUser?.id) return; // בדיקות בסיסיות נוספות

    try {
      setUpdateError(null);
      const res = await sendRequest<UserProfile>(
        `http://localhost:3001/users/${currentUser.id}`,
        'PUT',
        formData
      );

      if (res.error) {
        throw new Error(res.error);
      }
      const updatedProfile = res.data;

      if (updatedProfile) {
        setProfile(updatedProfile);
        setFormData(updatedProfile);
        setEditMode(false);
        setUpdateSuccess(true);
        dispatch(setMessage({ type: 'success', text: 'הפרופיל עודכן בהצלחה!' }));
        setTimeout(() => setUpdateSuccess(false), 3000);
      } else {
        throw new Error("לא התקבלו נתונים מעודכנים מהשרת.");
      }

    } catch (err: any) {
      console.error('Error updating profile:', err);
      setUpdateError(err.message || 'שגיאה בעדכון הפרופיל. נסה שוב מאוחר יותר.');
      dispatch(setMessage({ type: 'error', text: 'שגיאה בעדכון הפרופיל: ' + (err.message || 'אירעה שגיאה לא ידועה.') }));
      setUpdateSuccess(false);
    }
  };

  if (apiLoading) {
    return (
      <div className="container mt-5 d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <div className="text-center">
          <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">טוען...</span>
          </div>
          <p className="mt-3 fs-4 fw-semibold text-muted">טוען פרופיל...</p>
        </div>
      </div>
    );
  }

  if (apiError) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger text-center shadow-sm" role="alert">
          <h4 className="alert-heading">שגיאה!</h4>
          <p>{apiError}</p>
          <hr />
          <p className="mb-0">אנא נסה לרענן את העמוד או צור קשר עם התמיכה.</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn || !profile) {
    return (
      <div className="container mt-5">
        <div className="alert alert-info text-center shadow-sm" role="alert">
          <h4 className="alert-heading">אין פרופיל להצגה</h4>
          <p>אנא התחבר כדי לצפות בפרופיל שלך.</p>
          <hr />
          <p className="mb-0">אם אין לך חשבון, תוכל להירשם.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card shadow-lg p-4 border-0 rounded-3">
        <div className="card-body">
          <h2 className="card-title text-center mb-4 text-primary fw-bold">
            <i className="bi bi-person-circle me-2"></i>
            פרטי משתמש
          </h2>
          <hr className="mb-4" />

          {updateSuccess && (
            <div className="alert alert-success alert-dismissible fade show text-center mb-4" role="alert">
              <strong>הצלחה!</strong> הפרופיל עודכן בהצלחה!
              <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close" onClick={() => setUpdateSuccess(false)}></button>
            </div>
          )}
          {updateError && (
            <div className="alert alert-danger alert-dismissible fade show text-center mb-4" role="alert">
              <strong>שגיאה!</strong> {updateError}
              <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close" onClick={() => setUpdateError(null)}></button>
            </div>
          )}

          {editMode ? (
            <form onSubmit={handleSubmit}>
              <div className="row justify-content-center">
                <div className="col-md-8 col-lg-6">
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label fw-bold text-muted">שם מלא:</label>
                    <input
                      type="text"
                      className={`form-control form-control-lg ${errors.name ? 'is-invalid' : ''}`} 
                      id="name"
                      name="name"
                      value={formData?.name || ''}
                      onChange={handleChange}
                      required
                    />
                    {errors.name && <div className="invalid-feedback">{errors.name}</div>} {/* ⭐️ הודעת שגיאה */}
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-bold text-muted">אימייל:</label>
                    <input
                      type="email"
                      className={`form-control form-control-lg ${errors.email ? 'is-invalid' : ''}`} 
                      id="email"
                      name="email"
                      value={formData?.email || ''}
                      onChange={handleChange}
                      required
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>} {/* ⭐️ הודעת שגיאה */}
                  </div>
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label fw-bold text-muted">קוד משתמש (השאר ריק אם אינך רוצה לשנות):</label> {/* ⭐️ הודעה למשתמש */}
                    <input
                      type="password"
                      className={`form-control form-control-lg ${errors.password ? 'is-invalid' : ''}`}
                      id="password"
                      name="password"
                      value={formData?.password || ''}
                      onChange={handleChange}
                    />
                    {errors.password && <div className="invalid-feedback">{errors.password}</div>} {/* ⭐️ הודעת שגיאה */}
                  </div>
                  {formData?.address !== undefined && (
                    <div className="mb-3">
                      <label htmlFor="address" className="form-label fw-bold text-muted">כתובת:</label>
                      <input
                        type="text"
                        className="form-control form-control-lg"
                        id="address"
                        name="address"
                        value={formData?.address || ''}
                        onChange={handleChange}
                      />
                      {/* אין ולידציה לכתובת כרגע, אך ניתן להוסיף כאן */}
                    </div>
                  )}
                  <div className="d-grid gap-2 d-md-flex justify-content-md-end mt-4 pt-3 border-top">
                    <button type="submit" className="btn btn-success btn-lg px-4">
                      <i className="bi bi-save me-2"></i>שמור שינויים
                    </button>
                    <button type="button" className="btn btn-secondary btn-lg px-4" onClick={handleCancelClick}>
                      <i className="bi bi-x-circle me-2"></i>ביטול
                    </button>
                  </div>
                </div>
              </div>
            </form>
          ) : (
            <div className="row justify-content-center">
              <div className="col-md-8 col-lg-6">
                <div className="mb-3">
                  <label className="form-label fw-bold text-muted">שם מלא:</label>
                  <p className="form-control-static fs-5">{profile.name}</p>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-bold text-muted">אימייל:</label>
                  <p className="form-control-static fs-5">{profile.email}</p>
                </div>
                {profile.password && (
                  <div className="mb-3">
                    <label className="form-label fw-bold text-muted">קוד משתמש:</label>
                    {/* ⚠️ אזהרה: מציג סיסמה בטקסט רגיל. זה לא מומלץ באפליקציה אמיתית. */}
                    <p className="form-control-static fs-5">********</p> {/* ⭐️ עדיף להסתיר סיסמה */}
                  </div>
                )}
                {profile.address && (
                  <div className="mb-3">
                    <label className="form-label fw-bold text-muted">כתובת:</label>
                    <p className="form-control-static fs-5">{profile.address}</p>
                  </div>
                )}
                {profile.createdAt && (
                  <div className="mb-3">
                    <label className="form-label fw-bold text-muted">תאריך הצטרפות:</label>
                    <p className="form-control-static fs-5">{new Date(profile.createdAt).toLocaleDateString()}</p>
                  </div>
                )}
                <div className="text-center mt-4 pt-3 border-top">
                  <button className="btn btn-success btn-lg px-4" onClick={handleEditClick}>
                    <i className="bi bi-pencil-square me-2"></i>ערוך פרופיל
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;