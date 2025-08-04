import { Link, useSearchParams } from "react-router-dom";
import style from "../styles/Payment.module.css";

export function FailPage() {
  const [searchParams] = useSearchParams();

  return (
    <div id="info" className={style.box_section} style={{ width: "600px" }}>
      <img
        width="100px"
        src="https://static.toss.im/lotties/error-spot-no-loop-space-apng.png"
        alt="에러 이미지"
      />
      <h2>결제를 실패했어요</h2>

      <div
        className={`${style["p-grid"]} ${style["typography--p"]}`}
        style={{ marginTop: "50px" }}
      >
        <div className={`${style["p-grid-col"]} ${style["text--left"]}`}>
          <b>에러메시지</b>
        </div>
        <div
          className={`${style["p-grid-col"]} ${style["text--right"]}`}
          id="message"
        >
          {`${searchParams.get("message")}`}
        </div>
      </div>
      <div
        className={`${style["p-grid"]} ${style["typography--p"]}`}
        style={{ marginTop: "10px" }}
      >
        <div className={`${style["p-grid-col"]} ${style["text--left"]}`}>
          <b>에러코드</b>
        </div>
        <div
          className={`${style["p-grid-col"]} ${style["text--right"]}`}
          id="code"
        >
          {`${searchParams.get("code")}`}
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
  );
}
