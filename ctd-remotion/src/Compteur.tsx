import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {LargeurFixe, NOIR, ORANGE, Pastille} from './style';

const DEPART = 14;
const ARRIVEE = 56;

export const Compteur = ({de, a}: {de: number; a: number}) => {
  const image = useCurrentFrame();
  const {fps} = useVideoConfig();
  const entree = spring({frame: image, fps, config: {damping: 11, mass: 0.6}});
  const valeur = Math.round(
    interpolate(image, [DEPART, ARRIVEE], [de, a], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    }),
  );
  const depuis = image - ARRIVEE;
  // Rebond amorti qui part de zéro à l'arrivée et se calme avant la fin.
  const rebond = depuis > 0 ? 0.22 * Math.sin(depuis * 0.55) * Math.exp(-depuis / 7) : 0;
  const texte = (n: number) => `${n}\u00A0€`;
  const plusLarge = texte(Math.max(de, a));

  return (
    <Pastille style={{scale: String(entree * (1 + rebond)), fontSize: 250}}>
      <div style={{color: depuis >= 0 ? ORANGE : NOIR}}>
        <LargeurFixe plusLarge={plusLarge}>{texte(valeur)}</LargeurFixe>
      </div>
    </Pastille>
  );
};
