import { useCallback, useEffect } from 'react';
import { create } from 'zustand';
import { loadAssetJson } from '../assets/useAssetJson';
import { useUiStore, type Lang } from '../store/useUiStore';

interface UiStrings {
  strings: Record<string, string>;
}
interface Glossary {
  terms: { en: string; id: string; definition: string }[];
}

const useStrings = create<{ strings: Partial<Record<Lang, Record<string, string>>>; glossary: Record<string, { name: string; definition: string }> }>(
  () => ({ strings: {}, glossary: {} }),
);

/** Loads the wording of the chosen language. Mounted once in AppShell. */
export function useLoadLanguage() {
  const lang = useUiStore((s) => s.lang);
  useEffect(() => {
    if (useStrings.getState().strings[lang]) return;
    loadAssetJson<UiStrings>(`assets/tokens/i18n-${lang}-ui-strings.json`)
      .then((f) => useStrings.setState((s) => ({ strings: { ...s.strings, [lang]: f.strings } })))
      .catch(() => undefined); // English stays on screen.
    if (lang === 'id') {
      loadAssetJson<Glossary>('assets/tokens/i18n-id-glossary-37.json')
        .then((g) =>
          useStrings.setState({
            glossary: Object.fromEntries(g.terms.map((t) => [t.en, { name: t.id, definition: t.definition }])),
          }),
        )
        .catch(() => undefined);
    }
  }, [lang]);
}

/** Looks up interface text by its English wording; unknown text is returned as it is. */
export function useT(): (english: string) => string {
  const lang = useUiStore((s) => s.lang);
  const strings = useStrings((s) => s.strings[lang]);
  return useCallback((english) => strings?.[english] ?? english, [strings]);
}

/** Indonesian name and definition of a glossary term, or null while English is chosen. */
export function useGlossaryId(): (term: string) => { name: string; definition: string } | null {
  const lang = useUiStore((s) => s.lang);
  const glossary = useStrings((s) => s.glossary);
  return useCallback((term) => (lang === 'id' ? (glossary[term] ?? null) : null), [lang, glossary]);
}
