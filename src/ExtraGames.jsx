import React, { useEffect, useRef, useState } from 'react';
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
const shuffle = list => {
  const a = [...list];
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
};
const rand = (min,max)=>min+Math.floor(Math.random()*(max-min+1));
const Q = (prompt, visual, answer, ...wrong) => ({prompt,visual,answer,options:[answer,...wrong]});
const safe = fn => { try { const result=fn(); if(result?.catch) result.catch(()=>{}); } catch {} };
const say = text => safe(()=>decir([String(text)]));
const sound = fn => safe(fn);

const banks = {
 words: [
  [
   Q('¿Con qué vocal empieza abeja?','🐝','A','E','I'),
   Q('¿Con qué vocal empieza elefante?','🐘','E','A','O'),
   Q('¿Con qué vocal empieza oso?','🐻','O','U','A'),
   Q('¿Con qué vocal empieza uva?','🍇','U','I','E'),
   Q('¿Con qué vocal empieza iguana?','🦎','I','O','U'),
   Q('Encuentra la letra M.','🔤','M','N','S')
  ],
  [
   Q('Completa la palabra: C _ SA','🏠','A','E','O'),
   Q('Completa la palabra: G _ TO','🐱','A','I','U'),
   Q('¿Qué sílaba empieza la palabra mano?','✋','MA','PA','ME'),
   Q('¿Qué palabra corresponde al dibujo?','🍎','MANZANA','PERA','UVA'),
   Q('¿Qué palabra corresponde al dibujo?','🐶','PERRO','GATO','PATO'),
   Q('Completa: PA _ O','🦆','T','M','L'),
   Q('¿Con qué letra empieza luna?','🌙','L','M','S')
  ],
  [
   Q('¿Cuál es la palabra bien escrita?','🌧️','Lluvia','Yuvia','Lluviaa'),
   Q('Ordena las sílabas: SA - CA','🏠','CASA','SACA','CAMA'),
   Q('¿Cuántas sílabas tiene mariposa?','🦋','4','2','3'),
   Q('¿Cuál es el contrario de alto?','📏','Bajo','Grande','Ancho'),
   Q('¿Qué palabra rima con gato?','🐱','Pato','Mesa','Sol'),
   Q('¿Cuál es el plural de árbol?','🌳','Árboles','Árbols','Árbol'),
   Q('Completa: El perro ___ en el parque.','🐕','corre','rojo','mesa')
  ],
  [
   Q('¿Cuál es un sinónimo de feliz?','😊','Alegre','Triste','Rápido','Lento'),
   Q('¿Cuál es el verbo? Ana lee un cuento.','📖','lee','Ana','cuento','un'),
   Q('¿Cuál es un adjetivo?','🔤','Grande','Saltar','Perro','Hoy'),
   Q('¿Cuál es la palabra correctamente escrita?','✏️','Zapato','Sapato','Zappato','Zapatho'),
   Q('¿Qué palabra lleva tilde correctamente?','📚','Árbol','Arból','Arbol','Árból'),
   Q('¿En qué oración hay una pregunta?','❓','¿Dónde estás?','Hola, Ana.','¡Qué bien!','Es de día.'),
   Q('¿Cuál es el antónimo de generoso?','🎁','Egoísta','Amable','Alegre','Sincero')
  ]
 ],
 animals: [
  [
   Q('¿Qué animal ves?','🐶','Perro','Gato','Vaca'),
   Q('¿Qué animal ves?','🐘','Elefante','Conejo','Pato'),
   Q('¿Qué animal ves?','🐱','Gato','Perro','León'),
   Q('¿Cuál animal hace miau?','🔊','Gato','Pato','Vaca'),
   Q('¿Cuál animal hace mu?','🔊','Vaca','Perro','Gato'),
   Q('¿Qué animal ves?','🐠','Pez','Mariposa','Caballo')
  ],
  [
   Q('¿Qué animal vive en el agua?','🌊','Pez','Gato','Gallina'),
   Q('¿Qué animal tiene una trompa?','🐘','Elefante','Jirafa','Mono'),
   Q('¿Qué animal tiene un cuello muy largo?','🌳','Jirafa','Tortuga','Oso'),
   Q('¿Qué animal hace cuac?','🔊','Pato','Perro','Vaca'),
   Q('¿Qué animal tiene alas y puede volar?','🪽','Mariposa','Pez','Conejo'),
   Q('¿Qué animal nos da leche?','🥛','Vaca','Gallina','Pato')
  ],
  [
   Q('¿Qué come principalmente el conejo?','🐇','Plantas','Peces','Carne'),
   Q('¿Dónde vive un delfín?','🐬','En el mar','En el desierto','En un árbol'),
   Q('¿Cuál de estos animales es un mamífero?','🐾','Delfín','Tortuga','Mariposa'),
   Q('¿Qué animal tiene plumas?','🪶','Loro','León','Pez'),
   Q('¿Qué animal es un reptil?','🐾','Cocodrilo','Oso','Gato'),
   Q('¿Qué animal pone huevos?','🥚','Gallina','Perro','Vaca'),
   Q('¿Qué animal se alimenta de otros animales?','🐾','León','Vaca','Conejo')
  ],
  [
   Q('¿Cómo se llama un animal que come plantas y animales?','🐾','Omnívoro','Herbívoro','Carnívoro','Anfibio'),
   Q('¿Cuál de estos animales es un anfibio?','🐾','Rana','Águila','Tiburón','Elefante'),
   Q('¿Qué proceso transforma una oruga en mariposa?','🦋','Metamorfosis','Fotosíntesis','Migración','Hibernación'),
   Q('¿Qué animales respiran por branquias?','🌊','Muchos peces','Todos los mamíferos','Las aves','Los insectos'),
   Q('¿Qué es un hábitat?','🌍','El lugar donde vive un organismo','El color de un animal','Un tipo de alimento','Una estación del año'),
   Q('¿Qué animal es un invertebrado?','🐾','Pulpo','León','Rana','Águila'),
   Q('¿Qué función tienen las abejas al visitar flores?','🐝','Polinización','Digestión','Hibernación','Camuflaje')
  ]
 ],
 body: [
  [
   Q('¿Con qué parte del cuerpo vemos?','👁️','Ojos','Manos','Pies'),
   Q('¿Con qué parte del cuerpo escuchamos?','👂','Oídos','Rodillas','Manos'),
   Q('¿Con qué parte olemos?','👃','Nariz','Boca','Ojos'),
   Q('¿Qué parte del cuerpo usamos para caminar?','🚶','Pies','Ojos','Orejas'),
   Q('¿Qué parte usamos para aplaudir?','👏','Manos','Nariz','Cabeza'),
   Q('¿Con qué parte sonreímos?','😊','Boca','Pie','Codo')
  ],
  [
   Q('¿Cuántos dedos tiene una mano?','✋','5','4','6'),
   Q('¿Qué sentido nos permite escuchar música?','🎵','Oído','Gusto','Olfato'),
   Q('¿Qué sentido usamos al probar una fruta?','🍎','Gusto','Vista','Oído'),
   Q('¿Qué órgano bombea sangre?','❤️','Corazón','Nariz','Estómago'),
   Q('¿Qué órgano está protegido por el cráneo?','🧠','Cerebro','Corazón','Pulmones'),
   Q('¿Qué usamos para masticar?','🦷','Dientes','Ojos','Pies')
  ],
  [
   Q('¿Qué órganos nos ayudan a respirar?','🫁','Pulmones','Riñones','Oídos'),
   Q('¿Dónde empieza la digestión de los alimentos?','🍎','Boca','Pulmones','Corazón'),
   Q('¿Qué órgano coordina los movimientos y pensamientos?','🧠','Cerebro','Estómago','Piel'),
   Q('¿Qué estructura sostiene el cuerpo?','🦴','Esqueleto','Cabello','Uñas'),
   Q('¿Qué sentido usamos para sentir frío?','❄️','Tacto','Oído','Gusto'),
   Q('¿Qué partes permiten doblar brazos y piernas?','💪','Articulaciones','Dientes','Pestañas')
  ],
  [
   Q('¿Qué sistema transporta sangre por el cuerpo?','❤️','Circulatorio','Digestivo','Respiratorio','Nervioso'),
   Q('¿Qué órgano absorbe gran parte de los nutrientes?','🍲','Intestino delgado','Corazón','Pulmón','Cerebro'),
   Q('¿Qué órganos filtran la sangre y producen orina?','💧','Riñones','Pulmones','Ojos','Músculos'),
   Q('¿Qué tejido se contrae para mover el esqueleto?','💪','Músculo','Cabello','Esmalte','Piel'),
   Q('¿Qué sistema lleva oxígeno al cuerpo mediante la respiración?','🫁','Respiratorio','Digestivo','Óseo','Urinario'),
   Q('¿Cuál es el órgano más grande del cuerpo humano?','🧍','Piel','Corazón','Nariz','Cerebro'),
   Q('¿Qué parte del ojo controla cuánta luz entra?','👁️','Iris','Oreja','Lengua','Diente')
  ]
 ]
};

