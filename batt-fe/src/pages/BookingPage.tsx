import Header from "../components/booking/Header.tsx";
import { useEffect, useState } from "react";
import ChoosingSeats from "../components/booking/ChoosingSeats/organism/ChoosingSeats.tsx";
import type { BookingInfo } from "../types/BookingInfo.ts";
import Confirmation from "../components/booking/CheckingInfo/organims/Confirmation.tsx";
import { useBlocker, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { getSeats, holdSeats, releaseSeats } from "../lib/api/booking.ts";
import type { SeatCoordinate } from "../types/SeatCoordinate.ts";
import { isAxiosError } from "axios";
import { getPerformanceDetail } from "../lib/api/performances.ts";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../stores/authStore.ts";
import { fetchUserInfo } from "../lib/api/members.ts";
import type { User } from "../types/User.ts";

export default function BookingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const scheduleId = Number(sessionStorage.getItem("scheduleId"));
  const performanceId = Number(sessionStorage.getItem("performanceId"));
  const performanceDate = sessionStorage.getItem("performanceDate");
  const performanceTime = sessionStorage.getItem("performanceTime");

  const bookingInfo: BookingInfo = {
    selectedSeats: [],
    date: "2023-10-01",
    time: "19:00",
    price: 0,
    performance: "뮤지컬 멤피스",
    theater: "예술의 전당",
    scheduleId: scheduleId,
  };
  const [ shoudBlock, setShouldBlock ] = useState(true);
  const [info, setInfo] = useState<BookingInfo>(bookingInfo);
  const [seats, setSeats] = useState<SeatCoordinate[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [holdExpiredTime, setExpiredTime] = useState<Date | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(600000);
  const [posterUrl, setPoseterUrl] = useState<string>("");
  const { memberId } = useAuthStore();
  const {
    data: userInfo,
    isLoading,
    isError,
  } = useQuery<User, Error>({
    queryKey: ["userInfo", memberId],
    queryFn: () => {
      if (!memberId) throw new Error("사용자 정보가 없습니다.");
      return fetchUserInfo(memberId);
    },
    enabled: !!memberId,
  });
  useEffect(() => {
    if (isError) {
      console.error("사용자 정보를 불러오는 데 실패했습니다.");
      alert("사용자 정보를 불러오는 데 실패했습니다. 다시 시도해주세요.");
      navigate("/");
    }
  }, [isError, navigate]);
  useEffect(() => {
    if (userInfo) {
      setUser(userInfo);
    }
    setLoading(isLoading);
  }, [userInfo, isLoading]);

  useEffect(() => {
    if (!performanceId || !scheduleId || !performanceDate || !performanceTime) {
      alert("공연 정보를 불러올 수 없습니다.");
      navigate("/");
      return;
    }

    const getSeatData = async function () {
      try {
        const seats = await getSeats(scheduleId);
        setSeats(seats);
      } catch (err) {
        console.log(`실패:${err}`);
      }
    };

    const getPerformanceData = async function () {
      try {
        const performance = await getPerformanceDetail(performanceId);
        setInfo((prev) => ({
          ...prev,
          performance: performance.title,
          theater: performance.venueName,
          date: performanceDate,
          time: performanceTime
        }));
        setPoseterUrl(performance.posterImageUrl);
      } catch (err) {
        console.log(`공연 정보를 불러오는 데 실패했습니다: ${err}`);
      }
    };
    getPerformanceData();
    getSeatData();
  }, [performanceId, scheduleId, performanceDate, performanceTime]);
  
  const navigateInternal = (path: string, options?: any) => {
    setShouldBlock(false);
    navigate(path, options)

    setTimeout(() => {
      setShouldBlock(true);
    }, 100)
  }
  
  const handleHoldSeats = async () => {
    try {
      const result = await holdSeats(
        scheduleId,
        user?.id!,
        info.selectedSeats.map((s) => s.seatId),
      );
      if (result.failedSeatIds.length === 0) {
        setShouldBlock(false);
        navigate("/booking?step=confirm");
        setExpiredTime(new Date(Number(result.holdExpiresAt) * 1000));
        setTimeout(() => {
      setShouldBlock(true);
    }, 100)
      } else {
        alert("이미 선택된 좌석입니다.");
        window.location.reload();
      }
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 409) {
        alert("이미 선택된 좌석입니다.");
        window.location.reload();
      }
      console.error(error);
    }
  };
  const handleReleaseSeats = async () => {
    try {
      await releaseSeats(
        scheduleId,
        user?.id!,
        info.selectedSeats.map((s) => s.seatId),
      )
    } catch (error) {
      console.error("좌석 해제 중 오류 발생:", error);
    }
  }
  useEffect(() => {
    if (!holdExpiredTime) return;
    const updateTime = setInterval(() => {
      const now = Date.now();
      const diff = holdExpiredTime.getTime() - now;
      if (diff <= 0) {
        setTimeLeft(0);
        clearInterval(updateTime);
        handleExpireSeats();
      } else {
        setTimeLeft(diff);
      }
    }, 1000);

    return () => clearInterval(updateTime);
  }, [holdExpiredTime]);

  const handleExpireSeats = () => {
    alert("결제 가능 시간이 초과되었습니다. 예매 초기 화면으로 돌아갑니다.");
    navigate(`/performance/${performanceId}`, { replace: true });
    // sessionStorage.removeItem("scheduleId");
    // sessionStorage.removeItem("performanceId");
  };
  const goToPayment = function () {
    if (!user) {
      alert("로그인이 필요합니다.");
      navigate("/login");
      return;
    }
    setShouldBlock(false);
    navigateInternal("/payment", { state: { bookingData: info, userInfo: user } });
  };


  useEffect(() => {
    const handleBeforeUnload = async (event: BeforeUnloadEvent) => {
      if (shoudBlock) {
        // 동기 호출이어야 브라우저가 닫히기 전에 실행됨
        // 근데 굳이 동기 호출이어야 할까?
        //동기는 navigator.sendBeacon()을 사용해야 함
        event.preventDefault();
        const confirmMessage = "선점한 좌석을 해제하고 페이지를 나가시겠습니까?";
        event.returnValue = confirmMessage; // Chrome에서 경고 메시지를 표시하기 위해 필요함
        handleReleaseSeats();
        console.log("좌석 해제");
        console.log(info.selectedSeats)
        //   const confirmLeave = window.confirm("선점한 좌석을 해제하고 페이지를 나가시겠습니까?");
        // if (confirmLeave) {
        //   console.log("좌석 해제2")
        //   return false;
        // } else {
        //   return true;
        // }
        return confirmMessage
      }
    };

    // const handlePopState = async (e: PopStateEvent) => {
    //   if (!isInternalNavigation.current) {
    //     window.history.pushState(null, "", location.pathname);
    //     const confirmLeave = window.confirm("선점한 좌석을 해제하고 페이지를 나가시겠습니까?");
    //     if (confirmLeave) {
    //       console.log("좌석 해제2")
    //       window.history.back()
    //     }
    //   }

    // }

    window.addEventListener("beforeunload", handleBeforeUnload)
    // window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload)
      // window.removeEventListener("popstate", handlePopState);
    }
  }, [location.pathname]);

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) => {
      return shoudBlock && currentLocation.pathname !== nextLocation.pathname
    }
  )
  useEffect(() => {
    if (blocker.state === "blocked")  {
      const confirmLeave = window.confirm("선점한 좌석을 해제하고 페이지를 나가시겠습니까?");
      if (confirmLeave) {
        handleReleaseSeats();
        console.log("좌석 해제");
        blocker.proceed();
      } else {
        blocker.reset();
      }
    }
  }, [blocker.state])
  // const blockerFunction = () => {
  //   if (isInternalNavigation.current) {
  //     // 내부 네비게이션이면 차단 안함
  //     isInternalNavigation.current = false;
  //     return false;
  //   }
  //   const confirmLeave = window.confirm("선점한 좌석을 해제하고 페이지를 나가시겠습니까?");
  //     if (confirmLeave) {
  //       console.log("좌석 해제2")
  //       return false;
  //     } else {
  //       return true;
  //     }
  // }
  // const blocker = useBlocker(blockerFunction);

  const [searchParams] = useSearchParams();
  const step = searchParams.get("step") || "seat";

  if (loading) {
    return <div>로딩 중.....</div>;
  }
  return (
    <div
      style={{
        height: "100vh",
      }}
    >
      <Header
        title={info.performance}
        venue={info.theater}
        posterUrl={posterUrl}
        date={info.date}
        time={info.time}
      />
      <div
        style={{
          flex: 1,
        }}
      >
        {step === "seat" && (
          <ChoosingSeats
            seats={seats}
            selectedSeats={info.selectedSeats}
            setInfo={setInfo}
            onClick={handleHoldSeats}
          />
        )}
        {step === "confirm" && user && (
          <Confirmation
            bookingInfo={info}
            handleNext={goToPayment}
            user={user}
            leftTime={timeLeft}
          />
        )}
      </div>
    </div>
  );
}
