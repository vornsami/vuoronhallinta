import Card from "../Card"
import "./shiftcard.css"
import { useAppData } from "../../hooks/useAppData";
import { isWorkerAbsent } from "../workers/AbsenceUtil";
import { toDateKey, formatDate } from "../TimeUtil";

function ShiftCard({ shift, onClick }) {
  const { selectedWorker, selectedShift, addShift, updateShift, setSelectedShift, vacationList } = useAppData();
  const outline = selectedShift?.id === shift.id
        ? "2px solid red"
        : "none";
        
    const setToWorker = (item) => {
        const isAbsent = isWorkerAbsent(item.date, vacationList, selectedWorker)
        if (item.type !== "repeat") {
            if (isAbsent) return;
            updateShift({ ...item, workerID: selectedWorker.id });
        } else {
            const affectedShifts = vacationList
                .filter(absence => absence.workerID === selectedWorker.id)
                .flatMap(absence => {
                    const weekday = new Date(item.date + "T12:00:00").getDay();

                    const replacements = [];

                    for (
                        let d = new Date(absence.from + "T12:00:00");
                        toDateKey(d) <= absence.to;
                        d.setDate(d.getDate() + 1)
                    ) {
                        const dateKey = toDateKey(d);

                        if (
                            dateKey >= item.date &&
                            new Date(dateKey + "T12:00:00").getDay() === weekday
                        ) {
                            replacements.push({
                                ...item,
                                type: "single",
                                date: dateKey,
                                workerID: null,
                                id: crypto.randomUUID()
                            });
                        }
                    }

                    return replacements;
                }
            );


            addShift(affectedShifts);
            updateShift({ ...item, workerID: selectedWorker.id });
        }
        setSelectedShift(null)
    }

    const dateText = formatDate(new Date(shift.date + "T00:00:00Z"))

    return (
        <Card className="shiftcard" style={{ outline }}
            topLeft={<strong>{dateText}</strong>}
            bottomLeft={<span>{shift.time}</span>}
            topRight={<small>{shift.duration}</small>}
            background= {(shift.type === "repeat") ? "#AFDFF2" : "#e2b273"}
            onClick={onClick}
            rightAction={((selectedShift != null && shift.id === selectedShift.id && selectedWorker != null && ((shift.type != "repeat" && !isWorkerAbsent(shift.date, vacationList, selectedWorker) || shift.type === "repeat")))) ? {
                onClick: () => setToWorker(shift),
            } : null}
        >
            <div className="shift-address">
                <strong>{shift.address}</strong>
            </div>
        </Card>
    );
}

export default ShiftCard;