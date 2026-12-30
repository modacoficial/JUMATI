import React, { useEffect, useRef, useState } from 'react';
import { makeRound, shuffle, ANIMAL_ART, BODY_ART } from './RetoBank';
import { RetoProgress, RetoDone } from './RetoUI';
import { decir, clickSound, correctSound, wrongSound, winSound } from './services/sound';
import './styles/jumati-extra.css';
import { Visual } from './Visual';

export const LEVEL_LABELS = [
  'Explorador · 3 a 4 años',
  'Principiante · 5 a 6 años',
  'Aventurero · 7 a 8 años',
  'Experto · 9 a 10 años'
];
export function levelForAge(age) {
  const value = Number(age);
  return !Number.isFinite(value) || value < 3 ? 1 : value <= 4 ? 0 : value <= 6 ? 1 : value <= 8 ? 2 : 3;
}
export const EXTRA_GAMES = [
  {id:'multiply', icon:'✖️', name:'Multiplicar', color:'#B4E7D5'},
  {id:'divide', icon:'➗', name:'Dividir', color:'#FDD9A6'},
  {id:'memory', icon:'🧠', name:'Memoria', color:'#B9D7FF'},
  {id:'words', icon:'🔤', name:'Letras y palabras', color:'#DCEEFF'},
  {id:'animals', icon:'🐘', name:'Animales', color:'#DDF4DF'},
  {id:'body', icon:'🧍', name:'Cuerpo humano', color:'#FFEDCE'}
];

const ADVANCED_MATH = [
  {id:'count', icon:'🍎', name:'Contar'},
  {id:'sum', icon:'➕', name:'Sumas'},
  {id:'sub', icon:'➖', name:'Restas'},
  {id:'seq', icon:'🔢', name:'Series'}
];
const safe = fn => { try { const result=fn(); if(result?.catch) result.catch(()=>{}); } catch {} };
const say = text => safe(()=>decir([String(text)]));
const sound = fn => safe(fn);

