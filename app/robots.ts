import type {MetadataRoute} from 'next';
import {origin} from '../lib/site';
export default function robots():MetadataRoute.Robots{
  return origin?{rules:{userAgent:'*',allow:'/'},sitemap:new URL((process.env.SITE_BASE_PATH??'')+'/sitemap.xml',origin).href}:{rules:{userAgent:'*',disallow:'/'}};
}
export const dynamic = 'force-static';
