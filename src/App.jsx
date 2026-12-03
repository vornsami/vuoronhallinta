import { useState } from 'react'
import './App.css'
import ShiftList from './components/shifts/ShiftList'
import TimeTableOrganiser from './components/TimeTableOrganiser';
import { AppProvider } from "./context/AppContext";


function App() {



    return (
        <>
        <AppProvider>
            <main className="layout">
                <aside className="sidebar">
                <ShiftList />
            </aside>

                <section className="main-content">
                    <TimeTableOrganiser />
                </section>
            </main>
        </AppProvider>
        </>
    )
}

export default App
