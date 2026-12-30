import React, { useRef, useState } from 'react';
import { decir, correctSound, wrongSound } from './services/sound';
import { Visual } from './Visual';

const list = t => t.split(',').map(x=>x.split(':'));
const topics = {
  animales: list('el león:lion:lion,el perro:dog:dog,el gato:cat:cat,el elefante:elephant:elephant,la vaca:cow:cow,el pez:fish:fish,el mono:monkey:monkey,el pato:duck:duck,el caballo:horse:horse,el cerdo:pig:pig,la oveja:sheep:sheep,el tigre:tiger:tiger,la jirafa:giraffe:giraffe,el oso:bear:bear,el conejo:rabbit:rabbit,la rana:frog:frog,el pingüino:penguin:penguin,el panda:panda:panda,el koala:koala:koala,la cebra:zebra:zebra,el búho:owl:owl,la tortuga:turtle:turtle,el delfín:dolphin:dolphin,la ballena:whale:whale,la mariposa:butterfly:butterfly,el cocodrilo:crocodile:crocodile,la gallina:chicken:chicken,el ratón:mouse:mouse,la serpiente:snake:snake,el pulpo:octopus:octopus'),
  colores: list('rojo:red:#e53935,azul:blue:#1e63d6,amarillo:yellow:#fdd835,verde:green:#2e9e45,naranja:orange:#fb8c00,morado:purple:#8e44ad,rosado:pink:#f48fb1,marrón:brown:#795548,negro:black:#111111,blanco:white:#ffffff,gris:gray:#9e9e9e,celeste:light blue:#81d4fa,turquesa:turquoise:#1abc9c,lila:lilac:#c8a2c8,fucsia:fuchsia:#e91e93,beige:beige:#e8d8b0,dorado:gold:#d4af37,plateado:silver:#c0c0c8,guinda:maroon:#800020,verde limón:lime green:#9be22d,azul marino:navy blue:#14286e,coral:coral:#ff7f66,crema:cream:#fff3c4,violeta:violet:#6f3fd0'),
  frutas: list('la manzana:apple:apple,el plátano:banana:banana,las uvas:grapes:grapes'),
  objetos: list('el auto:car:car,la casa:house:house,el libro:book:book,la estrella:star:star,el globo:balloon:balloon,la cesta:basket:basket,la flor:flower:flower,la luna:moon:moon')
};
const tabs=[['animales','🐾','Animales'],['colores','🎨','Colores'],['frutas','🍎','Frutas'],['objetos','🧺','Objetos']];
function safe(fn){try{const x=fn();if(x?.catch)x.catch(()=>{});}catch{}}
function shuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function newQuiz(topic,prev){
 const all=topics[topic];
 const possible=all.filter(x=>x[1]!==prev?.target[1]);
 const target=shuffle(possible)[0]||all[0];
 const distractors=shuffle(all.filter(x=>x[1]!==target[1])).slice(0,2);
 return {target,options:shuffle([target,...distractors])};
}
function CardArt({item,topic,small=false}) {
 if(topic==='colores')return <span className={'jv-color '+(small?'small':'')} style={{background:item[2]}} />;
 return <Visual name={item[2]} alt="" className={small?'jv-english-small':'jv-english-art'} />;
}

