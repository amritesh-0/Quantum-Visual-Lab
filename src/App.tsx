/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { SingleQubitGates } from './modules/SingleQubitGates';
import { Superposition } from './modules/Superposition';
import { BlochSphereInteractive } from './modules/BlochSphereInteractive';
import { Entanglement } from './modules/Entanglement';
import { BellStates } from './modules/BellStates';
import { Measurement } from './modules/Measurement';
import { DeutschJozsa } from './modules/DeutschJozsa';

export default function App() {
  const [activeModule, setActiveModule] = useState('single-qubit');

  const renderModule = () => {
    switch (activeModule) {
      case 'single-qubit':
        return <SingleQubitGates />;
      case 'superposition':
        return <Superposition />;
      case 'bloch-sphere':
        return <BlochSphereInteractive />;
      case 'entanglement':
        return <Entanglement />;
      case 'bell-states':
        return <BellStates />;
      case 'measurement':
        return <Measurement />;
      case 'deutsch-jozsa':
        return <DeutschJozsa />;
      default:
        return <SingleQubitGates />;
    }
  };

  return (
    <Layout activeModule={activeModule} setActiveModule={setActiveModule}>
      {renderModule()}
    </Layout>
  );
}

