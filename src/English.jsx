import React, { useRef, useState } from 'react';
import { decir, correctSound, wrongSound, winSound } from './services/sound';
import { Visual } from './Visual';
import { RetoProgress, RetoDone } from './RetoUI';

const list = t => t.split(',').map(x=>x.split(':'));
const topics = {
  animales: list('el león:lion:lion,el perro:dog:dog,el gato:cat:cat,el elefante:elephant:elephant,la vaca:cow:cow,el pez:fish:fish,el mono:monkey:monkey,el pato:duck:duck,el caballo:horse:horse,el cerdo:pig:pig,la oveja:sheep:sheep,el tigre:tiger:tiger,la jirafa:giraffe:giraffe,el oso:bear:bear,el conejo:rabbit:rabbit,la rana:frog:frog,el pingüino:penguin:penguin,el panda:panda:panda,el koala:koala:koala,la cebra:zebra:zebra,el búho:owl:owl,la tortuga:turtle:turtle,el delfín:dolphin:dolphin,la ballena:whale:whale,la mariposa:butterfly:butterfly,el cocodrilo:crocodile:crocodile,la gallina:chicken:chicken,el ratón:mouse:mouse,la serpiente:snake:snake,el pulpo:octopus:octopus'),
  colores: list('rojo:red:#e53935,azul:blue:#1e63d6,amarillo:yellow:#fdd835,verde:green:#2e9e45,naranja:orange:#fb8c00,morado:purple:#8e44ad,rosado:pink:#f48fb1,marrón:brown:#795548,negro:black:#111111,blanco:white:#ffffff,gris:gray:#9e9e9e,celeste:light blue:#81d4fa,turquesa:turquoise:#1abc9c,lila:lilac:#c8a2c8,fucsia:fuchsia:#e91e93,beige:beige:#e8d8b0,dorado:gold:#d4af37,plateado:silver:#c0c0c8,guinda:maroon:#800020,verde limón:lime green:#9be22d,azul marino:navy blue:#14286e,coral:coral:#ff7f66,crema:cream:#fff3c4,violeta:violet:#6f3fd0'),
  frutas: list('la manzana:apple:apple,el plátano:banana:banana,las uvas:grapes:grapes,la pera:pear:pear,la naranja:orange:orange,la fresa:strawberry:strawberry,la piña:pineapple:pineapple,el mango:mango:mango,la sandía:watermelon:watermelon,el limón:lemon:lemon,el durazno:peach:peach'),
  objetos: list('el auto:car:car,la casa:house:house,el libro:book:book,la estrella:star:star,el globo:balloon:balloon,la cesta:basket:basket,la flor:flower:flower,la luna:moon:moon,el zapato:shoe:shoe,el cepillo de dientes:toothbrush:toothbrush,los lentes:glasses:glasses,la silla:chair:chair,la mesa:table:table,el paraguas:umbrella:umbrella,las tijeras:scissors:scissors,la mochila:backpack:backpack')
};
const tabs=[['animales','🐾','Animales'],['colores','🎨','Colores'],['frutas','🍎','Frutas'],['objetos','🧺','Objetos']];
function safe(fn){try{const x=fn();if(x?.catch)x.catch(()=>{});}catch{}}
function shuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function CardArt({item,topic,small=false}) {
 if(topic==='colores')return <span className={'jv-color '+(small?'small':'')} style={{background:item[2]}} />;
 return <Visual name={item[2]} alt="" className={small?'jv-english-small':'jv-english-art'} />;
}

