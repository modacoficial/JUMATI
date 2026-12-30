import React from 'react';
import { Visual } from './Visual';

export function RetoProgress({done=0,total=1,label='Resueltas',current}){
 const value=Math.min(total,Math.max(0,done));
 return <div className="jr-progress" aria-live="polite">
   {current!=null&&<span className="jr-current">Pregunta {Math.min(current,total)} de {total}</span>}
   <div className="jr-progress-line"><strong>{label}</strong><b>{value} / {total}</b></div>
   <progress value={value} max={total} aria-label={label}/>
 </div>;
}
export function RetoDone({playerName,onReplay,onBack,summary,attempts,correct,finalArt}){
 return <div className="jx-card jr-done" role="status">
   <div className="jr-trophy" aria-hidden="true">🏆</div>
   <h2>¡Felicitaciones{playerName?', '+playerName:''}!</h2>
   <strong>¡Reto cumplido!</strong>
   <p>{summary}</p>
   {finalArt&&<div className="jr-final-art"><Visual name={finalArt}/></div>}
   {typeof attempts==='number'&&attempts>0&&typeof correct==='number'&&<p className="jr-result">Aciertos: {correct} · Intentos: {attempts}</p>}
   <div className="jr-end-actions">
     <button type="button" className="btn blue" onClick={onReplay}>Jugar otra vez</button>
     <button type="button" className="btn" onClick={onBack}>Volver al menú</button>
   </div>
 </div>;
}
