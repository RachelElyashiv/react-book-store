import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom'; // ⭐️ נשאר Link עבור הכפתור
import BooksList from './components/pages/BooksList';
import BooksDetails from './components/pages/BooksDedails';
import 'bootstrap/dist/css/bootstrap.min.css';
import Profile from './components/pages/Profile';
import Login from './components/Login';
import Register from './components/Register';
import Cart from './components/pages/Cart';
import Home from './components/pages/Home';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';
import { clearMessage } from './components//redux/messageSlice'; // ⭐️ ייבוא clearMessage


// Redux
import { Provider, useSelector, useDispatch } from 'react-redux';
import store, { RootState } from './components/redux/store';
// ⭐️ תיקון: החזרת loginSuccess במקום loginUser
import { logout, loginSuccess } from './components/redux/userSlice'; 

// ⭐️ הגדרת Lazy Loading עבור AddBooks
const LazyAddBooks = lazy(() => import('./components/pages/AddBooks'));

function AppContent() {
  const [initialCheckDone, setInitialCheckDone] = useState(false);
  const dispatch = useDispatch();

  const currentUser = useSelector((state: RootState) => state.user.currentUser);
  const isLoggedInRedux = useSelector((state: RootState) => state.user.isLoggedIn);
  const isAdmin = currentUser?.isAdmin; 
  const currentMessage = useSelector((state: RootState) => state.message.currentMessage);

  // ⭐️ useEffect ראשון: בדיקת התחברות ראשונית (token)
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // ⭐️ חשוב: אל תכלול/י סיסמה כאן! רק פרטי משתמש רגישים פחות.
      // וודא/י ש-loginSuccess מקבל את הטיפוס הנכון (לדוגמה, User בלי סיסמה).
      dispatch(loginSuccess({ id: 0, email: 'loaded@example.com', name: 'User', isAdmin: false }));
    }
    setInitialCheckDone(true);
  }, [dispatch]); // רץ רק פעם אחת בטעינת הקומפוננטה

  // ⭐️ useEffect שני: ניקוי הודעות אוטומטי
  useEffect(() => {
    if (currentMessage) {
      const timer = setTimeout(() => {
        dispatch(clearMessage()); // נקה את ההודעה אחרי 3 שניות
      }, 10000);
      return () => clearTimeout(timer); // נקה את הטיימר אם הקומפוננטה נטענת מחדש או ההודעה משתנה
    }
  }, [currentMessage, dispatch]); // רץ מחדש כשהודעה משתנה או ה-dispatch משתנה


  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem('token');
  };

  if (!initialCheckDone) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">טוען...</span>
        </div>
        <p className="mt-3 fs-4 fw-semibold text-muted">מבצע בדיקת התחברות...</p>
      </div>
    );
  }

  return (
    <BrowserRouter>
      {!isLoggedInRedux ? (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      ) : (
        <>
          <nav className="navbar navbar-expand-lg bg-dark navbar-dark shadow py-3" dir="rtl">
            <div className="container-fluid d-flex justify-content-between align-items-center">
              <Link className="navbar-brand fw-bold fs-3 d-flex align-items-center text-info" to="/">
                <i className="bi bi-journal-bookmark-fill fs-2 me-2"></i>
                ספריה דיגיטלית
              </Link>

              <div className="d-flex flex-grow-1 justify-content-center">
                <ul className="navbar-nav flex-row justify-content-center flex-wrap w-100">
                  <li className="nav-item mx-3">
                    <Link className="nav-link text-white fw-semibold" to="/">
                      <i className="bi bi-house-door-fill me-1"></i> דף הבית
                    </Link>
                  </li>
                  <li className="nav-item mx-3">
                    <Link className="nav-link text-white fw-semibold" to="/books">
                      <i className="bi bi-book-fill me-1"></i> הספרים שלנו
                    </Link>
                  </li>
                  <li className="nav-item mx-3">
                    <Link className="nav-link text-white fw-semibold" to="/cart">
                      <i className="bi bi-cart-fill me-1"></i> עגלת קניות
                    </Link>
                  </li>
                  <li className="nav-item mx-3">
                    <Link className="nav-link text-white fw-semibold" to="/profile">
                      <i className="bi bi-person-circle me-1"></i> פרופיל
                    </Link>
                  </li>
                  {isAdmin && (
                    <li className="nav-item mx-3">
                      <Link className="nav-link text-white fw-semibold" to="/addBooks">
                        <i className="bi bi-plus-square-fill me-1"></i> הוספת ספר
                      </Link>
                    </li>
                  )}
                </ul>
              </div>

              <div className="d-flex">
                <button className="btn btn-outline-info text-white fw-bold px-3" onClick={handleLogout}>
                  <i className="bi bi-box-arrow-right me-1"></i> התנתק
                </button>
              </div>
            </div>
          </nav>

          <div className="container my-4" dir="rtl">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/books" element={<BooksList />} />
              <Route path="/books/:id" element={<BooksDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/profile" element={<Profile />} />

              {isAdmin ? (
                <Route
                  path="/addBooks"
                  element={
                    <Suspense fallback={
                        <div className="container mt-5 text-center">
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">טוען דף הוספת ספר...</span>
                            </div>
                            <p className="mt-3 fs-4 fw-semibold text-muted">טוען דף הוספת ספר...</p>
                        </div>
                    }>
                      <LazyAddBooks />
                    </Suspense>
                  }
                />
              ) : (
                <Route
                  path="/addBooks"
                  element={
                    <div className="container mt-5">
                      <div className="alert alert-danger text-center" role="alert">
                        <h4 className="alert-heading">גישה נדחתה!</h4>
                        <p>אין לך הרשאה לגשת לדף הוספת ספרים. פעולה זו זמינה רק למנהלי מערכת.</p>
                        <hr />
                        {/* ⭐️ תיקון: שימוש ב-Link לניווט */}
                        <Link to="/" className="btn btn-outline-secondary">
                          חזור לדף הבית
                        </Link>
                      </div>
                    </div>
                  }
                />
              )}

              <Route path="/login" element={<Navigate to="/" replace />} />
              <Route path="/register" element={<Navigate to="/" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </>
      )}
    </BrowserRouter>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
