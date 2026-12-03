import { useState } from "react";
import Modal from "../Modal";
import { formatDuration } from "../TimeUtil";
import "./addshiftmodal.css"

function AddShiftModal({ isOpen, onClose, onSave }) {
    
    const today = new Date();

    const today_dateString = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    const [address, setAddress] = useState("");
    const [date, setDate] = useState(today_dateString);
    const [time, setTime] = useState("");
    const [duration, setDuration] = useState(60);
    const [type, setType] = useState("single");

    function completeOnClose () {
        setAddress("");
        setDate(today_dateString);
        setTime("");
        setDuration(60);
        setType("single");

        onClose();
    }

    function handleSubmit(e) {
        e.preventDefault();

        const shift = {
            id: crypto.randomUUID(),
            address: address,
            workerID: null,
            date: date,
            time: time,
            duration: duration,
            type: type,
        };

        onSave(shift);
        completeOnClose();
    }


    return (
        <Modal
            title="Lisää vuoro:"
          isOpen={isOpen}
          onClose={completeOnClose}
        >
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                <label>Osoite:</label>
                <input
                    type="text"
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    required
                />
                </div>
                <div className="form-group">
                <label>Päivämäärä:</label>
                <input
                    type="date"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    required
                />
                </div>
                <div className="form-group">

                <label>Aika:</label>
                <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    required
                />
                </div>
                <div className="form-group">
                <label>Kesto:</label>
                <input
                    type="number"
                    value={duration}
                    min="15"
                    step="15"
                    onChange={e => setDuration(Number(e.target.value))}
                    required
                />
                <span>{formatDuration(duration)}</span>
                </div>
                <div className="form-group">
                <label>
                    <input
                        type="radio"
                        value="single"
                        checked={type === "single"}
                        onChange={e => setType(e.target.value)}
                    />
                    Kertakäynti
                </label>

                <label>
                    <input
                        type="radio"
                        value="repeat"
                        checked={type === "repeat"}
                        onChange={e => setType(e.target.value)}
                    />
                    Viikottaiskäynti
                </label>
                </div>
                <div className="form-group">

                <div className="modal-actions">
                    <button type="submit">
                        Lisää vuoro
                    </button>
                </div>
                </div>
            </form>
        </Modal>
    );
}

export default AddShiftModal;
