import React, { useState } from 'react';
import { ExperimentContainer } from '../components/ExperimentContainer';
import { BlochSphere } from '../components/BlochSphere';
import { Gates, multiplyMatrixVector, getBlochCoordinates, C, StateVector, getStateProbabilities } from '../lib/quantum';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const INITIAL_STATE: StateVector = [C(1), C(0)];

export const Superposition = () => {
  const [isSuperposition, setIsSuperposition] = useState(false);

  const currentState = isSuperposition 
    ? multiplyMatrixVector(Gates.H as any, INITIAL_STATE)
    : INITIAL_STATE;
    
  const blochCoords = getBlochCoordinates(currentState);
  const probs = getStateProbabilities(currentState);
  
  const chartData = [
    { state: '|0⟩', probability: probs[0] * 100 },
    { state: '|1⟩', probability: probs[1] * 100 },
  ];

  const theory = (
    <div className="prose prose-slate max-w-none">
      <h3>Quantum Superposition</h3>
      <p>Unlike classical bits which must be strictly 0 or 1, a qubit can exist in a linear combination of both states simultaneously. This is called superposition.</p>
      <p>The Hadamard gate (H) is the most common way to create superposition. When applied to the |0⟩ state, it creates an equal superposition of |0⟩ and |1⟩:</p>
      <pre>H|0⟩ = (|0⟩ + |1⟩) / √2 = |+⟩</pre>
      <p>In this state, measuring the qubit will yield 0 with 50% probability and 1 with 50% probability.</p>
    </div>
  );

  return (
    <ExperimentContainer 
      title="Superposition" 
      description="Explore how the Hadamard gate places a qubit into a superposition of multiple states."
      theoryContent={theory}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-center">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-6">Action</h3>
            <button
              onClick={() => setIsSuperposition(!isSuperposition)}
              className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
            >
              {isSuperposition ? "Remove Hadamard (H) Gate" : "Apply Hadamard (H) Gate"}
            </button>
            
            <div className="mt-8 flex items-center justify-center min-w-max py-4">
              <div className="text-lg font-mono mr-4">|0⟩</div>
              <div className="h-0.5 w-8 bg-slate-400"></div>
              {isSuperposition ? (
                <div className="w-10 h-10 flex items-center justify-center bg-indigo-500 text-white font-bold rounded shadow-sm">
                  H
                </div>
              ) : (
                <div className="w-10 h-10 border-2 border-dashed border-slate-300 rounded"></div>
              )}
              <div className="h-0.5 w-8 bg-slate-400"></div>
            </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Measurement Probabilities</h3>
            <div className="h-48 w-full">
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

        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Bloch Sphere</h3>
          <div className="aspect-square w-full max-w-md mx-auto">
            <BlochSphere x={blochCoords[0]} y={blochCoords[1]} z={blochCoords[2]} />
          </div>
          <div className="text-center font-mono text-sm text-slate-600 bg-slate-100 p-3 rounded-lg">
            |ψ⟩ = {currentState[0].format()} |0⟩ + {currentState[1].format()} |1⟩
          </div>
        </div>
      </div>
    </ExperimentContainer>
  );
};
