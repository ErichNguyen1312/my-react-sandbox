export function Item({ item, onDeleteItem, onToggle }) {
  return (
    <>
      <li>
        <input
          type="checkbox"
          value={item.id}
          onChange={() => onToggle(item.id)}
        />
        <span style={item.packed ? { textDecoration: "line-through" } : {}}>
          {item.quantity}
          {item.description}
        </span>
        <button
          style={{ color: "red", fontSize: "50px" }}
          onClick={() => onDeleteItem(item.id)}
        >
          &times;
        </button>
      </li>
    </>
  );
}
