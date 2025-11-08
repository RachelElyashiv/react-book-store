import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../redux/store';
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../redux/cartSlice';

const Cart = () => {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container mt-5">
      <div className="text-center mb-4">
        <h2 className="fw-bold">
          <i className="bi bi-cart me-2 text-dark"></i>סל הקניות
        </h2>
        <p className="text-muted">הנה הפריטים שבחרת להזמין</p>
      </div>

      {items.length === 0 ? (
        <div className="alert alert-warning text-center shadow">
          הסל שלך ריק
        </div>
      ) : (
        <div className="card shadow-lg border-0">
          <div className="card-body p-4">
            <table className="table table-hover align-middle text-end">
              <thead className="table-light">
                <tr>
                  <th>שם הספר</th>
                  <th>כמות</th>
                  <th>מחיר ליחידה</th>
                  <th>סה"כ</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td className="fw-semibold">{item.name}</td>
                    <td>
                      <div className="d-flex align-items-center justify-content-end gap-2">
                        <button
                          className="btn btn-primary btn-sm rounded-circle shadow-sm"
                          onClick={() => dispatch(decreaseQuantity(item.id))}
                          disabled={item.quantity <= 1}
                          style={{ width: '36px', height: '36px' }}
                        >
                          -
                        </button>
                        <span className="px-2">{item.quantity}</span>
                        <button
                          className="btn btn-primary btn-sm rounded-circle shadow-sm"
                          onClick={() => dispatch(increaseQuantity(item.id))}
                          style={{ width: '36px', height: '36px' }}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td>₪{item.price.toFixed(2)}</td>
                    <td>₪{(item.price * item.quantity).toFixed(2)}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm rounded-circle shadow-sm"
                        onClick={() => dispatch(removeFromCart(item.id))}
                        title="הסר מהסל"
                        style={{ width: '36px', height: '36px' }}
                      >
                        <i className="bi bi-trash-fill"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="table-success fs-5 fw-bold">
                  <td colSpan={3} className="text-end">
                    סה"כ לתשלום:
                  </td>
                  <td>₪{total.toFixed(2)}</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
            <div className="text-center mt-4">
              <button className="btn btn-success px-4 py-2 rounded-pill shadow-sm">
                המשך לתשלום <i className="bi bi-credit-card ms-2"></i>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;