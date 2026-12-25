import {Composition} from 'remotion';
import {Compteur} from './Compteur';
import {CompteARebours} from './CompteARebours';
import {Tampon} from './Tampon';

// Format commun : vertical, 30 images/s, 3 secondes.
const format = {width: 1080, height: 1920, fps: 30, durationInFrames: 90};

export const Root = () => (
  <>
    <Composition id="Compteur" component={Compteur} {...format} defaultProps={{de: 8, a: 80}} />
    <Composition id="Tampon" component={Tampon} {...format} defaultProps={{texte: 'MAJORÉ', taille: 170}} />
    <Composition id="CompteARebours" component={CompteARebours} {...format} defaultProps={{jours: 45}} />
  </>
);
