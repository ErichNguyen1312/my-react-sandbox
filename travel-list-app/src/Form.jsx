import { useState } from "react";

export function Form({ onHandleAddItem }) {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();

    const newItem = {
      description,
      quantity,
      packed: false,
      id: Date.now(),
    };
    onHandleAddItem(newItem);
    setDescription("");
    setQuantity(1);
    console.log(newItem);
  }

  function handleQuantity(e) {
    setQuantity(Number(e.target.value));
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need for your trip?</h3>
      <select onChange={(e) => handleQuantity(e)} value={quantity}>
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Item...."
        value={description}
        onChange={(e) => {
          setDescription(e.target.value);
        }}
      />
      <button>Submit</button>
    </form>
  );
}
