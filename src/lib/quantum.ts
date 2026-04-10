export class Complex {
  constructor(public re: number, public im: number = 0) {}
  
  add(c: Complex): Complex {
    return new Complex(this.re + c.re, this.im + c.im);
  }
  
  sub(c: Complex): Complex {
    return new Complex(this.re - c.re, this.im - c.im);
  }
  
  mul(c: Complex): Complex {
    return new Complex(this.re * c.re - this.im * c.im, this.re * c.im + this.im * c.re);
  }
  
  scale(s: number): Complex {
    return new Complex(this.re * s, this.im * s);
  }
  
  magSq(): number {
    return this.re * this.re + this.im * this.im;
  }
  
  mag(): number {
    return Math.sqrt(this.magSq());
  }

  format(): string {
    const reStr = Math.abs(this.re) < 1e-4 ? '0' : this.re.toFixed(3).replace(/\.?0+$/, '');
    const imStr = Math.abs(this.im) < 1e-4 ? '0' : this.im.toFixed(3).replace(/\.?0+$/, '');
    
    if (reStr === '0' && imStr === '0') return '0';
    if (reStr === '0') return `${imStr === '1' ? '' : imStr === '-1' ? '-' : imStr}i`;
    if (imStr === '0') return reStr;
    const sign = this.im > 0 ? '+' : '-';
    const absIm = Math.abs(parseFloat(imStr));
    return `${reStr} ${sign} ${absIm === 1 ? '' : absIm}i`;
  }
}

export const C = (re: number, im: number = 0) => new Complex(re, im);

export type StateVector = Complex[];
export type Matrix = Complex[][];

export const multiplyMatrixVector = (m: Matrix, v: StateVector): StateVector => {
  return m.map(row => {
    return row.reduce((sum, val, i) => sum.add(val.mul(v[i])), C(0));
  });
};

export const multiplyMatrixMatrix = (m1: Matrix, m2: Matrix): Matrix => {
  const result: Matrix = [];
  for (let i = 0; i < m1.length; i++) {
    result[i] = [];
    for (let j = 0; j < m2[0].length; j++) {
      let sum = C(0);
      for (let k = 0; k < m1[0].length; k++) {
        sum = sum.add(m1[i][k].mul(m2[k][j]));
      }
      result[i][j] = sum;
    }
  }
  return result;
};

export const tensorProduct = (m1: Matrix, m2: Matrix): Matrix => {
  const result: Matrix = [];
  for (let i = 0; i < m1.length; i++) {
    for (let k = 0; k < m2.length; k++) {
      const row: Complex[] = [];
      for (let j = 0; j < m1[0].length; j++) {
        for (let l = 0; l < m2[0].length; l++) {
          row.push(m1[i][j].mul(m2[k][l]));
        }
      }
      result.push(row);
    }
  }
  return result;
};

const invSqrt2 = 1 / Math.SQRT2;
export const Gates = {
  I: [[C(1), C(0)], [C(0), C(1)]],
  X: [[C(0), C(1)], [C(1), C(0)]],
  Y: [[C(0), C(0, -1)], [C(0, 1), C(0)]],
  Z: [[C(1), C(0)], [C(0), C(-1)]],
  H: [[C(invSqrt2), C(invSqrt2)], [C(invSqrt2), C(-invSqrt2)]],
  RX: (theta: number) => [
    [C(Math.cos(theta / 2)), C(0, -Math.sin(theta / 2))],
    [C(0, -Math.sin(theta / 2)), C(Math.cos(theta / 2))]
  ],
  RY: (theta: number) => [
    [C(Math.cos(theta / 2)), C(-Math.sin(theta / 2))],
    [C(Math.sin(theta / 2)), C(Math.cos(theta / 2))]
  ],
  RZ: (theta: number) => [
    [C(Math.cos(theta / 2), -Math.sin(theta / 2)), C(0)],
    [C(0), C(Math.cos(theta / 2), Math.sin(theta / 2))]
  ],
  CNOT: [
    [C(1), C(0), C(0), C(0)],
    [C(0), C(1), C(0), C(0)],
    [C(0), C(0), C(0), C(1)],
    [C(0), C(0), C(1), C(0)]
  ]
};

export const getStateProbabilities = (state: StateVector): number[] => {
  return state.map(c => c.magSq());
};

export const getBlochCoordinates = (state: StateVector): [number, number, number] => {
  if (state.length !== 2) return [0, 0, 1];
  
  let alpha = state[0];
  let beta = state[1];
  
  const alphaMag = alpha.mag();
  if (alphaMag > 1e-6) {
    const phaseAlpha = Math.atan2(alpha.im, alpha.re);
    const phaseCorrection = C(Math.cos(-phaseAlpha), Math.sin(-phaseAlpha));
    alpha = alpha.mul(phaseCorrection);
    beta = beta.mul(phaseCorrection);
  }
  
  const theta = 2 * Math.acos(Math.min(1, Math.max(-1, alpha.re)));
  const phi = Math.atan2(beta.im, beta.re);
  
  const x = Math.sin(theta) * Math.cos(phi);
  const y = Math.sin(theta) * Math.sin(phi);
  const z = Math.cos(theta);
  
  return [x, y, z];
};
