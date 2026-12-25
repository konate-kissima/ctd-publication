import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {LargeurFixe, NOIR, ORANGE, Pastille} from './style';

const DEPART = 14;
const ARRIVEE = 68;

export const CompteARebours = ({jours}: {jours: number}) => {
  const image = useCurrentFrame();
  const {fps} = useVideoConfig();
  const entree = spring({frame: image, fps, config: {damping: 11, mass: 0.6}});
  const reste = Math.round(
    interpolate(image, [DEPART, ARRIVEE], [jours, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
  );
  const depuis = image - ARRIVEE;
  const alerte = depuis > 0 ? 0.14 * Math.sin(depuis * 0.6) * Math.exp(-depuis / 7) : 0;

  return (
    <Pastille style={{scale: String(entree * (1 + alerte))}}>
      <div style={{fontSize: 320, color: reste === 0 ? ORANGE : NOIR}}>
        <LargeurFixe plusLarge={String(jours)}>{reste}</LargeurFixe>
      </div>
      <div style={{fontSize: 130, color: ORANGE, marginTop: 20}}>
        <LargeurFixe plusLarge="jours">{reste > 1 ? 'jours' : 'jour'}</LargeurFixe>
      </div>
    </Pastille>
  );
};
