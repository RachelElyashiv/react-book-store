import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { RootState } from '../redux/store';
import useApi from '../hooks/useApi.hook';

import { Book, Review, Category, User } from '../../types';
import { setMessage } from '../redux/messageSlice'; // ⭐️ ייבוא setMessage

const BooksDetails = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const currentUser = useSelector((state: RootState) => state.user.currentUser);
  const isLoggedIn = useSelector((state: RootState) => state.user.isLoggedIn);
  const isAdmin = currentUser?.isAdmin;

  const [book, setBook] = useState<Book | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  const [showSuccess, setShowSuccess] = useState(false);
  const [text, setText] = useState('');
  const [rating, setRating] = useState<number | ''>('');
  const [formError, setFormError] = useState('');

  const { loading: apiLoading, error: apiError, sendRequest } = useApi();

  useEffect(() => {
    const fetchInitialData = async () => {
      if (!id) return;

      const bookRes = await sendRequest<Book>(`http://localhost:3001/books/${id}`, 'GET');
      if (bookRes.data) setBook(bookRes.data);

      const reviewsRes = await sendRequest<Review[]>(`http://localhost:3001/reviews?bookId=${id}`, 'GET');
      if (reviewsRes.data) setReviews(reviewsRes.data);

      const categoriesRes = await sendRequest<Category[]>('http://localhost:3001/categories', 'GET');
      if (categoriesRes.data) setCategories(categoriesRes.data);

      const usersRes = await sendRequest<User[]>('http://localhost:3001/users', 'GET');
      if (usersRes.data) setUsers(usersRes.data);
    };

    fetchInitialData();
  }, [id, sendRequest]);

  const handleAddToCart = () => {
    if (book) {
      dispatch(addToCart({ id: book.id, name: book.name, price: book.price, quantity: 1 }));
      // ⭐️ שגר הודעת הצלחה לסל הקניות
      dispatch(setMessage({ type: 'success', text: `הספר "${book.name}" נוסף לעגלת הקניות!` }));
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isLoggedIn || isAdmin) {
      setFormError('אין לך הרשאה לשלוח חוות דעת.');
      dispatch(setMessage({ type: 'warning', text: 'אין לך הרשאה לשלוח חוות דעת.' })); // ⭐️ שגר הודעה
      return;
    }

    if (!text.trim() || rating === '') {
      setFormError('אנא מלא את תוכן חוות הדעת והדירוג.');
      dispatch(setMessage({ type: 'warning', text: 'אנא מלא את תוכן חוות הדעת והדירוג.' })); // ⭐️ שגר הודעה
      return;
    }
    if (!book) {
      setFormError('שגיאה: פרטי הספר אינם זמינים.');
      dispatch(setMessage({ type: 'error', text: 'שגיאה: פרטי הספר אינם זמינים.' })); // ⭐️ שגר הודעה
      return;
    }
    setFormError('');

    try {
      const newReviewDataForServer: Omit<Review, 'id'> = {
        bookId: book.id,
        reviewerId: currentUser!.id,
        author: currentUser!.name || currentUser!.email,
        text: text.trim(),
        rating: Number(rating),
      };

      const reviewPostRes = await sendRequest<Review>(
        'http://localhost:3001/reviews',
        'POST',
        newReviewDataForServer
      );

      if (reviewPostRes.error) throw new Error(reviewPostRes.error);
      const savedReview = reviewPostRes.data;

      if (!savedReview || savedReview.id === undefined) {
        throw new Error('Server did not return a valid ID for the new review.');
      }

      const updatedBookReviews = [...book.reviews, savedReview.id];
      const bookPatchRes = await sendRequest<Book>(
        `http://localhost:3001/books/${book.id}`,
        'PATCH',
        { reviews: updatedBookReviews }
      );

      if (bookPatchRes.error) throw new Error(bookPatchRes.error);
      setBook(bookPatchRes.data);

      const reviewsRefreshRes = await sendRequest<Review[]>(`http://localhost:3001/reviews?bookId=${id}`, 'GET');
      if (reviewsRefreshRes.data) setReviews(reviewsRefreshRes.data);

      setText('');
      setRating('');
      dispatch(setMessage({ type: 'success', text: 'חוות דעת נשלחה בהצלחה!' })); // ⭐️ שגר הודעת הצלחה

    } catch (err: any) {
      setFormError('אירעה שגיאה בשליחת חוות הדעת: ' + err.message);
      dispatch(setMessage({ type: 'error', text: 'אירעה שגיאה בשליחת חוות הדעת: ' + err.message })); // ⭐️ שגר הודעת שגיאה
      console.error(err);
    }
  };

  const handleDeleteReview = async (reviewId: number, reviewerId: number) => {
    if (!isLoggedIn || !currentUser || reviewerId !== currentUser.id) {
      dispatch(setMessage({ type: 'warning', text: 'אין לך הרשאה למחוק חוות דעת זו.' })); // ⭐️ שגר הודעה
      return;
    }

    if (window.confirm('האם אתה בטוח שברצונך למחוק חוות דעת זו?')) {
      try {
        const deleteReviewRes = await sendRequest<void>(
          `http://localhost:3001/reviews/${reviewId}`,
          'DELETE'
        );

        if (deleteReviewRes.error) throw new Error(deleteReviewRes.error);

        if (!book) {
          throw new Error('שגיאה: פרטי הספר אינם זמינים לעדכון.');
        }
        const updatedBookReviews = book.reviews.filter(item => item !== reviewId);
        const bookPatchRes = await sendRequest<Book>(
          `http://localhost:3001/books/${book.id}`,
          'PATCH',
          { reviews: updatedBookReviews }
        );

        if (bookPatchRes.error) throw new Error(bookPatchRes.error);
        setBook(bookPatchRes.data);

        const reviewsRefreshRes = await sendRequest<Review[]>(`http://localhost:3001/reviews?bookId=${id}`, 'GET');
        if (reviewsRefreshRes.data) setReviews(reviewsRefreshRes.data);

        dispatch(setMessage({ type: 'success', text: 'חוות הדעת נמחקה בהצלחה!' })); // ⭐️ שגר הודעת הצלחה

      } catch (err: any) {
        console.error('Error deleting review:', err);
        dispatch(setMessage({ type: 'error', text: 'אירעה שגיאה במחיקת חוות הדעת: ' + err.message })); // ⭐️ שגר הודעת שגיאה
      }
    }
  };

  const getUserName = (reviewerId: number): string => {
    const user = users?.find(u => u.id === reviewerId);
    return user ? user.name || user.email : `משתמש #${reviewerId}`;
  };

  const getCategoryName = (categoryId: number): string => {
    const category = categories?.find(cat => Number(cat.id) === categoryId);
    return category ? category.name : 'קטגוריה לא ידועה';
  };

  if (apiLoading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">טוען...</span>
        </div>
        <p className="mt-3 fs-4 fw-semibold">טוען פרטי ספר...</p>
      </div>
    );
  }

  if (apiError) {
    return <div className="alert alert-danger mt-5 text-center">{apiError}</div>;
  }

  if (!book) {
    return <div className="alert alert-warning mt-5 text-center">הספר המבוקש לא נמצא.</div>;
  }

  return (
    <div className="container mt-5 mb-5">
      <button className="btn btn-outline-secondary mb-4 shadow-sm" onClick={handleBack}>
        ← חזרה לרשימה
      </button>

      {showSuccess && ( // שומרים את זה אם אתה רוצה אנימציה ספציפית
        <div className="alert alert-success text-center fw-bold" role="alert" style={{ animation: 'fadeInOut 3s forwards' }}>
          המוצר נוסף בהצלחה לסל
        </div>
      )}

      <div className="card mb-4 shadow-lg rounded-4 border-0">
        <div className="row g-0 align-items-center">
          <div className="col-md-5 p-4 d-flex justify-content-center">
            <img
              src={book.image}
              alt={book.name}
              style={{ maxHeight: '400px', objectFit: 'contain' }}
            />
          </div>
          <div className="col-md-7 p-4 d-flex flex-column">
            <h2 className="fw-bold text-primary mb-3">{book.name}</h2>
            <p className="mb-2 fs-5">
              <span className="badge bg-info text-dark me-2">קטגוריה: {getCategoryName(book.category)}</span>
            </p>
            <p className="mb-3 fs-6 text-secondary" style={{ whiteSpace: 'pre-wrap' }}>{book.description}</p>
            <p className="fs-5 fw-semibold mb-1">₪{book.price.toFixed(2)}</p>
            <p className="text-muted mb-4">כמות רכישות: {book.purchaseCount}</p>

            <button className="btn btn-gradient btn-lg mt-auto shadow" onClick={handleAddToCart} style={{ background: 'linear-gradient(45deg, #0d6efd, #6610f2)', color: 'white' }}>
              הוסף לסל
            </button>
          </div>
        </div>
      </div>

      <section className="mb-5">
        <h4 className="mb-4 text-secondary border-bottom border-2 pb-2">חוות דעת ({reviews?.length || 0})</h4>
        {reviews && reviews.length === 0 ? (
          <p className="text-muted">אין חוות דעת זמינות.</p>
        ) : (
          reviews?.map(review => (
            <div key={review.id} className="card mb-3 shadow-sm rounded-3 border-0">
              <div className="card-body">
                <h6 className="card-subtitle mb-2 text-primary fw-semibold">
                  {review.author || getUserName(review.reviewerId)}
                </h6>
                <p className="card-text fs-6">{review.text}</p>
                {review.rating !== undefined && (
                  <p className="text-warning fw-bold fs-6">דירוג: {review.rating} ⭐</p>
                )}
                {isLoggedIn && currentUser && (review.reviewerId === currentUser.id) && (
                  <button
                    className="btn btn-danger btn-sm mt-2"
                    onClick={() => handleDeleteReview(review.id!, review.reviewerId)}
                  >
                    מחק חוות דעת
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </section>

      {isLoggedIn && !isAdmin && (
        <section className="mb-5 p-4 shadow rounded-4 border border-primary bg-light">
          <h4 className="mb-4 text-primary fw-bold">הוסף חוות דעת חדשה</h4>
          {!isLoggedIn ? (
            <div className="alert alert-info text-center">
              יש להתחבר כדי להוסיף חוות דעת.
            </div>
          ) : (
            <form onSubmit={handleReviewSubmit} noValidate>
              {formError && (
                <div className="alert alert-danger" role="alert">
                  {formError}
                </div>
              )}

              <p className="mb-3 text-muted">אתה מחובר כ: <strong>{currentUser?.name || currentUser?.email}</strong></p>

              <div className="mb-3">
                <label htmlFor="text" className="form-label fw-semibold">תוכן חוות הדעת</label>
                <textarea
                  id="text"
                  className="form-control form-control-lg"
                  rows={4}
                  value={text}
                  onChange={e => setText(e.target.value)}
                  placeholder="כתוב כאן את חוות דעתך על הספר"
                  required
                ></textarea>
              </div>

              <div className="mb-4">
                <label htmlFor="rating" className="form-label fw-semibold">דירוג (1-5)</label>
                <select
                  id="rating"
                  className="form-select form-select-lg"
                  value={rating}
                  onChange={e => setRating(Number(e.target.value))}
                  required
                >
                  <option value="">בחר דירוג</option>
                  {[1, 2, 3, 4, 5].map(n => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>

              <button type="submit" className="btn btn-primary btn-lg w-100 shadow" style={{ background: 'linear-gradient(45deg, #6610f2, #0d6efd)' }}>
                שלח חוות דעת
              </button>
            </form>
          )}
        </section>
      )}

      <style>
        {`
          @keyframes fadeInOut {
            0% {opacity: 0;}
            10% {opacity: 1;}
            90% {opacity: 1;}
            100% {opacity: 0;}
          }
          .btn-gradient:hover {
            filter: brightness(1.1);
            transition: filter 0.3s ease-in-out;
          }
        `}
      </style>
    </div>
  );
};

export default BooksDetails;