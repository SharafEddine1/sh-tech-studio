import {ArrowUpRight,Blocks,Code2,Globe,ShoppingBag,Terminal} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import type {Metadata} from 'next';
import {Link,routing} from '../../i18n/routing';
import {brand,email,money,origin,plans,publicPage,whatsapp} from '../../lib/site';
import {Reveal} from './interactive';
export async function metadata(locale:string,path:string,key:string,descriptionKey:string):Promise<Metadata>{
  const t=await getTranslations({locale,namespace:'site'});
  const title=key==='home'?brand:t(key)+' · '+brand;
  const description=t(descriptionKey);
  const languages=Object.fromEntries(routing.locales.map(language=>[language,publicPage('/'+language+path)]));
  const url=publicPage('/'+locale+path);
  return {title,description,metadataBase:origin?new URL(origin):undefined,
    alternates:origin?{canonical:url,languages:{...languages,'x-default':languages.en}}:undefined,
    robots:{index:!!origin,follow:!!origin},openGraph:{title,description,siteName:brand,type:'website',locale,url:origin?url:undefined},
    twitter:{card:'summary',title,description}};
}
const icons=[Code2,Globe,ShoppingBag,Blocks];
export async function Plans({locale,prices=false}:{locale:string;prices?:boolean}){
  const t=await getTranslations('site');
  return <div className="plans">{plans.map((plan,i)=>{
    const Icon=icons[i];
    return <article className="panel plan" key={plan.id}><Icon aria-hidden size={24}/><h3>{t(plan.id)}</h3><p>{t(plan.id+'Body')}</p>
    {prices&&<><p>{t('from')} <strong>{money(locale,plan.price)}</strong></p>
    {plan.included.length>0&&<ul>{plan.included.map(id=><li key={id}>{t(id)}</li>)}</ul>}
    <Link className="text-link" href={{pathname:'/contact',query:{plan:plan.id}}}>{t('send')} <ArrowUpRight size={15}/></Link></>}
    </article>;
  })}</div>;
}
export async function Hero(){
  const t=await getTranslations('site');
  return <section className="hero"><Reveal><p className="eyebrow"><span/>{t('eyebrow')}</p>
    <h1>{t('head')}<br/><em>{t('accent')}</em></h1><p className="intro">{t('intro')}</p>
    <div className="actions"><Link className="button" href="/contact">{t('start')} <ArrowUpRight size={18}/></Link></div></Reveal>
    <div className="terminal" dir="ltr" aria-hidden><div className="terminal-top"><i/><i/><i/><Terminal size={16}/></div><div className="terminal-body"><span>&lt;SH&gt;</span><small>TECH STUDIO</small></div><div className="terminal-bottom">{'{ design, develop, innovate }'}</div></div>
  </section>;
}
export async function About(){
  const t=await getTranslations('site');
  return <article className="panel prose"><h2>Charaf Eddine Dahane</h2><p className="eyebrow">{t('founder')}</p><p>{t('aboutBody')}</p><p>{t('place')}</p></article>;
}
export async function ContactDetails(){
  const t=await getTranslations('site');
  return <aside className="panel prose"><h2>{brand}</h2><p>{t('place')}</p><p><a href={whatsapp}>WhatsApp <bdi>+212 706 016 411</bdi></a></p>
  <p><a href={'mailto:'+email}><bdi>{email}</bdi></a></p><Link className="text-link" href="/privacy">{t('privacy')}</Link></aside>;
}