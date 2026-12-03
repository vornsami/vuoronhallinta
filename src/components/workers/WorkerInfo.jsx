import WorkerSelector from "./WorkerSelector";
import "./workerinfo.css"
import AwayModal from "./AwayModal";
import { useAppData } from "../../hooks/useAppData";
import { useState } from "react";

const formatDate = date => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

function WorkerInfo () {
    const { selectedWorker, setSelectedWorker, shiftList, addShift, addVacation} = useAppData();
    const [showAwayModal, setShowAwayModal] = useState(false);
    const select = (event) => {
        setSelectedWorker(event)
    }

    const saveAndApplyAbsence = (absence) => {
        addVacation(absence)
        const affectedShifts = shiftList.flatMap(shift => {
            if (shift.workerID != absence.workerID
                || (shift.type != "repeat" &&  (
                        shift.date < absence.from
                        || shift.date > absence.to))
            ) return [];
            if (shift.type != "repeat") {
                const replacementShift = {...shift, workerID: null}
                return [replacementShift]
            }
            const weekday = new Date(shift.date + "T00:00:00").getDay();
            const start = new Date(absence.from + "T00:00:00");
            const end = new Date(absence.to + "T00:00:00"); 
            const replacements = [];

            for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
                if (d.getDay() === weekday) {
                    const replacementShift = {
                        ...shift,
                        type: "single",
                        date: formatDate(d), 
                        workerID: null,
                        id: crypto.randomUUID()
                    };

                    replacements.push(replacementShift);
                }
            }
            return replacements;
        })
        addShift(affectedShifts)

    }

    return (
        <div className="info-layout">
            <WorkerSelector onSelect={select}></WorkerSelector >
            {selectedWorker != null && <div className="info-box">
                <div>
                    <p>ID: {selectedWorker.id}</p>
                    <p>Puh: {selectedWorker.phone}</p>
                </div>
                <button onClick={() => setShowAwayModal(true)}  className="vacation-button">Aseta poissaolo</button>
                <AwayModal
                    isOpen={showAwayModal}
                    onClose={() => setShowAwayModal(false)}
                    onSave={saveAndApplyAbsence}
                    worker={selectedWorker}
                />
            </div>}
        </div>
    )
}

export default WorkerInfo;