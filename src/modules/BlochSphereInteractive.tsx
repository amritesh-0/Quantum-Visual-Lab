import React, { useState, useEffect } from 'react';
import { ExperimentContainer } from '../components/ExperimentContainer';
import { BlochSphere } from '../components/BlochSphere';
import { Gates, multiplyMatrixVector, getBlochCoordinates, C, StateVector } from '../lib/quantum';

const INITIAL_STATE: StateVector = [C(1), C(0)];

export const BlochSphereInteractive = () => {
  const [rx, setRx] = useState(0);
  const [ry, setRy] = useState(0);
  const [rz, setRz] = useState(0);
  
  const [currentState, setCurrentState] = useState<StateVector>(INITIAL_STATE);
  const [blochCoords, setBlochCoords] = useState<[number, number, number]>([0, 0, 1]);

  useEffect(() => {
    let state = INITIAL_STATE;
    
    // Apply RX
    if (rx !== 0) {
      state = multiplyMatrixVector(Gates.RX(rx) as any, state);
    }
    // Apply RY
    if (ry !== 0) {
      state = multiplyMatrixVector(Gates.RY(ry) as any, state);
    }
    // Apply RZ
    if (rz !== 0) {
      state = multiplyMatrixVector(Gates.RZ(rz) as any, state);
    }
    
    setCurrentState(state);
    setBlochCoords(getBlochCoordinates(state));
  }, [rx, ry, rz]);

  const reset = () => {
    setRx(0);
    setRy(0);
    setRz(0);
  };

  const theory = (
    <div className="prose prose-slate max-w-none">
      <h3>The Bloch Sphere</h3>
      <p>The Bloch sphere is a geometric representation of the pure state space of a two-level quantum mechanical system (qubit).</p>
      <ul>
        <li>The north pole represents the state |0⟩.</li>
        <li>The south pole represents the state |1⟩.</li>
        <li>Points on the equator represent equal superpositions of |0⟩ and |1⟩ with different phases.</li>
      </ul>
      <p>Any single-qubit unitary operation corresponds to a rotation of the Bloch sphere. The RX, RY, and RZ gates rotate the state vector around the X, Y, and Z axes respectively.</p>
    </div>
  );

  return (
    <ExperimentContainer 
      title="Interactive Bloch Sphere" 
      description="Rotate the quantum state around the X, Y, and Z axes using continuous rotation gates."
      onReset={reset}
      theoryContent={theory}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-6">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Rotation Angles</h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-sm font-medium text-slate-700">RX (X-Axis Rotation)</label>
                  <span className="text-sm text-slate-500 font-mono">{(rx / Math.PI).toFixed(2)}π</span>
                </div>
                <input 
                  type="range" 
                  min={-2 * Math.PI} 
                  max={2 * Math.PI} 
                  step={0.01} 
                  value={rx} 
                  onChange={(e) => setRx(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-sm font-medium text-slate-700">RY (Y-Axis Rotation)</label>
                  <span className="text-sm text-slate-500 font-mono">{(ry / Math.PI).toFixed(2)}π</span>
                </div>
                <input 
                  type="range" 
                  min={-2 * Math.PI} 
                  max={2 * Math.PI} 
                  step={0.01} 
                  value={ry} 
                  onChange={(e) => setRy(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-sm font-medium text-slate-700">RZ (Z-Axis Rotation)</label>
                  <span className="text-sm text-slate-500 font-mono">{(rz / Math.PI).toFixed(2)}π</span>
                </div>
                <input 
                  type="range" 
                  min={-2 * Math.PI} 
                  max={2 * Math.PI} 
                  step={0.01} 
                  value={rz} 
                  onChange={(e) => setRz(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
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