// Ampliacion por edad: seis, seis, seis y cinco nuevas preguntas.
const bodyMore = [
  [
    Q('¿Qué parte del cuerpo usamos para hablar?','👄','Boca','Orejas','Pies'),
    Q('¿Qué parte tenemos encima de los hombros?','🧍','Cabeza','Rodilla','Mano'),
    Q('¿Qué parte doblamos para agacharnos?','🚶','Rodillas','Ojos','Nariz'),
    Q('¿Con qué parte agarramos un juguete?','🎁','Manos','Orejas','Pies'),
    Q('¿Dónde tenemos las pestañas?','😊','Ojos','Codos','Rodillas'),
    Q('¿Qué parte nos ayuda a saborear la comida?','👄','Lengua','Oreja','Nariz')
  ],
  [
    Q('¿Qué sentido usamos para sentir si algo es suave?','✋','Tacto','Gusto','Oído'),
    Q('¿Qué parte nos permite doblar el brazo?','💪','Codo','Rodilla','Tobillo'),
    Q('¿Qué cubre y protege nuestro cuerpo?','🧍','Piel','Dientes','Cabello'),
    Q('¿Qué parte une el pie con la pierna?','🚶','Tobillo','Codo','Cuello'),
    Q('¿Por dónde podemos respirar con la boca cerrada?','😊','Nariz','Orejas','Ojos'),
    Q('¿Qué parte une la mano con el antebrazo?','💪','Muñeca','Rodilla','Cuello')
  ],
  [
    Q('¿Qué hace el corazón?','🧍','Bombea sangre','Digiere comida','Filtra orina'),
    Q('¿Qué protege el corazón y los pulmones?','🦴','Caja torácica','Tibia','Mandíbula'),
    Q('¿Qué órgano mezcla los alimentos con jugos gástricos?','🍲','Estómago','Cerebro','Corazón'),
    Q('¿Qué conducto lleva los alimentos hacia el estómago?','🧍','Esófago','Tráquea','Arteria'),
    Q('¿Qué músculos usamos al sonreír?','😊','De la cara','De los pies','De las piernas'),
    Q('¿Qué parte detecta los olores?','🌸','Nariz','Lengua','Oídos')
  ],
  [
    Q('¿Qué células transportan la mayor parte del oxígeno en la sangre?','','Glóbulos rojos','Plaquetas','Glóbulos blancos'),
    Q('¿Dónde se intercambia oxígeno y dióxido de carbono en los pulmones?','🫁','Alvéolos','Huesos','Dientes'),
    Q('¿Qué órgano produce la bilis?','🧍','Hígado','Corazón','Cerebro'),
    Q('¿Qué une los músculos a los huesos?','💪','Tendones','Pestañas','Uñas'),
    Q('¿Qué sistema coordina las respuestas del cuerpo ante estímulos?','🧍','Nervioso','Digestivo','Urinario')
  ]
];
bodyMore.forEach((questions, level) => banks.body[level].push(...questions));

