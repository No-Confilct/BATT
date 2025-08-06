import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import style from "../styles/Payment.module.css";
import axiosInstance from "../api/axiosInstance";

interface paymentResponseData {
    orderID: string
    bookingNumber: string[]
    paymentStatus: string
}
export function PaymentSuccessPage() {
  const axios = axiosInstance
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [responseData, setResponseData] = useState<paymentResponseData | null>(null);

  useEffect(() => {
    async function confirm() {
      const requestData = {
        userId: 1,
        performanceScheduleId: 1,
        seatCount: 2,
        seatIds : [101, 102],
        orderId: searchParams.get("orderId"),
        amount: searchParams.get("amount"),
        paymentKey: searchParams.get("paymentKey"),
      };

      const response = await axios.post<paymentResponseData>("/payment/success", requestData);
      return response.data;
    }

    confirm()
      .then((data) => {
        setResponseData(data);
      })
      .catch((error) => {
        navigate(`/fail?code=${error.code}&message=${error.message}`);
      });
  }, [searchParams]);

  return (
    <>
      <div className={style.box_section} style={{ width: "600px" }}>
        <img
          width="100px"
          src="https://static.toss.im/illusts/check-blue-spot-ending-frame.png"
          alt="결제완료"
        />
        <h2>결제를 완료했어요</h2>
        <div
          className={`${style["p-grid"]} ${style["typography--p"]}`}
          style={{ marginTop: "50px" }}
        >
          <div className={`${style["p-grid-col"]} ${style["text--left"]}`}>
            <b>결제금액</b>
          </div>
          <div
            className={`${style["p-grid-col"]} ${style["text--right"]}`}
            id="amount"
          >
            {`${Number(searchParams.get("amount")).toLocaleString()}원`}
          </div>
        </div>
        <div
          className={`${style["p-grid"]} ${style["typography--p"]}`}
          style={{ marginTop: "10px" }}
        >
          <div className={`${style["p-grid-col"]} ${style["text--left"]}`}>
            <b>주문번호</b>
          </div>
          <div
            className={`${style["p-grid-col"]} ${style["text--right"]}`}
            id="orderId"
          >
            {`${searchParams.get("orderId")}`}
          </div>
        </div>
        <div
          className={`${style["p-grid"]} ${style["typography--p"]}`}
          style={{ marginTop: "10px" }}
        >
          <div className={`${style["p-grid-col"]} ${style["text--left"]}`}>
            <b>paymentKey</b>
          </div>
          <div
            className={`${style["p-grid-col"]} ${style["text--right"]}`}
            id="paymentKey"
            style={{ whiteSpace: "initial", width: "250px" }}
          >
            {`${searchParams.get("paymentKey")}`}
          </div>
        </div>
        <div className={style["p-grid-col"]}>
          <Link to="https://docs.tosspayments.com/guides/v2/payment-widget/integration">
            <button className="button p-grid-col5">연동 문서</button>
          </Link>
          <Link to="https://discord.gg/A4fRFXQhRu">
            <button
              className="button p-grid-col5"
              style={{ backgroundColor: "#e8f3ff", color: "#1b64da" }}
            >
              실시간 문의
            </button>
          </Link>
        </div>
      </div>
      <div
        className={style.box_section}
        style={{ width: "600px", textAlign: "left" }}
      >
        <b>Response Data :</b>
        <div id="response" style={{ whiteSpace: "initial" }}>
          {responseData && <pre>{JSON.stringify(responseData, null, 4)}</pre>}
        </div>
      </div>
    </>
  );
}
