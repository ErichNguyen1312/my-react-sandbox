export function Stats({ items }) {
  const numberOfItem = items.length;
  const numberPacked = items.filter((item) => item.packed).length;
  const percentage = Math.round((numberPacked / numberOfItem) * 100);

  return (
    <>
      <footer className="stats">
        <em>
          You have {numberOfItem} Items on your list, and you already packed{" "}
          {numberPacked}({percentage}%)
        </em>
      </footer>
    </>
  );
}
