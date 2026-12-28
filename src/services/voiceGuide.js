import clips from './voiceClips.json';

const valid = new Set(clips.map(c => c.id));
const clean = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[¡!¿?.,:;]+/g,'').replace(/\s+/g,' ').trim();
const questions = new Map(clips.filter(c=>c.id.startsWith('q-')).map(c=>[clean(c.key),c.id]));
const eng = new Map(clips.filter(c=>c.lang==='en').map(c=>[clean(c.key),c.id]));
const numbers = ['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciseis','diecisiete','dieciocho','diecinueve','veinte'];
let player = null, finish = null;
export function stopRecordedVoice(){
  const prior=player, done=finish;
  player=null;finish=null;
  if(prior){prior.onended=null;prior.onerror=null;try{prior.pause();}catch{}}
  if(done)try{done();}catch{}
}
export function playRecorded(id,onStart=()=>{},onFinish=()=>{}){
  if(!valid.has(id))id='generic';
  if(!valid.has(id)||typeof Audio!=='function')return false;
  stopRecordedVoice();
  let audio;
  try{
    audio=new Audio(import.meta.env.BASE_URL+'audio/voz-jumati/'+id+'.m4a');
    audio.preload='auto';audio.volume=1;player=audio;finish=onFinish;
    const done=()=>{if(player===audio)stopRecordedVoice();};
    audio.onended=done;audio.onerror=done;
    onStart();
    // Llamar play en la misma pulsación; no esperar a AudioContext o a un temporizador.
    const play=audio.play();
    if(play&&typeof play.catch==='function')play.catch(error=>{console.warn('Audio JUMATI:',error?.name||error);done();});
    return true;
  }catch(error){console.warn('Audio JUMATI:',error);if(player===audio)stopRecordedVoice();return false;}
}
export function cueForModule(type){
  return ({count:'count',sum:'sum',sub:'sub',seq:'seq',multiply:'multiply',divide:'divide',memory:'memory',words:'words',animals:'animals',body:'body',english:'english',puzzle:'puzzle',puzzles:'puzzle'})[type]||'generic';
}
export function cueForText(value,lang='es'){
  const t=clean(value), raw=String(value??'');
  if(String(lang).toLowerCase().startsWith('en'))return eng.get(t)||'english';
  if(questions.has(t))return questions.get(t);
  const n=numbers.indexOf(t==='una'?'uno':t);
  if(n>=0)return 'number-'+n;
  if(/^\d+$/.test(t)&&Number(t)<=20)return 'number-'+Number(t);
  if(t==='nino')return 'boy';if(t==='nina')return 'girl';
  if(/rompecabezas/.test(t)&&/complet|lograste|felicidad/.test(t))return 'puzzlecomplete';
  if(/casi|intentalo|intenta de nuevo|incorrecto|no es/.test(t))return 'wrong';
  if(/muy bien|excelente|correcto|fantastico|lo lograste|felicidades|genial|bravo/.test(t))return 'correct';
  if(/otra vez/.test(t))return 'wrong';
  if(/bienvenid|a jugar|juguemos/.test(t))return 'welcome';
  if(/elige tu nombre|selecciona.*perfil|quien (va|eres|juega)/.test(t))return 'who';
  if(/regist|crea.*perfil|elige tu perfil/.test(t))return 'register';
  if(/^hola/.test(t))return 'start';
  if(/piezas?|arma el dibujo|rompecabezas/.test(t))return 'puzzle';
  if(/parejas|voltea.*tarjeta/.test(t))return 'memory';
  if(/[×*]/.test(raw)||/multiplic|grupos de/.test(t))return 'multiply';
  if(/[÷]/.test(raw)||/reparte|divide|division|partes iguales/.test(t))return 'divide';
  if(/secuencia|numero sigue|serie/.test(t))return 'seq';
  if(/[−–]/.test(raw)||/\d\s*-\s*\d/.test(raw)||/cuantos quedan|cuantas quedan|quita|resta|menos/.test(t))return 'sub';
  if(/[+]/.test(raw)||(/sumas?|mas|en total|junta/.test(t)&&/cuant|sum|junta/.test(t)))return 'sum';
  if(/cuant[oa]s|cuenta/.test(t))return 'count';
  if(/letra|palabra|vocal|silaba|sinonimo|antonimo|verbo|adjetivo|oracion/.test(t))return 'words';
  if(/animal|mamifero|reptil|habitat|mariposa/.test(t))return 'animals';
  if(/cuerpo|organo|sentido|respira|digest|sangre|esqueleto|nutrientes/.test(t))return 'body';
  if(/ingles/.test(t))return 'english';
  return 'generic';
}
