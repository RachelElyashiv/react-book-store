import React, { useEffect, useState, useRef, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";

interface Book {
  id: string;
  name: string;
  category: number;
  price: number;
  description: string;
  reviews: number[];
  image: string;
  purchaseCount: number;
}

interface Category {
  id: number;
  name: string;
}

const BooksList: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteStatus, setDeleteStatus] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");

  const [appliedSearchTerm, setAppliedSearchTerm] = useState<string>("");
  const [appliedCategory, setAppliedCategory] = useState<string>("");
  const [appliedMaxPrice, setAppliedMaxPrice] = useState<string>("");

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const navigate = useNavigate();

  const currentUser = useSelector((state: RootState) => state.user.currentUser);
  const isLoggedIn = useSelector((state: RootState) => state.user.isLoggedIn);
  const isAdmin = currentUser?.isAdmin;

  const observer = useRef<IntersectionObserver | null>(null);
  const lastBookElementRef = useCallback(
    (node: HTMLDivElement) => {
      if (loading || !hasMore) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setCurrentPage((prevPage) => prevPage + 1);
        }
      });
      if (node) observer.current.observe(node);
    },
    [loading, hasMore]
  );

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError(null);

    let queryParams = new URLSearchParams();
    queryParams.append("_page", currentPage.toString());
    queryParams.append("_limit", "20");

    if (appliedSearchTerm) {
      queryParams.append("q", appliedSearchTerm);
    }
    if (appliedCategory) {
      queryParams.append("category", appliedCategory);
    }
    if (appliedMaxPrice) {
      queryParams.append("price_lte", appliedMaxPrice);
    }

    const fetchUrl = `http://localhost:3001/books?${queryParams.toString()}`;
    console.log("Fetching books from URL:", fetchUrl);

    try {
      const booksRes = await fetch(fetchUrl);
      if (!booksRes.ok) {
        throw new Error(
          `Failed to fetch books. Status: ${booksRes.status} ${booksRes.statusText}`
        );
      }
      const newBooks: Book[] = await booksRes.json();
      console.log("Fetched books data:", newBooks);

      setBooks((prevBooks) => {
        if (currentPage === 1) {
          return newBooks;
        } else {
          return [...prevBooks, ...newBooks];
        }
      });

      const totalCount = parseInt(
        booksRes.headers.get("X-Total-Count") || "0"
      );
      setHasMore(currentPage * 20 < totalCount);
      console.log(
        `Total books count: ${totalCount}, Current loaded on frontend: ${(currentPage === 1 ? 0 : books.length) + newBooks.length
        }, Has more: ${currentPage * 20 < totalCount}`
      );

      setLoading(false);
    } catch (err: any) {
      console.error("Error fetching books:", err);
      setError(err.message);
      setLoading(false);
    }
  }, [currentPage, appliedSearchTerm, appliedCategory, appliedMaxPrice]);

  const fetchCategories = useCallback(async () => {
    try {
      const categoriesRes = await fetch("http://localhost:3001/categories");
      if (!categoriesRes.ok) {
        throw new Error(
          `Failed to fetch categories. Status: ${categoriesRes.status} ${categoriesRes.statusText}`
        );
      }
      const categoriesData: Category[] = await categoriesRes.json();
      setCategories(categoriesData);
      console.log("Categories fetched successfully:", categoriesData);
    } catch (err: any) {
      console.error("Error fetching categories:", err);
      setError("שגיאה בטעינת קטגוריות: " + err.message);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);


  useEffect(() => {
    if (currentPage === 1) {
      setBooks([]);
      setHasMore(true);
    }
    fetchBooks();
  }, [fetchBooks, currentPage]);

  const categoryMap = useMemo(() => {
    console.log('Building category map...');
    return categories.reduce((map, category) => {
      map[category.id] = category.name;
      return map;
    }, {} as Record<number, string>);
  }, [categories]);

  const getCategoryName = useCallback((categoryId: number): string => {
    return categoryMap[categoryId] || "קטגוריה לא ידועה";
  }, [categoryMap]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleCategorySelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(e.target.value);
  };

  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMaxPrice(e.target.value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    setAppliedSearchTerm(searchTerm);
    setAppliedCategory(selectedCategory);
    setAppliedMaxPrice(maxPrice);
  };

  const handleDeleteBook = async (bookId: string) => {
    if (!isLoggedIn || !isAdmin) {
      alert('אין לך הרשאה למחוק ספרים.');
      return;
    }

    if (!window.confirm('האם אתה בטוח שברצונך למחוק ספר זה?')) {
      return;
    }

    setDeleteStatus('מוחק ספר...');
    try {
      const response = await fetch(`http://localhost:3001/books/${bookId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('שגיאה במחיקת הספר מהשרת.');
      }

      setBooks(prevBooks => prevBooks.filter(book => book.id !== bookId));
      setDeleteStatus('הספר נמחק בהצלחה!');
      setTimeout(() => setDeleteStatus(null), 3000);
    } catch (err: any) {
      console.error('Error deleting book:', err);
      setDeleteStatus(`שגיאה במחיקה: ${err.message}`);
      alert(`שגיאה במחיקה: ${err.message}`);
    }
  };

  if (loading && books.length === 0 && !error) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">טוען...</span>
        </div>
        <p className="mt-2">טוען ספרים וקטגוריות...</p>
      </div>
    );
  }

  if (error && books.length === 0) {
    return <div className="alert alert-danger mt-5">שגיאה: {error}</div>;
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">הספרים</h2>

      {deleteStatus && (
        <div className={`alert ${deleteStatus.includes('שגיאה') ? 'alert-danger' : 'alert-success'} text-center mb-3`}>
          {deleteStatus}
        </div>
      )}

      <form onSubmit={handleSearchSubmit} className="mb-4 p-3 border rounded shadow-sm bg-light">
        <div className="row g-3 align-items-end">
          <div className="col-md-5">
            <label htmlFor="searchTerm" className="form-label">חפש לפי שם/תיאור:</label>
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                id="searchTerm"
                placeholder="הכנס שם ספר..."
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
          </div>

          <div className="col-md-4">
            <label htmlFor="selectedCategory" className="form-label">סנן לפי קטגוריה:</label>
            <select
              className="form-select"
              id="selectedCategory"
              value={selectedCategory}
              onChange={handleCategorySelectChange}
            >
              <option value="">כל הקטגוריות</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-3">
            <label htmlFor="maxPrice" className="form-label">מחיר מקסימלי:</label>
            <input
              type="number"
              className="form-control"
              id="maxPrice"
              placeholder="עד מחיר..."
              value={maxPrice}
              onChange={handleMaxPriceChange}
              min="0"
            />
          </div>
        </div>
        <div className="d-flex justify-content-end mt-3">
          <button className="btn btn-primary" type="submit" disabled={loading}>
            <i className="bi bi-search me-2"></i> חיפוש וסינון
          </button>
        </div>
      </form>

      <div className="row g-4">
        {books.length === 0 && !loading && !error && (
          <p className="text-center w-100 fs-5 text-muted">לא נמצאו ספרים התואמים לחיפוש.</p>
        )}
        {books.map((book, index) => {
          const isLastBook = books.length === index + 1;
          return (
            <div
              className="col-sm-12 col-md-6 col-lg-4"
              key={book.id}
              ref={isLastBook ? lastBookElementRef : null}
            >
              <div className="card h-100 shadow-sm">
                <img
                  src={book.image}
                  alt={book.name}
                  className="card-img-top"
                  style={{ height: "300px",width:"220px" ,marginTop:"20px",marginRight:"90px"}}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{book.name}</h5>
                  <p className="card-text fw-bold fs-5 text-primary">
                    ₪{book.price.toFixed(2)}
                  </p>
                  <small className="text-muted mb-2">
                    קטגוריה: {getCategoryName(book.category)}
                  </small>
                  <button
                    className="btn btn-success mt-auto mb-2"
                    onClick={() => navigate(`/books/${book.id}`)}
                  >
                    פרטי מוצר
                  </button>
                  {isLoggedIn && isAdmin && (
                    <button
                      className="btn btn-danger mt-auto"
                      onClick={() => handleDeleteBook(book.id)}
                    >
                      מחק ספר
                    </button>
                  )}
                </div>
                <div className="card-footer text-muted d-flex justify-content-between align-items-center">
                  <small>נרכש {book.purchaseCount} פעמים</small>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {loading && books.length > 0 && (
        <div className="text-center mt-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">טוען עוד ספרים...</span>
          </div>
          <p className="mt-2">טוען עוד ספרים...</p>
        </div>
      )}

      {!hasMore && !loading && books.length > 0 && (
        <p className="text-center mt-4 text-muted">הגעת לסוף רשימת הספרים.</p>
      )}
    </div>
  );
};

export default BooksList;