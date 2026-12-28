import { playRecorded, stopRecordedVoice, cueForModule, cueForText } from './voiceGuide';
let ctx = null;
let master = null;
let timer = null;
let enabled = true;
let musicGain = null;

/* =========================================================
   AUDIO SEGURO - PC / ANDROID / IPHONE / IPAD
   ========================================================= */

const speechRefs = new Set();

function queueVoice(s, u) {
  speechRefs.add(u);
  u.addEventListener('end', () => speechRefs.delete(u), {once:true});
  u.addEventListener('error', e => {
    speechRefs.delete(u);
    console.warn('Error de sintesis:', e.error);
  }, {once:true});
  if (s.paused) s.resume();
  s.speak(u);
}

const ensure = () => {
  if (!enabled) return null;

  try {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
      return null;
    }

    if (!ctx) {
      ctx = new AudioContextClass();

      master = ctx.createGain();
      master.gain.value = 0.22;
      master.connect(ctx.destination);

      musicGain = ctx.createGain();
      musicGain.gain.value = 0.14;
      musicGain.connect(master);
    }

    if (ctx.state === "suspended") {
      const promise = ctx.resume();

      if (promise && typeof promise.catch === "function") {
        promise.catch(() => {});
      }
    }

    return ctx;
  } catch (error) {
    console.warn("Audio no disponible:", error);
    return null;
  }
};

/* =========================================================
   DESBLOQUEO DE AUDIO PARA IPHONE / SAFARI
   Se ejecutará después de una interacción del usuario.
   ========================================================= */

export const unlockAudio = async () => {
  try {
    const c = ensure();

    if (c && c.state === "suspended") {
      try {
        Promise.resolve(c.resume()).catch(() => {});
      } catch (error) {
        console.warn("Safari no permitió reanudar AudioContext:", error);
      }
    }

    

    return true;
  } catch (error) {
    console.warn("No se pudo desbloquear el audio:", error);
    return false;
  }
};

/* =========================================================
   ACTIVAR / DESACTIVAR AUDIO
   ========================================================= */

export const setSoundEnabled = (value) => {
  enabled = value;

  if (!value) {
    stopMusic();

    try {
      stopVoice();
    } catch (error) {
      console.warn("No se pudo detener la voz:", error);
    }
  }
};

export const isSoundEnabled = () => enabled;

/* =========================================================
   TONOS
   ========================================================= */

const tone = (
  freq,
  dur = 0.16,
  type = "sine",
  vol = 1,
  when = 0,
  target = "fx"
) => {
  if (!enabled) return;

  try {
    const c = ensure();

    if (!c || !master) return;

    const oscillator = c.createOscillator();
    const gain = c.createGain();

    oscillator.type = type;
    oscillator.frequency.value = freq;

    gain.gain.setValueAtTime(
      0.0001,
      c.currentTime + when
    );

    gain.gain.exponentialRampToValueAtTime(
      Math.max(0.0002, 0.18 * vol),
      c.currentTime + when + 0.02
    );

    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      c.currentTime + when + dur
    );

    oscillator.connect(gain);

    if (target === "music" && musicGain) {
      gain.connect(musicGain);
    } else {
      gain.connect(master);
    }

    oscillator.start(c.currentTime + when);
    oscillator.stop(c.currentTime + when + dur + 0.03);

  } catch (error) {
    console.warn("No se pudo reproducir sonido:", error);
  }
};

/* =========================================================
   EFECTOS
   ========================================================= */

export const clickSound = () => {
  try {
    tone(660, 0.08, "sine", 0.35);
  } catch (error) {
    console.warn("Click sin sonido:", error);
  }
};

export const correctSound = () => {
  try {
    tone(523, 0.12, "triangle", 0.65);
    tone(659, 0.12, "triangle", 0.65, 0.1);
    tone(784, 0.2, "triangle", 0.75, 0.2);
  } catch (error) {
    console.warn("Sonido correcto no disponible:", error);
  }
};

export const wrongSound = () => {
  try {
    tone(240, 0.12, "sine", 0.25);
    tone(190, 0.18, "sine", 0.2, 0.12);
  } catch (error) {
    console.warn("Sonido incorrecto no disponible:", error);
  }
};

