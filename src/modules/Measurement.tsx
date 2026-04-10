import React, { useState, useEffect } from 'react';
import { ExperimentContainer } from '../components/ExperimentContainer';
import { Gates, multiplyMatrixVector, C, StateVector, getStateProbabilities } from '../lib/quantum';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const INITIAL_STATE: StateVector = [C(1), C(0)];

export const Measurement = () => {
  const [shots, setShots] = useState(1000);
  const [theta, setTheta] = useState(Math.PI / 3); // Default rotation
  const [isMeasuring, setIsMeasuring] = useState(false);
  const [results, setResults] = useState<{state: string, expected: number, actual: number}[]>([]);

  const currentState = multiplyMatrixVector(Gates.RY(theta) as any, INITIAL_STATE);
  const probs = getStateProbabilities(currentState);

  const runSimulation = () => {
    setIsMeasuring(true);
    
    // Simulate quantum measurement
    setTimeout(() => {
      let count0 = 0;
      let count1 = 0;
      
      for (let i = 0; i < shots; i++) {
        if (Math.random() < probs[0]) {
          count0++;
        } else {
          count1++;
        }
      }
      
      setResults([
        { 
          state: '|0⟩', 
          expected: probs[0] * 100, 
          actual: (count0 / shots) * 100 
        },
        { 
          state: '|1⟩', 
          expected: probs[1] * 100, 
          actual: (count1 / shots) * 100 
        }
      ]);
      setIsMeasuring(false);
    }, 500); // Fake delay for effect
  };

  useEffect(() => {
    runSimulation();
  }, [theta, shots]);

  const theory = (
    <div className="prose prose-slate max-w-none">
      <h3>Measurement & Probability</h3>
      <p>In quantum mechanics, measurement is a non-deterministic process. When we measure a qubit in superposition, its state "collapses" to one of the basis states (|0⟩ or |1⟩).</p>
      <p>The Born rule dictates that the probability of measuring a specific state is equal to the squared magnitude of its probability amplitude. For a state |ψ⟩ = α|0⟩ + β|1⟩:</p>
      <ul>
        <li>Probability of measuring 0 = |α|²</li>
        <li>Probability of measuring 1 = |β|²</li>
      </ul>
      <p>Because measurement is probabilistic, we must run the experiment multiple times (called "shots") to reconstruct the probability distribution. As the number of shots increases, the actual measured frequencies converge to the theoretical probabilities (Law of Large Numbers).</p>
    </div>
  );

  return (
    <ExperimentContainer 
      title="Measurement & Probability" 
      description="Simulate quantum measurement with a variable number of shots to see how actual results converge to expected probabilities."
      theoryContent={theory}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-6">State Preparation</h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-sm font-medium text-slate-700">RY Rotation (θ)</label>
                  <span className="text-sm text-slate-500 font-mono">{(theta / Math.PI).toFixed(2)}π</span>
                </div>
                <input 
                  type="range" 
                  min={0} 
                  max={Math.PI} 
                  step={0.01} 
                  value={theta} 
                  onChange={(e) => setTheta(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
              
              <div className="font-mono text-sm bg-white p-3 rounded border border-slate-200 mt-4">
                |ψ⟩ = {currentState[0].format()} |0⟩ + {currentState[1].format()} |1⟩
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-6">Measurement Settings</h3>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-sm font-medium text-slate-700">Number of Shots</label>
                  <span className="text-sm text-slate-500 font-mono">{shots}</span>
                </div>
                <input 
                  type="range" 
                  min={10} 
                  max={10000} 
                  step={10} 
                  value={shots} 
                  onChange={(e) => setShots(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>
              
              <button
                onClick={runSimulation}
                disabled={isMeasuring}
                className="w-full py-3 bg-emerald-600 text-white font-medium rounded-lg hover:bg-emerald-700 disabled:opacity-50 transition-colors flex justify-center items-center gap-2"
              >
                {isMeasuring ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Measuring...
                  </>
                ) : "Run Measurement"}
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Results Comparison</h3>
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={results} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="state" />
                <YAxis domain={[0, 100]} tickFormatter={(val) => `${val}%`} />
                <Tooltip formatter={(val: number) => [`${val.toFixed(1)}%`, '']} />
                <Legend />
                <Bar dataKey="expected" name="Expected Probability" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="actual" name="Actual Measurement" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </ExperimentContainer>
  );
};
