const QuantityButton = ({ name, quantity, onAdd, onRemove }) =>
  quantity === 0 ? (
    <button
      type="button"
      className="quantity add"
      onClick={onAdd}
      aria-label={`Add ${name}`}
    >
      ADD
    </button>
  ) : (
    <div className="quantity">
      <button type="button" onClick={onRemove} aria-label={`Remove one ${name}`}>
        −
      </button>
      <span>{quantity}</span>
      <button type="button" onClick={onAdd} aria-label={`Add one more ${name}`}>
        +
      </button>
    </div>
  );

export default QuantityButton;
