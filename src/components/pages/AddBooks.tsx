

// src/components/pages/AddBooks.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux'; // ⭐️ ייבוא useDispatch
import { RootState } from '../redux/store';
import useApi from '../hooks/useApi.hook';

import { Book, BookCreate } from '../../types';
import { setMessage } from '../redux/messageSlice'; // ⭐️ ייבוא setMessage

function AddBooks() {
  const navigate = useNavigate();
  const dispatch = useDispatch(); // ⭐️ כדי לשגר פעולות

  const currentUser = useSelector((state: RootState) => state.user.currentUser);
  const isLoggedIn = useSelector((state: RootState) => state.user.isLoggedIn);

  const { loading: apiLoading, error: apiError, sendRequest } = useApi();

  const [bookName, setBookName] = useState('');
  const [category, setCategory] = useState<number | ''>('');
  const [price, setPrice] = useState<number | ''>('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [reviews, setReviews] = useState('');
  const [purchaseCount, setPurchaseCount] = useState<number | ''>('');

  const [formError, setFormError] = useState<string | null>(null);
  const [addSuccess, setAddSuccess] = useState<boolean>(false);


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    if (!bookName || category === '' || price === '' || !description || !image ) {
      setFormError('יש למלא את כל השדות הנדרשים.');
      return;
    }

    const reviewsArray = reviews
      .split(',')
      .map((s) => parseInt(s.trim()))
      .filter((n) => !isNaN(n));

    const newBook: BookCreate = {
      name: bookName,
      category: Number(category),
      price: Number(price),
      description,
      reviews: reviewsArray,
      image,
      purchaseCount: Number(purchaseCount),
    };

    try {
      const res = await sendRequest<Book>('http://localhost:3001/books', 'POST', newBook);

      if (res.error) {
        throw new Error(res.error);
      }

      setAddSuccess(true);
      setBookName('');
      setCategory('');
      setPrice('');
      setDescription('');
      setImage('');
      setReviews('');
      setPurchaseCount('');

      // ⭐️ שגר הודעת הצלחה ל-Redux
      dispatch(setMessage({ type: 'success', text: 'הספר נוסף בהצלחה!' }));

      setTimeout(() => {
        setAddSuccess(false);
        navigate('/books');
      }, 2000);

    } catch (error: any) {
      setFormError(error.message || 'אירעה שגיאה לא ידועה בעת הוספת הספר.');
      // ⭐️ שגר הודעת שגיאה ל-Redux
      dispatch(setMessage({ type: 'error', text: error.message || 'שגיאה בהוספת הספר.' }));
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="container mt-5">
        <div className="alert alert-warning text-center" role="alert">
          <h4 className="alert-heading">נדרשת התחברות!</h4>
          <p>כדי להוסיף ספרים, עליך להתחבר למערכת.</p>
          <hr />
          <button className="btn btn-outline-secondary" onClick={() => navigate('/login')}>
            עבור לדף ההתחברות
          </button>
        </div>
      </div>
    );
  }

  // אין צורך בבדיקת isAdmin כאן, הניתוב ב-App.tsx מטפל בזה.

  return (
    <div className="container mt-5 mb-5 p-4 bg-light rounded-4 shadow">
      <button className="btn btn-outline-secondary mb-4" onClick={() => navigate(-1)}>
        ← חזרה
      </button>
      <h2 className="text-center mb-4 text-primary fw-bold">הוסף ספר חדש</h2>
      <hr className="mb-4" />

      {addSuccess && (
        <div className="alert alert-success text-center fw-bold" role="alert" style={{ animation: 'fadeInOut 2s forwards' }}>
          הספר נוסף בהצלחה!
        </div>
      )}
      {formError && (
        <div className="alert alert-danger" role="alert">
          {formError}
        </div>
      )}
      {apiError && (
        <div className="alert alert-danger" role="alert">
          שגיאת שרת: {apiError}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="bookName" className="form-label fw-semibold">שם הספר:</label>
          <input
            type="text"
            className="form-control"
            id="bookName"
            value={bookName}
            onChange={(e) => setBookName(e.target.value)}
            required
            disabled={apiLoading}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="category" className="form-label fw-semibold">קטגוריה (מספר):</label>
          <input
            type="number"
            className="form-control"
            id="category"
            value={category}
            onChange={(e) => setCategory(Number(e.target.value))}
            required
            min="1"
            disabled={apiLoading}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="price" className="form-label fw-semibold">מחיר:</label>
          <input
            type="number"
            className="form-control"
            id="price"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            required
            min="0"
            step="0.01"
            disabled={apiLoading}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="description" className="form-label fw-semibold">תיאור:</label>
          <textarea
            className="form-control"
            id="description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            disabled={apiLoading}
          ></textarea>
        </div>

        <div className="mb-3">
          <label htmlFor="image" className="form-label fw-semibold">כתובת תמונה (URL):</label>
          <input
            type="text"
            className="form-control"
            id="image"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            required
            disabled={apiLoading}
          />
        </div>

        

     

        {apiLoading && (
          <div className="text-center my-3">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">טוען...</span>
            </div>
            <p className="mt-2 text-muted">שולח נתונים לשרת...</p>
          </div>
        )}

        <button type="submit" className="btn btn-primary w-100 py-2 mt-4" disabled={apiLoading}>
          {apiLoading ? 'מוסיף ספר...' : 'הוסף ספר'}
        </button>
      </form>
      <style>
        {`
          @keyframes fadeInOut {
            0% {opacity: 0;}
            10% {opacity: 1;}
            90% {opacity: 1;}
            100% {opacity: 0;}
          }
        `}
      </style>
    </div>
  );
}

export default AddBooks;