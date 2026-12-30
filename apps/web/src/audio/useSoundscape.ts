import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { pageChanged, startSoundscape } from './soundscape';

export function useSoundscape() {
  const { pathname } = useLocation();
  const last = useRef(pathname);
  useEffect(() => startSoundscape(last.current), []);
  useEffect(() => {
    if (last.current !== pathname) pageChanged(pathname);
    last.current = pathname;
  }, [pathname]);
}