function Quiz({type,level,onReward,onComplete,onBack,playerName}) {
 const [deck,setDeck]=useState(()=>makeRound(type,level));
 const [cursor,setCursor]=useState(0),[selected,setSelected]=useState(null);
 const [correct,setCorrect]=useState(false),[finished,setFinished]=useState(false);
 const [touched,setTouched]=useState([]),[attempts,setAttempts]=useState(0);
 const lock=useRef(false),attemptRef=useRef(0),audioRef=useRef(null),touchRef=useRef([]);
 const q=deck[cursor];
 const stopDuck=()=>{if(audioRef.current){audioRef.current.pause();audioRef.current.currentTime=0;}};
 useEffect(()=>()=>{if(audioRef.current)audioRef.current.pause();},[]);
 const speak=(item=q)=>{
   stopDuck();
   if(item.sound==='duck'){
     if(!audioRef.current) audioRef.current=new Audio(import.meta.env.BASE_URL+'audio/jumati-retos/pato.m4a');
     safe(()=>audioRef.current.play());return;
   }
   say(item.help?(item.spoken||item.prompt)+'. '+item.help:item.prompt);
 };
 useEffect(()=>{if(!q.sound)speak(q);},[]);
 const reset=(newDeck=makeRound(type,level))=>{
   stopDuck();lock.current=false;attemptRef.current=0;touchRef.current=[];
   setDeck(newDeck);setCursor(0);setSelected(null);setCorrect(false);setFinished(false);setTouched([]);setAttempts(0);
   speak(newDeck[0]);
 };
 const choose=value=>{
   if(lock.current)return;
   stopDuck();attemptRef.current+=1;setAttempts(attemptRef.current);setSelected(value);
   if(value===q.answer){
     lock.current=true;setCorrect(true);onReward();
     if(cursor+1===deck.length){
       onComplete?.({correct:deck.length,attempts:attemptRef.current});
       setFinished(true);sound(winSound);
       say('¡Muy bien! '+q.answer+'. ¡Felicitaciones'+(playerName?', '+playerName:'')+'! Reto cumplido.');
     }else{sound(correctSound);say('¡Muy bien! '+q.answer);}
   }else{sound(wrongSound);say('Inténtalo otra vez.');}
 };
 const next=()=>{
   if(!lock.current)return;
   if(cursor+1===deck.length)return;
   lock.current=false;touchRef.current=[];setTouched([]);setCursor(cursor+1);setSelected(null);setCorrect(false);
   sound(clickSound);speak(deck[cursor+1]);
 };
 const tap=i=>{
   if(lock.current||touchRef.current.includes(i))return;
   touchRef.current=[...touchRef.current,i];setTouched(touchRef.current);
   sound(clickSound);say(touchRef.current.length);
 };
 if(finished)return <RetoDone playerName={playerName} summary={'Completaste '+deck.length+' preguntas. Última respuesta: '+q.answer+'.'} finalArt={q.sound?q.art:undefined} attempts={attempts} correct={deck.length} onReplay={()=>reset()} onBack={onBack}/>;
 return <>
   <div className="jx-toolbar">
     <button type="button" className="jx-small" onClick={()=>speak()}>{q.sound?'🔊 Escuchar sonido':'🔊 Escuchar'}</button>
     <strong>⭐ {cursor+(correct?1:0)}</strong>
   </div>
   <div className="jx-card jr-question-card">
     <h2 className="jx-question">{q.prompt}</h2>
     {q.help&&<p className="jr-help">{q.help}</p>}
     {q.art&&(!q.sound||correct)&&<div className="jx-visual" aria-hidden="true"><Visual name={q.art}/></div>}
     {q.sound&&!correct&&<button type="button" className="jr-sound-picture" onClick={()=>speak()} aria-label="Reproducir sonido del animal">🔊</button>}
     {q.objects&&<div className="jr-object-scene">
       {q.objects.touch?<div className="jr-objects">
         {Array.from({length:q.objects.a},(_,i)=><button type="button" key={i} aria-label={'Objeto '+(i+1)} className={touched.includes(i)?'jr-touched':''} aria-pressed={touched.includes(i)} disabled={correct||touched.includes(i)} onClick={()=>tap(i)}><Visual name={q.objects.art}/>{touched.includes(i)&&<small>✓</small>}</button>)}
       </div>:<div className="jr-object-equation">
         <div className="jr-object-group">{Array.from({length:q.objects.a},(_,i)=><span className={q.objects.subtract&&i>=q.objects.a-q.objects.b?'jr-crossed':''} key={i}><Visual name={q.objects.art}/></span>)}</div>
         <b>{q.objects.subtract?'−':'+'}</b>
         <div className="jr-object-group">{Array.from({length:q.objects.b},(_,i)=><span key={i}><Visual name={q.objects.art}/></span>)}</div>
       </div>}
     </div>}
     {q.board&&<div className={'jm-number-board'+(type==='count'?' jm-place-values':'')} aria-label="Números de la actividad">{q.board.map((v,i)=><span key={i} className={v==='?'?'jm-blank':''}>{v}</span>)}</div>}
     {q.groups&&(q.groups.reveal?
       <div className="jx-groups" aria-label="Grupos de manzanas">{Array.from({length:q.groups.a},(_,i)=><div className="jx-group" key={i}>{Array.from({length:q.groups.b},(_,j)=><span key={j}><Visual symbol="🍎"/></span>)}</div>)}</div>:
       <><div className="jx-apples" aria-label={q.groups.total+' manzanas'}>{Array.from({length:q.groups.total},(_,i)=><span key={i}><Visual symbol="🍎"/></span>)}</div>
       <div className="jx-groups" aria-label={q.groups.a+' cestas'}>{Array.from({length:q.groups.a},(_,i)=><div className="jx-group basket" key={i}><Visual symbol="🧺"/></div>)}</div></>)}
     <div className="jx-options">{q.options.map(value=>{const artMap=type==='animals'?ANIMAL_ART:type==='body'?BODY_ART:null;const art=artMap&&q.options.every(x=>artMap[x])?artMap[value]:null;return <button key={value} type="button" aria-pressed={selected===value} disabled={correct} className={selected===value?(correct?'jx-option jx-right':'jx-option jx-wrong'):'jx-option'} onClick={()=>choose(value)}>{art&&<span className="jr-answer-art"><Visual name={art}/></span>}{value}{selected===value&&<span aria-hidden="true">{correct?' ✓':' ✗'}</span>}</button>;})}</div>
     <p className={'jx-feedback '+(correct?'positive':'')} aria-live="polite">{correct?'¡Muy bien! Ganaste una estrella ⭐':selected!==null?'Inténtalo otra vez.':'Selecciona una respuesta.'}</p>
     {correct&&<button className="btn blue" type="button" onClick={next}>Siguiente ➜</button>}
   </div>
   <RetoProgress current={cursor+1} done={cursor+(correct?1:0)} total={deck.length}/>
 </>;
}