function arithmetic(type,level,previous) {
  const bounds=[[1,3],[2,5],[2,10],[2,12]][level];
  let a=rand(...bounds), b=rand(...bounds);
  while(previous && previous.signature===type+':'+a+':'+b) {
    a=rand(...bounds); b=rand(...bounds);
  }
  const isMul=type==='multiply';
  const answer=isMul?a*b:b;
  const total=a*b;
  const visual=level<2;
  let prompt=isMul ? '¿Cuánto es '+a+' × '+b+'?' : 'Reparte '+total+' manzanas en '+a+' partes iguales. ¿Cuántas en cada parte?';
  if(isMul && visual) prompt='Hay '+a+' grupos de '+b+' manzanas. ¿Cuántas hay en total?';
  if(!isMul && level>=2) prompt='¿Cuánto es '+total+' ÷ '+a+'?';
  const distractors=new Set();
  [answer+1,answer-1,answer+2,answer-2,answer+a,answer+b].filter(n=>n>=0 && n!==answer).forEach(n=>distractors.add(n));
  const options=shuffle([String(answer),...shuffle([...distractors]).slice(0,2).map(String)]);
  return {prompt,visual:'',answer:String(answer),options,signature:type+':'+a+':'+b,groups:visual?{a,b,reveal:isMul}:null,total};
}

