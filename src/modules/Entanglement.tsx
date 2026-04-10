import React, { useState, useEffect } from 'react';
import { ExperimentContainer } from '../components/ExperimentContainer';
import { Gates, multiplyMatrixVector, tensorProduct, C, StateVector, getStateProbabilities } from '../lib/quantum';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const INITIAL_STATE: StateVector = [C(1), C(0), C(0), C(0)]; // |00>

export const Entanglement = () => {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [currentState, setCurrentState] = useState<StateVector>(INITIAL_STATE);

  useEffect(() => {
    let state = INITIAL_STATE;
    
    if (step >= 1) {
      // Apply H to q0, I to q1
      const H_I = tensorProduct(Gates.H as any, Gates.I as any);
      state = multiplyMatrixVector(H_I, state);
    }
    
    if (step >= 2) {
      // Apply CNOT (q0 control, q1 target)
      state = multiplyMatrixVector(Gates.CNOT as any, state);
    }
    
    setCurrentState(state);
  }, [step]);

  const probs = getStateProbabilities(currentState);
  const chartData = [
    { state: '|00⟩', probability: probs[0] * 100 },
    { state: '|01⟩', probability: probs[1] * 100 },
    { state: '|10⟩', probability: probs[2] * 100 },
    { state: '|11⟩', probability: probs[3] * 100 },
  ];

  const reset = () => setStep(0);

  const theory = (
    <div className="prose prose-slate max-w-none">
      <h3>Quantum Entanglement</h3>
      <p>Entanglement is a physical phenomenon that occurs when a group of particles are generated, interact, or share spatial proximity in a way such that the quantum state of each particle of the group cannot be described independently of the state of the others.</p>
      <p>To create an entangled state between two qubits initially in the |00⟩ state:</p>
      <ol>
        <li>Apply a Hadamard gate to the first qubit. This puts it in a superposition: (|0⟩ + |1⟩)/√2 ⊗ |0⟩ = (|00⟩ + |10⟩)/√2.</li>
        <li>Apply a CNOT gate with the first qubit as control and the second as target. If the first qubit is 1, it flips the second. The state becomes (|00⟩ + |11⟩)/√2.</li>
      </ol>
      <p>Measuring one qubit immediately determines the state of the other, regardless of the distance between them.</p>
    </div>
  );

  return (
    <ExperimentContainer 
      title="Entanglement" 
      description="Create a 2-qubit entangled state using a Hadamard gate followed by a CNOT gate."
      onReset={reset}
      theoryContent={theory}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Circuit Construction</h3>
            
            <div className="flex gap-4 mb-8">
              <button
                onClick={() => setStep(1)}
                disabled={step >= 1}
                className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                1. Apply H to q0
              </button>
              <button
                onClick={() => setStep(2)}
                disabled={step !== 1}
                className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                2. Apply CNOT
              </button>
            </div>

            <div className="relative py-8 overflow-x-auto">
              {/* q0 line */}
              <div className="flex items-center min-w-max mb-8">
                <div className="text-lg font-mono mr-4 w-8">q0 |0⟩</div>
                <div className="h-0.5 w-8 bg-slate-400"></div>
                
                {step >= 1 ? (
                  <div className="w-10 h-10 flex items-center justify-center bg-indigo-500 text-white font-bold rounded shadow-sm z-10">H</div>
                ) : (
                  <div className="w-10 h-10 border-2 border-dashed border-slate-300 rounded"></div>
                )}
                
                <div className="h-0.5 w-8 bg-slate-400"></div>
                
                {step >= 2 ? (
                  <div className="w-4 h-4 rounded-full bg-indigo-500 z-10 relative">
                    {/* Vertical line for CNOT */}
                    <div className="absolute top-2 left-1/2 w-0.5 h-16 bg-indigo-500 -translate-x-1/2"></div>
                  </div>
                ) : (
                  <div className="w-4 h-4 border-2 border-dashed border-slate-300 rounded-full"></div>
                )}
                
                <div className="h-0.5 w-16 bg-slate-400"></div>
              </div>

              {/* q1 line */}
              <div className="flex items-center min-w-max">
                <div className="text-lg font-mono mr-4 w-8">q1 |0⟩</div>
                <div className="h-0.5 w-26 bg-slate-400"></div>
                
                {step >= 2 ? (
                  <div className="w-8 h-8 rounded-full border-2 border-indigo-500 flex items-center justify-center z-10 bg-white">
                    <div className="w-4 h-0.5 bg-indigo-500 absolute"></div>
                    <div className="w-0.5 h-4 bg-indigo-500 absolute"></div>
                  </div>
                ) : (
                  <div className="w-8 h-8 border-2 border-dashed border-slate-300 rounded-full ml-1"></div>
                )}
                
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
