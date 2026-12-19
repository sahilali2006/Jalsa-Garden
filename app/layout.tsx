import {PreferenceProvider} from "@/components/Preferences";
import type {Metadata} from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Floating from "@/components/Floating";
import "./globals.css";
export const metadata:Metadata={title:{default:"Jalsa Garden | Weddings & Events in Ghazipur",template:"%s | Jalsa Garden"}, icons:{icon:"/images/jalsa-transparent.webp"},description:"Explore Jalsa Garden in Ghazipur, Uttar Pradesh, for wedding ceremonies, receptions and celebrations. Enquire about facilities and availability."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>
  <svg width="0" height="0" style={{position:"absolute"}} aria-hidden="true">
    <defs>
      <filter id="logo-gold" colorInterpolationFilters="sRGB">
        <feColorMatrix values="0.22 0 0 0 0.84
                               0.22 0.24 0 0 0.68
                               0.12 0.18 0.26 0 0.46
                               0 0 0 1 0"/>
      </filter>
      <filter id="logo-brocade" colorInterpolationFilters="sRGB">
        <feColorMatrix type="saturate" values="0"/>
        <feComponentTransfer>
          <feFuncR type="table" tableValues="1 1 .98 .92 .68 .47 .36 .61 1"/>
          <feFuncG type="table" tableValues=".94 .85 .68 .48 .24 .08 .04 .15 .69"/>
          <feFuncB type="table" tableValues=".72 .56 .35 .24 .17 .13 .11 .18 .38"/>
        </feComponentTransfer>
      </filter>
    </defs>
  </svg><PreferenceProvider><a href="#main" className="skip-link">Skip to content</a><Header/><main id="main">{children}</main><Footer/><Floating/></PreferenceProvider></body></html>}