const quizDeck=t=>shuffle(topics[t]).map(target=>({target,options:shuffle([target,...shuffle(topics[t].filter(x=>x[1]!==target[1])).slice(0,2)])}));
export default function English({onBack,onReward=()=>{},onComplete,playerName}){
 const [topic,setTopic]=useState('animales'),[idx,setIdx]=useState(0),[mode,setMode]=useState('learn');
 const [deck,setDeck]=useState(()=>quizDeck('animales')),[selected,setSelected]=useState(''),[correct,setCorrect]=useState(false);
 const [finished,setFinished]=useState(false),[seen,setSeen]=useState(1),[attempts,setAttempts]=useState(0);
 const lock=useRef(false),completeLock=useRef(false),attemptRef=useRef(0),start=useRef(null);
 const all=topics[topic],item=all[idx],quiz=deck[idx];
 const speakItem=value=>safe(()=>decir([value[0]+'. En inglés se dice'],[value[1],'en-US']));
 const speakQuiz=value=>safe(()=>decir([value[1],'en-US']));
 const celebrate=()=>{safe(winSound);safe(()=>decir(['¡Felicitaciones'+(playerName?', '+playerName:'')+'! Reto cumplido.']));};
 const reset=(t=topic,m=mode)=>{
   setTopic(t);setMode(m);setIdx(0);setSeen(1);setSelected('');setCorrect(false);setFinished(false);setAttempts(0);
   lock.current=false;completeLock.current=false;attemptRef.current=0;start.current=null;
   const next=quizDeck(t);setDeck(next);
   if(m==='quiz')speakQuiz(next[0].target);else speakItem(topics[t][0]);
 };
 const move=step=>{
   const next=idx+step;if(next<0||next>=all.length||finished)return;
   setIdx(next);setSeen(s=>Math.max(s,next+1));speakItem(all[next]);
 };
 const finishLearn=()=>{
   if(completeLock.current||idx!==all.length-1||seen!==all.length)return;
   completeLock.current=true;
   onComplete?.('englishLearn',{correct:all.length,attempts:0});
   setFinished(true);celebrate();
 };
 const choose=v=>{
   if(lock.current)return;
   attemptRef.current+=1;setAttempts(attemptRef.current);setSelected(v[1]);
   if(v[1]===quiz.target[1]){
     lock.current=true;setCorrect(true);onReward();
     if(idx+1===deck.length&&!completeLock.current){
       completeLock.current=true;onComplete?.('english',{correct:deck.length,attempts:attemptRef.current});
       setFinished(true);safe(winSound);safe(()=>decir(['¡Muy bien!'],[v[1],'en-US'],['¡Felicitaciones'+(playerName?', '+playerName:'')+'! Reto cumplido.']));
     }else{safe(correctSound);safe(()=>decir(['¡Muy bien!'],[v[1],'en-US']));}
   }else{safe(wrongSound);}
 };
 const nextQuiz=()=>{
   if(!lock.current)return;
   if(idx+1===deck.length)return;
   const next=idx+1;setIdx(next);setSelected('');setCorrect(false);lock.current=false;speakQuiz(deck[next].target);
 };
 return <div className="center jv-english" data-topic={topic}>
  <button className="back" type="button" onClick={onBack} aria-label="Volver al menú">←</button>
  <h1>Inglés</h1>
  <div className="jv-english-tabs jm-english-grid" aria-label="Temas y modo de aprendizaje">
    {tabs.map(([id,icon,label])=><button type="button" key={id} className={topic===id?'active':''} aria-pressed={topic===id} onClick={()=>{if(topic!==id)reset(id,mode);}}><span className="jm-tab-icon" aria-hidden="true">{icon}</span><span>{label}</span></button>)}
    <button type="button" aria-pressed={mode==='learn'} className={'jm-mode'+(mode==='learn'?' active':'')} onClick={()=>{if(mode!=='learn')reset(topic,'learn');else if(!finished)speakItem(item);}}><span className="jm-tab-icon" aria-hidden="true">📖</span><span>Aprende</span></button>
    <button type="button" aria-pressed={mode==='quiz'} className={'jm-mode'+(mode==='quiz'?' active':'')} onClick={()=>{if(mode!=='quiz')reset(topic,'quiz');else if(!finished)speakQuiz(quiz.target);}}><span className="jm-tab-icon" aria-hidden="true">🎯</span><span>Adivina</span></button>
  </div>
  {finished?<RetoDone playerName={playerName} onReplay={()=>reset()} onBack={onBack}
    summary={mode==='learn'?'Aprendiste '+all.length+' palabras.':'Completaste '+deck.length+' preguntas. Última palabra: '+quiz.target[1]+' · '+quiz.target[0]+'.'}
    attempts={mode==='quiz'?attempts:undefined} correct={deck.length}/>:
   mode==='learn'?<>
    <p className="jr-english-status">Escucha y aprende cómo se dice cada palabra en inglés.</p>
    <div className="math-card jv-ficha" onPointerDown={e=>{start.current=e.clientX;}} onPointerUp={e=>{if(start.current===null)return;const delta=e.clientX-start.current;start.current=null;if(Math.abs(delta)>50)move(delta<0?1:-1);}} onPointerCancel={()=>{start.current=null;}}>
      <button type="button" className="jv-figure" aria-label={'Escuchar '+item[1]} onClick={()=>speakItem(item)}><CardArt item={item} topic={topic}/></button>
      <p className="jv-word">{item[1].toUpperCase()}</p>
      <p className="jv-translation">{item[0]}</p>
      <p className="jv-position">{idx+1} de {all.length}</p>
    </div>
    <div className="jv-english-controls">
      <button type="button" aria-label="Anterior" disabled={idx===0} onClick={()=>move(-1)}>←</button>
      <button type="button" className="listen" aria-label="Escuchar pronunciación" onClick={()=>speakItem(item)}>🔊</button>
      <button type="button" aria-label="Siguiente" disabled={idx===all.length-1} onClick={()=>move(1)}>→</button>
    </div>
    {idx===all.length-1&&<button type="button" className="btn blue jr-learn-end" onClick={finishLearn}>Finalizar aprendizaje</button>}
    <RetoProgress done={seen} total={all.length} label="Palabras vistas"/>
   </>:<><div className="math-card jv-quiz">
     <div className="jv-quiz-head"><b>⭐ {idx+(correct?1:0)}</b><button className="jx-small" type="button" onClick={()=>speakQuiz(quiz.target)}>🔊 Escuchar</button></div>
     <h2>Escucha y elige la imagen</h2>
     <div className="jv-quiz-options">
       {quiz.options.map(v=><button type="button" key={v[1]} aria-label={v[0]} aria-pressed={selected===v[1]} disabled={correct}
         className={selected===v[1]?(correct?'right':'wrong'):''} onClick={()=>choose(v)}>
         <span className="jm-option-art"><CardArt item={v} topic={topic} small/></span><span>{v[0]}</span>
       </button>)}
     </div>
     {correct&&<p className="jr-english-answer">{quiz.target[1].toUpperCase()} · {quiz.target[0]}</p>}
     <p className="jx-feedback" aria-live="polite">{correct?'¡Correcto! ⭐':selected?'Inténtalo otra vez.':'Selecciona la imagen que escuchaste.'}</p>
     {correct&&<button type="button" className="btn blue" onClick={nextQuiz}>Siguiente →</button>}
   </div><RetoProgress current={idx+1} done={idx+(correct?1:0)} total={deck.length}/></>}
 </div>;
}