const faces=['🍎','🐶','🐱','🦋','⭐','🐠','🐘','🍇','🦒','🐸','🚗','🌸'];
const faceNames=['Manzana','Perro','Gato','Mariposa','Estrella','Pez','Elefante','Uvas','Jirafa','Rana','Auto','Flor'];
function memoryDeck(pairCount) {
 const chosen=shuffle(faces.map((face,i)=>({face,label:faceNames[i]}))).slice(0,pairCount);
 return shuffle(chosen.flatMap((v,i)=>[{...v,id:2*i},{...v,id:2*i+1}]));
}
function Memory({level,onReward,onComplete,onBack,playerName}) {
  const pairs=[3,4,6,8][level];
  const [deck,setDeck]=useState(()=>memoryDeck(pairs));
  const [open,setOpen]=useState([]);
  const [matched,setMatched]=useState([]);
  const [moves,setMoves]=useState(0);
  const [earned,setEarned]=useState(0);
  const [feedback,setFeedback]=useState('Voltea dos tarjetas iguales.');
  const timeout=useRef(null);
  const locked=useRef(false);
  const openRef=useRef([]);
  const matchedRef=useRef([]);
  useEffect(()=>()=>clearTimeout(timeout.current),[]);
  const reset=()=>{
    clearTimeout(timeout.current);locked.current=false;openRef.current=[];matchedRef.current=[];
    setDeck(memoryDeck(pairs));setOpen([]);setMatched([]);setMoves(0);setEarned(0);
    setFeedback('Voltea dos tarjetas iguales.');
    sound(clickSound);
  };
  const flip=index=>{
    if(locked.current||openRef.current.includes(index)||matchedRef.current.includes(index))return;
    sound(clickSound);
    const flipped=[...openRef.current,index];
    openRef.current=flipped;setOpen(flipped);
    if(flipped.length===1){setFeedback('Busca su pareja.');return;}
    locked.current=true;setMoves(n=>n+1);
    if(deck[flipped[0]].face===deck[flipped[1]].face){
      const found=[...matchedRef.current,...flipped];matchedRef.current=found;setMatched(found);
      openRef.current=[];setOpen([]);locked.current=false;
      if(found.length===deck.length){
        locked.current=true;setFeedback('¡Completaste todas las parejas! ⭐');
        setEarned(n=>n+1);sound(winSound);onReward();onComplete?.({correct:pairs,attempts:moves+1});say('¡Felicitaciones'+(playerName?', '+playerName:'')+'! Reto cumplido. Encontraste todas las parejas.');
      }else{setFeedback('¡Pareja encontrada!');sound(correctSound);}
    }else{
      setFeedback('No son iguales. Prueba otra vez.');sound(wrongSound);
      timeout.current=setTimeout(()=>{openRef.current=[];setOpen([]);locked.current=false;setFeedback('Busca otra pareja.');},1100);
    }
  };
  const done=matched.length===deck.length;
  if(done)return <RetoDone playerName={playerName} summary={'Encontraste las '+pairs+' parejas.'} attempts={moves} correct={pairs} onReplay={reset} onBack={onBack}/>;
  return (
    <>
      <div className="jx-toolbar">
        <button type="button" className="jx-small" onClick={()=>say('Voltea dos tarjetas. Busca las parejas iguales.')}>🔊 Escuchar</button>
        <strong>⭐ {earned}</strong>
      </div>
      <div className="jx-card">
        <h2>Encuentra las parejas</h2>
        <div className="jx-memory-stats"><b>{matched.length/2}/{pairs} parejas</b><b>{moves} intentos</b></div>
        <div className={'jx-memory jx-memory-'+pairs}>
          {deck.map((card,i)=>{
            const found=matched.includes(i), revealed=found||open.includes(i);
            return <button type="button" key={card.id} className={'jx-memory-card '+(found?'jx-match':revealed?'jx-revealed':'')}
              aria-label={'Tarjeta '+(i+1)+(revealed?': '+card.label:' sin descubrir')}
              aria-pressed={revealed} disabled={found||done||open.length===2} onClick={()=>flip(i)}>
              {revealed?<Visual symbol={card.face} />:'?'}{found && <small>✓</small>}
            </button>;
          })}
        </div>
        <p className={'jx-feedback '+(done?'positive':'')} aria-live="polite">{feedback}</p>
        <button type="button" className="btn blue" onClick={reset}>{done?'Jugar otra vez ➜':'Reiniciar'}</button>
      </div>
      <RetoProgress done={matched.length/2} total={pairs} label="Parejas encontradas"/>
    </>
  );
}

