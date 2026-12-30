import React, { useEffect, useId, useMemo, useState } from 'react';

import {
  getUsers,
  saveUser,
  login,
  logout,
  session,
  getProgress,
  saveProgress
} from './services/storage';

import {
  difficulties,
  difficultiesByAge,
  puzzleList,
  gridFor,
  puzzleSvgData
} from './data/puzzles';

import {
  clickSound,
  correctSound,
  wrongSound,
  pieceSound,
  winSound,
  startMusic,
  stopMusic,
  unlockAudio,
  speakCorrect,
  speakWrong,
  speakPuzzleComplete,
  speakMathInstruction,
  speakPuzzleInstruction,
  speak
} from './services/sound';
import English from './English';
import Reto from './Reto';
import ExtraGames, { EXTRA_GAMES, levelForAge, ExtraProgress } from './ExtraGames';
import { Visual, puzzleImageUrl } from './Visual';
import './styles/jumati-realista.css';
import './styles/jumati-portada.css';
import './styles/jumati-perfiles.css';
import MathGuide from './MathGuide';
import './styles/jumati-mejoras.css';
import './styles/jumati-retos.css';
import { useLayoutEffect as useJumatiProfileEffect } from 'react';
import { Leon, Cara } from './Dibujos';
import { decir } from './services/sound';


/* =========================================================
   LOGO
   ========================================================= */

const BRAND_ROOT = import.meta.env.BASE_URL + 'imagenes/portada/';
const Logo = ({ compact = false, hero = false } = {}) => {
  const [failed, setFailed] = useState(false);
  return (
    <div className={'logo jv-brand-logo' + (compact ? ' jv-brand-compact' : '') + (hero ? ' jv-brand-hero' : '')}>
      {failed ? <span className="jv-logo-fallback">JUMATI</span> :
        <img src={BRAND_ROOT + 'jumati-logo.png'} alt="JUMATI" draggable="false" onError={() => setFailed(true)} />}
    </div>
  );
};


/* =========================================================
   UTILIDADES
   ========================================================= */

const shuffle = a => {
  const b = [...a];

  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }

  return b;
};


const objects = [
  { icon: '🍎', one: 'manzana', many: 'manzanas', gender: 'f' },
  { icon: '🐶', one: 'perrito', many: 'perritos', gender: 'm' },
  { icon: '🐠', one: 'pez', many: 'peces', gender: 'm' },
  { icon: '🦋', one: 'mariposa', many: 'mariposas', gender: 'f' },
  { icon: '🚗', one: 'carrito', many: 'carritos', gender: 'm' },
  { icon: '⭐', one: 'estrella', many: 'estrellas', gender: 'f' },
  { icon: '🎈', one: 'globo', many: 'globos', gender: 'm' },
  { icon: '🐰', one: 'conejito', many: 'conejitos', gender: 'm' },
  { icon: '🍌', one: 'plátano', many: 'plátanos', gender: 'm' },
  { icon: '🐱', one: 'gatito', many: 'gatitos', gender: 'm' }
];


const randomObject = () =>
  objects[Math.floor(Math.random() * objects.length)];


const initialChallenge = (type = 'sum') => {
  const item = randomObject();

  let a = 2;
  let b = 1;
  let op = '+';

  if (type === 'sub') {
    a = 5;
    b = 2;
    op = '-';
  }

  if (type === 'count') {
    a = 4;
    b = 0;
    op = 'count';
  }

  if (type === 'seq') {
    a = 1;
    b = 1;
    op = 'seq';
  }

  return {
    a,
    b,
    op,
    answer: '',
    feedback: '',
    item,
    locked: false
  };
};


/* =========================================================
   APP
   ========================================================= */

