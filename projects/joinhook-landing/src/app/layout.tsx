import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title:"JoinHook | Evalúa el potencial turístico de tu terreno",
 description:"Conoce las condiciones y posibilidades de tu terreno rural para recibir motorhomes y casas rodantes.",
 metadataBase:new URL("https://destinos.joinhook.cl"),
 openGraph:{title:"JoinHook | Del potencial turístico a un proyecto con dirección",description:"Evaluación y orientación para terrenos rurales con potencial turístico.",type:"website",locale:"es_CL"}
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="es-CL"><body>{children}</body></html>;
}