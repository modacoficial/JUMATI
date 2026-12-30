import React from 'react';

// Instrucciones escritas equivalentes a las locuciones actuales.
// El audio original se conserva intacto.
const guides = {
  count: ['Cuenta los dibujos', 'Toca los objetos y selecciona cuántos hay en total.'],
  sum: ['Vamos a sumar', 'Junta las dos cantidades y selecciona el resultado.'],
  sub: ['Vamos a restar', 'Quita la segunda cantidad de la primera y selecciona lo que queda.'],
  seq: ['Completa la serie', 'Observa el patrón de los números y elige el que sigue.']
};
export default function MathGuide({ type, math, children }) {
  const [title, instruction] = guides[type] || ['Resuelve el reto', 'Observa y selecciona la respuesta correcta.'];
  const hasNumbers = math?.a != null && math?.b != null &&
    Number.isFinite(Number(math.a)) && Number.isFinite(Number(math.b));
  const equation = hasNumbers && (type === 'sum' || type === 'sub')
    ? String(math.a) + (type === 'sum' ? ' + ' : ' − ') + String(math.b) + ' = ?' : '';
  return <div className="jm-math-layout">
    <div className="jm-math-guide">
      <h2>{title}</h2>
      <p>{instruction}</p>
      {equation && <strong className="jm-equation" aria-label={'Operación: '+equation}>{equation}</strong>}
    </div>
    {children}
  </div>;
}
