import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {CREME, NOIR, ORANGE, Pastille} from './style';

const DEBUT = 6;
const IMPACT = 13;
const FIN_SECOUSSE = 31;

export const Tampon = ({texte, taille}: {texte: string; taille: number}) => {
  const image = useCurrentFrame();
  const borne = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  // La chute accélère jusqu'à l'impact, puis le tampon s'écrase un peu et revient.
  const chute = interpolate(image, [DEBUT, IMPACT], [2.6, 1], {...borne, easing: Easing.in(Easing.quad)});
  const ecrasement = interpolate(image, [IMPACT, IMPACT + 2, IMPACT + 7], [0, -0.07, 0], borne);
  const force = image < IMPACT ? 0 : interpolate(image, [IMPACT, FIN_SECOUSSE], [1, 0], borne);
  const x = Math.sin(image * 3.1) * 26 * force;
  const y = Math.cos(image * 4.3) * 20 * force;
  const angle = -8 + Math.sin(image * 2.2) * 2 * force;

  return (
    <Pastille
      style={{
        opacity: interpolate(image, [DEBUT, DEBUT + 4], [0, 1], borne),
        scale: String(chute + ecrasement),
        translate: `${x}px ${y}px`,
        rotate: `${angle}deg`,
        border: `16px solid ${ORANGE}`,
        borderRadius: 44,
        boxShadow: `0 0 0 10px ${CREME}, 0 0 0 20px ${ORANGE}`,
        color: NOIR,
        fontSize: taille,
        letterSpacing: 4,
        padding: '48px 50px',
      }}
    >
      {texte}
    </Pastille>
  );
};
