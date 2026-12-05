export const brand='SH Tech Studio';
export const email='dahane.charafeddine.work@gmail.com';
export const whatsapp='https://wa.me/212706016411';
export const pages=['services','pricing','about','contact','privacy','terms'] as const;
export const extras=[{id:'languages',price:500},{id:'catalog',price:700},{id:'automation',price:900}] as const;
type Extra=typeof extras[number]['id'];
export const plans:{id:string;price:number;included:Extra[]}[]=[
  {id:'landing',price:990,included:[]},
  {id:'business',price:1990,included:[]},
  {id:'commerce',price:2990,included:['catalog']},
  {id:'advanced',price:3990,included:['languages','catalog','automation']},
];
export function estimate(plan:typeof plans[number],selected:readonly string[]){
  return extras.filter(extra=>selected.includes(extra.id)&&!plan.included.includes(extra.id))
    .reduce((total,extra)=>total+extra.price,plan.price);
}
export const origin=process.env.SITE_URL?.trim() || undefined;
export const money=(locale:string,value:number)=>new Intl.NumberFormat(locale,{style:'currency',currency:'MAD',maximumFractionDigits:2}).format(value);
export function publicPage(path:string){
  const base=process.env.SITE_BASE_PATH??'';
  return base+path+(process.env.PAGES_BUILD==='1'?'/':'');
}