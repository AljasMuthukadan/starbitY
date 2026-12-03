import mark from '@/data/brand-mark.json';
export function BrandMark({className=''}:{className?:string}) {
  return <svg className={className} viewBox={mark.viewBox} fill="currentColor" aria-hidden="true"><path d={mark.path} fillRule="evenodd"/></svg>;
}
