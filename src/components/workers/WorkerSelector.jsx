import WorkerCard from "./WorkerCard";
import Card from "../Card";
import "./workerselector.css"
import { useAppData } from "../../hooks/useAppData";
import { useState } from "react";

function WorkerSelector({onSelect}) {
    const [isOpen, setIsOpen] = useState(false);
    const { selectedWorker, workerList } = useAppData();

    return (
        <div className="worker-selector">
            <div onClick={() => setIsOpen(!isOpen)}>
                <Card
                topRight={isOpen ? "▲" : "▼"}
                className="selector-main"
                >
                {selectedWorker ? (
                    <div>
                    <h3>{selectedWorker.name}</h3>
                    <p>ID: {selectedWorker.id}</p>
                    </div>
                ) : (
                    <p>Valitse työntekijä</p>
                )}
                </Card>
            </div>

        {isOpen && (
            <div className="selector-options">
            {workerList.map(worker => (
                <div
                key={worker.id}
                onClick={() => {
                    onSelect(worker);
                    setIsOpen(false);
                }}
                >
                <WorkerCard worker={worker} />
                </div>
            ))}
            </div>
        )}
        </div>
    );
}


export default WorkerSelector;