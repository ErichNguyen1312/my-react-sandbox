import { useState } from "react";
import { Logo } from "./Logo";
import { Form } from "./Form";
import { PackingList } from "./PackingList";
import { Stats } from "./Stats";

const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: false },
  { id: 2, description: "Socks", quantity: 12, packed: false },
];

function App() {
  const [items, setItems] = useState(initialItems);
  const [sortBy, setSortBy] = useState("input");
  let itemSorted;

  if (sortBy === "input") {
    itemSorted = items.slice();
  }

  if (sortBy === "description") {
    itemSorted = items
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
  }

  if (sortBy === "packed") {
    itemSorted = items
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));
  }

  function handleAddItem(newItems) {
    setItems((items) => [...items, newItems]);
  }

  function handleDeleteItem(itemId) {
    setItems(items.filter((item) => item.id !== itemId));
  }

  function handleCheckBox(itemId) {
    console.log(itemId);
    setItems(
      items.map((item) =>
        item.id === itemId ? { ...item, packed: !item.packed } : item,
      ),
    );

    console.log(items);
  }

  return (
    <>
      <Logo />
      <Form onHandleAddItem={handleAddItem} />
      <PackingList
        itemSorted={itemSorted}
        onDeleteItem={handleDeleteItem}
        onToggle={handleCheckBox}
        sortBy={sortBy}
        setSortBy={setSortBy}
        setItems={setItems}
      />
      <Stats items={items} />
    </>
  );
}

export default App;
