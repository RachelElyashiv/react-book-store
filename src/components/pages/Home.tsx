import React from 'react';

const HomePage: React.FC = () => {
  return (
    <div>
      <div id="featuredBooksCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active" data-bs-interval="5000">
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 p-3 rounded">
              <h5 className="fw-bold fs-3">מסע אל הלא נודע</h5>
              <p className="fs-6">הצטרפו לגיבורינו במסע עוצר נשימה לגילוי עולמות חדשים.</p>
            </div>
          </div>
          <div className="carousel-item" data-bs-interval="5000">
            <img src="https://via.placeholder.com/1400x500/9AD0EC/FFFFFF?text=ספר+2+-+מדע+בדיוני" className="d-block w-100" alt="ספר מדע בדיוני" />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 p-3 rounded">
              <h5 className="fw-bold fs-3">בין כוכבים</h5>
              <p className="fs-6">סיפור שיגרום לכם לחשוב מחדש על עתיד האנושות.</p>
            </div>
          </div>
          <div className="carousel-item" data-bs-interval="5000">
            <img src="https://via.placeholder.com/1400x500/FFC98B/FFFFFF?text=ספר+3+-+רומנטיקה" className="d-block w-100" alt="ספר רומנטיקה" />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 p-3 rounded">
              <h5 className="fw-bold fs-3">אהבה מעבר לזמן</h5>
              <p className="fs-6">רומן סוחף שישאיר אתכם עם לב פועם.</p>
            </div>
          </div>
        </div> 
        <button className="carousel-control-prev" type="button" data-bs-target="#featuredBooksCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">הקודם</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#featuredBooksCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">הבא</span>
        </button>
      </div>

      <section id="about-us" className="container my-5 py-4 bg-light rounded-3 shadow-sm" >
        <h2 className="text-center mb-4 text-primary fw-bold">
          <i className="bi bi-info-circle-fill me-2"></i>אודותינו
        </h2>
        <div className="row justify-content-center">
          <div className="col-md-8 text-center">
            <p className="lead">
              בחנות הספרים שלנו, אנו מאמינים בכוחם של סיפורים לחבר, לעורר השראה ולשנות. אנו מציעים מגוון רחב של ספרים מכל הז'אנרים, תוך הקפדה על איכות ושירות יוצא דופן.
            </p>
            <p>
              המטרה שלנו היא לספק לכם את חווית הקריאה הטובה ביותר, ולעזור לכם למצוא את הספר הבא שירתק אתכם. ברוכים הבאים למשפחה שלנו!
            </p>
            {/* <a href="#" className="btn btn-primary btn-lg mt-3">למד עוד</a> */}
          </div>
        </div>
      </section>

      

      <footer className="bg-dark text-white py-4 mt-5">
        <div className="container text-center">
          <p className="mb-0">&copy; 2025 חנות הספרים שלי. כל הזכויות שמורות.</p>
          <p className="mb-0">
            <a href="#" className="text-white text-decoration-none mx-2">מדיניות פרטיות</a> |
            <a href="#" className="text-white text-decoration-none mx-2">תנאי שימוש</a> |
            <a href="#" className="text-white textX-decoration-none mx-2">צור קשר</a>
          </p>
          <div className="mt-3">
            <a href="#" className="text-white mx-2 fs-4"><i className="bi bi-facebook"></i></a>
            <a href="#" className="text-white mx-2 fs-4"><i className="bi bi-twitter"></i></a>
            <a href="#" className="text-white mx-2 fs-4"><i className="bi bi-instagram"></i></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;


