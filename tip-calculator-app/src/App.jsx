import { useState } from "react";
import "./App.css";
import { BillCost } from "./BillCost";
import { Service } from "./Service";
import { CostToPay } from "./CostToPay";

function App() {
  const [billCost, setBillCost] = useState(0);
  const [yourPercentService, setYourPercentService] = useState(5);
  const [yourFriendPercentService, setYourFriendPercentService] = useState(5);
  let percentService = Math.round(
    (yourPercentService + yourFriendPercentService) / 2,
  );

  return (
    <>
      <BillCost billCost={billCost} onSetBillCost={setBillCost} />

      <Service
        percentService={yourPercentService}
        onSetPercentService={setYourPercentService}
      >
        <p>How did you like the service? </p>
      </Service>

      <Service
        percentService={yourFriendPercentService}
        onSetPercentService={setYourFriendPercentService}
      >
        <p>How did your friend like the service? </p>
      </Service>
      <CostToPay billCost={billCost} percentService={percentService} />
      <Reset />
    </>
  );
}

function Reset() {
  return <button>Reset</button>;
}
export default App;
