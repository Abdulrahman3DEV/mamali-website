import type { Metadata } from 'next';
import {initializeTheme} from '../infrastructure/theme';
import './globals.css';
export const metadata:Metadata={metadataBase:new URL('https://' + (process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || 'localhost:3000')),title:'مَعمَلي — إدارة معامل الخياطة | Ma’mali',description:'إدارة حسابات العمال والإنتاج والمخزون في معامل الخياطة.',icons:{icon:'/brand/mamali_symbol.svg'},openGraph:{title:'Ma’mali | مَعمَلي',description:'إدارة معامل الخياطة',images:['/og.svg']},twitter:{card:'summary_large_image',images:['/og.svg']}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ar" dir="rtl" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:initializeTheme}} /></head><body>{children}</body></html>}
