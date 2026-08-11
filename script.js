const fs = require('fs');

const INPUT = 'fictional_characters_db_v2(fictional_characters_db_v2.csv';
const OUTPUT = 'fictional_characters_db_v2.json';

let count = 0;
let Characters = [];
let word = '';
let Actobject = {};
let ColNames = [];

fs.readFile(INPUT, 'utf8', (error, data) => {
  if (error) {
    console.error('Error al leer el archivo:', error);
    return;
  }

  for (let i = 0; i < data.length; i++) {
    const ch = data[i];
    if (ch === ';') {
      if (word === '') {
        Characters.push('N/A');
      } else {
        Characters.push(word);
      }
      word = '';
      count++;
      continue;
    } else if (ch === '\n') {
      if (word === '') {
        Characters.push('N/A');
      } else {
        Characters.push(word);
      }
      word = '';
      Characters.push('\n');
      count = 0;
      continue;
    } else if (ch === '\r') {
      continue;
    } else {
      word += ch;
      count = 0;
    }
  }

  if (word !== '') {
    Characters.push(word);
    Characters.push('\n');
    word = '';
  }

  for (let i = 0; i < 4; i++) {
    if (Characters.length > 0) {
      ColNames.push(Characters.shift());
    }
  }

  let counter = 0;
  Actobject = {};
  try {
    fs.writeFileSync(OUTPUT, '');
  } catch (e) {
    console.error('Error al inicializar el archivo de salida:', e);
    return;
  }
    fs.writeFile(OUTPUT, '['+ '\n', { flag: 'a' }, (err) => {
        if (err) {
          console.error('Error al crear el archivo:', err);
          return;
        }
    });
  Characters.forEach((character, index) => {
    const nextCharacter = Characters[index + 1];
    if (character === '\n') {
        if(nextCharacter){
            fs.writeFile(OUTPUT, JSON.stringify(Actobject) + ',' + '\n', { flag: 'a' }, (err) => {
                if (err) {
                    console.error('Error al crear el archivo:', err);
                    return;
                }
            });
        }
        else if(!nextCharacter){
            fs.writeFile(OUTPUT, JSON.stringify(Actobject) + '\n', { flag: 'a' }, (err) => {
                if (err) {
                    console.error('Error al crear el archivo:', err);
                    return;
                }
            });
        }
      Actobject = {};
      counter = 0;
    } else {
      const key = ColNames[counter] || `field${counter}`;
      Actobject[key] = character;
      counter++;
      if (counter >= ColNames.length) counter = 0;
    }
  });
  fs.writeFile(OUTPUT, ']', { flag: 'a' }, (err) => {
        if (err) {
          console.error('Error al crear el archivo:', err);
          return;
        }
    });
  console.log('Conversion completada con exito (script original corregido)');
});
