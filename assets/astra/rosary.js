(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const es = document.documentElement.lang === 'es';
  const t = (english, spanish) => es ? spanish : english;
  const groups = {joyful:'Gozosos', sorrowful:'Dolorosos', luminous:'Luminosos', glorious:'Gloriosos'};
  const stylesEs = {'Rose Gold':'Oro rosa',Gold:'Oro',Silver:'Plata',Crystal:'Cristal',Classic:'Clásico',Wooden:'Madera',Rope:'Cuerda'};
  const groupName = key => es ? 'Misterios ' + groups[key] : capital(key) + ' Mysteries';
  const {sets, prayers} = es ? {
  "sets": {
    "joyful": [
      {
        "title": "La Anunciación",
        "text": "María recibe con confianza la invitación de Dios. Pide un corazón capaz de decir que sí."
      },
      {
        "title": "La Visitación",
        "text": "María sale sin demora a ayudar a Isabel. Pide generosidad en las tareas de cada día."
      },
      {
        "title": "El nacimiento de Jesús",
        "text": "Jesús nace en la pobreza y la ternura. Descansa en la humildad de Belén."
      },
      {
        "title": "La Presentación",
        "text": "María y José ofrecen a Jesús en el templo. Ofrece esta oración con las manos abiertas."
      },
      {
        "title": "El Niño Jesús perdido y hallado en el templo",
        "text": "Encuentran a Jesús entre los maestros. Pide paciencia cuando Dios parece oculto."
      }
    ],
    "luminous": [
      {
        "title": "El bautismo en el Jordán",
        "text": "El Padre llama a Jesús su Hijo amado. Recuerda la dignidad que Dios te da."
      },
      {
        "title": "Las bodas de Caná",
        "text": "María nos invita a hacer lo que Jesús nos diga. Preséntale lo que sientes vacío."
      },
      {
        "title": "El anuncio del Reino",
        "text": "Jesús nos llama a la conversión y a la misericordia. Deja que renueve algo pequeño en ti."
      },
      {
        "title": "La Transfiguración",
        "text": "La gloria de Cristo brilla en el monte. Pide luz para dar el siguiente paso."
      },
      {
        "title": "La institución de la Eucaristía",
        "text": "Jesús se entrega como alimento. Recibe su cercanía con gratitud."
      }
    ],
    "sorrowful": [
      {
        "title": "La agonía en el huerto",
        "text": "Jesús reza en medio del miedo y la tristeza. Confíale lo que te pesa."
      },
      {
        "title": "La flagelación",
        "text": "Cristo sufre la violencia sin odio. Pide sanación y misericordia."
      },
      {
        "title": "La coronación de espinas",
        "text": "Se burlan de Jesús como rey. Pide humildad y valor ante las dificultades."
      },
      {
        "title": "Jesús con la cruz a cuestas",
        "text": "Jesús sigue caminando bajo la cruz. Deja que te acompañe y lleve tus cargas."
      },
      {
        "title": "La Crucifixión",
        "text": "El amor permanece hasta el final. Quédate junto a la cruz con María."
      }
    ],
    "glorious": [
      {
        "title": "La Resurrección",
        "text": "El sepulcro está vacío y la esperanza vive. Pide la fe de la Pascua."
      },
      {
        "title": "La Ascensión",
        "text": "Jesús vuelve al Padre y envía a la Iglesia. Pídele que oriente tus pasos."
      },
      {
        "title": "La venida del Espíritu Santo",
        "text": "El Espíritu da valor y enciende el corazón. Pide los dones que necesitas hoy."
      },
      {
        "title": "La Asunción de María",
        "text": "María es llevada al cielo. Confía en lo que Dios te tiene preparado."
      },
      {
        "title": "La coronación de María",
        "text": "María es coronada reina y madre. Confía tu oración a su cuidado."
      }
    ]
  },
  "prayers": {
    "father": {
      "title": "Padrenuestro",
      "text": "Padre nuestro, que estás en el cielo, santificado sea tu nombre. Venga a nosotros tu reino. Hágase tu voluntad en la tierra como en el cielo.\n\nDanos hoy nuestro pan de cada día. Perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden. No nos dejes caer en la tentación y líbranos del mal. Amén."
    },
    "mary": {
      "title": "Avemaría",
      "text": "Dios te salve, María, llena eres de gracia. El Señor es contigo. Bendita tú eres entre todas las mujeres y bendito es el fruto de tu vientre, Jesús.\n\nSanta María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén."
    },
    "glory": {
      "title": "Gloria",
      "text": "Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén."
    },
    "fatima": {
      "title": "Oración de Fátima",
      "text": "Oh Jesús mío, perdona nuestros pecados, líbranos del fuego del infierno, lleva al cielo a todas las almas, especialmente a las más necesitadas de tu misericordia."
    }
  }
} : {
  "sets": {
    "joyful": [
      {
        "title": "The Annunciation",
        "text": "Mary receives God’s invitation with trust. Ask for a heart that can say yes."
      },
      {
        "title": "The Visitation",
        "text": "Mary goes quickly to serve Elizabeth. Pray for generous love in ordinary duties."
      },
      {
        "title": "The Nativity",
        "text": "Jesus is born in poverty and tenderness. Rest with the humility of Bethlehem."
      },
      {
        "title": "The Presentation",
        "text": "Mary and Joseph offer Jesus in the temple. Offer this prayer with open hands."
      },
      {
        "title": "The Finding in the Temple",
        "text": "Jesus is found among the teachers. Ask for patience when God feels hidden."
      }
    ],
    "luminous": [
      {
        "title": "The Baptism in the Jordan",
        "text": "The Father names Jesus beloved. Listen for the dignity God gives you."
      },
      {
        "title": "The Wedding at Cana",
        "text": "Mary points to Jesus: do whatever he tells you. Bring him what feels empty."
      },
      {
        "title": "The Proclamation of the Kingdom",
        "text": "Jesus calls for conversion and mercy. Let one small place be renewed."
      },
      {
        "title": "The Transfiguration",
        "text": "Christ’s glory shines on the mountain. Pray for light enough for the next step."
      },
      {
        "title": "The Institution of the Eucharist",
        "text": "Jesus gives himself as food. Receive his nearness with gratitude."
      }
    ],
    "sorrowful": [
      {
        "title": "The Agony in the Garden",
        "text": "Jesus prays through fear and sorrow. Bring him what you are carrying."
      },
      {
        "title": "The Scourging at the Pillar",
        "text": "Christ suffers violence without hatred. Pray for healing and mercy."
      },
      {
        "title": "The Crowning with Thorns",
        "text": "Jesus is mocked as king. Ask for humility and courage under pressure."
      },
      {
        "title": "The Carrying of the Cross",
        "text": "Jesus keeps walking under the cross. Let him walk with your burdens."
      },
      {
        "title": "The Crucifixion",
        "text": "Love remains to the end. Stay near the cross with Mary."
      }
    ],
    "glorious": [
      {
        "title": "The Resurrection",
        "text": "The tomb is empty and hope is alive. Ask for Easter faith."
      },
      {
        "title": "The Ascension",
        "text": "Jesus returns to the Father and sends the Church. Pray for purpose."
      },
      {
        "title": "The Descent of the Holy Spirit",
        "text": "The Spirit gives courage and fire. Ask for the gifts you need today."
      },
      {
        "title": "The Assumption of Mary",
        "text": "Mary is drawn into heaven. Hope in the destiny God prepares."
      },
      {
        "title": "The Coronation of Mary",
        "text": "Mary is crowned as queen and mother. Entrust your prayer to her care."
      }
    ]
  },
  "prayers": {
    "father": {
      "title": "Our Father",
      "text": "Our Father, who art in heaven, hallowed be thy name, thy kingdom come, thy will be done on earth as it is in heaven.\n\nGive us this day our daily bread, and forgive us our trespasses as we forgive those who trespass against us, and lead us not into temptation, but deliver us from evil. Amen."
    },
    "mary": {
      "title": "Hail Mary",
      "text": "Hail Mary, full of grace, the Lord is with thee, blessed art thou among women, and blessed is the fruit of thy womb, Jesus.\n\nHoly Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen."
    },
    "glory": {
      "title": "Glory Be",
      "text": "Glory be to the Father, and to the Son, and to the Holy Spirit, as it was in the beginning, is now, and ever shall be, world without end. Amen."
    },
    "fatima": {
      "title": "Fatima Prayer",
      "text": "O my Jesus, forgive us our sins, save us from the fires of hell, lead all souls to heaven, especially those in most need of thy mercy."
    }
  }
};
  const waveforms = {"grace": {"bars": [0.0, 0.0, 0.0, 0.0, 0.0, 0.004, 0.011, 0.283, 0.916, 1.0, 0.821, 0.841, 0.677, 0.561, 0.306, 0.689, 0.749, 0.268, 0.779, 0.601, 0.219, 0.073, 0.225, 0.666, 0.778, 0.872, 0.579, 0.376, 0.557, 0.186, 0.528, 0.448, 0.25, 0.045, 0.044, 0.044, 0.208, 0.932, 0.439, 0.504, 0.863, 0.503, 0.759, 0.858, 0.557, 0.647, 0.727, 0.573, 0.683, 0.549, 0.518, 0.313, 0.075, 0.082, 0.695, 0.615, 0.95, 0.385, 0.521, 0.482, 0.49, 0.123, 0.687, 0.4, 0.29, 0.677, 0.52, 0.569, 0.471, 0.425, 0.302, 0.558, 0.322, 0.364, 0.089, 0.068, 0.041, 0.058, 0.067, 0.053, 0.393, 0.956, 0.744, 0.824, 0.849, 0.745, 0.602, 0.416, 0.441, 0.786, 0.578, 0.621, 0.279, 0.721, 0.647, 0.135, 0.069, 0.059, 0.218, 0.803, 0.591, 0.549, 0.655, 0.122, 0.694, 0.589, 0.45, 0.09, 0.058, 0.088, 0.207, 0.853, 0.868, 0.723, 0.332, 0.457, 0.773, 0.739, 0.483, 0.713, 0.385, 0.501, 0.22, 0.072, 0.047, 0.033, 0.047, 0.621, 0.545, 0.333, 0.052, 0.028, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], "duration": 14.93}, "dom": {"bars": [0.0, 0.0, 0.0, 0.0, 0.0, 0.057, 0.753, 0.981, 1.0, 0.917, 0.797, 0.536, 0.14, 0.02, 0.041, 0.729, 0.816, 0.486, 0.891, 0.594, 0.233, 0.202, 0.072, 0.017, 0.018, 0.564, 0.705, 0.709, 0.473, 0.57, 0.355, 0.657, 0.442, 0.136, 0.026, 0.03, 0.026, 0.015, 0.812, 0.76, 0.625, 0.916, 0.39, 0.956, 0.906, 0.877, 0.759, 0.747, 0.694, 0.548, 0.236, 0.073, 0.093, 0.079, 0.243, 0.599, 0.809, 0.531, 0.586, 0.629, 0.509, 0.305, 0.647, 0.621, 0.456, 0.801, 0.663, 0.666, 0.587, 0.425, 0.185, 0.017, 0.072, 0.546, 0.458, 0.341, 0.182, 0.114, 0.013, 0.015, 0.014, 0.015, 0.019, 0.687, 0.917, 0.902, 0.912, 0.855, 0.859, 0.762, 0.791, 0.403, 0.823, 0.768, 0.301, 0.073, 0.047, 0.283, 0.911, 0.632, 0.747, 0.875, 0.303, 0.593, 0.596, 0.428, 0.26, 0.063, 0.052, 0.094, 0.734, 0.868, 0.781, 0.6, 0.522, 0.784, 0.746, 0.61, 0.677, 0.383, 0.476, 0.376, 0.067, 0.028, 0.012, 0.013, 0.285, 0.442, 0.406, 0.255, 0.033, 0.012, 0.009, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], "duration": 15.434}};
  const capital = value => value[0].toUpperCase() + value.slice(1);
  const schedule = ['glorious','joyful','sorrowful','glorious','luminous','sorrowful','joyful'];
  const days = es ? ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'] : ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const session = $('#session');
  const options = $('#options');
  const audio = $('#audio');
  const now = new Date().getDay();
  let selected = now;
  let group = schedule[now];
  let step = 0;
  let voice = 'grace';
  let speed = 1;
  let autoAdvance = true;
  let audioOwner = '';
  let audioKey = '';
  let audioRequest = 0;
  let pending = false;

  // The iOS rosary starts at the lower right and follows the loop anticlockwise.
const styles = {
  'Classic': ['#fffef7','#d4bd8c','#fffdf5','#e5dfc9'],
  'Wooden': ['#d08b4d','#572408','#fff5df','#d1a881'],
  'Rope': ['#e4c284','#72502c','#fff7e8','#d9c5ae'],
  'Crystal': ['#8ad1ee','#2a6e96','#eefbff','#c5e0f1'],
  'Silver': ['#f4fbff','#63708c','#f7faff','#c7d4e6'],
  'Gold': ['#ffe987','#a25a05','#fff7df','#f1d091'],
  'Rose Gold': ['#f7b3a2','#903d32','#fff8f3','#edc1b4']
};
let style = 'Rose Gold';
let dragY = 0;
const canvas = document.querySelector('#decade-canvas');
const context = canvas.getContext('2d');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let animation;
let focus = 0;

function rosaryLayout(w,h) {
  const beads = [];
  for (let decade = 0; decade < 5; decade++) {
    for (let n = 0; n <= 10; n++) {
      const unit = decade * 11 + (n ? 1.64 + (n-1) * .82 : 0);
      const angle = (54 - 290 * unit / 55) * Math.PI / 180;
      const droop = Math.max(0, Math.sin(angle));
      const x = .5 + Math.cos(angle)*.418*(1-droop*.09) +
                Math.sin(angle*1.55-.2)*.008 + Math.sin(unit*1.37+.6)*.0028;
      const y = .358 + Math.sin(angle)*.338 + Math.pow(droop,1.65)*.042;
      beads.push({x:x*w, y:y*h, radius:n ? 3.7 : 6.5});
    }
  }
  const pendant = [0,1.72,2.7,3.52,4.35,5.21,7.12].map((distance,i) => ({
    x:w*(.5+.004*Math.sin(i*2)), y:h*(.64+.046*distance), radius:[10,5,3.7,3.7,3.7,5,0][i]
  }));
  return {beads,pendant};
}

function paintBall(x,y,r,bright,deep) {
  const surface = context.createRadialGradient(x-r*.38,y-r*.43,r*.06,x,y,r);
  surface.addColorStop(0,'#fff9e7');
  surface.addColorStop(.34,bright);
  surface.addColorStop(.91,deep);
  surface.addColorStop(1,bright);
  context.beginPath();
  context.arc(x,y,r,0,Math.PI*2);
  context.fillStyle = surface;
  context.shadowColor = '#4c290e47';
  context.shadowOffsetY = r*.26;
  context.shadowBlur = r*.55;
  context.fill();
  context.shadowColor = 'transparent';
}

function drawRosary() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return;
  const dpr = Math.min(3,devicePixelRatio || 1);
  if (canvas.width !== Math.round(w*dpr) || canvas.height !== Math.round(h*dpr)) {
    canvas.width = Math.round(w*dpr);
    canvas.height = Math.round(h*dpr);
  }
  context.setTransform(dpr,0,0,dpr,0,0);
  context.clearRect(0,0,w,h);
  const [bright,deep] = styles[style];
  const {beads,pendant} = rosaryLayout(w,h);
  const active = Math.max(0,Math.min(step-1,10));
  const decade = beads.slice(1,11);
  const centreX = decade.reduce((sum,b) => sum+b.x,0)/10;
  const centreY = decade.reduce((sum,b) => sum+b.y,0)/10;
  const scale = .90 + (reduced.matches ? .32 : .90) * focus;
  context.translate(w/2, h*(.50-.065*focus) + dragY*.12);
  context.scale(scale,scale);
  context.translate(-w/2-(centreX-w/2)*focus,-h/2-(centreY-h/2)*focus);
  if (step > 0) beads[active].y += dragY*.13;
  context.beginPath();
  context.moveTo(pendant[0].x,pendant[0].y);
  for (const b of [...beads,...pendant]) context.lineTo(b.x,b.y);
  context.strokeStyle = deep;
  context.globalAlpha = .66;
  context.lineWidth = .95;
  context.stroke();
  context.globalAlpha = 1;
  for (const [i,b] of beads.entries()) {
    if (step && i === active) {
      const gold = style === 'Rose Gold' ? '#d17b66' : '#dda129';
      context.beginPath();
      context.arc(b.x,b.y,b.radius+5,0,2*Math.PI);
      context.strokeStyle = gold;
      context.lineWidth = 1;
      context.stroke();
      paintBall(b.x,b.y,b.radius+2.6,'#ffe39c','#ac6110');
    } else if (step && i < active) {
      paintBall(b.x,b.y,b.radius,'#bcd7bf','#527365');
    } else {
      paintBall(b.x,b.y,b.radius,bright,deep);
    }
  }
  for (const b of pendant.slice(0,-1)) paintBall(b.x,b.y,b.radius,bright,deep);
  const medal = pendant[0];
  context.fillStyle = deep;
  context.fillRect(medal.x-1,medal.y-5,2,10);
  context.fillRect(medal.x-4,medal.y-2.5,8,2);
  const cross = pendant.at(-1);
  const metal = context.createLinearGradient(cross.x-9,cross.y-7,cross.x+8,cross.y+8);
  metal.addColorStop(0,deep);
  metal.addColorStop(.43,bright);
  metal.addColorStop(.65,deep);
  metal.addColorStop(1,bright);
  context.fillStyle = metal;
  context.fillRect(cross.x-3,cross.y-16,6,31);
  context.fillRect(cross.x-10,cross.y-8,20,5.7);
}

