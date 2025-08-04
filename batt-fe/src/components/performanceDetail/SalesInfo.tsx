import styles from "../../styles/SalesInfo.module.css";

const SalesInfo = () => {
  const cast = [
    "박강현",
    "고은성",
    "정택운",
    "이창섭",
    "정선아",
    "유리아",
    "손승연",
    "최민철",
    "심재현",
    "최정원",
    "김나윤(하은섬)",
    "이종문",
    "전재현",
    "박광선",
    "조성린",
  ].join(", ");

  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>기획사 정보</h2>
        <div className={styles.infoBlock}>
          <p>
            <strong>주최:</strong> 충무아트센터, ㈜SBS
          </p>
          <p>
            <strong>기획제작:</strong> ㈜쇼노트
          </p>
          <p>
            <strong>공연문의:</strong> 02-3485-8700
          </p>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>상품관련 정보</h2>
        <table className={styles.infoTable}>
          <tbody>
            <tr>
              <th className={styles.label}>주최/기획</th>
              <td>(주)쇼노트</td>
              <th className={styles.label}>고객문의</th>
              <td>02-3485-8700</td>
            </tr>
            <tr>
              <th className={styles.label}>공연시간</th>
              <td>160 분(인터미션 : 20분)</td>
              <th className={styles.label}>관람등급</th>
              <td>14세 이상 관람가</td>
            </tr>
            <tr>
              <th className={styles.label}>주연</th>
              <td colSpan={3}>{cast}</td>
            </tr>
            <tr>
              <th className={styles.label}>공연장소</th>
              <td colSpan={3}>충무아트센터 대극장</td>
            </tr>
            <tr>
              <th className={styles.label}>예매수수료</th>
              <td>장당 2,000원</td>
              <th className={styles.label}>배송료</th>
              <td>현장수령 무료 (배송불가)</td>
            </tr>
            <tr>
              <th className={styles.label}>유효기간/이용조건</th>
              <td colSpan={3}>
                2025.06.17~2025.09.21 예매한 공연 날짜, 회차에 한해 이용가능
              </td>
            </tr>
            <tr>
              <th className={styles.label}>예매취소조건</th>
              <td colSpan={3}>
                취소일자에 따라서 아래와 같이 취소수수료가 부과됩니다. 예매 일
                기준보다 관람일 기준이 우선 적용됩니다. 단, 예매 당일 밤 12시
                이전 취소 시에는 취소수수료가 없으며, 예매수수료도 환불됩니다.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SalesInfo;
