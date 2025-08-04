import { loadTossPayments, type TossPaymentsPayment } from "@tosspayments/tosspayments-sdk"
import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom";
import type { BookingInfo } from "../types/BookingInfo";

const clientKey = "test_ck_D5GePWvyJnrK0W0k6q8gLzN97Eoq";
const customerKey = "K_ozFnAVJ0T65p9zudeA2";

export default function PaymentPage() {
  const location = useLocation()
  const {bookingData, userInfo} = location.state
  console.log(location.state)
  // const [payment, setPayment] = useState<TossPaymentsPayment | null>(null)
  const [amount] = useState({
    currency: "KRW",
    value: bookingData.price ?? 0,
  })
  // const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null)

  // function selectPaymentMethod(method: any) {
  //     setSelectedPaymentMethod(method)
  // }
  useEffect(() => {
    async function runPayment() {
      const tossPayments = await loadTossPayments(clientKey)
      try {
        console.log('결제창 불러오기')
        const payment = tossPayments.payment({
          customerKey: customerKey
        }) as TossPaymentsPayment
        // setPayment(payment)
        await payment.requestPayment({
          method: "CARD",
          amount: amount,
          orderId: "musicalmempis468786543",
          orderName: bookingData.performance,
          successUrl: window.location.origin + "/success",
          failUrl: window.location.origin + "/fail",
          customerEmail: "customer1234@gmail.com",
          customerName: userInfo.name,
          customerMobilePhone: userInfo.phone,
          card: {
            useEscrow: false,
            flowMode: "DEFAULT",
            useCardPoint: false,
            useAppCardOnly: false
          }
        })
      } catch (error) {
        console.error(error);
      }
    }
    runPayment()
  }, [])
  // useEffect(() => {
  //     async function fetchPayment() {
  //         try {
  //             const tossPayments = await loadTossPayments(clientKey)
  //             // 비회원 결제
  //             const payment = tossPayments.payment({
  //                 customerKey: customerKey
  //             }) as TossPaymentsPayment
  //             setPayment(payment)
  //         } catch (error) {
  //             console.error("Error fetching payment:", error);

  //         }
  //     }
  //     fetchPayment()
  // }, [clientKey, customerKey])

//   async function requestPayment() {
//     if (!payment) return
//     await payment.requestPayment({
//       method: "CARD",
//       amount: amount,
//       orderId: "musicalmempis468786543",
//       orderName: "뮤지컬<멤피스>",
//       successUrl: window.location.origin + "/success",
//       failUrl: window.location.origin + "/fail",
//       customerEmail: "customer1234@gmail.com",
//       customerName: "김토스",
//       customerMobilePhone: "01012345678",
//       card: {
//         useEscrow: false,
//         flowMode: "DEFAULT",
//         useCardPoint: false,
//         useAppCardOnly: false
//       }
//     })
//   }
//   return (
//     <div>
//       <p>결제 진행 중</p>
//       {/* <button className="button" onClick={() => requestPayment()}>
//         결제하기
//       </button> */}
//     </div>
//   )
}

//  // 위젯
// const clientKey = "test_gck_docs_Ovk5rk1EwkEbP0W43n07xlzm";
// const customerKey = "OHzeGAY9Jo0WDDAxwUxgV";

// export default function PaymentPage() {
//     const [amount, setAmount] = useState({
//         currency: "KRW",
//         value:50_000
//     })
//     const [ready, setReady] = useState(false)
//     const [widgets, setWidgets] = useState<TossPaymentsWidgets | null>(null)

//     useEffect(() => {
//         async function fetchPaymentWidgets() {
//             const tossPayments = await loadTossPayments(clientKey)

//             const widgets = tossPayments.widgets({
//                 customerKey,
//             })

//             setWidgets(widgets)
//         }

//         fetchPaymentWidgets()
//     }, [clientKey, customerKey])
//     useEffect(() => {
//         async function renderPaymentWidgets() {
//             if (widgets == null) return

//             await widgets.setAmount(amount)

//             await Promise.all([
//                 widgets.renderPaymentMethods({
//                     selector: "#payment-method",
//                     variantKey: "DEFAULT"
//                 }),
//                 widgets.renderAgreement({
//                     selector: "#agreement",
//                     variantKey: "AGREEMENT"
//                 }),
//             ])
//             setReady(true)
//         }

//         renderPaymentWidgets()
//     }, [widgets])

//     useEffect(() => {
//         if (widgets == null) {
//             return
//         }
//         widgets.setAmount(amount)
//     }, [widgets, amount])
//     return (
//   <div className="wrapper">
//     <div className="box_section">
//       {/* 결제 UI */}
//       <div id="payment-method" />
//       {/* 이용약관 UI */}
//       <div id="agreement" />
//       {/* 쿠폰 체크박스 */}
//       <div>
//         <div>
//           <label htmlFor="coupon-box">
//             <input
//               id="coupon-box"
//               type="checkbox"
//               aria-checked="true"
//               disabled={!ready}
//               onChange={(event) => {
//                 // ------  주문서의 결제 금액이 변경되었을 경우 결제 금액 업데이트 ------
//                 setAmount({...amount, value: event.target.checked ? amount.value - 5_000 : amount.value + 5_000});
//               }}
//             />
//             <span>5,000원 쿠폰 적용</span>
//           </label>
//         </div>
//       </div>

//       {/* 결제하기 버튼 */}
//       <button
//         className="button"
//         disabled={!ready}
//         onClick={async () => {
//           try {
//             if (widgets == null) {
//                 return
//             }
//             // ------ '결제하기' 버튼 누르면 결제창 띄우기 ------
//             // 결제를 요청하기 전에 orderId, amount를 서버에 저장하세요.
//             // 결제 과정에서 악의적으로 결제 금액이 바뀌는 것을 확인하는 용도입니다.
//             await widgets.requestPayment({
//               orderId: "GXRmWPo9UldnuUUfTixWz",
//               orderName: "토스 티셔츠 외 2건",
//               successUrl: window.location.origin + "/success",
//               failUrl: window.location.origin + "/fail",
//               customerEmail: "customer123@gmail.com",
//               customerName: "김토스",
//               customerMobilePhone: "01012341234",
//             });
//           } catch (error) {
//             // 에러 처리하기
//             console.error(error);
//           }
//         }}
//       >
//         결제하기
//       </button>
//     </div>
//   </div>
// )
// }