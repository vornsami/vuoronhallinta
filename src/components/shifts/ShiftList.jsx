import ShiftCard from "./ShiftCard";
import { useAppData } from "../../hooks/useAppData";
import AddShiftModal from "./AddShiftModal";
import { useState } from "react";

function ShiftList() {
    const { setSelectedShift, shiftList, addShift } = useAppData();
    const [showAddShiftModal, setShowAddShiftModal] = useState(false);

    const filteredShiftList = shiftList.filter(shift => {
        return shift.workerID == null
    })
    const asdf = () => {
        setShowAddShiftModal(true)
    }
    const selectShift = (event) => {
        setSelectedShift(event)
    }
    const closeModal = () => {
        setShowAddShiftModal(false)
    }
    const addNewShift = (newShift) => {
        addShift(newShift)
    }

    return (
        <div className="shift-list">
            <button onClick={asdf}>Lisää vuoro</button>
            <AddShiftModal isOpen={showAddShiftModal} onClose={closeModal} onSave={addNewShift}></AddShiftModal>
            {filteredShiftList.map((item) => (
                <div onClick={() => selectShift(item)} key={item.id}>
                    <ShiftCard
                        shift={item}
                    />
                </div>
            ))}
        </div>
    );
}


export default ShiftList;
