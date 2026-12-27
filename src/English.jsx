import React, { useRef, useState } from 'react';
import { decir } from './services/sound';

const lista = t => t.split(',').map(x => x.split(':'));
const temas = {
  animales: lista('el león:lion:lion,el perro:dog:dog,el gato:cat:cat,el elefante:elephant:elephant,la vaca:cow:cow,el pez:fish:tropical_fish,el mono:monkey:monkey,el pato:duck:duck,el caballo:horse:horse,el cerdo:pig:pig,la oveja:sheep:ewe,el tigre:tiger:tiger,la jirafa:giraffe:giraffe,el oso:bear:bear,el conejo:rabbit:rabbit,la rana:frog:frog,el pingüino:penguin:penguin,el panda:panda:panda,el koala:koala:koala,la cebra:zebra:zebra,el búho:owl:owl,la tortuga:turtle:turtle,el delfín:dolphin:dolphin,la ballena:whale:whale,la mariposa:butterfly:butterfly,el cocodrilo:crocodile:crocodile,la gallina:chicken:chicken,el ratón:mouse:mouse,la serpiente:snake:snake,el pulpo:octopus:octopus'),
  colores: lista('rojo:red:#e53935,azul:blue:#1e63d6,amarillo:yellow:#fdd835,verde:green:#2e9e45,naranja:orange:#fb8c00,morado:purple:#8e44ad,rosado:pink:#f48fb1,marrón:brown:#795548,negro:black:#111111,blanco:white:#ffffff,gris:gray:#9e9e9e,celeste:light blue:#81d4fa,turquesa:turquoise:#1abc9c,lila:lilac:#c8a2c8,fucsia:fuchsia:#e91e93,beige:beige:#e8d8b0,dorado:gold:#d4af37,plateado:silver:#c0c0c8,guinda:maroon:#800020,verde limón:lime green:#9be22d,azul marino:navy blue:#14286e,coral:coral:#ff7f66,crema:cream:#fff3c4,violeta:violet:#6f3fd0')
};

export default function English({ onBack }) {
  const [tema, setTema] = useState('animales');
  const [n, setN] = useState(0);
  const inicio = useRef(null);
  const todos = temas[tema];
  const [es, en, dibujo] = todos[n];

  const hablar = (i = n, t = tema) => {
    const [e, w] = temas[t][i];
    decir([t === 'colores' ? `Este es el color ${e}. En inglés se dice` : `Este es ${e}. En inglés se dice`], [w, 'en-US']);
  };
  const mover = paso => {
    const i = (n + paso + todos.length) % todos.length;
    setN(i);
    hablar(i);
  };

  return (
    <div className="center">
      <button type="button" className="back" onClick={onBack}>←</button>
      <div className="temas">
        {[['animales', '🦁'], ['colores', '🎨']].map(([t, icono]) => (
          <button type="button" key={t} aria-label={t} className={t === tema ? 'on' : ''}
            onClick={() => { setTema(t); setN(0); hablar(0, t); }}>{icono}</button>
        ))}
      </div>
      <div className="math-card ficha"
        onPointerDown={e => { inicio.current = e.clientX; }}
        onPointerUp={e => {
          if (inicio.current === null) return;
          const dx = e.clientX - inicio.current;
          inicio.current = null;
          if (Math.abs(dx) > 50) mover(dx < 0 ? 1 : -1);
          else if (e.target.closest('.figura')) hablar();
        }}>
        <button type="button" className="figura" aria-label={es} onClick={e => { if (e.detail === 0) hablar(); }}>
          {tema === 'colores'
            ? <span style={{ background: dibujo }} />
            : <img src={`${import.meta.env.BASE_URL}imagenes/animales/${dibujo}.png`} alt="" draggable="false" />}
        </button>
        <p className="grande">{en.toUpperCase()}</p>
        <p>{n + 1} de {todos.length}</p>
      </div>
      <div className="opciones">
        <button type="button" aria-label="Anterior" onClick={() => mover(-1)}>⬅</button>
        <button type="button" aria-label="Repetir" onClick={() => hablar()}>🔊</button>
        <button type="button" aria-label="Siguiente" onClick={() => mover(1)}>➜</button>
      </div>
    </div>
  );
}
