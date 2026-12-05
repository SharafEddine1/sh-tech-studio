import {getTranslations,setRequestLocale} from 'next-intl/server';
import {Hero,Plans,metadata} from './content';
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props){return metadata((await params).locale,'','home','intro');}
export default async function Home({params}:Props){
  const {locale}=await params;
  setRequestLocale(locale);
  const t=await getTranslations('site');
  return <><Hero/><section className="section"><h2>{t('offering')}</h2><Plans locale={locale}/></section></>;
}