export default function English({onBack,onReward=()=>{}}){
 const [topic,setTopic]=useState('animales');
 const [idx,setIdx]=useState(0);
 const [mode,setMode]=useState('learn');
 const [quiz,setQuiz]=useState(null);
 const [selected,setSelected]=useState('');
 const [correct,setCorrect]=useState(false);
 const [score,setScore]=useState(0);
 const lock=useRef(false),start=useRef(null);
 const all=topics[topic], item=all[idx];
 const speakItem = value=>safe(()=>decir([value[0]+'. En inglés se dice'],[value[1],'en-US']));
 const speakQuiz = value=>safe(()=>decir([value[1],'en-US']));
 const reset=(t=topic)=>{
   const next=newQuiz(t,null);setQuiz(next);setSelected('');setCorrect(false);lock.current=false;return next;
 };
 const move=step=>{const next=(idx+step+all.length)%all.length;setIdx(next);speakItem(all[next]);};
 const changeTopic=t=>{setTopic(t);setIdx(0);if(mode==='quiz'){const next=reset(t);speakQuiz(next.target);}else speakItem(topics[t][0]);};
 const changeMode=m=>{setMode(m);if(m==='quiz'){const next=reset();speakQuiz(next.target);}else speakItem(item);};
 const choose=v=>{
  if(lock.current)return;
  setSelected(v[1]);
  if(v[1]===quiz.target[1]){
   lock.current=true;setCorrect(true);setScore(s=>s+1);onReward();safe(correctSound);safe(()=>decir(['¡Muy bien!'],[v[1],'en-US']));
  }else{safe(wrongSound);}
 };
 const nextQuiz=()=>{const next=newQuiz(topic,quiz);setQuiz(next);setSelected('');setCorrect(false);lock.current=false;speakQuiz(next.target);};
 return <div className="center jv-english" data-topic={topic}>
  <button className="back" type="button" onClick={onBack} aria-label="Volver al menú">←</button>
  <h1>Inglés</h1>
  <div className="jv-english-tabs jm-english-grid" aria-label="Temas y modo de aprendizaje">
    {tabs.map(([id,icon,label])=><button type="button" key={id} className={topic===id?'active':''} aria-pressed={topic===id} onClick={()=>changeTopic(id)}>
      <span className="jm-tab-icon" aria-hidden="true">{icon}</span><span>{label}</span>
    </button>)}
    <button type="button" aria-pressed={mode==='learn'} className={'jm-mode'+(mode==='learn'?' active':'')} onClick={()=>changeMode('learn')}>
      <span className="jm-tab-icon" aria-hidden="true">📖</span><span>Aprende</span>
    </button>
    <button type="button" aria-pressed={mode==='quiz'} className={'jm-mode'+(mode==='quiz'?' active':'')} onClick={()=>changeMode('quiz')}>
      <span className="jm-tab-icon" aria-hidden="true">🎯</span><span>Adivina</span>
    </button>
  </div>
  {mode==='learn'?<>
   <div className="math-card jv-ficha"
     onPointerDown={e=>{start.current=e.clientX;}} onPointerUp={e=>{
       if(start.current===null)return;const delta=e.clientX-start.current;start.current=null;
       if(Math.abs(delta)>50)move(delta<0?1:-1);
     }} onPointerCancel={()=>{start.current=null;}}>
     <button type="button" className="jv-figure" aria-label={'Escuchar '+item[1]} onClick={()=>speakItem(item)}><CardArt item={item} topic={topic}/></button>
     <p className="jv-word">{item[1].toUpperCase()}</p>
     <p className="jv-translation">{item[0]}</p>
     <p className="jv-position">{idx+1} de {all.length}</p>
   </div>
   <div className="jv-english-controls">
     <button type="button" aria-label="Anterior" onClick={()=>move(-1)}>←</button>
     <button type="button" className="listen" aria-label="Escuchar pronunciación" onClick={()=>speakItem(item)}>🔊</button>
     <button type="button" aria-label="Siguiente" onClick={()=>move(1)}>→</button>
   </div>
  </>:quiz&&<div className="math-card jv-quiz">
   <div className="jv-quiz-head"><b>⭐ {score}</b><button className="jx-small" type="button" onClick={()=>speakQuiz(quiz.target)}>🔊 Escuchar</button></div>
   <h2>Encuentra: <strong>{quiz.target[1].toUpperCase()}</strong></h2>
   <div className="jv-quiz-options">
    {quiz.options.map(v=><button type="button" key={v[1]} aria-label={v[0]} aria-pressed={selected===v[1]} disabled={correct}
      className={selected===v[1]?(correct?'right':'wrong'):''} onClick={()=>choose(v)}>
       <span className="jm-option-art"><CardArt item={v} topic={topic} small/></span><span>{v[0]}</span>
    </button>)}
   </div>
   <p className="jx-feedback" aria-live="polite">{correct?'¡Correcto! ⭐':selected?'Inténtalo otra vez.':'Selecciona la imagen.'}</p>
   {correct&&<button type="button" className="btn blue" onClick={nextQuiz}>Siguiente →</button>}
  </div>}
 </div>;
}
