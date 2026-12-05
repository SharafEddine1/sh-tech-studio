import '../style.css';
import {hasLocale,NextIntlClientProvider} from 'next-intl';
import {getTranslations,setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing,Link} from '../../i18n/routing';
import {email,whatsapp} from '../../lib/site';
import {Languages} from './interactive';
export function generateStaticParams(){return routing.locales.map(locale=>({locale}));}
export default async function Layout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}){
  const {locale}=await params;
  if(!hasLocale(routing.locales,locale))notFound();
  setRequestLocale(locale);
  const t=await getTranslations('site');
  return <html lang={locale} dir={locale==='ar'?'rtl':'ltr'}><body><NextIntlClientProvider>
    <a className="skip" href="#main">{t('skip')}</a>
    <header className="top"><div className="wrap top-inner">
      <Link className="brand" href="/"><b dir="ltr">&lt;SH&gt;</b> TECH STUDIO</Link>
      <nav aria-label={t('home')}>{['services','pricing','about','contact'].map(page=><Link key={page} href={'/'+page}>{t(page)}</Link>)}</nav>
      <Languages/>
    </div></header>
    <main id="main" className="wrap">{children}</main>
    <footer><div className="wrap foot"><div><Link className="brand" href="/"><b dir="ltr">&lt;SH&gt;</b> TECH STUDIO</Link><p>{t('footer')}</p></div>
      <div><p>{t('place')}</p><a href={'mailto:'+email} dir="ltr">{email}</a></div>
      <div><a href={whatsapp}>WhatsApp</a><Link href="/privacy">{t('privacy')}</Link><Link href="/terms">{t('terms')}</Link></div>
    </div></footer>
  </NextIntlClientProvider></body></html>;
}