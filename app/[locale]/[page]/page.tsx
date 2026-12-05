import {Suspense} from 'react';
import {getTranslations,setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {pages,email} from '../../../lib/site';
import {About,ContactDetails,Plans,metadata} from '../content';
import {Calculator,Quote,QuoteFromUrl} from '../interactive';
type Props={params:Promise<{locale:string;page:string}>};
const descriptions={services:'offering',pricing:'plansLead',about:'aboutBody',contact:'via',privacy:'privacyBody',terms:'termsBody'};
function isPage(page:string):page is typeof pages[number]{return pages.some(item=>item===page);}
export function generateStaticParams(){return pages.map(page=>({page}));}
export async function generateMetadata({params}:Props){
  const {locale,page}=await params;
  if(!isPage(page))notFound();
  return metadata(locale,'/'+page,page,descriptions[page]);
}
export default async function Page({params}:Props){
  const {locale,page}=await params;
  if(!isPage(page))notFound();
  setRequestLocale(locale);
  const t=await getTranslations('site');
  let content;
  switch(page){
    case 'services':content=<Plans locale={locale}/>;break;
    case 'pricing':content=<><p>{t('plansLead')}</p><Plans locale={locale} prices/><Calculator/></>;break;
    case 'about':content=<About/>;break;
    case 'contact':content=<div className="contact-grid"><Suspense fallback={<Quote/>}><QuoteFromUrl/></Suspense><ContactDetails/></div>;break;
    case 'privacy':
    case 'terms':content=<article className="panel prose"><p className="eyebrow">{t('draft')}</p><p>{t(page+'Body')}</p><a href={'mailto:'+email}><bdi>{email}</bdi></a></article>;break;
  }
  return <section className="section inner"><h1>{t(page)}</h1>{content}</section>;
}