function focusDecade() {
  cancelAnimationFrame(animation);
  const from = focus;
  const to = step ? 1 : 0;
  if (reduced.matches || to === from) {
    focus = to;
    drawRosary();
    return;
  }
  const start = performance.now();
  function animate(now) {
    const t = Math.min(1,Math.max(0,(now-start)/510));
    focus = from + (to-from) * (1-Math.pow(1-t,4));
    drawRosary();
    if (t<1) animation = requestAnimationFrame(animate);
  }
  animation = requestAnimationFrame(animate);
}
new ResizeObserver(drawRosary).observe(canvas);


  document.addEventListener('beadlight-theme', () => {
    drawWave();
    chooseStyle(style);
  });

  function chooseDay(day) {
    selected = day;
    const name = schedule[day];
    $('#day-title').textContent = groupName(name);
    $('#day-label').textContent = day === now ? t('Today’s Rosary · ', 'Hoy · ')+ days[day] : t('Rosary for ', 'Rosario del ')+days[day];
    all('.day-picker button').forEach(btn => btn.setAttribute('aria-pressed',String(+btn.value === selected)));
    $('#five').replaceChildren(...sets[name].map(mystery => {
      const title = document.createElement('li');
      title.textContent = mystery.title;
      const reflection = document.createElement('p');
      reflection.textContent = mystery.text;
      title.append(reflection);
      return title;
    }));
  }
  for (const i of [1,2,3,4,5,6,0]) {
    const btn = document.createElement('button');
    btn.value = i;
    btn.textContent = days[i].slice(0,3);
    btn.setAttribute('aria-label',days[i]);
    if (i === now) btn.setAttribute('aria-current','date');
    btn.addEventListener('click', () => chooseDay(i));
    $('.day-picker').append(btn);
  }
  chooseDay(now);
  $('#view-set').addEventListener('click', event => {
    const panel = $('#mysteries');
    panel.hidden = !panel.hidden;
    event.currentTarget.setAttribute('aria-expanded', String(!panel.hidden));
  });

  const tour = all('.feature-list details');
  function showFeature(row) {
    for (const item of tour) {
      if (item !== row) item.open = false;
    }
    all('[data-view]').forEach(img => { img.hidden = img.dataset.view !== row.id; });
    if (row.id !== 'guided-audio' && audioOwner === 'sample') stopAudio();
    if (row.id === 'guided-audio') drawWave();
  }
  tour.forEach(row => row.addEventListener('toggle', () => {
    if (row.open) showFeature(row);
    if (!row.open && row.id === 'guided-audio' && audioOwner === 'sample') stopAudio();
  }));
  function openFeature() {
    const row = document.getElementById(location.hash.slice(1));
    if (tour.includes(row)) {
      row.open = true;
      showFeature(row);
    }
  }
  openFeature();
  window.addEventListener('hashchange', openFeature);
  $('.tour-screen').addEventListener('click', () => {
    const active = $('[data-view]:not([hidden])');
    $('#zoom img').src = active.src;
    $('#zoom img').alt = active.alt;
    $('#zoom').showModal();
  });
  all('dialog').forEach(dialog => {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  });

  // One player owns either the short sample or the current prayer.
  const wave = $('#wave');
  const seek = $('#sample-seek');
  function drawWave() {
    const {bars,duration} = waveforms[voice];
    const time = audioOwner === 'sample' ? audio.currentTime : 0;
    seek.max = duration;
    seek.value = time;
    const seconds = Math.max(0,Math.round(duration-time));
    $('#sample-time').textContent = '0:'+String(seconds).padStart(2,'0');
    if (!wave.clientWidth) return;
    const ratio = Math.min(3,devicePixelRatio||1);
    const w = wave.clientWidth;
    const h = wave.clientHeight;
    wave.width = w*ratio;
    wave.height = h*ratio;
    const ctx = wave.getContext('2d');
    ctx.scale(ratio,ratio);
    const css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue('--navy');
    const gold = css.getPropertyValue('--gold');
    const count = Math.max(1,Math.floor(w/4));
    for (let i=0;i<count;i++) {
      const strength = bars[Math.floor(i*bars.length/count)];
      const height = 3+strength*(h-7);
      ctx.fillStyle = i/count < time/duration ? ink : gold;
      ctx.fillRect(i*w/count,(h-height)/2,2,height);
    }
  }
  new ResizeObserver(drawWave).observe(wave);
  function syncSound() {
    const playing = pending || (!audio.paused && !audio.ended);
    const player = $('#sample-play');
    const listen = $('.listen');
    const isSample = playing && audioOwner === 'sample';
    const isPrayer = playing && audioOwner === 'prayer';
    player.classList.toggle('playing',isSample);
    player.setAttribute('aria-label', (isSample ? t('Pause','Pausar') : t('Play','Reproducir'))+t(' Hail Mary',' el avemaría'));
    listen.classList.toggle('playing',isPrayer);
    listen.setAttribute('aria-label',(isPrayer ? t('Pause','Pausar') : t('Play','Reproducir'))+t(' guided prayer',' la oración en inglés'));
    $('#audio-detail').textContent = capital(voice) + (autoAdvance ? t(' · Hands-free',' · Inglés · Manos libres') : t(' · One prayer',' · Inglés · Una oración'));
    drawWave();
  }
  function stopAudio() {
    audioRequest++;
    pending = false;
    audio.pause();
    audioOwner = '';
    audioKey = '';
    audio.removeAttribute('src');
    audio.load();
    syncSound();
  }
  function loadClip(owner, name) {
    const id = voice+'-'+name;
    if (audioOwner === owner && audioKey === id) return;
    audioRequest++;
    pending = false;
    audio.pause();
    audioOwner = owner;
    audioKey = id;
    audio.src = '/assets/astra/' + id + '.mp3';
    audio.playbackRate = owner === 'sample' ? 1 : speed;
    all('.audio-error').forEach(region => { region.textContent = ''; });
  }
  async function play(owner, name) {
    loadClip(owner,name);
    const request = ++audioRequest;
    pending = true;
    syncSound();
    try {
      await audio.play();
    } catch {
      if (request !== audioRequest) return;
      const error = owner === 'sample' ? $('.sample .audio-error') : $('#session .audio-error');
      error.textContent = t('Tap play to retry audio.','Vuelve a pulsar para escuchar el audio.');
    } finally {
      if (request === audioRequest) {
        pending = false;
        syncSound();
      }
    }
  }
  function toggleAudio(owner, name) {
    if (audioOwner === owner && (!audio.paused || pending)) {
      audioRequest++;
      pending = false;
      audio.pause();
      syncSound();
    } else {
      play(owner,name);
    }
  }
  $('#sample-play').addEventListener('click', () => toggleAudio('sample','mary'));
  $('.listen').addEventListener('click', () => toggleAudio('prayer',prayerKey()));
  audio.addEventListener('timeupdate', () => {
    if (audioOwner === 'sample') drawWave();
  });
  audio.addEventListener('play',syncSound);
  audio.addEventListener('pause',syncSound);
  audio.addEventListener('ended', () => {
    if (!audio.ended) return;
    if (session.open && audioOwner === 'prayer' && autoAdvance && !options.open) {
      move(1,true);
    } else {
      stopAudio();
    }
  });
  seek.addEventListener('input',() => {
    const seconds = +seek.value;
    loadClip('sample','mary');
    audio.currentTime = seconds;
    drawWave();
  });
  window.addEventListener('pagehide', stopAudio);
  all('[data-voice]').forEach(button => button.addEventListener('click',() => {
    if (button.dataset.voice === voice) return;
    const resumeSample = audioOwner === 'sample' && !audio.paused;
    stopAudio();
    voice = button.dataset.voice;
    all('[data-voice]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.voice===voice)));
    if (resumeSample) play('sample','mary');
    syncSound();
  }));
  all('[data-rate]').forEach(button => button.addEventListener('click',() => {
    speed = +button.dataset.rate;
    all('[data-rate]').forEach(b => b.setAttribute('aria-pressed',String(+b.dataset.rate===speed)));
    if (audioOwner === 'prayer') audio.playbackRate = speed;
  }));
  $('#hands-free').addEventListener('change',event => {
    autoAdvance = event.target.checked;
    syncSound();
  });

  function chooseStyle(name) {
    style = name;
    const isNight = document.documentElement.dataset.mode === 'dark';
    const [,deep,start,end] = styles[name];
    session.style.setProperty('--stage-start',isNight ? '#252326' : start);
    session.style.setProperty('--stage-end',isNight ? 'color-mix(in srgb,'+deep+' 28%,#121619)' : end);
    all('[data-style]').forEach(btn => btn.setAttribute('aria-pressed',String(btn.dataset.style===style)));
    drawRosary();
  }
  for (const [name,[bright,deep]] of Object.entries(styles)) {
    const button = document.createElement('button');
    button.dataset.style = name;
    const swatch = document.createElement('span');
    swatch.className = 'choice-beads';
    swatch.style.setProperty('--bright',bright);
    swatch.style.setProperty('--deep',deep);
    for (let i=0;i<5;i++) swatch.append(document.createElement('i'));
    button.append(swatch,t(name, stylesEs[name]));
    button.addEventListener('click',() => {
      chooseStyle(name);
      options.close();
    });
    $('#style-panel .choices').append(button);
  }
  for (const [name,entries] of Object.entries(sets)) {
    const button = document.createElement('button');
    button.dataset.group = name;
    const label = document.createElement('small');
    label.textContent = entries[0].title;
    button.append(t(capital(name), groups[name]),label);
    button.addEventListener('click',() => {
      if (name !== group) {
        group = name;
        restart();
      }
      options.close();
    });
    $('#mystery-panel .choices').append(button);
  }
  function showSheet(id) {
    if (audioOwner === 'prayer') {
      audioRequest++;
      pending = false;
      audio.pause();
      syncSound();
    }
    all('#options [data-title]').forEach(panel => { panel.hidden = panel.id !== id; });
    all('[data-group]').forEach(b => b.setAttribute('aria-pressed',String(group===b.dataset.group)));
    $('#options-label').textContent = document.getElementById(id).dataset.title;
    options.showModal();
  }
  all('[data-sheet]').forEach(button => button.addEventListener('click',() => showSheet(button.dataset.sheet)));
  $('#done-options').addEventListener('click', () => options.close());

  const sequence = ['mystery','father',...Array(10).fill('mary'),'glory','fatima'];
  function prayerKey() { return step === 0 ? group : sequence[step]; }
  function showPrayer() {
    const page = step === 0 ? sets[group][0] : prayers[prayerKey()];
    const label = prayerKey()==='mary' ? page.title+' '+(step-1)+t(' of 10',' de 10') : page.title;
    $('#prayer-title').textContent = label;
    $('.prayer-set').textContent = groupName(group);
    $('#words').textContent = page.text;
    $('#words').scrollTop = 0;
    $('#step-label').textContent = (step+1)+t(' of ',' de ')+sequence.length;
    $('.previous').disabled = step === 0;
    const last = step === sequence.length-1;
    $('.next-label').textContent = last ? t('Finish','Terminar') : t('Next','Siguiente');
    $('.next svg').toggleAttribute('hidden',last);
    $('#beadfield').setAttribute('aria-label',last ? t('Finish decade','Terminar la decena') : t('Next prayer','Siguiente oración'));
    $('#session-help').textContent = last ? t('Swipe up to finish this decade.','Desliza hacia arriba para terminar.') : t('Swipe up on the beads or tap Next.','Desliza hacia arriba o pulsa Siguiente.');
    focusDecade();
  }
  function showWords(visible) {
    $('#words').hidden = !visible;
    $('.prayer-sheet').classList.toggle('compact',!visible);
    $('#read-mode').setAttribute('aria-pressed',String(!visible));
    $('#read-mode').setAttribute('aria-label', visible ? t('Hide prayer text','Ocultar el texto') : t('Show prayer text','Mostrar el texto'));
  }
  function restart() {
    stopAudio();
    step = 0;
    $('.finished').hidden = true;
    $('.session-layout').hidden = false;
    showWords(true);
    showPrayer();
  }
  function move(delta, autoplay = false) {
    if (step+delta < 0 || $('.session-layout').hidden) return;
    stopAudio();
    if (step+delta === sequence.length) {
      $('.session-layout').hidden = true;
      $('.finished p').textContent = sets[group][0].title + ' · ' + groupName(group);
      $('.finished').hidden = false;
      $('#finish').focus({preventScroll:true});
      return;
    }
    step += delta;
    showPrayer();
    if (autoplay) play('prayer',prayerKey());
  }
  all('[data-open-demo]').forEach(button => button.addEventListener('click',() => {
    group = schedule[selected];
    session.showModal();
    restart();
    if (button.dataset.openDemo === 'styles') showSheet('style-panel');
  }));
  $('#close-session').addEventListener('click',() => session.close());
  $('#finish').addEventListener('click',() => session.close());
  session.addEventListener('close',() => {
    if (audioOwner === 'prayer') stopAudio();
    cancelAnimationFrame(animation);
    focus = 0;
  });
  $('#restart').addEventListener('click',restart);
  $('#again').addEventListener('click',() => { restart(); $('#close-session').focus(); });
  $('#read-mode').addEventListener('click', () => showWords($('#words').hidden));
  $('.next').addEventListener('click', () => move(1));
  $('.previous').addEventListener('click', () => {
    move(-1);
    if (step === 0) $('.next').focus({preventScroll:true});
  });
  session.addEventListener('keydown',event => {
    if (event.key === 'ArrowRight') move(1);
    if (event.key === 'ArrowLeft') move(-1);
  });
  const field = $('#beadfield');
  let start = null;
  let suppressClick = false;
  field.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    start = {x:event.clientX,y:event.clientY,id:event.pointerId};
    suppressClick = false;
    field.setPointerCapture(event.pointerId);
  });
  field.addEventListener('pointermove', event => {
    if (start?.id !== event.pointerId || reduced.matches) return;
    dragY = Math.max(-72,Math.min(event.clientY-start.y,72));
    drawRosary();
  });
  field.addEventListener('pointerup', event => {
    if (start?.id !== event.pointerId) return;
    const dy = start.y-event.clientY;
    const dx = start.x-event.clientX;
    suppressClick = Math.hypot(dx,dy)>10;
    dragY = 0;
    if (Math.abs(dy) > 25 && Math.abs(dy) > Math.abs(dx)) move(dy>0 ? 1 : -1);
  });
  field.addEventListener('lostpointercapture', () => {
    start = null;
    dragY = 0;
    drawRosary();
  });
  field.addEventListener('click',event => {
    if (!suppressClick || !event.detail) move(1);
    suppressClick = false;
  });
  drawWave();
  chooseStyle(style);
  if (location.hash === '#try') $('#try').click();
  syncSound();
})();
