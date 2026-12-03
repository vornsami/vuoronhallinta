
import { useState } from "react";
import Modal from "../Modal";

function AwayModal({ isOpen, onClose, onSave, worker }) {
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    function completeOnClose () {
        setStartDate("");
        setEndDate("");

        onClose();
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!worker || !startDate || !endDate) return;
        if (endDate < startDate) return;

        const absence = {
            id: crypto.randomUUID(),
            type: "away",
            workerID: worker.id,
            from: startDate,
            to: endDate,
        };

        onSave(absence);

        completeOnClose();
    }

    

    return (
        <Modal
          isOpen={isOpen}
          onClose={completeOnClose}
        >
            <form onSubmit={handleSubmit}>
                <label>Aseta poissaolo henkilölle:</label>
                <p>{worker.name}</p>

                <label>Alkaen:</label>
                <input
                    type="date"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    required
                />

                <label>Päättyen:</label>
                <input
                    type="date"
                    value={endDate}
                    min={startDate}
                    onChange={e => setEndDate(e.target.value)}
                    required
                />

                <div className="modal-actions">
                  <button type="submit">
                      Tallenna poissaolo
                  </button>
                </div>
            </form>
        </Modal>
    );
}

export default AwayModal;