function olderMath(type,level,previous) {
  const max=level===3?999:99;
  let a,b,answer,prompt;
  if(type==='count'){
    const h=level===3?rand(1,9):0, t=rand(1,9), u=rand(1,9);
    answer=100*h+10*t+u;
    prompt='¿Qué número tiene '+(h?h+' centenas, ':'')+t+' decenas y '+u+' unidades?';
  }else if(type==='seq'){
    a=rand(2,level===3?100:30);b=rand(2,level===3?20:10);
    answer=a+3*b;
    prompt='¿Qué número sigue? '+a+', '+(a+b)+', '+(a+2*b)+', …';
  }else{
    a=rand(10,max);b=rand(2,Math.min(max,100));
    if(type==='sub'&&b>a)[a,b]=[b,a];
    answer=type==='sum'?a+b:a-b;
    prompt='¿Cuánto es '+a+(type==='sum'?' + ':' − ')+b+'?';
  }
  if(previous?.prompt===prompt)return olderMath(type,level,null);
  const wrong=[answer+1,answer+10,answer-1,answer-10,answer+2].filter(v=>v>=0 && v!==answer);
  const board = type==='count'
    ? [...(level===3?[Math.floor(answer/100)+' centenas']:[]), Math.floor(answer/10)%10+' decenas', answer%10+' unidades']
    : type==='seq'?[String(a),String(a+b),String(a+2*b),'?']
    : [String(a),type==='sum'?'+':'−',String(b),'=','?'];
  return {prompt,visual:'',answer:String(answer),board,options:shuffle([String(answer),...shuffle([...new Set(wrong)]).slice(0,2).map(String)])};
}

function nextQuestion(type,level,previous,used) {
  if(ADVANCED_MATH.some(m=>m.id===type))return olderMath(type,level,previous);
  if(type==='multiply'||type==='divide') return arithmetic(type,level,previous);
  const bank=banks[type][level];
  const key = q => JSON.stringify([q.prompt,q.answer,q.visual]);
  let remaining=bank.filter(q=>!used.current.has(key(q)));
  if(!remaining.length){
    used.current.clear();
    remaining=bank.filter(q=>!previous||key(q)!==key(previous));
    if(!remaining.length) remaining=bank;
  }
  const q=remaining[rand(0,remaining.length-1)];
  used.current.add(key(q));
  const wrong=shuffle([...new Set(q.options.filter(v=>v!==q.answer))]).slice(0,2);
  return {...q,options:shuffle([q.answer,...wrong])};
}

