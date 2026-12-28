import React, { useState } from 'react';
import { decir, wrongSound } from './services/sound';
import { Visual } from './Visual';

const N = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece'];

export default function Reto({ math, tipo, onBack, onRepeat, onNext, onCorrect }) {
  const { a, b, item } = math;
  const [tocados, setTocados] = useState([]);
  const [ok, setOk] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const total = tipo === 'sum' ? a + b : tipo === 'sub' ? a - b : tipo === 'count' ? a : a + 3 * b;
  const cosas = n => n === 1 ? `${item.gender === 'f' ? 'una' : 'un'} ${item.one}` : `${N[n]} ${item.many}`;
  const frase = {
    sum: `${cosas(a)} más ${cosas(b)} son ${cosas(total)}`,
    sub: `${cosas(a)} menos ${cosas(b)}: ${total === 1 ? 'queda' : 'quedan'} ${cosas(total)}`,
    count: `${total === 1 ? 'Es' : 'Son'} ${cosas(total)}`,
    seq: `El número que sigue es el ${N[total]}`
  }[tipo];

  const responder = n => {
    if (ok) return;
    setSelectedAnswer(n);
    if (n === total) {
      setOk(true); onCorrect();
      decir([`¡Muy bien! ${frase}.`]);
    } else {
      wrongSound(); setTocados([]);
      decir([`Ese es el ${N[n]}. ${tipo === 'seq' ? 'Miremos otra vez.' : 'Vamos a contarlos juntos.'}`]);
    }
  };

  const grupo = (desde, cuantos) => (
    <div className="fila">
      {Array.from({ length: cuantos }, (_, k) => desde + k).map(i => (
        <button type="button" key={i} aria-label={item.one+" "+(i+1)} aria-pressed={tocados.includes(i)}
          className={ok && tipo === 'sub' && i >= total ? 'fuera' : tocados.includes(i) ? 'tocado' : ''}
          onClick={() => {
            if (tocados.includes(i)) return;
            setTocados([...tocados, i]);
            decir([N[tocados.length + 1]]);
          }}><Visual symbol={item.icon} alt="" /></button>
      ))}
    </div>
  );

  const inicio = Math.max(0, total - ((a + b) % 3));
  return (
    <div className="center">
      <button type="button" className="back" onClick={onBack}>←</button>
      <button type="button" className="btn jugar" onClick={onRepeat}>🔊</button>
      <div className="math-card">
        {tipo === 'sum' && <div className={`grupos ${ok ? 'juntos' : ''}`}>{grupo(0, a)}{!ok && <b className="grande">+</b>}{grupo(a, b)}</div>}
        {tipo === 'sub' && <>{grupo(0, a)}<p className="grande">− {b}</p></>}
        {tipo === 'count' && grupo(0, a)}
        {tipo === 'seq' && (
          <div className="fila">
            {[a, a + b, a + 2 * b].map((n, k) => <b key={n} className="grande luz" style={{ animationDelay: `${1 + k}s` }}>{n},</b>)}
            <b className="grande">{ok ? total : '?'}</b>
          </div>
        )}
        {ok && <p className="grande">⭐ {total}</p>}
        {(
          <div className="opciones">
            {[0, 1, 2].map(k => <button type="button" key={k}
  disabled={ok}
  aria-pressed={selectedAnswer === inicio+k}
  className={selectedAnswer === inicio+k
    ? (ok ? 'respuesta-correcta' : 'respuesta-incorrecta') : ''}
  onClick={() => responder(inicio+k)}>
  {inicio+k}
</button>)}
          </div>
        )}
        {ok && <button type="button" className="btn blue" onClick={onNext}>Siguiente ➜</button>}
      </div>
    </div>
  );
}
