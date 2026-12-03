import ShiftCalendar from "./shifts/ShiftCalendar"
import WorkerInfo from "./workers/WorkerInfo";
import { useAppData } from "../hooks/useAppData";
import AddWorkerModal from "./workers/AddWorkerModal";
import { useState } from "react";

function TimeTableOrganiser() {
    const { selectedWorker, addWorker } = useAppData();
    const [showAddWorkerModal, setShowAddWorkerModal] = useState(false);
    const closeModal = () => {
        setShowAddWorkerModal(false)
    }
    const saveWorker = (worker) => {
        addWorker(worker)
    }
    return (<div className="timetable-layout">
        <button onClick={()=>{setShowAddWorkerModal(true)}}>Lisää työntekijä</button>
        <AddWorkerModal isOpen={showAddWorkerModal} onClose={closeModal} onSave={saveWorker}/>
        <WorkerInfo/>
        {selectedWorker != null && <ShiftCalendar/>}
        
    </div>)
}

export default TimeTableOrganiser;