// node rendre.mjs webm|prores : rend les 3 animations à fond transparent et affiche les temps.
// Les options en plus sont passées à Remotion, par exemple --browser-executable=/chemin/chrome
import {execFileSync} from 'node:child_process';

const formats = {
  webm: {dossier: 'rendus', ext: 'webm', options: ['--codec=vp8', '--pixel-format=yuva420p', '--video-bitrate=8M']},
  prores: {dossier: 'out', ext: 'mov', options: ['--codec=prores', '--prores-profile=4444', '--pixel-format=yuva444p10le']},
};
const format = formats[process.argv[2] ?? 'webm'];
if (!format) throw new Error('Format attendu : webm ou prores');

for (const id of ['Compteur', 'Tampon', 'CompteARebours']) {
  const sortie = `${format.dossier}/${id}.${format.ext}`;
  const debut = Date.now();
  execFileSync(
    'npx',
    ['remotion', 'render', 'src/index.ts', id, sortie, '--image-format=png', '--muted', '--log=error', ...format.options, ...process.argv.slice(3)],
    {stdio: 'inherit', shell: process.platform === 'win32'},
  );
  console.log(`${sortie} : ${((Date.now() - debut) / 1000).toFixed(1)} s`);
}
