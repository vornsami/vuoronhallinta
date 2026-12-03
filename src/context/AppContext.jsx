
import { createContext, useState } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {

    const exampleShifts = [{
            id:1,
            address: "Osoitteentie 20 A",
            date: "2026-12-05",
            time: "17:20",
            duration: 200,
            workerID: 21390219,
            type: "repeat"
        },
        {
            id:2,
            address: "Paikallistajankuja 2",
            date: "2026-12-05",
            time: "12:20",
            duration: 80,
            workerID: null,
            type: "single"
        }];

    const exampleWorkers = [
            {
                id: 21390219,
                name:"Matti Meikäläinen",
                phone: "0401234567"
            },
            {
                id: 21390220,
                name:"Erkki Esimerkki",
                phone: "0407654321"
            }
    ];

    const [workerList, setWorkerList] = useState(exampleWorkers);
    const [shiftList, setShiftList] = useState(exampleShifts);
    const [vacationList, setVacationList] = useState([]);
    const [selectedShift, setSelectedShift] = useState(null);
    const [selectedWorker, setSelectedWorker] = useState(null);

    function addShift(shift) {
        setShiftList(current => [
            ...current,
            ...(Array.isArray(shift) ? shift : [shift])
        ]);
    }

    function removeShift(id) {
        setShiftList(current =>
        current.filter(shift => shift.id !== id)
        );
    }

    function updateShift(updatedShift) {
        setShiftList(current =>
            current.map(shift =>
                shift.id === updatedShift.id
                ? updatedShift
                : shift
            )
        );
    }

    function addVacation(vacation) {
        setVacationList(current => [...current, vacation]);
    }

    function removeVacation(id) {
        setVacationList(current =>
        current.filter(vacation => vacation.id !== id)
        );
    }

    function updateVacation(updatedVacation) {
        setShiftList(current =>
            current.map(vacation =>
                vacation.id === updatedVacation.id
                ? updatedVacation
                : vacation
            )
        );
    }
    function changeSelectedShift(shift) {
        setSelectedShift(shift)
    }
    function changeSelectedWorker(worker) {
        setSelectedWorker(worker)
    }

    function addWorker(worker) {
        setWorkerList(current => [...current, worker]);
    }

    return (
        <AppContext.Provider value={{
            workerList,
            shiftList,
            selectedShift,
            selectedWorker,
            vacationList,
            addShift,
            removeShift,
            updateShift,
            addVacation,
            removeVacation,
            updateVacation,
            addWorker,
            setSelectedShift: changeSelectedShift,
            setSelectedWorker: changeSelectedWorker
        }}>
            {children}
        </AppContext.Provider>
    );
}
