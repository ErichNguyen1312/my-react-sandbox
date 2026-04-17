export function CostToPay({ billCost, percentService }) {
  let costToPay = 0;
  let tipEarn = Math.round((billCost * percentService) / 100);
  costToPay = Math.round(billCost + tipEarn);

  return (
    <div>
      <p>{`You pay $${costToPay} ($${billCost} + $${tipEarn} tip)`}</p>
    </div>
  );
}
