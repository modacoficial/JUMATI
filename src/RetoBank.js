export const shuffle = list => {
  const a=[...list]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a;
};
const q=(prompt,art,answer,b,c,sound)=>({prompt,art,answer:String(answer),options:[answer,b,c].map(String),sound});
const rows = data => data.trim().split('\n').map(line=>q(...line.split('|')));
const nouns=rows(`
¿Qué palabra representa la imagen?|apple|Manzana|Pera|Uva
¿Qué palabra representa la imagen?|pear|Pera|Manzana|Piña
¿Qué palabra representa la imagen?|banana|Plátano|Mango|Limón
¿Qué palabra representa la imagen?|grapes|Uvas|Fresa|Naranja
¿Qué palabra representa la imagen?|orange|Naranja|Sandía|Piña
¿Qué palabra representa la imagen?|strawberry|Fresa|Pera|Durazno
¿Qué palabra representa la imagen?|pineapple|Piña|Fresa|Limón
¿Qué palabra representa la imagen?|mango|Mango|Uvas|Plátano
¿Qué palabra representa la imagen?|watermelon|Sandía|Naranja|Manzana
¿Qué palabra representa la imagen?|lemon|Limón|Pera|Mango
¿Qué palabra representa la imagen?|peach|Durazno|Fresa|Piña
¿Qué palabra representa la imagen?|shoe|Zapato|Silla|Mesa
¿Qué palabra representa la imagen?|toothbrush|Cepillo|Lápiz|Libro
¿Qué palabra representa la imagen?|glasses|Lentes|Tijeras|Mochila
¿Qué palabra representa la imagen?|chair|Silla|Mesa|Cesta
¿Qué palabra representa la imagen?|table|Mesa|Silla|Casa
¿Qué palabra representa la imagen?|umbrella|Paraguas|Mochila|Libro
¿Qué palabra representa la imagen?|scissors|Tijeras|Lentes|Cepillo
¿Qué palabra representa la imagen?|backpack|Mochila|Zapato|Paraguas
¿Qué palabra representa la imagen?|book|Libro|Lápiz|Globo
`);
const words0=rows(`
¿Con qué letra empieza abeja?|bee|A|E|I
¿Con qué letra empieza elefante?|elephant|E|A|O
¿Con qué letra empieza iguana?|iguana|I|U|E
¿Con qué letra empieza oso?|bear|O|A|U
¿Con qué letra empieza uvas?|grapes|U|I|E
¿Con qué letra empieza manzana?|apple|M|P|S
¿Con qué letra empieza perro?|dog|P|B|R
¿Con qué letra empieza gato?|cat|G|C|T
¿Con qué letra empieza luna?|moon|L|M|N
¿Con qué letra empieza casa?|house|C|S|T
¿Con qué letra empieza flor?|flower|F|L|P
¿Con qué letra empieza rana?|frog|R|L|N
¿Con qué letra empieza tigre?|tiger|T|D|F
¿Con qué letra empieza vaca?|cow|V|G|P
¿Con qué letra empieza zapato?|shoe|Z|T|M
¿Con qué letra empieza silla?|chair|S|C|L
¿Con qué letra empieza nariz?|nose|N|M|R
¿Con qué letra empieza delfín?|dolphin|D|T|B
¿Con qué letra empieza jirafa?|giraffe|J|G|F
¿Con qué letra empieza ballena?|whale|B|P|V
`);
const words2=rows(`
¿Cuántas sílabas tiene manzana?|apple|3|2|4
¿Cuántas sílabas tiene mariposa?|butterfly|4|2|3
¿Cuántas sílabas tiene elefante?|elephant|4|3|5
¿Cuántas sílabas tiene perro?|dog|2|1|3
¿Cuántas sílabas tiene naranja?|orange|3|2|4
¿Cuántas sílabas tiene mochila?|backpack|3|2|4
¿Cuántas sílabas tiene cocodrilo?|crocodile|4|3|5
¿Cuántas sílabas tiene flor?|flower|1|2|3
¿Cuántas sílabas tiene paraguas?|umbrella|3|2|4
¿Cuántas sílabas tiene sandía?|watermelon|3|2|4
Completa: CA _ A|house|S|T|M
Completa: PA _ O|duck|T|L|M
Completa: _ RAFA|giraffe|JI|JA|JO
Completa: _ RRO|dog|PE|PA|PO
Completa: ZA _ TO|shoe|PA|PE|PI
¿Cuál es la palabra bien escrita?|rain|Lluvia|Yuvia|Lluviaa
¿Cuál es la palabra bien escrita?|tree|Árbol|Arból|Árvol
¿Cuál es la palabra bien escrita?|pencil|Lápiz|Lapís|Lápis
¿Cuál es la palabra bien escrita?|butterfly|Mariposa|Maripoza|Maripossa
¿Cuál es la palabra bien escrita?|toothbrush|Cepillo|Sepiyo|Cepiyo
`);
const words3=rows(`
¿Cuál es un sinónimo de feliz?|smile|Alegre|Triste|Rápido
¿Cuál es el antónimo de alto?|ruler|Bajo|Largo|Grande
¿Cuál es el plural de pez?|fish|Peces|Pezes|Pez
¿Cuál es el plural de lápiz?|pencil|Lápices|Lápizes|Lápiz
¿Cuál es el plural de árbol?|tree|Árboles|Árbols|Árbol
¿Cuál es el verbo en «Ana lee un libro»?|book|Lee|Ana|Libro
¿Cuál es el adjetivo en «La casa grande»?|house|Grande|Casa|La
¿Cuál es el sustantivo en «El perro corre»?|dog|Perro|El|Corre
¿Cuál es el diminutivo de gato?|cat|Gatito|Gatote|Gatera
¿Qué palabra rima con pato?|duck|Gato|Mesa|Sol
¿Qué palabra rima con limón?|lemon|Canción|Luna|Pera
¿Cuál es la palabra aguda con tilde?|lion|León|Árbol|Lápiz
¿Cuál es la palabra esdrújula?|banana|Plátano|Limón|Pera
¿Cuál es la palabra bien escrita?|horse|Caballo|Cavayo|Cabayo
¿Cuál lleva tilde correctamente?|dolphin|Delfín|Délfin|Delfin
¿Qué palabra completa «La niña corta con ___»?|scissors|tijeras|silla|zapato
¿Qué género tiene la palabra silla?|chair|Femenino|Masculino|Plural
¿Cuál es una oración interrogativa?|book|¿Qué lees?|Leo un cuento.|¡Qué lindo!
¿Con qué signo termina una pregunta?||?|!|.
¿Cuál es el antónimo de abrir?|umbrella|Cerrar|Subir|Mirar
`);
const animal0=rows(`
¿Qué animal ves?|dog|Perro|Gato|Vaca
¿Qué animal ves?|cat|Gato|Pato|Perro
¿Qué animal ves?|elephant|Elefante|Jirafa|Oso
¿Qué animal ves?|fish|Pez|Mariposa|Caballo
¿Qué animal ves?|cow|Vaca|Cerdo|Gallina
¿Qué animal ves?|lion|León|Tigre|Mono
¿Qué animal ves?|rabbit|Conejo|Ratón|Oveja
¿Qué animal ves?|frog|Rana|Tortuga|Pez
¿Qué animal ves?|horse|Caballo|Cebra|Vaca
¿Qué animal ves?|giraffe|Jirafa|León|Elefante
¿Qué animal ves?|butterfly|Mariposa|Abeja|Loro
¿Qué animal ves?|pig|Cerdo|Oveja|Vaca
¿Qué animal ves?|sheep|Oveja|Caballo|Cerdo
¿Qué animal ves?|monkey|Mono|Oso|Gato
¿Qué animal ves?|turtle|Tortuga|Rana|Pez
¿Qué animal ves?|penguin|Pingüino|Pato|Gallina
¿Qué animal ves?|panda|Panda|Tigre|Conejo
¿Qué animal ves?|owl|Búho|Loro|Gallina
¿Qué animal ves?|zebra|Cebra|Caballo|Jirafa
Escucha el sonido. ¿Qué animal es?|duck|Pato|Perro|Vaca|duck
`);
const animal1=rows(`
¿Qué animal vive en el agua?|fish|Pez|Gato|Gallina
¿Qué animal tiene una trompa?|elephant|Elefante|Jirafa|Mono
¿Qué animal tiene el cuello muy largo?|giraffe|Jirafa|Tortuga|Oso
Escucha el sonido. ¿Qué animal es?|duck|Pato|Perro|Vaca|duck
¿Qué animal tiene alas y puede volar?|butterfly|Mariposa|Pez|Conejo
¿Qué animal nos da leche?|cow|Vaca|Gallina|Pato
¿Qué animal tiene rayas negras y blancas?|zebra|Cebra|Jirafa|Vaca
¿Qué animal tiene un caparazón duro?|turtle|Tortuga|Conejo|Pato
¿Qué animal tiene orejas largas?|rabbit|Conejo|Pez|Loro
¿Qué animal tiene una melena?|lion|León|Perro|Ratón
¿Qué animal puede saltar de charco en charco?|frog|Rana|Gato|Caballo
¿Qué animal tiene ocho brazos?|octopus|Pulpo|Pez|Delfín
¿Qué animal tiene manchas negras y blancas y come bambú?|panda|Panda|Tigre|Mono
¿Qué animal produce miel?|bee|Abeja|Mariposa|Pato
¿Qué animal se cría por su lana?|sheep|Oveja|Gato|Gallina
¿Qué animal tiene un pico y plumas verdes?|parrot|Loro|Pez|Conejo
¿Qué animal se arrastra sin patas?|snake|Serpiente|Rana|Caballo
¿Qué animal tiene aletas y respira aire por un orificio?|dolphin|Delfín|Gallina|León
¿Qué animal tiene un hocico y suele revolcarse en barro?|pig|Cerdo|Búho|Jirafa
¿Qué animal pone huevos que comemos habitualmente?|chicken|Gallina|Perro|Gato
`);
const animal2=rows(`
¿Cuál de estos animales es herbívoro?|rabbit|Conejo|León|Tigre
¿Cuál vive principalmente en el océano?|dolphin|Delfín|Vaca|Mono
¿Cuál es un mamífero marino?|whale|Ballena|Pulpo|Pez
¿Cuál tiene plumas?|parrot|Loro|León|Pez
¿Cuál es un reptil?|crocodile|Cocodrilo|Oso|Gato
¿Cuál pone huevos y tiene plumas?|chicken|Gallina|Perro|Vaca
¿Cuál es carnívoro?|lion|León|Vaca|Conejo
¿Cuál es un insecto?|bee|Abeja|Rana|Ratón
¿Cuál es un anfibio?|frog|Rana|Tigre|Loro
¿Cuál tiene escamas y carece de patas?|snake|Serpiente|Mono|Oveja
¿Cuál es un invertebrado?|octopus|Pulpo|León|Rana
¿Cuál se alimenta principalmente de bambú?|panda|Panda|Lobo|Delfín
¿Cuál vive en zonas frías y nada, pero no vuela?|penguin|Pingüino|Loro|Tigre
¿Cuál respira por branquias durante toda su vida?|fish|Pez|Ballena|Delfín
¿Cuál usa su largo cuello para alcanzar hojas altas?|giraffe|Jirafa|Ratón|Cerdo
¿Cuál tiene grandes incisivos para roer?|mouse|Ratón|Tortuga|Gallina
¿Cuál usa ecolocalización para orientarse?|dolphin|Delfín|Vaca|Gallina
¿Cuál tiene alas cubiertas de escamas diminutas?|butterfly|Mariposa|Loro|Gallina
¿Cuál cuida a sus crías en una bolsa?|koala|Koala|Conejo|Gato
¿Cuál tiene un caparazón unido a su esqueleto?|turtle|Tortuga|Serpiente|Cocodrilo
`);
const animal3=rows(`
¿Cuál de estos animales es un omnívoro?|bear|Oso pardo|León|Conejo
¿Cuál pasa por metamorfosis al crecer?|butterfly|Mariposa|Vaca|Perro
¿Qué animal participa en la polinización?|bee|Abeja|Delfín|Cerdo
¿Cuál es un mamífero marino y no un pez?|whale|Ballena|Pez|Pulpo
¿Cuál tiene un esqueleto externo y seis patas?|bee|Abeja|Rana|Loro
¿Cuál tiene un pico adaptado para romper semillas?|parrot|Loro|Vaca|Delfín
¿Cuál es un reptil que regula su temperatura con el ambiente?|iguana|Iguana|Gato|Panda
¿Cuál de estos animales muda la piel periódicamente?|snake|Serpiente|Caballo|Gallina
¿Cuál es un depredador que caza en manadas?|wolf|Lobo|Oveja|Conejo
¿Cuál es un molusco con ocho brazos?|octopus|Pulpo|Cocodrilo|Pez
¿Cuál tiene plumas adaptadas para nadar?|penguin|Pingüino|Ratón|Tortuga
¿Cuál es un herbívoro rumiante?|cow|Vaca|Tigre|Pulpo
¿Cuál es un marsupial?|koala|Koala|Lobo|Oso pardo
¿Cuál puede regenerar ciertas partes del cuerpo, como su cola?|iguana|Iguana|Caballo|León
¿Cuál localiza presas con gran capacidad auditiva durante la noche?|owl|Búho|Vaca|Elefante
¿Cuál tiene una trompa muscular para beber y manipular objetos?|elephant|Elefante|Cebra|Tigre
¿Cuál utiliza tinta como defensa?|octopus|Pulpo|Loro|Oso
¿Cuál puede respirar por la piel además de los pulmones?|frog|Rana|Gallina|León
¿Cuál tiene adaptaciones para alcanzar gran velocidad al nadar y usa ecolocalización?|dolphin|Delfín|Tortuga|Vaca
¿Cuál tiene dientes afilados y piel con escamas duras?|crocodile|Cocodrilo|Conejo|Panda
`);
const body0=rows(`
¿Con qué parte vemos?|eye|Ojos|Manos|Pies
¿Con qué parte escuchamos?|ear|Oídos|Rodillas|Manos
¿Con qué parte olemos?|nose|Nariz|Boca|Ojos
¿Qué parte usamos para caminar?|foot|Pies|Ojos|Orejas
¿Con qué parte aplaudimos?|hand|Manos|Nariz|Cabeza
¿Con qué parte sonreímos?|mouth|Boca|Pie|Codo
¿Qué parte usamos para masticar?|tooth|Dientes|Ojos|Pies
¿Qué parte doblamos al arrodillarnos?|knee|Rodilla|Nariz|Oreja
¿Qué parte doblamos en el brazo?|elbow|Codo|Rodilla|Pie
¿Qué parte sostiene la cabeza?|neck|Cuello|Tobillo|Mano
¿Qué parte nos permite saborear?|tongue|Lengua|Oreja|Pelo
¿Qué parte peinamos?|hair|Cabello|Manos|Nariz
¿Qué parte está al final de la pierna?|foot|Pie|Codo|Mano
¿Qué parte está entre la mano y el brazo?|wrist|Muñeca|Rodilla|Tobillo
¿Qué parte rodea la boca al dar un beso?|lips|Labios|Ojos|Dientes
¿Cuántos dedos tiene una mano?|hand|5|4|6
¿Qué parte cubre nuestro cuerpo?|skin|Piel|Diente|Ojo
¿Qué parte levantamos para saludar?|arm|Brazo|Nariz|Oreja
¿Qué parte une la pierna y el pie?|ankle|Tobillo|Codo|Cuello
¿Qué órgano late dentro del pecho?|heart|Corazón|Oído|Lengua
`);
const body1=rows(`
¿Qué órgano bombea sangre?|heart|Corazón|Cerebro|Estómago
¿Qué sentido nos permite escuchar música?|ear|Oído|Gusto|Olfato
¿Qué sentido nos permite ver los colores?|eye|Vista|Oído|Tacto
¿Qué sentido nos ayuda a percibir olores?|nose|Olfato|Vista|Gusto
¿Qué sentido usamos al probar una fruta?|tongue|Gusto|Oído|Vista
¿Qué sentido permite sentir una caricia?|skin|Tacto|Gusto|Olfato
¿Qué órgano está protegido por el cráneo?|brain|Cerebro|Corazón|Estómago
¿Qué nos permite masticar los alimentos?|tooth|Dientes|Ojos|Pies
¿Qué órganos usamos para respirar?|lungs|Pulmones|Riñones|Oídos
¿Qué sostiene nuestro cuerpo por dentro?|skeleton|Esqueleto|Pelo|Uñas
¿Qué articulación doblamos para sentarnos?|knee|Rodilla|Codo|Muñeca
¿Qué parte une el brazo con la mano?|wrist|Muñeca|Cuello|Tobillo
¿Qué parte del cuerpo une el pie con la pierna?|ankle|Tobillo|Codo|Cuello
¿Cuántos dedos tenemos normalmente en las dos manos?|hand|10|5|8
¿Qué órgano recibe la comida después del esófago?|stomach|Estómago|Corazón|Cerebro
¿Qué parte usamos para agarrar un lápiz?|hand|Mano|Pie|Oreja
¿Qué parte rodea y protege los órganos del pecho?|ribcage|Costillas|Dedos|Dientes
¿Qué parte nos permite sentir la temperatura al tocar algo?|skin|Piel|Dientes|Cabello
¿Qué órganos producen la orina?|kidneys|Riñones|Pulmones|Ojos
¿Qué órgano nos ayuda a recordar y pensar?|brain|Cerebro|Nariz|Corazón
`);
const body2=rows(`
¿Qué órganos toman oxígeno del aire?|lungs|Pulmones|Riñones|Oídos
¿Dónde comienza la digestión de los alimentos?|mouth|Boca|Corazón|Pulmones
¿Qué órgano coordina movimientos y pensamientos?|brain|Cerebro|Estómago|Piel
¿Qué estructura sostiene el cuerpo?|skeleton|Esqueleto|Cabello|Piel
¿Qué sentido detecta frío y calor?|skin|Tacto|Oído|Gusto
¿Qué articulación permite doblar el brazo?|elbow|Codo|Rodilla|Tobillo
¿Qué órgano impulsa la sangre por el cuerpo?|heart|Corazón|Hígado|Cerebro
¿Qué órgano mezcla los alimentos con jugos digestivos?|stomach|Estómago|Piel|Pulmón
¿Qué órgano produce bilis para ayudar a digerir grasas?|liver|Hígado|Corazón|Cerebro
¿En qué órgano se absorbe la mayor parte de los nutrientes?|intestine|Intestino delgado|Pulmón|Corazón
¿Qué órganos filtran la sangre para producir orina?|kidneys|Riñones|Pulmones|Ojos
¿Qué estructura protege los pulmones?|ribcage|Caja torácica|Muñeca|Pie
¿Qué conecta los músculos con los huesos?|tendon|Tendones|Dientes|Pelo
¿Qué células transportan la mayor parte del oxígeno en sangre?|red-blood-cells|Glóbulos rojos|Glóbulos blancos|Plaquetas
¿Qué órgano protege el cuerpo del exterior?|skin|Piel|Cerebro|Estómago
¿Qué parte percibe el sabor dulce o salado?|tongue|Lengua|Oído|Nariz
¿Qué parte del cuerpo tiene articulaciones para sujetar objetos?|hand|Mano|Cabello|Nariz
¿Qué órgano permite captar la luz?|eye|Ojo|Oído|Lengua
¿Qué órgano participa en el equilibrio y la audición?|ear|Oído|Boca|Mano
¿Qué parte nos ayuda a percibir aromas?|nose|Nariz|Diente|Rodilla
`);
const body3=rows(`
¿Qué sistema transporta sangre por el cuerpo?|heart|Circulatorio|Digestivo|Óseo
¿Qué órgano absorbe la mayor parte de los nutrientes?|intestine|Intestino delgado|Corazón|Pulmón
¿Qué órganos filtran la sangre para producir orina?|kidneys|Riñones|Pulmones|Ojos
¿Qué tejido se contrae y permite mover el esqueleto?|arm|Músculo|Cabello|Esmalte
¿Qué sistema realiza el intercambio de gases?|lungs|Respiratorio|Digestivo|Urinario
¿Cuál es el órgano más grande del cuerpo humano?|skin|Piel|Corazón|Cerebro
¿Qué parte del ojo controla cuánta luz entra?|eye|Iris|Pestaña|Párpado
¿Qué órgano produce bilis?|liver|Hígado|Estómago|Corazón
¿Qué órgano realiza gran parte de la digestión de proteínas?|stomach|Estómago|Oído|Corazón
¿Qué componente de la sangre transporta oxígeno?|red-blood-cells|Glóbulos rojos|Plaquetas|Glóbulos blancos
¿Qué estructura une un músculo con un hueso?|tendon|Tendón|Arteria|Vena
¿Qué huesos protegen corazón y pulmones?|ribcage|Costillas|Falanges|Fémur
¿En qué sistema se integra el cerebro?|brain|Nervioso|Digestivo|Óseo
¿Qué estructura actúa como barrera frente a microbios?|skin|Piel|Hígado|Esófago
¿Qué órgano percibe los sonidos y ayuda al equilibrio?|ear|Oído|Ojo|Nariz
¿Qué parte del cuerpo alberga las papilas gustativas?|tongue|Lengua|Dientes|Labios
¿Qué tipo de articulación permite flexionar el codo?|elbow|Bisagra|Fija|Esférica
¿Qué sistema forman principalmente los huesos?|skeleton|Óseo|Nervioso|Digestivo
¿Qué órgano tiene cavidades llamadas aurículas y ventrículos?|heart|Corazón|Cerebro|Pulmón
¿Qué órganos contienen alvéolos?|lungs|Pulmones|Riñones|Estómago
`);
export const BANKS={words:[words0,nouns,words2,words3],animals:[animal0,animal1,animal2,animal3],body:[body0,body1,body2,body3]};
const items=['apple','banana','grapes','pear','orange','strawberry','pineapple','mango','lemon','peach'];
const itemNames=['manzanas','plátanos','racimos de uvas','peras','naranjas','fresas','piñas','mangos','limones','duraznos'];
export const ANIMAL_ART={'Perro':'dog','Gato':'cat','Vaca':'cow','Elefante':'elephant','Jirafa':'giraffe','Oso':'bear','Pez':'fish','Mariposa':'butterfly','Caballo':'horse','Cerdo':'pig','Gallina':'chicken','León':'lion','Tigre':'tiger','Mono':'monkey','Conejo':'rabbit','Ratón':'mouse','Oveja':'sheep','Rana':'frog','Tortuga':'turtle','Cebra':'zebra','Abeja':'bee','Loro':'parrot','Pato':'duck','Pingüino':'penguin','Panda':'panda','Búho':'owl','Pulpo':'octopus','Delfín':'dolphin','Serpiente':'snake','Ballena':'whale','Cocodrilo':'crocodile','Koala':'koala','Lobo':'wolf','Oso pardo':'bear','Iguana':'iguana'};
export const BODY_ART={'Ojos':'eye','Oídos':'ear','Escuchar':'ear','Oído':'ear','Vista':'eye','Ojo':'eye','Manos':'hand','Mano':'hand','Pies':'foot','Pie':'foot','Rodillas':'knee','Rodilla':'knee','Nariz':'nose','Boca':'mouth','Oreja':'ear','Orejas':'ear','Codo':'elbow','Cuello':'neck','Tobillo':'ankle','Muñeca':'wrist','Lengua':'tongue','Cabello':'hair','Pelo':'hair','Labios':'lips','Dientes':'tooth','Diente':'tooth','Piel':'skin','Brazo':'arm','Corazón':'heart','Cerebro':'brain','Estómago':'stomach','Pulmones':'lungs','Pulmón':'lungs','Riñones':'kidneys','Esqueleto':'skeleton','Costillas':'ribcage','Intestino delgado':'intestine','Hígado':'liver','Tacto':'skin','Olfato':'nose','Gusto':'tongue','Músculo':'arm','Tendón':'tendon','Tendones':'tendon','Glóbulos rojos':'red-blood-cells','Caja torácica':'ribcage'};
export const MATH=['count','sum','sub','seq','multiply','divide'];
function mathQ(type,level,a,b,art,name){
 const junior=level<2, count=type==='count', mul=type==='multiply', div=type==='divide';
 let answer,prompt,help,board,groups,objects;
 if(count&&junior){answer=a;prompt='Cuenta los dibujos';help='Toca los objetos y selecciona la cantidad correcta.';objects={a,art,name,touch:true};}
 else if(count){answer=a;let h=Math.floor(a/100),t=Math.floor(a/10)%10,u=a%10;prompt='¿Qué número se forma?';help='Observa las centenas, decenas y unidades y selecciona el número.';board=[...(level===3?[h+' centenas']:[]),t+' decenas',u+' unidades'];}
 else if(type==='seq'){answer=a+3*b;prompt='¿Qué número sigue?';help='Observa el patrón de los números y elige el que sigue.';board=[a,a+b,a+2*b,'?'];}
 else if(mul){answer=a*b;prompt='¿Cuánto es '+a+' × '+b+'?';help='Hay '+a+' niños y cada uno necesita '+b+' manzanas. ¿Cuántas manzanas necesitas en total?';if(a*b<=36)groups={a,b,reveal:true,total:a*b};}
 else if(div){answer=b;prompt='¿Cuánto es '+a*b+' ÷ '+a+'?';help='Tienes '+a*b+' manzanas y quieres repartirlas entre '+a+' niños en partes iguales. ¿Cuántas manzanas le tocan a cada niño?';if(a*b<=36)groups={a,b,reveal:false,total:a*b};}
 else {answer=type==='sum'?a+b:a-b;prompt='¿Cuánto es '+a+(type==='sum'?' + ':' − ')+b+'?';help=type==='sum'?'Suma las dos cantidades y selecciona el resultado.':'Resta la segunda cantidad a la primera y selecciona el resultado.';board=[a,type==='sum'?'+':'−',b,'=','?'];if(junior)objects={a,b,art,name,subtract:type==='sub'};}
 const wrong=shuffle([...new Set([answer+1,answer-1,answer+2,answer-2,answer+10])].filter(n=>n>=0&&n!==answer)).slice(0,2);
 const spoken=mul?'¿Cuánto es '+a+' por '+b+'?':div?'¿Cuánto es '+a*b+' entre '+a+'?':type==='sum'?'¿Cuánto es '+a+' más '+b+'?':type==='sub'?'¿Cuánto es '+a+' menos '+b+'?':prompt;
 return {prompt,help,spoken,answer:String(answer),options:shuffle([String(answer),...wrong.map(String)]),board,groups,objects,key:[type,a,b,count&&junior?art:''].join(':')};
}
export function makeRound(type,level){
 if(BANKS[type])return shuffle(BANKS[type][level]).map(item=>({...item,options:shuffle(item.options)}));
 const out=[],seen=new Set(),junior=level<2;
 const add=(a,b,i=0)=>{const idx=i%items.length;const v=mathQ(type,level,a,b,items[idx],itemNames[idx]);if(!seen.has(v.key)){seen.add(v.key);out.push(v);}};
 if(type==='count'){if(junior){for(let i=0;i<items.length;i++)for(let a=1;a<=(level===0?5:10);a++)add(a,0,i);}else for(let a=level===3?100:10;a<=(level===3?999:99);a++)add(a,0);}
 else if(type==='seq'){for(let a=1;a<=(junior?10:40);a++)for(let b=1;b<=(level===0?1:level===1?3:level===2?10:20);b++)add(a,b);}
 else if(type==='multiply'||type==='divide'){for(let a=2;a<=(level===0?4:level===1?5:level===2?10:12);a++)for(let b=1;b<=(level===0?4:level===1?5:level===2?10:12);b++)add(a,b);}
 else {const max=level===0?5:level===1?10:level===2?60:120;for(let a=1;a<=max;a++)for(let b=1;b<=(junior?max:Math.min(max,35));b++){if(type==='sub'&&b>a)continue;if(type==='sum'&&level===0&&a+b>5)continue;add(a,b,(a+b)%items.length);}}
 return shuffle(out).slice(0,10);
}
