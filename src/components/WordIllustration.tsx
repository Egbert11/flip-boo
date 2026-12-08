import type { ReactNode } from 'react';
import type { PreKWordId } from '../data/prekThemes';
import { BASICS_PART_1 } from './illustrations/basicsPart1';
import { BASICS_PART_2 } from './illustrations/basicsPart2';
import { LIFE_AND_ACTIONS } from './illustrations/lifeAndActions';

interface WordIllustrationProps {
  wordId: PreKWordId;
  className?: string;
}

const ALL_ILLUSTRATIONS: Record<PreKWordId, ReactNode> = {
  ...BASICS_PART_1,
  ...BASICS_PART_2,
  ...LIFE_AND_ACTIONS,
};

export function WordIllustration({ wordId, className = 'w-20 h-20' }: WordIllustrationProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {ALL_ILLUSTRATIONS[wordId]}
    </svg>
  );
}