function Quiz({type,level,onReward}) {
  const used=useRef(new Set());
  const [q,setQ]=useState(()=>nextQuestion(type,level,null,used));
  const [selected,setSelected]=useState(null);
  const [correct,setCorrect]=useState(false);
  const [earned,setEarned]=useState(0);
  const answerLocked=useRef(false);
  const choose=value=>{
    if(answerLocked.current) return;
    setSelected(value);
    if(value===q.answer){
      answerLocked.current=true;
      setCorrect(true);
      setEarned(n=>n+1);
      sound(correctSound);
      onReward();
      say('¡Muy bien! '+q.answer);
    }else{
      sound(wrongSound);
      say('Inténtalo otra vez.');
    }
  };
  const next=()=>{
    const v=nextQuestion(type,level,q,used);
    answerLocked.current=false;
    setQ(v);setSelected(null);setCorrect(false);
    sound(clickSound);
    say(v.prompt);
  };
  return (
    <>
      <div className="jx-toolbar">
        <button type="button" className="jx-small" onClick={()=>say(q.prompt)}>🔊 Escuchar</button>
        <strong>⭐ {earned}</strong>
      </div>
      <div className="jx-card">
        <h2 className="jx-question">{q.prompt}</h2>
        {q.visual && <div className="jx-visual" aria-hidden="true"><Visual symbol={q.visual} /></div>}
        {q.groups && (q.groups.reveal ? (
          <div className="jx-groups" aria-label={'Grupos de manzanas'}>
            {Array.from({length:q.groups.a},(_,i)=><div className="jx-group" key={i}>{Array.from({length:q.groups.b},(_,j)=><Visual key={j} symbol="🍎" />)}</div>)}
          </div>
        ) : (
          <>
            <div className="jx-apples" aria-label={q.total+' manzanas'}>{Array.from({length:q.total},(_,i)=><Visual key={i} symbol="🍎" />)}</div>
            <div className="jx-groups" aria-label={q.groups.a+' cestas'}>{Array.from({length:q.groups.a},(_,i)=><div className="jx-group basket" key={i}><Visual symbol="🧺" /></div>)}</div>
          </>
        ))}
        {q.board && <div className={'jm-number-board'+(type==='count'?' jm-place-values':'')} aria-label="Numeros de la actividad">
          {q.board.map((value,i)=><span key={i} className={value==='?'?'jm-blank':''}>{value}</span>)}
        </div>}
        <div className="jx-options">
          {q.options.map(value=>(
            <button key={value} type="button" aria-pressed={selected===value} disabled={correct}
              className={selected===value?(correct?'jx-option jx-right':'jx-option jx-wrong'):'jx-option'}
              onClick={()=>choose(value)}>
              {value}{selected===value && <span aria-hidden="true">{correct?' ✓':' ✗'}</span>}
            </button>
          ))}
        </div>
        <p className={'jx-feedback '+(correct?'positive':'')} aria-live="polite">
          {correct?'¡Muy bien! Ganaste una estrella ⭐':selected!==null?'Inténtalo otra vez.':'Selecciona una respuesta.'}
        </p>
        {correct && <button className="btn blue" type="button" onClick={next}>Siguiente ➜</button>}
      </div>
    </>
  );
}

const faces=['🍎','🐶','🐱','🦋','⭐','🐠','🐘','🍇','🦒','🐸','🚗','🌸'];
const faceNames=['Manzana','Perro','Gato','Mariposa','Estrella','Pez','Elefante','Uvas','Jirafa','Rana','Auto','Flor'];
function memoryDeck(pairCount) {
 const chosen=shuffle(faces.map((face,i)=>({face,label:faceNames[i]}))).slice(0,pairCount);
 return shuffle(chosen.flatMap((v,i)=>[{...v,id:2*i},{...v,id:2*i+1}]));
}
function Memory({level,onReward}) {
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
    setDeck(memoryDeck(pairs));setOpen([]);setMatched([]);setMoves(0);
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
        setEarned(n=>n+1);sound(winSound);onReward();say('¡Muy bien! Encontraste todas las parejas.');
      }else{setFeedback('¡Pareja encontrada!');sound(correctSound);}
    }else{
      setFeedback('No son iguales. Prueba otra vez.');sound(wrongSound);
      timeout.current=setTimeout(()=>{openRef.current=[];setOpen([]);locked.current=false;setFeedback('Busca otra pareja.');},1100);
    }
  };
  const done=matched.length===deck.length;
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
    </>
  );
}

export function ExtraProgress({counts={}}) {
 return <div className="progress-card jx-progress">
    <h2>Más juegos</h2>
    <div className="jx-progress-row"><span>🦜 Inglés (adivina)</span><b>{Number(counts?.english||0)} aciertos</b></div>
    {EXTRA_GAMES.map(m=><div className="jx-progress-row" key={m.id}><span>{m.icon} {m.name}</span><b>{Number(counts?.[m.id]||0)} {m.id==='memory'?'partidas':'aciertos'}</b></div>)}
  </div>;
}

export default function ExtraGames({type,level=1,onBack,onReward}) {
 const m=[...EXTRA_GAMES,...ADVANCED_MATH].find(x=>x.id===type);
 const validLevel=Math.min(3,Math.max(0,Number(level)||0));
 if(!m)return <div className="center"><button className="btn blue" type="button" onClick={onBack}>Volver al menú</button></div>;
 return <div className="center jx-page" data-game={type}>
   <button className="back" type="button" aria-label="Volver al menú" onClick={onBack}>←</button>
   <h1 className="jx-title">{m.icon} {m.name}</h1>
   <p className="jx-level-caption">{LEVEL_LABELS[validLevel]}</p>
   {type==='memory'?<Memory key={type+'-'+validLevel} level={validLevel} onReward={onReward}/>:<Quiz key={type+'-'+validLevel} type={type} level={validLevel} onReward={onReward}/>}
 </div>;
}
