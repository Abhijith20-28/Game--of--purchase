import '../Styles/Orders.css'
export default function OrderForm() {
  return (
    <div className="order-form-container">
      <h2 className="order-title">Order Details</h2>

      <form className="order-form">
        
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" className="form-input" placeholder="Enter your name" />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input type="email" className="form-input" placeholder="Enter your email" />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input type="tel" className="form-input" placeholder="Enter phone number" />
        </div>

        <div className="form-group">
          <label>Shipping Address</label>
          <textarea className="form-textarea" placeholder="Enter your address"></textarea>
        </div>

        <div className="form-group">
          <label>Payment Method</label>
          <select className="form-select">
            <option>Cash on Delivery</option>
            <option>Credit/Debit Card</option>
            <option>UPI</option>
          </select>
        </div>

        <button type="submit" className="place-order-btn" onClick={()=>alert("Order placed Succesfully")}>Place Order</button>
      </form>
    </div>
  );
}
