import {loadFont} from '@remotion/fonts';
import montserrat from '@fontsource/montserrat/files/montserrat-latin-900-normal.woff2';
import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill} from 'remotion';

export const CREME = '#FFF3DC';
export const NOIR = '#111111';
export const ORANGE = '#C2410C';

// Police embarquée : le rendu est le même sur tous les ordinateurs.
loadFont({family: 'Montserrat', url: montserrat, weight: '900'});

export const Pastille = ({children, style}: {children: ReactNode; style?: CSSProperties}) => (
  <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
    <div
      style={{
        backgroundColor: CREME,
        border: `10px solid ${ORANGE}`,
        borderRadius: 140,
        boxShadow: `0 16px 0 ${ORANGE}`,
        color: NOIR,
        fontFamily: 'Montserrat',
        fontVariantNumeric: 'tabular-nums',
        fontWeight: 900,
        lineHeight: 1,
        padding: '70px 100px',
        textAlign: 'center',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
);

// Réserve la place du texte le plus large, pour que la pastille ne change pas de taille.
export const LargeurFixe = ({plusLarge, children}: {plusLarge: string; children: ReactNode}) => (
  <div style={{display: 'grid'}}>
    <span style={{gridArea: '1 / 1', visibility: 'hidden'}}>{plusLarge}</span>
    <span style={{gridArea: '1 / 1'}}>{children}</span>
  </div>
);
