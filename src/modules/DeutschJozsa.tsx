import React, { useState, useEffect } from 'react';
import { ExperimentContainer } from '../components/ExperimentContainer';
import { Gates, multiplyMatrixVector, tensorProduct, C, StateVector, getStateProbabilities, multiplyMatrixMatrix } from '../lib/quantum';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const INITIAL_STATE: StateVector = [C(0), C(1), C(0), C(0)]; // |01> (q0=|0>, q1=|1>)

type FunctionType = 'constant0' | 'constant1' | 'balancedId' | 'balancedNot';

export const DeutschJozsa = () => {
  const [funcType, setFuncType] = useState<FunctionType>('constant0');
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [currentState, setCurrentState] = useState<StateVector>(INITIAL_STATE);

  useEffect(() => {
    let state = INITIAL_STATE;
    
    if (step >= 1) {
      // Apply H to both qubits
      const H_H = tensorProduct(Gates.H as any, Gates.H as any);
      state = multiplyMatrixVector(H_H, state);
    }
    
    if (step >= 2) {
      // Apply Oracle
      let oracleMatrix;
      const I_I = tensorProduct(Gates.I as any, Gates.I as any);
      const I_X = tensorProduct(Gates.I as any, Gates.X as any);
      
      if (funcType === 'constant0') {
        oracleMatrix = I_I;
      } else if (funcType === 'constant1') {
        oracleMatrix = I_X;
      } else if (funcType === 'balancedId') {
        oracleMatrix = Gates.CNOT as any;
      } else if (funcType === 'balancedNot') {
        // CNOT then X on q1
        oracleMatrix = multiplyMatrixMatrix(I_X, Gates.CNOT as any);
      }
      
      state = multiplyMatrixVector(oracleMatrix, state);
    }
    
    if (step >= 3) {
      // Apply H to q0
      const H_I = tensorProduct(Gates.H as any, Gates.I as any);
      state = multiplyMatrixVector(H_I, state);
    }
    
    setCurrentState(state);
  }, [step, funcType]);

  const probs = getStateProbabilities(currentState);
  
  // We only care about measuring q0.
  // Prob(q0=0) = Prob(|00>) + Prob(|01>)
  // Prob(q0=1) = Prob(|10>) + Prob(|11>)
  const probQ0_0 = probs[0] + probs[1];
  const probQ0_1 = probs[2] + probs[3];

  const chartData = [
    { state: 'q0 = 0 (Constant)', probability: probQ0_0 * 100 },
    { state: 'q0 = 1 (Balanced)', probability: probQ0_1 * 100 },
  ];

  const reset = () => setStep(0);

  const theory = (
    <div className="prose prose-slate max-w-none">
      <h3>Deutsch's Algorithm</h3>
      <p>Deutsch's algorithm is the simplest example of a quantum algorithm that is exponentially faster than its classical counterpart. It determines whether a hidden boolean function f(x) is <strong>constant</strong> (always outputs 0 or always outputs 1) or <strong>balanced</strong> (outputs 0 half the time and 1 half the time).</p>
      <p>Classically, you must evaluate the function twice (f(0) and f(1)) to know for sure. Quantumly, we can determine this with a single evaluation of the quantum oracle U_f!</p>
      <h4>The Steps:</h4>
      <ol>
        <li>Initialize two qubits to |01⟩.</li>
        <li>Apply Hadamard gates to both qubits to create a superposition.</li>
        <li>Apply the quantum oracle U_f, which maps |x, y⟩ to |x, y ⊕ f(x)⟩. Because the second qubit is in the |-⟩ state, this creates a "phase kickback" effect.</li>
        <li>Apply a Hadamard gate to the first qubit.</li>
        <li>Measure the first qubit. If it's 0, the function is constant. If it's 1, the function is balanced.</li>
      </ol>
    </div>
  );

  return (
    <ExperimentContainer 
      title="Deutsch's Algorithm" 
      description="Determine if a hidden function is constant or balanced in a single evaluation."
      onReset={reset}
      theoryContent={theory}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Select Hidden Function</h3>
            
            <select 
              value={funcType}
              onChange={(e) => {
                setFuncType(e.target.value as FunctionType);
                setStep(0);
              }}
              className="w-full p-3 bg-white border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none mb-6"
            >
              <option value="constant0">Constant: f(x) = 0</option>
              <option value="constant1">Constant: f(x) = 1</option>
              <option value="balancedId">Balanced: f(x) = x</option>
              <option value="balancedNot">Balanced: f(x) = NOT x</option>
            </select>

            <div className="flex flex-wrap gap-2 mb-8">
              <button
                onClick={() => setStep(1)}
                disabled={step >= 1}
                className="px-3 py-2 text-sm bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                1. Superposition
              </button>
              <button
                onClick={() => setStep(2)}
                disabled={step !== 1}
                className="px-3 py-2 text-sm bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                2. Oracle U_f
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={step !== 2}
                className="px-3 py-2 text-sm bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                3. Interference
              </button>
            </div>

            <div className="relative py-4 overflow-x-auto">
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
                  <div className="w-16 h-24 absolute left-[152px] top-2 bg-amber-500 text-white font-bold rounded shadow-sm z-0 flex items-center justify-center border-2 border-amber-600">U_f</div>
                ) : (
                  <div className="w-16 h-24 absolute left-[152px] top-2 border-2 border-dashed border-slate-300 rounded z-0 flex items-center justify-center text-slate-400">U_f</div>
                )}
                
                <div className="h-0.5 w-24 bg-slate-400"></div>
                
                {step >= 3 ? (
                  <div className="w-10 h-10 flex items-center justify-center bg-indigo-500 text-white font-bold rounded shadow-sm z-10">H</div>
                ) : (
                  <div className="w-10 h-10 border-2 border-dashed border-slate-300 rounded"></div>
                )}
                
                <div className="h-0.5 w-8 bg-slate-400"></div>
                
                {step >= 3 ? (
                  <div className="w-8 h-8 bg-slate-800 text-white flex items-center justify-center rounded-sm z-10">M</div>
                ) : (
                  <div className="w-8 h-8 border-2 border-dashed border-slate-300 rounded-sm"></div>
                )}
              </div>

              {/* q1 line */}
              <div className="flex items-center min-w-max">
                <div className="text-lg font-mono mr-4 w-8">q1 |1⟩</div>
                <div className="h-0.5 w-8 bg-slate-400"></div>
                
                {step >= 1 ? (
                  <div className="w-10 h-10 flex items-center justify-center bg-indigo-500 text-white font-bold rounded shadow-sm z-10">H</div>
                ) : (
                  <div className="w-10 h-10 border-2 border-dashed border-slate-300 rounded"></div>
                )}
                
                <div className="h-0.5 w-48 bg-slate-400"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Measurement Result (q0)</h3>
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="state" />
                <YAxis domain={[0, 100]} tickFormatter={(val) => `${val}%`} />
                <Tooltip formatter={(val: number) => [`${val.toFixed(1)}%`, 'Probability']} />
                <Bar dataKey="probability" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          {step === 3 && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 animate-in fade-in">
              <h4 className="font-bold mb-1">Conclusion:</h4>
              <p>
                The measurement of q0 is 100% guaranteed to be <strong>{probQ0_0 > 0.5 ? '0' : '1'}</strong>. 
                Therefore, the hidden function is <strong>{probQ0_0 > 0.5 ? 'Constant' : 'Balanced'}</strong>.
              </p>
            </div>
          )}
        </div>
      </div>
    </ExperimentContainer>
  );
};
