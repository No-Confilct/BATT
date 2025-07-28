import { useState, useEffect } from "react";
import styles from "../styles/BookingCalendar.module.css";

interface PerformanceSchedule {
  [key: string]: string[];
}

const BookingCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date("2025-07-01"));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [availableSessions, setAvailableSessions] = useState<string[]>([]);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [performanceSchedule, setPerformanceSchedule] =
    useState<PerformanceSchedule>({});
  const [performanceStartDate, setPerformanceStartDate] = useState(new Date());
  const [performanceEndDate, setPerformanceEndDate] = useState(new Date());
  const [bookingOpenDate, setBookingOpenDate] = useState<Date | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("/data/performanceSchedule.json");
        const data = await response.json();
        setPerformanceSchedule(data.performanceSchedule);
        setPerformanceStartDate(new Date(data.performanceStartDate));
        setPerformanceEndDate(new Date(data.performanceEndDate));
        if (data.bookingOpenDate) {
          const openDate = new Date(data.bookingOpenDate);
          setBookingOpenDate(openDate);
          setIsBookingOpen(new Date() >= openDate);
        } else {
          setIsBookingOpen(true);
        }
      } catch (error) {
        console.error("Failed to fetch performance schedule:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSchedule();
  }, []);

  useEffect(() => {
    if (!isBookingOpen || isLoading || !Object.keys(performanceSchedule).length)
      return;

    if (selectedDate) {
      const dateKey = `${selectedDate.getFullYear()}-${String(
        selectedDate.getMonth() + 1,
      ).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(2, "0")}`;
      const sessions = performanceSchedule[dateKey] || [];
      setAvailableSessions(sessions);
      setSelectedSession(sessions.length > 0 ? sessions[0] : null);
    } else {
      setAvailableSessions([]);
      setSelectedSession(null);
    }
  }, [selectedDate, performanceSchedule, isLoading, isBookingOpen]);

  useEffect(() => {
    if (!isBookingOpen || isLoading || !Object.keys(performanceSchedule).length)
      return;

    const newYear = currentDate.getFullYear();
    const newMonth = currentDate.getMonth();
    let firstSelectableDate: Date | null = null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const daysInNewMonth = new Date(newYear, newMonth + 1, 0).getDate();
    for (let day = 1; day <= daysInNewMonth; day++) {
      const dateToCheck = new Date(newYear, newMonth, day);
      const dateKey = `${newYear}-${String(newMonth + 1).padStart(
        2,
        "0",
      )}-${String(day).padStart(2, "0")}`;

      if (performanceSchedule[dateKey] && dateToCheck >= today) {
        firstSelectableDate = dateToCheck;
        break;
      }
    }
    setSelectedDate(firstSelectableDate);
  }, [currentDate, performanceSchedule, isLoading, isBookingOpen]);

  const handleDateClick = (day: number) => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const clickedDate = new Date(year, month, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (clickedDate < today) return;

    const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(
      day,
    ).padStart(2, "0")}`;
    if (performanceSchedule[dateKey]) {
      setSelectedDate(clickedDate);
    }
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const isPrevMonthDisabled =
    !isLoading &&
    isBookingOpen &&
    currentDate.getFullYear() === performanceStartDate.getFullYear() &&
    currentDate.getMonth() === performanceStartDate.getMonth();
  const isNextMonthDisabled =
    !isLoading &&
    isBookingOpen &&
    currentDate.getFullYear() === performanceEndDate.getFullYear() &&
    currentDate.getMonth() === performanceEndDate.getMonth();

  const handlePrevMonth = () =>
    !isPrevMonthDisabled && setCurrentDate(new Date(year, month - 1, 1));
  const handleNextMonth = () =>
    !isNextMonthDisabled && setCurrentDate(new Date(year, month + 1, 1));

  const renderDates = () => {
    if (isLoading) {
      return <div>로딩 중...</div>;
    }
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startOffset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
    const dates = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < startOffset; i++) {
      dates.push(<div key={`empty-${i}`} className={styles.dateCell}></div>);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(
        i,
      ).padStart(2, "0")}`;
      const hasPerformance = !!performanceSchedule[dateKey];
      const isPast = date < today;
      const isSelectable = hasPerformance && !isPast;

      const isSelected = selectedDate?.getTime() === date.getTime();

      const cellClasses = [
        styles.dateCell,
        isSelectable ? styles.selectable : "",
        isPast || !hasPerformance ? styles.disabled : "",
        isSelected ? styles.selected : "",
      ].join(" ");

      dates.push(
        <div
          key={i}
          className={cellClasses}
          onClick={() => isSelectable && handleDateClick(i)}
        >
          {i}
        </div>,
      );
    }
    return dates;
  };

  const calculateDDay = (openDate: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const openDay = new Date(openDate);
    openDay.setHours(0, 0, 0, 0);

    const diffTime = openDay.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}.${month}.${day} ${hours}:${minutes}`;
  };

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div>로딩 중...</div>
      </div>
    );
  }

  if (!isBookingOpen && bookingOpenDate) {
    const dDay = calculateDDay(bookingOpenDate);
    return (
      <div className={styles.container}>
        <h2 className={styles.title}>오픈 일정</h2>
        <div className={styles.dDayContainer}>
          <div className={styles.dDay}>D-{dDay > 0 ? dDay : "Day"}</div>
          <div className={styles.openInfo}>
            <span className={styles.openLabel}>티켓 오픈</span>
            <span className={styles.openDate}>
              {formatDate(bookingOpenDate)}
            </span>
          </div>
        </div>
        <p className={styles.preSaleNotice}>
          티켓 오픈 시간은 예고없이 변경될 수 있습니다.
        </p>
        <button className={styles.preSaleButton} disabled>
          판매 예정입니다.
        </button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <h2 className={styles.title}>날짜 선택</h2>
        <div className={styles.calendar}>
          <div className={styles.monthHeader}>
            <button
              onClick={handlePrevMonth}
              className={styles.navButton}
              disabled={isPrevMonthDisabled}
            >
              ‹
            </button>
            <span>
              {year}년 {month + 1}월
            </span>
            <button
              onClick={handleNextMonth}
              className={styles.navButton}
              disabled={isNextMonthDisabled}
            >
              ›
            </button>
          </div>
          <div className={styles.weekdays}>
            {["월", "화", "수", "목", "금", "토", "일"].map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>
          <div className={styles.datesGrid}>{renderDates()}</div>
        </div>
      </div>

      <hr className={styles.separator} />

      <div className={styles.section}>
        <h2 className={styles.title}>회차 선택</h2>
        <div className={styles.sessionButtons}>
          {availableSessions.length > 0 ? (
            availableSessions.map((session) => (
              <button
                key={session}
                className={`${styles.timeButton} ${
                  selectedSession === session ? styles.selected : ""
                }`}
                onClick={() => setSelectedSession(session)}
              >
                {session}
              </button>
            ))
          ) : (
            <p className={styles.noSessionText}>
              선택한 날짜에 공연 회차가 없습니다.
            </p>
          )}
        </div>
      </div>

      <div className={styles.section}>
        <div
          className={styles.reservationButton}
          onClick={() => {
            if (selectedDate && selectedSession) {
              const dateString = `${selectedDate.getFullYear()}-${String(
                selectedDate.getMonth() + 1,
              ).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(
                2,
                "0",
              )}`;
              console.log(
                `선택한 날짜: ${dateString}, 회차: ${selectedSession}`,
              );
            } else {
              console.log("날짜와 회차를 모두 선택해주세요.");
            }
          }}
        >
          예매하기
        </div>
      </div>
    </div>
  );
};

export default BookingCalendar;
