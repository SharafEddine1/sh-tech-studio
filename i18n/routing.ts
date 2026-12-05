import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';
export const routing = defineRouting({locales:['en','fr','ar'],defaultLocale:'en',localeDetection:false,alternateLinks:false});
export const {Link,usePathname}=createNavigation(routing);