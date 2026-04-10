import React, { useState, useEffect } from 'react';
import { ExperimentContainer } from '../components/ExperimentContainer';
import { BlochSphere } from '../components/BlochSphere';
import { Gates, multiplyMatrixVector, getBlochCoordinates, C, StateVector } from '../lib/quantum';

const INITIAL_STATE: StateVector = [C(1), C(0)];

export const SingleQubitGates = () => {
  const [gateSequence, setGateSequence] = useState<string[]>([]);
  const [currentState, setCurrentState] = useState<StateVector>(INITIAL_STATE);
  const [blochCoords, setBlochCoords] = useState<[number, number, number]>([0, 0, 1]);

  useEffect(() => {
    let state = INITIAL_STATE;
    for (const gateName of gateSequence) {
      const gateMatrix = Gates[gateName as keyof typeof Gates] as any;
      if (gateMatrix) {
        state = multiplyMatrixVector(gateMatrix, state);
      }
    }
    setCurrentState(state);
    setBlochCoords(getBlochCoordinates(state));
  }, [gateSequence]);

  const addGate = (gate: string) => {
    if (gateSequence.length < 10) {
      setGateSequence([...gateSequence, gate]);
    }
  };

  const reset = () => {
    setGateSequence([]);
  };

  const theory = (
    <div className="prose prose-slate max-w-none">
      <h3>Single Qubit Gates</h3>
      <p>Quantum gates are basic quantum circuits operating on a small number of qubits. They are the building blocks of quantum circuits, like classical logic gates are for conventional digital circuits.</p>
      <ul>
        <li><strong>X Gate (Pauli-X):</strong> Equivalent to a classical NOT gate. It flips the state from |0⟩ to |1⟩ and vice versa.</li>
        <li><strong>Y Gate (Pauli-Y):</strong> Rotates the state around the Y-axis of the Bloch sphere by π radians.</li>
        <li><strong>Z Gate (Pauli-Z):</strong> Leaves |0⟩ unchanged but flips the sign of |1⟩ to -|1⟩. This is a phase flip.</li>
        <li><strong>H Gate (Hadamard):</strong> Creates a superposition state. It maps |0⟩ to (|0⟩ + |1⟩)/√2 and |1⟩ to (|0⟩ - |1⟩)/√2.</li>
      </ul>
    </div>
  );

  return (
    <ExperimentContainer 
      title="Single Qubit Gates" 
      description="Apply fundamental quantum gates to a single qubit and observe its state evolution."
      onReset={reset}
      theoryContent={theory}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Controls & Circuit */}
        <div className="space-y-8">
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Available Gates</h3>
            <div className="flex flex-wrap gap-3">
              {['X', 'Y', 'Z', 'H'].map(gate => (
                <button
                  key={gate}
                  onClick={() => addGate(gate)}
                  className="w-12 h-12 flex items-center justify-center bg-indigo-100 text-indigo-700 font-bold rounded-lg border-2 border-indigo-200 hover:bg-indigo-200 hover:border-indigo-300 transition-all active:scale-95"
                >
                  {gate}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-3">Click to append to circuit (max 10)</p>
          </div>

          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 overflow-x-auto">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Circuit</h3>
            <div className="flex items-center min-w-max py-4">
              <div className="text-lg font-mono mr-4">|0⟩</div>
              <div className="h-0.5 w-8 bg-slate-400"></div>
              {gateSequence.map((gate, i) => (
                <React.Fragment key={i}>
                  <div className="w-10 h-10 flex items-center justify-center bg-indigo-500 text-white font-bold rounded shadow-sm">
                    {gate}
                  </div>
                  <div className="h-0.5 w-8 bg-slate-400"></div>
                </React.Fragment>
              ))}
              {gateSequence.length === 0 && (
                <div className="h-0.5 w-32 bg-slate-400 border-t-2 border-dashed border-slate-400 bg-transparent"></div>
              )}
            </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">State Vector</h3>
            <div className="font-mono text-lg bg-white p-4 rounded-lg border border-slate-200">
              <div>α |0⟩ = {currentState[0].format()}</div>
              <div className="mt-2">β |1⟩ = {currentState[1].format()}</div>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Bloch Sphere</h3>
          <div className="aspect-square w-full max-w-md mx-auto">
            <BlochSphere x={blochCoords[0]} y={blochCoords[1]} z={blochCoords[2]} />
          </div>
        </div>
      </div>
    </ExperimentContainer>
  );
};
