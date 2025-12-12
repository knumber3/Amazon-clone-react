import axios from "axios";
import { OrderSummary } from "./OrderSummary";
import { useState, useEffect } from "react";
import { PaymentSummary } from "./PaymentSummary";
import "./CheckoutPage.css";
import "./checkout-header.css";

export function CheckoutPage({ cart, loadCart }) {
  const [deliveryOptions, setDliveryOptions] = useState([]);
  const [paymentSummary, setpaymentSummary] = useState(null);
  let totalQuantity = 0;
  cart.forEach((cartItem) => {
    totalQuantity += cartItem.quantity;
  });

  useEffect(() => {
    const fetchCheckoutData = async () => {
      let response = await axios.get(
        "/api/delivery-options?expand=estimatedDeliveryTime"
      );
      setDliveryOptions(response.data);

      response = await axios.get("/api/payment-summary");
      setpaymentSummary(response.data);
    };

    fetchCheckoutData();
  }, [cart]);

  return (
    <>
      <title>Checkout</title>
      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <a href="/">
              <img className="logo" src="images/logo.png" />
              <img className="mobile-logo" src="images/mobile-logo.png" />
            </a>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (
            <a className="return-to-home-link" href="/">
              {totalQuantity} items
            </a>
            )
          </div>

          <div className="checkout-header-right-section">
            <img src="images/icons/checkout-lock-icon.png" />
          </div>
        </div>
      </div>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary
            cart={cart}
            deliveryOptions={deliveryOptions}
            loadCart={loadCart}
          ></OrderSummary>

          <PaymentSummary
            paymentSummary={paymentSummary}
            loadCart={loadCart}
          ></PaymentSummary>
        </div>
      </div>
    </>
  );
}