export const pieceSound = () => {
  try {
    tone(740, 0.07, "sine", 0.3);
    tone(880, 0.09, "sine", 0.28, 0.06);
  } catch (error) {
    console.warn("Sonido de pieza no disponible:", error);
  }
};

export const winSound = () => {
  try {
    [523, 659, 784, 1047].forEach((note, index) => {
      tone(
        note,
        0.25,
        "triangle",
        0.7,
        index * 0.13
      );
    });
  } catch (error) {
    console.warn("Sonido de victoria no disponible:", error);
  }
};

/* =========================================================
   MÚSICA
   ========================================================= */

const themes = [
  [261.6, 329.6, 392, 329.6, 440, 392, 329.6, 293.7],
  [293.7, 349.2, 440, 349.2, 493.9, 440, 349.2, 329.6],
  [329.6, 392, 493.9, 440, 392, 329.6, 293.7, 329.6],
  [261.6, 392, 349.2, 329.6, 293.7, 329.6, 392, 523.3],
  [392, 440, 523.3, 440, 587.3, 523.3, 440, 392],
  [349.2, 440, 523.3, 493.9, 440, 392, 349.2, 392],
  [440, 523.3, 659.3, 587.3, 523.3, 493.9, 440, 523.3],
  [392, 493.9, 587.3, 523.3, 493.9, 440, 392, 349.2]
];

export const startMusic = (theme = 0) => {
  stopMusic();

  if (!enabled) return;

  try {
    const c = ensure();

    if (!c) return;

    const notes =
      themes[Math.abs(theme) % themes.length];

    let i = 0;

    const play = () => {
      try {
        tone(
          notes[i % notes.length],
          0.34,
          "sine",
          0.34,
          0,
          "music"
        );

        if (i % 4 === 0) {
          tone(
            notes[i % notes.length] / 2,
            0.46,
            "triangle",
            0.13,
            0,
            "music"
          );
        }

        i++;
      } catch (error) {
        console.warn("Error reproduciendo música:", error);
      }
    };

    play();

    timer = setInterval(play, 430);

  } catch (error) {
    console.warn("Música no disponible:", error);
  }
};

export const stopMusic = () => {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
};

/* =========================================================
   VOCES
   ========================================================= */


let voiceMusicLevel = null;
function lowerGuideMusic(){
 try {
   if (typeof musicGain !== 'undefined' && musicGain && ctx) {
     voiceMusicLevel = musicGain.gain.value;
     musicGain.gain.setTargetAtTime(Math.min(voiceMusicLevel, .035), ctx.currentTime, .025);
   }
 }catch{}
}
function restoreGuideMusic(){
 try {
   if(voiceMusicLevel!==null && typeof musicGain!=='undefined' && musicGain && ctx)
     { musicGain.gain.cancelScheduledValues(ctx.currentTime); musicGain.gain.setValueAtTime(voiceMusicLevel,ctx.currentTime); }
 }catch{}
 voiceMusicLevel=null;
}
function guide(id){
 if(!isSoundEnabled())return false;
 return playRecorded(id,lowerGuideMusic,restoreGuideMusic);
}
export function stopVoice(){stopRecordedVoice();}
export const speakModuleInstruction = type => guide(cueForModule(type));
export function speak(text,gender,options){return guide(cueForText(text));}
export const speakCorrect = gender => guide('correct');
export const speakWrong = gender => guide('wrong');
export const speakPuzzleComplete = gender => guide('puzzlecomplete');
export const speakMathInstruction = (type,gender,a,b,item) => guide(cueForModule(type));
export const speakPuzzleInstruction = gender => guide('puzzle');
export const decir = (...frases) => {
 const items=frases.map(f=>Array.isArray(f)?f:[f,'es']);
 const eng=items.find(f=>String(f[1]||'').toLowerCase().startsWith('en'));
 if(eng)return guide(cueForText(eng[0],eng[1]));
 const first=items.find(f=>typeof f[0]==='string'&&f[0].trim());
 return first?guide(cueForText(first[0],first[1])):false;
};
