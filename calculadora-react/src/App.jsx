import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import NumberInput from "./components/NumberInput";
import Botonera from "./components/Botonera";
import Resultado from "./components/Resultado";

function App() {
  const valorInicial = "";
  const [a, setA] = useState(valorInicial);
  const [b, setB] = useState(valorInicial);

  const [activeOp, setActiveOp] = useState(valorInicial);

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body"></div>
            <h1 className="h4 mb-1">Calculadora</h1>
            <p className="text-muted mb-4">
              Introduce A y B y selecciona una operación.
            </p>
            <div className="container py-4">
              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <NumberInput
                    tipo={"A"}
                    valor={a}
                    onChange={setA}
                  ></NumberInput>
                </div>
                <div className="col-12 col-md-6">
                  <NumberInput
                    tipo={"B"}
                    valor={b}
                    onChange={setB}
                  ></NumberInput>
                </div>
              </div>

              <div className="container py-4 d-flex justify-content-center">
                <Botonera activeOp={activeOp} onSelect={setActiveOp} />
              </div>

              <div>
                <Resultado
                  numberA={a}
                  numberB={b}
                  activeOp={activeOp}
                ></Resultado>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
