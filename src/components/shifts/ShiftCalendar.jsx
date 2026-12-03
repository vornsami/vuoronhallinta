import "./shiftcalendar.css";
import { useState } from "react";
import ShiftCard from "./ShiftCard";
import { useAppData } from "../../hooks/useAppData";
import { isWorkerAbsent } from "../workers/AbsenceUtil";
import { toDateKey, formatDate } from "../TimeUtil";


const START_HOUR = 8;
const END_HOUR = 21;
const HOUR_HEIGHT = 65;

// Always get the Monday of the selected week
function getMonday(date) {
  const d = new Date(Date.UTC(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  ));

  const day = d.getUTCDay();
  d.setUTCDate(d.getUTCDate() - (day === 0 ? 6 : day - 1));

  return d;
}

// Calculate ISO week number
function getWeekNumber(date) {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() + 3 - ((d.getUTCDay() + 6) % 7));

  const firstThursday = new Date(Date.UTC(
    d.getUTCFullYear(), 0, 4
  ));

  return 1 + Math.round(
    (d - firstThursday) / (7 * 24 * 60 * 60 * 1000)
  );
}


function getShiftPosition(shift) {
  const [hours, minutes] = shift.time.split(":").map(Number);

  const startMinutes = START_HOUR * 60;
  const sjoft = hours * 60 + minutes;

  return {
    top: ((sjoft - startMinutes) / 60) * HOUR_HEIGHT,
    height: (shift.duration / 60) * HOUR_HEIGHT,
  };
}

function getDayDifference(startDate, currentDate) {
  const start = new Date(`${startDate}T00:00:00Z`);
  const current = new Date(`${currentDate}T00:00:00Z`);

  return Math.round(
    (current - start) / (1000 * 60 * 60 * 24)
  );
}

function ShiftCalendar () {
    const { selectedWorker, shiftList, vacationList } = useAppData();
    const [weekStart, setWeekStart] = useState(
        () => getMonday(new Date())
    );
    
    // Generate all seven dates
    const days = Array.from({ length: 7 }, (_, i) => {
        const date = new Date(weekStart);
        date.setUTCDate(date.getUTCDate() + i);
        return date;
    });

    // Navigate between weeks
    function changeWeek(amount) {
        setWeekStart(current => {
        const next = new Date(current);
        next.setUTCDate(next.getUTCDate() + amount * 7);
        return next;
        });
    }

    return (
        <div className="calendar">
            <div className="week-navigation">
                <button onClick={() => changeWeek(-1)}>
                ←
                </button>

                <h3>
                Week {getWeekNumber(weekStart)}
                </h3>

                <button onClick={() => changeWeek(1)}>
                →
                </button>
            </div>
            <div className="calendar-header">
                <div className="time-gutter" />

                {days.map(date => (
                    <div className="day-header" key={date.toISOString()}>
                        {formatDate(date)}
                    </div>
                ))}
            </div>

            <div className="calendar-body">
                
                <div className="time-column">
                    {Array.from({ length: END_HOUR - START_HOUR }, (_, i) => (
                        <div className="time-label" key={i}>
                            {String(i + 8).padStart(2, "0")}:00
                        </div>
                    ))}
                </div>
                
                {days.map(date => {
                    const dateKey = toDateKey(date);

                    const dayShifts = isWorkerAbsent(dateKey, vacationList, selectedWorker) ? [] : shiftList.filter(shift => {
                        if (selectedWorker == null || shift.workerID != selectedWorker.id) {
                            return false
                        }
                        if (shift.type === "repeat") {
                            return dateKey >= shift.date &&
                            getDayDifference(shift.date, dateKey) % 7 === 0;
                        }

                        return shift.date === dateKey;
                    });

                    return (
                    <div
                        className={`day-column ${isWorkerAbsent(dateKey, vacationList, selectedWorker) ? "day-absent" : ""}`}
                        key={dateKey}
                    >

                        {dayShifts.map(shift => {
                            const position = getShiftPosition(shift);

                            return (
                                <div
                                    key={shift.id}
                                    className="calendar-event"
                                    style={{
                                        top: position.top,
                                        height: position.height,
                                    }}
                                    >
                                    {<ShiftCard shift={shift}/>}
                                </div>
                            );
                        })}

                    </div>
                    );
                })}

            </div>
        </div>
  );
}

export default ShiftCalendar;