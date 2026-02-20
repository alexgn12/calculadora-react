function Boton({ display, isActive, onClick }) {
  const className = isActive ? "btn btn-primary" : "btn btn-outline-primary";

  return (
    <button
      type="button"
      className={className}
      aria-pressed={isActive}
      onClick={onClick}
    >
      {display}
    </button>
  );
}

export default Boton;
