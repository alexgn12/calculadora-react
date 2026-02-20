import Boton from "./Boton";

function Botonera({ activeOp, onSelect }) {
  const ops = [
    { display: "+", value: "+" },
    { display: "−", value: "-" },
    { display: "×", value: "*" },
    { display: "÷", value: "/" },
  ];

  return (
    <div className="d-flex gap-2">
      {ops.map((op) => (
        <Boton
          key={op.value}
          display={op.display}
          isActive={op.value === activeOp}
          onClick={() => onSelect(op.value)}
        />
      ))}
    </div>
  );
}

export default Botonera;
