import { useEffect, useState } from 'react';
import { type GuideState, parseGuideState, serializeGuideState } from './guideState';

/** The visitor's choices, kept in sync with the page address. */
export function useGuideState() {
  const [state, setState] = useState(() => parseGuideState(window.location.search));

  useEffect(() => {
    const search = serializeGuideState(state);
    const { pathname, hash } = window.location;
    window.history.replaceState(null, '', `${pathname}${search && `?${search}`}${hash}`);
  }, [state]);

  const update = (changes: Partial<GuideState>) =>
    setState((current) => ({ ...current, ...changes }));

  return { state, setState, update };
}
