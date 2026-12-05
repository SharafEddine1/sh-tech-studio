import type {MetadataRoute} from 'next';
import {origin,pages,publicPage} from '../lib/site';
import {routing} from '../i18n/routing';
export default function sitemap():MetadataRoute.Sitemap{
  const base=origin;
  if(!base)return [];
  return ['',...pages.map(page=>'/'+page)].flatMap(path=>{
    const languages=Object.fromEntries(routing.locales.map(locale=>[locale,new URL(publicPage('/'+locale+path),base).href]));
    return routing.locales.map(locale=>({url:languages[locale],alternates:{languages:{...languages,'x-default':languages.en}}}));
  });
}
export const dynamic = 'force-static';
