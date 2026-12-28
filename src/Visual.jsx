import React, { useState } from 'react';

const SYMBOLS = {
  '🍎':'apple', '🐶':'dog', '🐠':'fish', '🐟':'fish', '🦋':'butterfly', '🚗':'car', '⭐':'star',
  '🎈':'balloon','🐰':'rabbit','🐇':'rabbit','🍌':'banana','🐱':'cat','🐝':'bee','🐘':'elephant',
  '🐻':'bear','🦎':'iguana','🍇':'grapes','🏠':'house','✋':'hand','👏':'hand','🦆':'duck',
  '🌙':'moon','🌸':'flower','🌷':'flower','🌼':'flower','🦒':'giraffe','🐸':'frog','🐬':'dolphin','🐢':'turtle',
  '👁️':'eye','👁':'eye','👀':'eye','👂':'ear','👃':'nose','🦷':'tooth','👄':'mouth','❤️':'heart','❤':'heart',
  '🧠':'brain','🫁':'lungs','🦴':'skeleton','🧺':'basket','📖':'book','📚':'book',
  '🦁':'lion','🐮':'cow','🐵':'monkey','🐒':'monkey','🐴':'horse','🐷':'pig','🐑':'sheep','🐅':'tiger',
  '🐕':'dog','🌧️':'rain','📏':'ruler','🌳':'tree','😊':'smile','✏️':'pencil','🎁':'gift','🌊':'wave','🪽':'wing','🥛':'milk','🐾':'paw','🪶':'feather','🥚':'egg','🌍':'earth','🚶':'walking','🎵':'music-note','❄️':'snowflake','💪':'arm','🍲':'soup','💧':'water','🧍':'person','🐧':'penguin','🐼':'panda','🐨':'koala','🦓':'zebra','🦉':'owl','🐳':'whale','🐋':'whale','🐊':'crocodile',
  '🐔':'chicken','🐭':'mouse','🐍':'snake','🐙':'octopus','🦜':'parrot'
};

const BASE = import.meta.env.BASE_URL;
export function visualUrl(key) {
  return BASE + 'imagenes/realistas/' + key + '.jpg';
}
export function puzzleImageUrl(index) {
  return visualUrl('puzzle-' + String(Number(index)+1).padStart(2,'0'));
}

function PictureImage({src, fallback, alt, className}) {
 const [failed,setFailed] = useState(false);
 if(failed) return <span className={'jv-fallback '+className} aria-hidden={alt==='' ? true:undefined}>{fallback}</span>;
 return <img className={'jv-picture '+className} src={src} alt={alt} draggable="false" onError={()=>setFailed(true)} />;
}

export function Visual({symbol, name, alt='', className=''}) {
 const id=name||SYMBOLS[symbol];
 if(!id)return <span className={'jv-fallback '+className} aria-hidden={alt===''?true:undefined}>{symbol}</span>;
 const src=visualUrl(id);
 return <PictureImage key={src} src={src} fallback={symbol||alt} alt={alt} className={className}/>;
}
