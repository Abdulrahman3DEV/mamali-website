import { screens } from '../../domain/screens';
import type { Lang } from '../../domain/portal';
export default function Screen({index,lang}:{index:number;lang:Lang}) {
  const screen = screens[index];
  return <span className="device">{(['light','dark'] as const).map(theme=><img key={theme} className={'capture '+theme} src={'/screens/'+screen.id+'-'+theme+'.webp'} alt={screen[lang]} />)}</span>;
}
