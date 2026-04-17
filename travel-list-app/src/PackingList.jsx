import { Item } from "./Item";

export function PackingList({
  itemSorted,
  onDeleteItem,
  onToggle,
  sortBy,
  setSortBy,
  setItems,
}) {
  function ClearList() {
    setItems([]);
    console.log(itemSorted);
  }
  return (
    <div className="list">
      <ul>
        {itemSorted.map((item) => (
          <Item
            item={item}
            key={item.id}
            onDeleteItem={onDeleteItem}
            onToggle={onToggle}
          />
        ))}
      </ul>
      <div className="actions">
        <select
          name=""
          id=""
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="input">Sort By Input</option>
          <option value="description">Sort By Description</option>
          <option value="packed">Sort By Packed</option>
        </select>
      </div>
      <button onClick={() => ClearList()}>Clear List</button>
    </div>
  );
}
