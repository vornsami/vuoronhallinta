import Card from "../Card"

function WorkerCard({ worker }) {
  return (
    <Card
      topRight={<small>Varattuna:</small>}
      background="#9ad16d"
    >
      <div className="worker-selector-element">
        <strong>{worker.name}</strong>
      </div>
    </Card>
  );
}

export default WorkerCard;