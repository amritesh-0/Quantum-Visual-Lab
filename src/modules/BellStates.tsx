import React, { useState, useEffect } from 'react';
import { ExperimentContainer } from '../components/ExperimentContainer';
import { Gates, multiplyMatrixVector, tensorProduct, C, StateVector, getStateProbabilities } from '../lib/quantum';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const INITIAL_STATE: StateVector = [C(1), C(0), C(0), C(0)]; // |00>

type BellState = 'Phi+' | 'Phi-' | 'Psi+' | 'Psi-';

export const BellStates = () => {
  const [selectedState, setSelectedState] = useState<BellState>('Phi+');
  const [currentState, setCurrentState] = useState<StateVector>(INITIAL_STATE);

  useEffect(() => {
    let state = INITIAL_STATE;
    
    // Step 1: Prepare initial state based on desired Bell state
    // Phi+: |00> (already set)
    // Phi-: |10> -> apply X to q0
    // Psi+: |01> -> apply X to q1
    // Psi-: |11> -> apply X to q0 and q1
    
    if (selectedState === 'Phi-') {
      state = multiplyMatrixVector(tensorProduct(Gates.X as any, Gates.I as any), state);
    } else if (selectedState === 'Psi+') {
      state = multiplyMatrixVector(tensorProduct(Gates.I as any, Gates.X as any), state);
    } else if (selectedState === 'Psi-') {
      state = multiplyMatrixVector(tensorProduct(Gates.X as any, Gates.X as any), state);
    }
    
    // Step 2: Apply H to q0
    state = multiplyMatrixVector(tensorProduct(Gates.H as any, Gates.I as any), state);
    
    // Step 3: Apply CNOT (q0 control, q1 target)
    state = multiplyMatrixVector(Gates.CNOT as any, state);
    
    setCurrentState(state);
  }, [selectedState]);

  const probs = getStateProbabilities(currentState);
  const chartData = [
    { state: '|00⟩', probability: probs[0] * 100 },
    { state: '|01⟩', probability: probs[1] * 100 },
    { state: '|10⟩', probability: probs[2] * 100 },
    { state: '|11⟩', probability: probs[3] * 100 },
  ];

  const theory = (
    <div className="prose prose-slate max-w-none">
      <h3>Bell States</h3>
      <p>The Bell states are four specific maximally entangled quantum states of two qubits. They are the simplest examples of quantum entanglement.</p>
      <ul>
        <li><strong>|Φ⁺⟩ = (|00⟩ + |11⟩)/√2</strong> : Created by applying H to q0, then CNOT(q0, q1) on initial state |00⟩.</li>
        <li><strong>|Φ⁻⟩ = (|00⟩ - |11⟩)/√2</strong> : Created by applying H to q0, then CNOT(q0, q1) on initial state |10⟩.</li>
        <li><strong>|Ψ⁺⟩ = (|01⟩ + |10⟩)/√2</strong> : Created by applying H to q0, then CNOT(q0, q1) on initial state |01⟩.</li>
        <li><strong>|Ψ⁻⟩ = (|01⟩ - |10⟩)/√2</strong> : Created by applying H to q0, then CNOT(q0, q1) on initial state |11⟩.</li>
      </ul>
      <p>These states form an orthonormal basis for the 4-dimensional Hilbert space of two qubits, known as the Bell basis.</p>
    </div>
  );

  return (
    <ExperimentContainer 
      title="Bell States" 
      description="Generate and visualize the four maximally entangled Bell states."
      theoryContent={theory}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Select Bell State</h3>
            
            <select 
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value as BellState)}
              className="w-full p-3 bg-white border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            >
              <option value="Phi+">|Φ⁺⟩ = (|00⟩ + |11⟩)/√2</option>
              <option value="Phi-">|Φ⁻⟩ = (|00⟩ - |11⟩)/√2</option>
              <option value="Psi+">|Ψ⁺⟩ = (|01⟩ + |10⟩)/√2</option>
              <option value="Psi-">|Ψ⁻⟩ = (|01⟩ - |10⟩)/√2</option>
            </select>

            <div className="mt-8 relative py-8 overflow-x-auto">
              {/* q0 line */}
              <div className="flex items-center min-w-max mb-8">
                <div className="text-lg font-mono mr-4 w-8">q0 |0⟩</div>
                <div className="h-0.5 w-8 bg-slate-400"></div>
                
                {/* Initial X gate if needed */}
                {(selectedState === 'Phi-' || selectedState === 'Psi-') ? (
                  <div className="w-10 h-10 flex items-center justify-center bg-indigo-500 text-white font-bold rounded shadow-sm z-10">X</div>
                ) : (
                  <div className="w-10 h-10 bg-transparent"></div>
                )}
                
                <div className="h-0.5 w-8 bg-slate-400"></div>
                <div className="w-10 h-10 flex items-center justify-center bg-indigo-500 text-white font-bold rounded shadow-sm z-10">H</div>
                <div className="h-0.5 w-8 bg-slate-400"></div>
                
                <div className="w-4 h-4 rounded-full bg-indigo-500 z-10 relative">
                  <div className="absolute top-2 left-1/2 w-0.5 h-16 bg-indigo-500 -translate-x-1/2"></div>
                </div>
                <div className="h-0.5 w-16 bg-slate-400"></div>
              </div>

              {/* q1 line */}
              <div className="flex items-center min-w-max">
                <div className="text-lg font-mono mr-4 w-8">q1 |0⟩</div>
                <div className="h-0.5 w-8 bg-slate-400"></div>
                
                {/* Initial X gate if needed */}
                {(selectedState === 'Psi+' || selectedState === 'Psi-') ? (
                  <div className="w-10 h-10 flex items-center justify-center bg-indigo-500 text-white font-bold rounded shadow-sm z-10">X</div>
                ) : (
                  <div className="w-10 h-10 bg-transparent"></div>
                )}
                
                <div className="h-0.5 w-26 bg-slate-400"></div>
                
                <div className="w-8 h-8 rounded-full border-2 border-indigo-500 flex items-center justify-center z-10 bg-white ml-1">
                  <div className="w-4 h-0.5 bg-indigo-500 absolute"></div>
                  <div className="w-0.5 h-4 bg-indigo-500 absolute"></div>
                </div>
                <div className="h-0.5 w-14 bg-slate-400"></div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">State Vector</h3>
            <div className="font-mono text-lg bg-white p-4 rounded-lg border border-slate-200 grid grid-cols-2 gap-4">
              <div>|00⟩: {currentState[0].format()}</div>
              <div>|01⟩: {currentState[1].format()}</div>
              <div>|10⟩: {currentState[2].format()}</div>
              <div>|11⟩: {currentState[3].format()}</div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Measurement Probabilities</h3>
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="state" />
                <YAxis domain={[0, 100]} tickFormatter={(val) => `${val}%`} />
                <Tooltip formatter={(val: number) => [`${val.toFixed(1)}%`, 'Probability']} />
                <Bar dataKey="probability" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </ExperimentContainer>
  );
};