function App() {

  const s = session();

  const remembered = (() => {
    try {
      return JSON.parse(
        localStorage.getItem('jumati_remember') || 'null'
      );
    } catch {
      return null;
    }
  })();


  const [screen, setScreen] = useState(s ? 'menu' : 'home');
  const [current, setCurrent] = useState(s);
  const [msg, setMsg] = useState('');


  const [form, setForm] = useState({
    name: '',
    user: '',
    password: '',
    age: '5',
    gender: 'nino',
    avatar: '🦁'
  });


  const [auth, setAuth] = useState({
    user: remembered?.user || '',
    password: remembered?.password || ''
  });


  const [remember, setRemember] = useState(Boolean(remembered));
  const [showPassword, setShowPassword] = useState(false);

  const [selectedPuzzle, setSelectedPuzzle] = useState(null);
  const [difficulty, setDifficulty] = useState(8);
  const [puzzleKey, setPuzzleKey] = useState(0);

  const [math, setMath] = useState(initialChallenge('sum'));
  const [gameType, setGameType] = useState('sum');
  const [counted, setCounted] = useState([]);
  const [gain, setGain] = useState(0);
  const [round, setRound] = useState(0);
  const [extraType, setExtraType] = useState(null);
  const gameLevel = levelForAge(current?.age);
  const openExtra = type => { setExtraType(type); go('extra'); };
  const recordRound = (id, stats) => {
    if (!current?.user || !id || !stats) return;
    const p = getProgress(current.user);
    const previous = p.learningRounds?.[id] || {};
    p.learningRounds = {
      ...(p.learningRounds || {}),
      [id]: {
        completed: (Number(previous.completed) || 0) + 1,
        correct: (Number(previous.correct) || 0) + (Number(stats.correct) || 0),
        attempts: (Number(previous.attempts) || 0) + (Number(stats.attempts) || 0)
      }
    };
    saveProgress(current.user, p);
  };
  const rewardExtra = () => {
    if (!current?.user || !extraType) return;
    const p = getProgress(current.user);
    p.stars = (Number(p.stars) || 0) + 1;
    if (['count','sum','sub','seq','multiply','divide'].includes(extraType)) p.mathCorrect = (Number(p.mathCorrect) || 0) + 1;
    p.extraGames = { ...(p.extraGames || {}), [extraType]: (Number(p.extraGames?.[extraType]) || 0) + 1 };
    saveProgress(current.user, p);
  };


  const progress = current
    ? getProgress(current.user)
    : {
        stars: 0,
        completed: [],
        mathCorrect: 0
      };


  /* =======================================================
     MÚSICA
     ======================================================= */

  useEffect(() => {

    const musicalScreens = {
      menu: 0,
      games: 1,
      puzzles: 2,
      difficulty: 2,
      achievements: 3,
      progress: 3
    };

    if (musicalScreens[screen] === undefined) {
      return;
    }

    try {
      startMusic(
        musicalScreens[screen] +
        (current?.gender === 'nina' ? 4 : 0)
      );
    } catch (error) {
      console.warn(error);
    }

    return () => {
      stopMusic();
    };

  }, [screen, current?.gender]);


  /* =======================================================
     VOZ DE MATEMÁTICAS
     ======================================================= */

  useEffect(() => {

    if (screen !== 'math') {
      return;
    }

    const theme = {
      sum: 0,
      sub: 1,
      count: 2,
      seq: 3
    }[gameType] ?? 0;

    try {
      startMusic(
        theme +
        (current?.gender === 'nina' ? 4 : 0)
      );
    } catch (error) {
      console.warn(error);
    }


    


    return () => {

      

      stopMusic();

      try {
        window.speechSynthesis?.cancel();
      } catch (error) {
        console.warn(error);
      }

    };

  }, [screen, gameType]);


  /* =======================================================
     NAVEGACIÓN
     ======================================================= */

  const go = async screenName => {
    try { window.speechSynthesis?.cancel(); } catch (error) { console.warn(error); }

    /*
      Primero navegamos.
      El audio nunca debe impedir el cambio de pantalla.
    */

    setMsg('');
    setScreen(screenName);

    try {
      await unlockAudio();
      clickSound();
    } catch (error) {
      console.warn('Audio no disponible:', error);
    }
  };


  const entrar = u => {
    localStorage.removeItem('jumati_remember');
    login(u.user, u.password);
    setCurrent(u);
    go('menu');
  };

  const jugar = () => {
    const lista = getUsers();
    if (lista.length === 0) go('register');
    else if (lista.length === 1) entrar(lista[0]);
    else go('who');
  };

  const register = e => {
    e.preventDefault();
    if (!form.name.trim()) { setMsg('Escribe tu nombre'); return; }
    const u = { ...form, user: `${form.name.trim()}-${Date.now()}`, password: '' };
    saveUser(u);
    entrar(u);
  };

  /* =======================================================
     COMPLETAR ROMPECABEZAS
     ======================================================= */

  const completePuzzle = () => {

    const p = getProgress(current.user);

    const id =
      `${selectedPuzzle.id}-${difficulty}`;


    setGain(p.completed.includes(id) ? 0 : 3);
    if (!p.completed.includes(id)) {

      p.completed.push(id);

      p.stars += 3;

      saveProgress(
        current.user,
        p
      );
    }


    setScreen('complete');
  };


  /* =======================================================
     NUEVO RETO
     ======================================================= */

  const newMath = async () => {
    setCounted([]);

    const item = randomObject();

    let a =
      1 + Math.floor(Math.random() * 8);

    let b =
      1 + Math.floor(Math.random() * 5);

    let op = '+';


    if (gameType === 'sub') {

      if (b > a) {
        [a, b] = [b, a];
      }

      op = '-';
    }


    if (gameType === 'count') {

      a =
        1 + Math.floor(Math.random() * 9);

      b = 0;

      op = 'count';
    }


    if (gameType === 'seq') {

      a =
        1 + Math.floor(Math.random() * 4);

      b =
        1 + Math.floor(Math.random() * 2);

      op = 'seq';
    }


    if (gameLevel === 0) {
      if (gameType === 'count') { a = 1 + Math.floor(Math.random()*5); b = 0; }
      else if (gameType === 'seq') { a = 1 + Math.floor(Math.random()*3); b = 1; }
      else if (gameType === 'sub') { a = 2 + Math.floor(Math.random()*3); b = 1; }
      else { a = 1 + Math.floor(Math.random()*3); b = 1 + Math.floor(Math.random()*2); }
    }
    setMath({ a, b, op, answer: '', feedback: '', item, locked: false });


    speakMathInstruction(gameType,current?.gender,a,b,item);
  };


  /* =======================================================
     RESULTADO ESPERADO
     ======================================================= */

  const expected = () =>
    math.op === '+'
      ? math.a + math.b
      : math.op === '-'
        ? math.a - math.b
        : math.op === 'count'
          ? math.a
          : math.a + math.b * 3;


  /* =======================================================
     COMPROBAR
     ======================================================= */

  const checkMath = async value => {

    if (math.locked) {
      return;
    }


    try {
      await unlockAudio();
    } catch (error) {
      console.warn(error);
    }


    if (
      value ===
      expected()
    ) {

      correctSound();

      speakCorrect(
        current?.gender
      );


      const p =
        getProgress(current.user);

      p.mathCorrect += 1;
      p.stars += 1;

      saveProgress(
        current.user,
        p
      );


      setMath({
        ...math,
        feedback: 'correct',
        locked: true
      });

    } else {

      wrongSound();

      speakWrong(
        current?.gender
      );


      setMath({
        ...math,
        feedback: 'wrong',
        locked: false
      });
    }
  };


  /* =======================================================
     INICIAR JUEGO
     ======================================================= */

  const startGame = type => {
    // Los juegos matematicos originales se mantienen para Inicial.
    if (gameLevel >= 2) { openExtra(type); return; }
    setCounted([]);
    setGameType(type);
    const challenge = initialChallenge(type);
    setMath(challenge);
    go('math');
    speakMathInstruction(type,current?.gender,
      challenge.a,challenge.b,challenge.item);
  };


  /* =======================================================
     CONTENEDOR
     ======================================================= */

  const showBottomNav = ['menu','achievements','progress'].includes(screen);
  const bottomNav = (
    <nav className="jv-nav" aria-label="Navegación del jugador">
      <button type="button" aria-current={screen==='achievements'?'page':undefined} onClick={() => go('achievements')}><span aria-hidden="true">🏆</span>Logros</button>
      <button type="button" aria-current={screen==='progress'?'page':undefined} onClick={() => go('progress')}><span aria-hidden="true">📊</span>Progreso</button>
      <button type="button" className="jv-exit" onClick={() => { logout(); setCurrent(null); try { stopMusic(); } catch {} go('home'); }}><span aria-hidden="true">🚪</span>Salir</button>
    </nav>
  );
  const homeScreen = screen === 'home';
  // Tema visual automatico: se activa solo en el perfil en uso.
  const jvProfileTheme = current?.user && !['home','who','register','login','profiles'].includes(screen)
    ? (current.gender === 'nina' ? 'nina' : 'nino') : '';
  useJumatiProfileEffect(() => {
    const html = document.documentElement;
    if (jvProfileTheme) html.setAttribute('data-jumati-profile', jvProfileTheme);
    else html.removeAttribute('data-jumati-profile');
    return () => {
      if (html.getAttribute('data-jumati-profile') === jvProfileTheme)
        html.removeAttribute('data-jumati-profile');
    };
  }, [jvProfileTheme]);
  const compactBrand = !['home','who','register','menu'].includes(screen);
  const shell = content => (

    <main className="app">

      <section className={`screen${showBottomNav ? " jx-nav-screen" : ""}${homeScreen ? " jv-home-screen" : ""}${compactBrand ? " jv-branded-screen" : ""}`}>
        {homeScreen && <div className="jv-home-landscape" aria-hidden="true" style={{"--jv-landscape": "url(" + BRAND_ROOT + "jumati-paisaje.png)"}}><img src={BRAND_ROOT + "jumati-paisaje.png"} alt="" draggable="false" /></div>}
        {compactBrand && <div className="jv-brand-header"><Logo compact /></div>}

        <div className="cloud c1" />

        <div className="cloud c2" />

        {screen === 'math' ? <MathGuide type={gameType} math={math}>{content}</MathGuide> : content}
        {showBottomNav && bottomNav}

        <div className="ground" />

      </section>

    </main>
  );


  /* =======================================================
     HOME
     ======================================================= */

  if (screen === 'home') {
    return shell(
      <div className="center jv-home-content">
        <Logo hero />
        <button type="button" className="btn jugar" onClick={() => {
          const hay = getUsers().length > 0;
          go(hay ? 'who' : 'register');
          decir([hay ? '¡Hola! ¿Quién eres?' : '¡Hola! ¿Eres niño o niña?']);
        }}>▶ ¡JUGAR!</button>
      </div>
    );
  }

  if (screen === 'who') {
    return shell(
      <div className="center">
        <button type="button" className="back" onClick={() => go('home')}>←</button>
        <Logo />
        <h1>¿Quién eres?</h1>
        <div className="tarjetas">
          {getUsers().map(u => (
            <button type="button" key={u.user} onClick={() => { entrar(u); decir([`¡Hola, ${u.name}!`]); }}>
              <Visual name={u.gender === 'nina' ? 'avatar-girl' : 'avatar-boy'} symbol={u.gender === 'nina' ? '👧' : '👦'} className="jv-avatar" /><small>{u.name}</small>
            </button>
          ))}
        </div>
        <button type="button" className="link" onClick={() => go('register')}>+ Nuevo jugador</button>
      </div>
    );
  }

  if (screen === 'register') {
    return shell(
      <div className="card-wrap">
        <button type="button" className="back" onClick={() => go('home')}>←</button>
        <Logo />
        <form className="card" onSubmit={register}>
          <div className="tarjetas">
            {[['nino', '👦', 'Niño'], ['nina', '👧', 'Niña']].map(([g, avatar, texto]) => (
              <button type="button" key={g} className={form.gender === g ? 'on' : ''}
                onClick={() => { decir([texto]); setForm({ ...form, gender: g, avatar }); }}>
                <Visual name={g === 'nina' ? 'avatar-girl' : 'avatar-boy'} symbol={g === 'nina' ? '👧' : '👦'} className="jv-avatar" /><small>{texto}</small>
              </button>
            ))}
          </div>
          <label>Nombre (lo escribe un adulto)</label>
          <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <label>Edad</label>
          <select value={form.age} onChange={e => setForm({ ...form, age: e.target.value })}>
            {Array.from({ length: 8 }, (_, i) => String(i + 3)).map(age => <option key={age} value={age}>{age} años</option>)}
          </select>
          {msg && <div className="error">{msg}</div>}
          <button type="submit" className="btn jugar">¡Vamos!</button>
        </form>
      </div>
    );
  }

  if (screen === 'menu') {
    return shell(
      <div className="center jumati-expanded-menu">
        <button type="button" className="back" aria-label="Volver a perfiles" onClick={() => go('who')}>&#8592;</button>
        <Logo />
        <div className="profile">
          
          <div><b>¡Hola, {current?.name}!</b></div>
          <strong>⭐ {progress.stars}</strong>
        </div>
        <h2 className="jx-section-title">🎮 Juguemos</h2>
        <div className="islas">
          {[['🍎', 'Contar', '#8FD0FF', () => openExtra('count')],
            ['➕', 'Sumas', '#A8E6A1', () => openExtra('sum')],
            ['➖', 'Restas', '#FFC48A', () => openExtra('sub')],
            ['🔢', 'Series', '#FFE680', () => openExtra('seq')],
            ['🦜', 'Inglés', '#D4BBFF', () => go('english')],
            ['🧩', 'Puzzles', '#FFB3C7', () => go('puzzles')],
            ...EXTRA_GAMES.slice(0,2).map(m => [m.icon,m.name,m.color,() => openExtra(m.id)])
          ].map(([icon, name, color, open]) => (
            <button type="button" key={name} style={{ background: color }} onClick={open}>
              <span>{icon}</span>{name}
            </button>
          ))}
        </div>
        <h2 className="jx-section-title">🌟 Más para aprender</h2>
        <div className="islas">
          {[...EXTRA_GAMES.slice(3), EXTRA_GAMES[2]].map(m => (
            <button type="button" key={m.id} style={{background:m.color}} onClick={() => openExtra(m.id)}>
              <span>{m.icon}</span>{m.name}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (screen === 'extra') {
    return shell(<ExtraGames key={extraType+'-'+gameLevel} type={extraType} level={gameLevel}
      onBack={() => go('menu')} onReward={rewardExtra} playerName={current?.name} onComplete={stats => recordRound(extraType,stats)} />);
  }

  if (screen === 'english') {
    return shell(
      <English playerName={current?.name} onComplete={recordRound} onBack={() => go('menu')} onReward={() => {
        if (!current?.user) return;
        const p = getProgress(current.user);
        p.stars = (Number(p.stars) || 0) + 1;
        p.extraGames = { ...(p.extraGames || {}), english: (Number(p.extraGames?.english) || 0) + 1 };
        saveProgress(current.user, p);
      }} />
    );
  }

  /* =======================================================
     JUEGOS
     ======================================================= */

  if (screen === 'games') {

    return shell(

      <div className="center catalog">

        <button
          type="button"
          className="back"
          onClick={() => go('menu')}
        >
          ←
        </button>


        <h1>
          🎮 Elige un juego
        </h1>

        <p>
          Aprende jugando y gana estrellas
        </p>


        <div className="game-grid">

          <button
            type="button"
            onClick={() =>
              openExtra('sum')
            }
          >
            <span>➕</span>
            <b>Sumas</b>
            <small>Junta cantidades</small>
          </button>


          <button
            type="button"
            onClick={() =>
              openExtra('sub')
            }
          >
            <span>➖</span>
            <b>Restas</b>
            <small>Quita y descubre</small>
          </button>


          <button
            type="button"
            onClick={() =>
              openExtra('count')
            }
          >
            <span>🍎</span>
            <b>Contar</b>
            <small>Cuenta los dibujos</small>
          </button>


          <button
            type="button"
            onClick={() =>
              openExtra('seq')
            }
          >
            <span>🔢</span>
            <b>Series</b>
            <small>Completa la secuencia</small>
          </button>

        </div>

      </div>
    );
  }


  /* =======================================================
     ROMPECABEZAS
     ======================================================= */

  if (screen === 'puzzles') {

    return shell(

      <div className="center catalog">

        <button
          type="button"
          className="back"
          onClick={() => go('menu')}
        >
          ←
        </button>


        <h1>
          🧩 Elige tu rompecabezas
        </h1>

        <p>
          15 dibujos diferentes para jugar
        </p>


        <div className="puzzle-grid">

          {puzzleList(
            current?.gender
          ).map(x => (

            <button
              type="button"
              key={x.id}
              onClick={() => {

                setSelectedPuzzle(x);

                go('difficulty');

              }}
            >

              <img className="jv-puzzle-cover" src={puzzleImageUrl(x.index)} alt="" loading="lazy" draggable="false" />

              <b>
                {x.index + 1}. {x.name}
              </b>

            </button>

          ))}

        </div>

      </div>
    );
  }


  /* =======================================================
     DIFICULTAD
     ======================================================= */

  if (screen === 'difficulty') {

    return shell(

      <div className="center">

        <button
          type="button"
          className="back"
          onClick={() => go('puzzles')}
        >
          ←
        </button>


        <h1>
          {selectedPuzzle?.icon}{' '}
          {selectedPuzzle?.name}
        </h1>


        <h2>
          ¿Cuántas piezas quieres?
        </h2>


        <div className="difficulty">

          {[8, 12, 16].map(n => (

            <button
              type="button"
              key={n}
              onClick={async () => {

                try {
                  await unlockAudio();
                } catch (error) {
                  console.warn(error);
                }

                setDifficulty(n);

                setPuzzleKey(
                  key => key + 1
                );

                go('playPuzzle');

              }}
            >

              <b>
                {n}
              </b>

              <small>
                piezas
              </small>

            </button>

          ))}

        </div>


        <p className="pill">
          🦁 A mayor número de piezas, mayor desafío
        </p>

      </div>
    );
  }


  /* =======================================================
     JUGAR PUZZLE
     ======================================================= */

  if (screen === 'playPuzzle') {

    return (

      <PuzzleGame
        key={puzzleKey}
        puzzle={selectedPuzzle}
        gender={current.gender}
        count={difficulty}
        onBack={() =>
          go('difficulty')
        }
        onComplete={completePuzzle}
      />
    );
  }


  /* =======================================================
     COMPLETADO
     ======================================================= */

  if (screen === 'complete') {

    return shell(

      <div className="center">

        <div className="celebrate">
          🎉
        </div>


        <h1>
          ¡COMPLETADO!
        </h1>


        <h2>
          {selectedPuzzle?.name}
        </h2>


        <div className="stars-big">
          ⭐⭐⭐
        </div>


        <p className="pill">
          {gain ? 'Ganaste +3 estrellas' : '¡Muy bien practicado!'}
        </p>


        <div className="actions">

          <button
            type="button"
            className="btn green"
            onClick={() =>
              go('puzzles')
            }
          >
            ▶️ Siguiente rompecabezas
          </button>


          <button
            type="button"
            className="btn blue"
            onClick={() =>
              go('menu')
            }
          >
            🏠 Volver al menú
          </button>

        </div>

      </div>
    );
  }


  /* =======================================================
     MATEMÁTICAS
     ======================================================= */

  if (screen === 'math') {
    return shell(
      <Reto key={`${gameType}-${round}`} math={math} tipo={gameType}
        onBack={() => go('menu')}
        onRepeat={() => speakMathInstruction(gameType, current?.gender, math.a, math.b, math.item)}
        onNext={() => { setRound(r => r + 1); newMath(); }}
        onCorrect={() => {
          const p = getProgress(current.user);
          p.mathCorrect += 1;
          p.stars += 1;
          saveProgress(current.user, p);
          correctSound();
        }} />
    );
  }

  /* =======================================================
     LOGROS
     ======================================================= */

  if (screen === 'achievements') {

    return shell(

      <div className="center catalog">

        <button
          type="button"
          className="back"
          onClick={() => go('menu')}
        >
          ←
        </button>


        <h1>
          🏆 Mis logros
        </h1>


        <div className="achievement-grid">

          <div
            className={
              progress.mathCorrect >= 1
                ? 'earned'
                : ''
            }
          >
            🌟
            <b>Primer acierto</b>
            <small>
              Resuelve 1 reto matemático
            </small>
          </div>


          <div
            className={
              progress.mathCorrect >= 10
                ? 'earned'
                : ''
            }
          >
            🧠
            <b>Mente brillante</b>
            <small>
              10 retos matemáticos
            </small>
          </div>


          <div
            className={
              progress.completed.length >= 1
                ? 'earned'
                : ''
            }
          >
            🧩
            <b>Primer puzzle</b>
            <small>
              Completa 1 rompecabezas
            </small>
          </div>


          <div
            className={
              progress.completed.length >= 5
                ? 'earned'
                : ''
            }
          >
            🏅
            <b>Maestro puzzle</b>
            <small>
              Completa 5 rompecabezas
            </small>
          </div>


          <div
            className={
              progress.stars >= 20
                ? 'earned'
                : ''
            }
          >
            ⭐
            <b>Coleccionista</b>
            <small>
              Consigue 20 estrellas
            </small>
          </div>


          <div
            className={
              progress.stars >= 50
                ? 'earned'
                : ''
            }
          >
            👑
            <b>Campeón JUMATI</b>
            <small>
              Consigue 50 estrellas
            </small>
          </div>

        </div>

      </div>
    );
  }


  /* =======================================================
     PROGRESO
     ======================================================= */

  if (screen === 'progress') {

    const mathPct =
      Math.min(
        100,
        progress.mathCorrect * 5
      );

    const puzPct =
      Math.min(
        100,
        Math.round(
          progress.completed.length /
          15 *
          100
        )
      );


    return shell(

      <div className="center catalog">

        <button
          type="button"
          className="back"
          onClick={() => go('menu')}
        >
          ←
        </button>


        <h1>
          📊 Mi progreso
        </h1>


        <div className="stats">

          <div>
            <b>
              ⭐ {progress.stars}
            </b>
            <small>
              Estrellas
            </small>
          </div>


          <div>
            <b>
              🧩 {progress.completed.length}
            </b>
            <small>
              Rompecabezas
            </small>
          </div>


          <div>
            <b>
              🎮 {progress.mathCorrect}
            </b>
            <small>
              Retos correctos
            </small>
          </div>

        </div>


        <div className="progress-card">

          <b>
            🎮 Juegos matemáticos
          </b>


          <div className="progress-bar">
            <i
              style={{
                width: `${mathPct}%`
              }}
            />
          </div>

          <small>
            {mathPct}%
          </small>


          <b>
            🧩 Rompecabezas
          </b>


          <div className="progress-bar">
            <i
              style={{
                width: `${puzPct}%`
              }}
            />
          </div>

          <small>{puzPct}%</small>
        </div>
        <ExtraProgress counts={progress.extraGames} rounds={progress.learningRounds} />

      </div>
    );
  }


  return null;
}


/* =========================================================
   PUZZLE GAME
   ========================================================= */

function PuzzleGame({
  puzzle,
  gender,
  count,
  onBack,
  onComplete
}) {

  useEffect(() => {

    try {

      startMusic(
        (puzzle?.index || 0) +
        (gender === 'nina' ? 4 : 0)
      );

    } catch (error) {
      console.warn(error);
    }


    const voiceTimer =
      setTimeout(() => {

        try {

          speakPuzzleInstruction(
            gender
          );

        } catch (error) {
          console.warn(error);
        }

      }, 0);


    return () => {

      clearTimeout(
        voiceTimer
      );

      stopMusic();

      try {
        window.speechSynthesis?.cancel();
      } catch (error) {
        console.warn(error);
      }

    };

  }, [puzzle, gender]);


  const [cols, rows] =
    gridFor[count];

  const total =
    cols * rows;


  const dibujo =
    useMemo(
      () =>
        puzzleSvgData(
          puzzle,
          gender
        ),
      [puzzle, gender]
    );


  const [foto, setFoto] = useState(null);
  useEffect(() => {
    const url = puzzleImageUrl(puzzle.index);
    const img = new Image();
    img.onload = () => setFoto(url);
    img.src = url;
  }, [puzzle]);
  const image = foto || dibujo;

  const [placed, setPlaced] =
    useState(
      () =>
        Array(total).fill(false)
    );


  const [pieces, setPieces] =
    useState(
      () =>
        shuffle(
          Array.from(
            { length: total },
            (_, i) => i
          )
        )
    );


  const [selected, setSelected] =
    useState(null);

  const [done, setDone] =
    useState(false);

  const [guideTarget, setGuideTarget] =
    useState(null);

  const [fails, setFails] = useState(0);
  const [dragging, setDragging] =
    useState(null);


  /* =======================================================
     COLOCAR PIEZA
     ======================================================= */

  const place = (
    piece,
    target
  ) => {

    if (done) {
      return;
    }


    if (piece !== target) {
      setFails(f => f + 1);

      wrongSound();

      setGuideTarget(piece);

      return;
    }


    pieceSound();
    setFails(0);


    setPlaced(previous => {

      const next =
        [...previous];

      next[target] = true;


      if (next.every(Boolean)) {

        setDone(true);

        winSound();

        speakPuzzleComplete(
          gender
        );

        setTimeout(
          onComplete,
          2100
        );
      }


      return next;
    });


    setPieces(previous =>
      previous.filter(
        value =>
          value !== piece
      )
    );


    setSelected(null);

    setGuideTarget(null);
  };


  /* =======================================================
     DRAG DE ESCRITORIO
     ======================================================= */

  const dragStart = (
    event,
    i
  ) => {

    setSelected(i);

    setGuideTarget(i);


    event.dataTransfer.setData(
      'text/plain',
      String(i)
    );


    event.dataTransfer.effectAllowed =
      'move';
  };


  const drop = (
    event,
    target
  ) => {

    event.preventDefault();


    const piece =
      Number(
        event.dataTransfer.getData(
          'text/plain'
        )
      );


    place(
      piece,
      target
    );
  };


  /* =======================================================
     ARRASTRAR CON DEDO
     ======================================================= */

  const pointerDown = (
    event,
    piece
  ) => {

    if (
      event.pointerType === 'mouse' &&
      event.button !== 0
    ) {
      return;
    }


    try {

      event.currentTarget.setPointerCapture(
        event.pointerId
      );

    } catch (error) {
      // Safari puede gestionar el pointer sin capture.
    }


    setSelected(piece);

    setGuideTarget(piece);


    setDragging({
      piece,
      x: event.clientX,
      y: event.clientY,
      startX: event.clientX,
      startY: event.clientY,
      moved: false
    });
  };


  const pointerMove = event => {

    if (!dragging) {
      return;
    }


    const distanceX =
      Math.abs(
        event.clientX -
        dragging.startX
      );


    const distanceY =
      Math.abs(
        event.clientY -
        dragging.startY
      );


    const moved =
      dragging.moved ||
      distanceX > 6 ||
      distanceY > 6;


    setDragging(previous => {

      if (!previous) {
        return null;
      }


      return {
        ...previous,
        x: event.clientX,
        y: event.clientY,
        moved
      };
    });


    const element =
      document.elementFromPoint(
        event.clientX,
        event.clientY
      );


    const slot =
      element?.closest?.(
        '[data-puzzle-slot]'
      );


    if (slot) {

      const target =
        Number(
          slot.dataset.puzzleSlot
        );


      if (
        target ===
        dragging.piece
      ) {

        setGuideTarget(
          target
        );
      }

    } else {

      setGuideTarget(
        dragging.piece
      );
    }
  };


  const pointerUp = async event => {

    if (!dragging) {
      return;
    }


    const {
      piece,
      moved
    } = dragging;


    const element =
      document.elementFromPoint(
        event.clientX,
        event.clientY
      );


    const slot =
      element?.closest?.(
        '[data-puzzle-slot]'
      );


    if (
      moved &&
      slot
    ) {

      const target =
        Number(
          slot.dataset.puzzleSlot
        );


      place(
        piece,
        target
      );

    } else if (moved) {

      /*
        La soltó fuera del tablero.
        La pieza vuelve a la bandeja.
      */

      wrongSound();

      setGuideTarget(
        piece
      );

    } else {

      /*
        No la arrastró:
        conservamos el modo tocar + tocar.
      */

      setSelected(
        piece
      );

      setGuideTarget(
        piece
      );


      try {

        await unlockAudio();


        speak(
          '¡Muy bien! Ahora busca su lugar.',
          gender,
          {
            rate: 1.05
          }
        );

      } catch (error) {
        console.warn(error);
      }


      setTimeout(() => {

        setGuideTarget(
          target =>
            target === piece
              ? null
              : target
        );

      }, 2600);
    }


    setDragging(null);


    try {

      event.currentTarget.releasePointerCapture(
        event.pointerId
      );

    } catch (error) {
      // No bloquear el juego.
    }
  };


  const pointerCancel = () => {

    setDragging(null);

    setGuideTarget(null);
  };


  /* =======================================================
     RESET
     ======================================================= */

  const reset = async () => {

    setPlaced(
      Array(total).fill(false)
    );


    setPieces(
      shuffle(
        Array.from(
          { length: total },
          (_, i) => i
        )
      )
    );


    setSelected(null);

    setGuideTarget(null);

    setDragging(null);

    setDone(false);


    try {

      await unlockAudio();

      speakPuzzleInstruction(
        gender
      );

    } catch (error) {
      console.warn(error);
    }
  };


  /* =======================================================
     RENDER PUZZLE
     ======================================================= */

  return (

    <main className="app">

      <section className="screen puzzle-screen jv-branded-screen">
        <div className="jv-brand-header"><Logo compact /></div>

        <button
          type="button"
          className="back"
          onClick={onBack}
        >
          ←
        </button>


        <div className="puzzle-page">

          <div className="puzzle-head">

            <div>

              <b>
                {puzzle.icon}{' '}
                {puzzle.name}
              </b>

              <small>
                {count} piezas
              </small>

            </div>


            <strong>
              🧩 {placed.filter(Boolean).length}/{total}
            </strong>

          </div>


          <div className="puzzle-layout">

            {/* TABLERO */}

            <div
              className="board"
              style={{
                gridTemplateColumns:
                  `repeat(${cols},1fr)`,

                gridTemplateRows:
                  `repeat(${rows},1fr)`,

                aspectRatio:
                  '10 / 7'
              }}
            >

              {Array.from(
                { length: total },
                (_, i) => (

                  <div
                    key={i}

                    data-puzzle-slot={i}

                    className={
                      `slot ` +
                      `${placed[i] ? 'filled' : ''} ` +
                      `${guideTarget === i && fails >= 2 ? 'guide-target' : ''}`
                    }

                    onDragOver={e =>
                      e.preventDefault()
                    }

                    onDrop={e =>
                      drop(
                        e,
                        i
                      )
                    }

                    onClick={() => {

                      if (
                        selected !== null &&
                        !dragging
                      ) {

                        place(
                          selected,
                          i
                        );
                      }

                    }}
                  >

                    {placed[i]
                      ? (
                        <Piece
                          i={i}
                          cols={cols}
                          rows={rows}
                          image={image}
                        />
                      )
                      : (
                        <Piece
                          i={i}
                          cols={cols}
                          rows={rows}
                          image={image}
                          guide
                        />
                      )
                    }

                  </div>

                )
              )}

            </div>


            {/* BANDEJA */}

            <div className="tray">

              <div className="puzzle-tools">

                <button
                  type="button"
                  className="reset-only"
                  onClick={reset}
                >
                  🔄 Reiniciar
                </button>

              </div>


              <div className="pieces">

                {pieces.map(i => (

                  <div
                    key={i}

                    draggable={
                      !dragging
                    }

                    onDragStart={e =>
                      dragStart(
                        e,
                        i
                      )
                    }

                    onPointerDown={e =>
                      pointerDown(
                        e,
                        i
                      )
                    }

                    onPointerMove={
                      pointerMove
                    }

                    onPointerUp={
                      pointerUp
                    }

                    onPointerCancel={
                      pointerCancel
                    }

                    className={
                      `piece-wrap ` +
                      `${selected === i ? 'selected-piece' : ''} ` +
                      `${dragging?.piece === i ? 'touch-dragging' : ''}`
                    }
                  >

                    <Piece suelta
                      i={i}
                      cols={cols}
                      rows={rows}
                      image={image}
                    />

                  </div>

                ))}

              </div>


              <p className="touch-help">
                👆 Toca una pieza y luego su lugar,
                o arrástrala con el dedo hasta el tablero.
              </p>

            </div>

          </div>

        </div>


        {/* PIEZA FLOTANTE PARA CELULAR */}

        {dragging?.moved && (

          <div
            className="touch-drag-preview"
            style={{
              left:
                `${dragging.x}px`,
              top:
                `${dragging.y}px`
            }}
          >

            <Piece suelta
              i={dragging.piece}
              cols={cols}
              rows={rows}
              image={image}
            />

          </div>

        )}

      </section>

    </main>
  );
}


/* =========================================================
   PIEZA
   ========================================================= */

function Piece({ i, cols, rows, image, guide = false, suelta = false }) {
  const id = useId();
  const w = 1000 / cols, h = 700 / rows, t = Math.min(w, h), m = t * 0.22;
  const c = i % cols, f = Math.floor(i / cols), x = c * w, y = f * h;
  const signo = (a, b) => ((a + b) % 2 ? 1 : -1);
  const lado = (ax, ay, bx, by, nx, ny, k) => {
    const P = (u, v) => `${ax + (bx - ax) * u + nx * v * t},${ay + (by - ay) * u + ny * v * t}`;
    return k && Math.round(ax + bx + ay + by) % 3 ? `L${P(0.36, 0)}C${P(0.22, 0.26 * k)} ${P(0.78, 0.26 * k)} ${P(0.64, 0)}L${P(1, 0)}` : `L${P(1, 0)}`;
  };
  const d = `M${x},${y}`
    + lado(x, y, x + w, y, 0, -1, f ? -signo(c, f - 1) : 0)
    + lado(x + w, y, x + w, y + h, 1, 0, c < cols - 1 ? -signo(c, f) : 0)
    + lado(x + w, y + h, x, y + h, 0, 1, f < rows - 1 ? signo(c, f) : 0)
    + lado(x, y + h, x, y, -1, 0, c ? signo(c - 1, f) : 0) + 'Z';
  const estilo = suelta ? { width: '100%', display: 'block' } : {
    position: 'absolute', left: `${-m / w * 100}%`, top: `${-m / h * 100}%`,
    width: `${(w + 2 * m) / w * 100}%`, height: `${(h + 2 * m) / h * 100}%`
  };
  return (
    <svg className="jig" viewBox={`${x - m} ${y - m} ${w + 2 * m} ${h + 2 * m}`} preserveAspectRatio="none" style={estilo}>
      <clipPath id={id}><path d={d} /></clipPath>
      <image href={image} width="1000" height="700" preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${id})`} opacity={guide ? 0.3 : 1} />
      <path d={d} fill="none" stroke={guide ? '#7b8db0' : '#fff'} strokeWidth="4" />
    </svg>
  );
}

/* =========================================================
   EXPORT
   ========================================================= */

export default App;