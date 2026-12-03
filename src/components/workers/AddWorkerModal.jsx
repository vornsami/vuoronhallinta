import { useState } from "react";
import Modal from "../Modal";

function AddWorkerModal({ isOpen, onClose, onSave }) {
    
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");

    function completeOnClose () {
        setName("");
        setPhone("");

        onClose();
    }

    function handleSubmit(e) {
        e.preventDefault();
        const number = Math.floor(10000000 + Math.random() * 90000000);

        const worker = {
            id: number,
            name: name,
            phone: phone,
        };

        onSave(worker);
        completeOnClose();
    }


    return (
        <Modal
            title="Lisää Työntekijä:"
          isOpen={isOpen}
          onClose={completeOnClose}
        >
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Nimi:</label>
                    <input
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Puhelinnumero:</label>
                    <input
                        type="text"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">

                <div className="modal-actions">
                    <button type="submit">
                        Lisää työntekijä
                    </button>
                </div>
                </div>
            </form>
        </Modal>
    );
}

export default AddWorkerModal;
