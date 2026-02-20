function Resultado({ numberA, numberB, activeOp }) {
  const a = parseFloat(numberA);
  const b = parseFloat(numberB);

  let status = "ok";
  let message = "";

  if (activeOp === "" || Number.isNaN(a) || Number.isNaN(b)) {
    status = "warn";
    message = "Introduce A, B y selecciona una operación.";
  } else if (activeOp === "/" && b === 0) {
    status = "error";
    message = "No se puede dividir entre 0.";
  } else {
    switch (activeOp) {
      case "+":
        message = a + b;
        break;
      case "-":
        message = a - b;
        break;
      case "*":
        message = a * b;
        break;
      case "/":
        message = a / b;
        break;
      default:
        status = "error";
        message = "Operación no válida.";
    }
  }

  const boxClass =
    status === "ok"
      ? "bg-light border-secondary-subtle"
      : status === "warn"
        ? "bg-warning-subtle border-warning text-warning-emphasis"
        : "bg-danger-subtle border-danger text-danger-emphasis";

  return (
    <div
      className={`p-3 mt-4 border rounded text-end ${boxClass}`}
      style={{ minHeight: "88px" }}
    >
      <div className="small opacity-75">Resultado</div>
      <div className="fs-3 fw-semibold">{message}</div>
    </div>
  );
}

export default Resultado;
