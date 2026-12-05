'use client';
import {useState} from 'react';
import {useSearchParams} from 'next/navigation';
import type {FormEvent,ReactNode} from 'react';
import {useLocale,useTranslations} from 'next-intl';
import {motion,useReducedMotion} from 'motion/react';
import {Link,usePathname,routing} from '../../i18n/routing';
import {plans,extras,estimate,money,email,whatsapp} from '../../lib/site';
export function Languages(){
  const pathname=usePathname(),locale=useLocale(),t=useTranslations('site');
  return <div className="languages" aria-label={t('locale')}>{routing.locales.map((language,i)=><Link key={language} href={pathname} locale={language} lang={language} aria-current={locale===language?'true':undefined}>{['EN','FR','ع'][i]}</Link>)}</div>;
}
export function Reveal({children}:{children:ReactNode}){
  const reduced=useReducedMotion();
  return <motion.div initial={false} animate={reduced?undefined:{y:[8,0]}} transition={{duration:.48}}>{children}</motion.div>;
}
export function Calculator(){
  const t=useTranslations('site'),locale=useLocale();
  const [planId,setPlanId]=useState(plans[0].id);
  const [selected,setSelected]=useState<string[]>([]);
  const [status,setStatus]=useState('');
  const plan=plans.find(item=>item.id===planId)??plans[0];
  const billable=selected.filter(id=>!plan.included.some(included=>included===id));
  const total=estimate(plan,billable);
  const format=(amount:number)=>money(locale,amount);
  const summary=[t(plan.id),...billable.map(id=>t(id)),t('total')+' — '+format(total)].join('\n');
  return <section className="calculator panel" id="estimate">
    <div><h2>{t('estimate')}</h2><label>{t('package')}<select value={planId} onChange={event=>{setPlanId(event.target.value);setStatus('');}}>
      {plans.map(item=><option key={item.id} value={item.id}>{t(item.id)} · {format(item.price)}</option>)}
    </select></label><fieldset><legend>{t('extras')}</legend>{extras.map(extra=>{
      const included=plan.included.includes(extra.id);
      return <label className="extra" key={extra.id}><input type="checkbox" disabled={included} checked={included||selected.includes(extra.id)} onChange={event=>{
        setSelected(event.target.checked?[...selected,extra.id]:selected.filter(id=>id!==extra.id));setStatus('');
      }}/><span>{t(extra.id)}</span><small>{included?t('included'):'+'+format(extra.price)}</small></label>;
    })}</fieldset></div><div className="total"><div aria-live="polite"><p>{t('total')}</p><strong>{format(total)}</strong>
      <p>{t('deposit')} · {format(total/2)}<br/>{t('delivery')} · {format(total/2)}</p></div>
      <Link className="button" href={{pathname:'/contact',query:{plan:plan.id,extras:billable.join(',')}}}>{t('send')}</Link>
      <button className="button quiet" type="button" onClick={async()=>{try{await navigator.clipboard.writeText(summary);setStatus(t('copied'));}catch{setStatus(t('copyFailed'));}}}>{t('copy')}</button><span role="status">{status}</span>
    </div></section>;
}
export function QuoteFromUrl(){
  const query=useSearchParams();
  const planId=query.get('plan');
  const addOns=query.get('extras')??'';
  return <Quote key={JSON.stringify([planId,addOns])} planId={planId??undefined} addOns={addOns.split(',')}/>;
}
export function Quote({planId,addOns=[]}:{planId?:string;addOns?:string[]}){
  const t=useTranslations('site'),locale=useLocale();
  const [message,setMessage]=useState('');
  const plan=plans.find(item=>item.id===planId);
  function prepare(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    const lines=['SH Tech Studio — '+t('send'),t('name')+': '+data.get('name'),t('mail')+': '+data.get('email'),t('brief')+': '+data.get('brief')];
    if(plan)lines.push(t('package')+': '+t(plan.id),...extras.filter(extra=>addOns.includes(extra.id)&&!plan.included.includes(extra.id)).map(extra=>t(extra.id)),t('total')+': '+money(locale,estimate(plan,addOns)));
    setMessage(lines.join('\n'));
  }
  return <form className="panel quote" onSubmit={prepare} onChange={()=>setMessage('')}>
    {plan&&<p>{t(plan.id)} · {money(locale,estimate(plan,addOns))}</p>}
    <label>{t('name')}<input name="name" autoComplete="name" required maxLength={100}/></label>
    <label>{t('mail')}<input name="email" autoComplete="email" type="email" required maxLength={150}/></label>
    <label>{t('brief')}<textarea name="brief" required rows={5} maxLength={1200}/></label>
    <p>{t('via')}</p><button className="button">{t('action')}</button>
    {message&&<div className="actions" role="status"><a className="button" href={whatsapp+'?text='+encodeURIComponent(message)}>WhatsApp</a>
    <a className="button quiet" href={'mailto:'+email+'?subject='+encodeURIComponent(t('send'))+'&body='+encodeURIComponent(message)}>{t('mail')}</a></div>}
  </form>;
}
