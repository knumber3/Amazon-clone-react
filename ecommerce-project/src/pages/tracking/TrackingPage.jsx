import axios from "axios";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { Header } from "../../components/header";
import { useParams, Link } from "react-router";
import "./TrackingPage.css";

export function TrackingPage({ cart }) {
  const { orderId, productId } = useParams();
  const [trackData, setTrackData] = useState([]);

  useEffect(() => {
    loadOrder();
  }, []);

  async function loadOrder() {
    const response = await axios.get(`/api/orders/${orderId}?expand=products`);
    setTrackData(response.data);
  }

  console.log(trackData);
  const matchingProduct = trackData.products?.find(
    (product) => product.product.id.toString() === productId
  );
  console.log(matchingProduct);

  const arrivingDate = matchingProduct
    ? dayjs(matchingProduct.estimatedDeliveryTimeMs)
    : null;
  const today = dayjs();
  const diffHours = arrivingDate ? arrivingDate.diff(today, "hour") : null;
  console.log(diffHours);

  let currentStep = 1;
  if (diffHours >= 72) currentStep = 1;
  else if (diffHours >= 24) currentStep = 2;
  else currentStep = 3;

  const progressWidth =
    currentStep === 1 ? "10%" : currentStep === 2 ? "50%" : "100%";

  return (
    <>
      <title>Tracking</title>
      <Header cart={cart}></Header>
      <div class="main">
        <div class="order-tracking">
          <Link class="back-to-orders-link link-primary" to="/orders">
            View all orders
          </Link>

          <div class="delivery-date">
            Arriving on {arrivingDate?.format("MMMM D")}
          </div>

          <div class="product-info"></div>

          <div class="product-info">Quantity:{matchingProduct?.quantity}</div>

          <img class="product-image" src={matchingProduct?.product.image} />

          <div className="progress-labels-container">
            <div
              className={`progress-label ${
                currentStep === 1 ? "current-status" : ""
              }`}
            >
              Preparing
            </div>

            <div
              className={`progress-label ${
                currentStep === 2 ? "current-status" : ""
              }`}
            >
              Shipped
            </div>

            <div
              className={`progress-label ${
                currentStep === 3 ? "current-status" : ""
              }`}
            >
              Delivered
            </div>
          </div>

          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{ width: progressWidth }}
            ></div>
          </div>
        </div>
      </div>
    </>
  );
}
