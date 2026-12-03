
export function isWorkerAbsent(date, absences, worker) {
    return absences.some(absence =>
        absence.workerID === worker.id &&
        date >= absence.from &&
        date <= absence.to
    );
}