export function ExtraProgress({counts={},rounds={}}) {
 const modules=[...ADVANCED_MATH,...EXTRA_GAMES,{id:'english',icon:'🦜',name:'Inglés · Adivina'},{id:'englishLearn',icon:'📖',name:'Inglés · Aprende'}];
 return <div className="progress-card jx-progress jr-learning">
   <h2>Seguimiento de aprendizaje</h2>
   {modules.map(m=>{
     const r=rounds?.[m.id]||{}, n=Number(counts?.[m.id]||0);
     const attempts=Number(r.attempts)||0, correct=Number(r.correct)||0;
     return <div className="jr-learning-row" key={m.id}>
       <div><span>{m.icon} {m.name}</span><b>{Number(r.completed)||0} retos</b></div>
       <small>{m.id==='englishLearn'?correct+' palabras vistas en retos completados':n+(m.id==='memory'?' partidas':' aciertos')+(attempts?' · '+Math.min(100,Math.round(100*correct/attempts))+'% de acierto en retos completos':'')}</small>
     </div>;
   })}
 </div>;
}

export default function ExtraGames({type,level=1,onBack,onReward=()=>{},onComplete,playerName}) {
 const m=[...EXTRA_GAMES,...ADVANCED_MATH].find(x=>x.id===type);
 const validLevel=Math.min(3,Math.max(0,Number(level)||0));
 if(!m)return <div className="center"><button className="btn blue" type="button" onClick={onBack}>Volver al menú</button></div>;
 return <div className="center jx-page" data-game={type}>
   <button className="back" type="button" aria-label="Volver al menú" onClick={onBack}>←</button>
   <h1 className="jx-title">{m.icon} {m.name}</h1>
   <p className="jx-level-caption">{LEVEL_LABELS[validLevel]}</p>
   {type==='memory'?<Memory key={type+'-'+validLevel} level={validLevel} onReward={onReward} onComplete={onComplete} playerName={playerName} onBack={onBack}/>:<Quiz key={type+'-'+validLevel} type={type} level={validLevel} onReward={onReward} onComplete={onComplete} playerName={playerName} onBack={onBack}/>}
 </div>;
}
