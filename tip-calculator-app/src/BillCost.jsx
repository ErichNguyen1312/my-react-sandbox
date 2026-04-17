export function BillCost({ billCost, onSetBillCost }) {
  function handleSetBillCost(e) {
    onSetBillCost(Number(e.target.value));
  }
  return (
    <div>
      <p>How much was the bill?</p>
      <input
        type="number"
        value={billCost}
        onChange={(e) => handleSetBillCost(e)}
      />
    </div>
  );
}
