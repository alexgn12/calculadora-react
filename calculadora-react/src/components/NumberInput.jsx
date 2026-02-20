import { useState } from "react";

function NumberInput({ tipo, valor, onChange }) {
  const [usada, setUsada] = useState(false);

  const esVacio = valor === "" || valor === null || valor === undefined;
  const esInvalido = usada && esVacio;

  return (
    <div className="mt-1" style={{ minHeight: "1.25rem" }}>
      <label
        className="form-label text-uppercase fw-semibold text-secondary"
        htmlFor={tipo}
      >
        {tipo}
      </label>

      <input
        id={tipo}
        type="number"
        className={`form-control form-control-lg ${esInvalido ? "is-invalid" : ""}`}
        value={valor ?? ""}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => setUsada(true)}
      />
      {esInvalido && (
        <div className="invalid-feedback">Este campo no puede estar vacío.</div>
      )}
    </div>
  );
}

export default NumberInput;
