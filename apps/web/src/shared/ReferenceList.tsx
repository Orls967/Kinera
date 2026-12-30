import { REFERENCES } from '../data/references';
import { referencePictures } from '../assets/learningAssets';
import { AssetImage } from './AssetImage';

/** Cited books and standards. The cover opens a card that shows where each source is used. */
export function ReferenceList({ ids }: { ids: string[] }) {
  return (
    <ul className="kin-references">
      {ids.map((id) => {
        const r = REFERENCES[id];
        if (!r) return null;
        const { badge, map } = referencePictures(id);
        const title = r.citation.split(/[(.]/)[0].trim();
        return (
          <li key={id}>
            <AssetImage path={badge} title={`${title}: where it is used`} group={[{ path: map, title: `${title}: where it is used` }]} />
            <span>
              <span className="mono">[{r.verificationStatus}]</span> {r.citation}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
