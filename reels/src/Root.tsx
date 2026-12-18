import React from "react";
import { Composition } from "remotion";
import { Reel01Dikkat, REEL01_FRAMES } from "./reels/Reel01Dikkat";
import { Reel02Formul, REEL02_FRAMES } from "./reels/Reel02Formul";
import { Reel03Marka, REEL03_FRAMES } from "./reels/Reel03Marka";
import { Reel04Yol, REEL04_FRAMES } from "./reels/Reel04Yol";
import { Reel05Tavuk, REEL05_FRAMES } from "./reels/Reel05Tavuk";
import { Reel06Secim, REEL06_FRAMES } from "./reels/Reel06Secim";
import { Reel07Kimlik, REEL07_FRAMES } from "./reels/Reel07Kimlik";
import { Reel08YapayZeka, REEL08_FRAMES } from "./reels/Reel08YapayZeka";
import { Reel20Soru, REEL20_FRAMES } from "./reels/Reel20Soru";
import { Reel21Kamera, REEL21_FRAMES } from "./reels/Reel21Kamera";
import { Reel22Arama, REEL22_FRAMES } from "./reels/Reel22Arama";
import { Reel28Sonuc, REEL28_FRAMES } from "./reels/Reel28Sonuc";
import { Reel29Harita, REEL29_FRAMES } from "./reels/Reel29Harita";
import { Reel30Marka, REEL30_FRAMES } from "./reels/Reel30Marka";
import { Reel27Sizinti, REEL27_FRAMES } from "./reels/Reel27Sizinti";
import { Reel26Liste, REEL26_FRAMES } from "./reels/Reel26Liste";
import { Reel25Otuz, REEL25_FRAMES } from "./reels/Reel25Otuz";
import { Reel24Form, REEL24_FRAMES } from "./reels/Reel24Form";
import { Reel23Liste, REEL23_FRAMES } from "./reels/Reel23Liste";
import { SunumFNGN, SUNUM_FRAMES } from "./reels/SunumFNGN";
import { Reel19Konum, REEL19_FRAMES } from "./reels/Reel19Konum";
import { Reel18Biz, REEL18_FRAMES } from "./reels/Reel18Biz";
import { Reel17Imparatorluk, Reel17ImparatorlukSessiz, Reel17ImparatorlukTR, REEL17_FRAMES, REEL17TR_FRAMES } from "./reels/Reel17Imparatorluk";
import { Reel16Sistem, REEL16_FRAMES } from "./reels/Reel16Sistem";
import { Reel15Disiplin, Reel15DisiplinSessiz, REEL15_FRAMES } from "./reels/Reel15Disiplin";
import { Reel14Tipo, Reel14TipoSessiz, REEL14_FRAMES } from "./reels/Reel14Tipo";
import { Reel13Yorgunluk, REEL13_FRAMES } from "./reels/Reel13Yorgunluk";
import { Reel12Kanit, REEL12_FRAMES } from "./reels/Reel12Kanit";
import { Reel11Plan, REEL11_FRAMES } from "./reels/Reel11Plan";
import { Reel10Kanca, REEL10_FRAMES } from "./reels/Reel10Kanca";
import { Reel09Kalem, REEL09_FRAMES } from "./reels/Reel09Kalem";

const common = { fps: 30, width: 1080, height: 1920 } as const;

export const Root: React.FC = () => (
  <>
    <Composition id="Reel01-Dikkat" component={Reel01Dikkat} durationInFrames={REEL01_FRAMES} {...common} />
    <Composition id="Reel30-Marka" component={Reel30Marka} durationInFrames={REEL30_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Reel29-Harita" component={Reel29Harita} durationInFrames={REEL29_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Reel28-Sonuc" component={Reel28Sonuc} durationInFrames={REEL28_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Reel27-Sizinti" component={Reel27Sizinti} durationInFrames={REEL27_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Reel26-Liste" component={Reel26Liste} durationInFrames={REEL26_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Reel25-Otuz" component={Reel25Otuz} durationInFrames={REEL25_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Reel24-Form" component={Reel24Form} durationInFrames={REEL24_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Reel23-Liste" component={Reel23Liste} durationInFrames={REEL23_FRAMES} {...common} />
    <Composition id="Reel22-Arama" component={Reel22Arama} durationInFrames={REEL22_FRAMES} {...common} />
    <Composition id="Reel21-Kamera" component={Reel21Kamera} durationInFrames={REEL21_FRAMES} {...common} />
    <Composition id="Reel20-Soru" component={Reel20Soru} durationInFrames={REEL20_FRAMES} {...common} />
    <Composition id="Sunum-FNGN" component={SunumFNGN} durationInFrames={SUNUM_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="Reel19-Konum" component={Reel19Konum} durationInFrames={REEL19_FRAMES} {...common} />
    <Composition id="Reel18-Biz" component={Reel18Biz} durationInFrames={REEL18_FRAMES} {...common} />
    <Composition id="Reel17-Imparatorluk-TR" component={Reel17ImparatorlukTR} durationInFrames={REEL17TR_FRAMES} {...common} />
    <Composition id="Reel17-Imparatorluk" component={Reel17Imparatorluk} durationInFrames={REEL17_FRAMES} {...common} />
    <Composition id="Reel17-Imparatorluk-Sessiz" component={Reel17ImparatorlukSessiz} durationInFrames={REEL17_FRAMES} {...common} />
    <Composition id="Reel16-Sistem" component={Reel16Sistem} durationInFrames={REEL16_FRAMES} {...common} />
    <Composition id="Reel15-Disiplin" component={Reel15Disiplin} durationInFrames={REEL15_FRAMES} {...common} />
    <Composition id="Reel15-Disiplin-Sessiz" component={Reel15DisiplinSessiz} durationInFrames={REEL15_FRAMES} {...common} />
    <Composition id="Reel14-Tipo" component={Reel14Tipo} durationInFrames={REEL14_FRAMES} {...common} />
    <Composition id="Reel14-Tipo-Sessiz" component={Reel14TipoSessiz} durationInFrames={REEL14_FRAMES} {...common} />
    <Composition id="Reel13-Yorgunluk" component={Reel13Yorgunluk} durationInFrames={REEL13_FRAMES} {...common} />
    <Composition id="Reel12-Kanit" component={Reel12Kanit} durationInFrames={REEL12_FRAMES} {...common} />
    <Composition id="Reel11-Plan" component={Reel11Plan} durationInFrames={REEL11_FRAMES} {...common} />
    <Composition id="Reel10-Kanca" component={Reel10Kanca} durationInFrames={REEL10_FRAMES} {...common} />
    <Composition id="Reel09-Kalem" component={Reel09Kalem} durationInFrames={REEL09_FRAMES} {...common} />
    <Composition id="Reel08-YapayZeka" component={Reel08YapayZeka} durationInFrames={REEL08_FRAMES} {...common} />
    <Composition id="Reel07-Kimlik" component={Reel07Kimlik} durationInFrames={REEL07_FRAMES} {...common} />
    <Composition id="Reel06-Secim" component={Reel06Secim} durationInFrames={REEL06_FRAMES} {...common} />
    <Composition id="Reel05-Tavuk" component={Reel05Tavuk} durationInFrames={REEL05_FRAMES} {...common} />
    <Composition id="Reel04-Yol" component={Reel04Yol} durationInFrames={REEL04_FRAMES} {...common} />
    <Composition id="Reel03-Marka" component={Reel03Marka} durationInFrames={REEL03_FRAMES} {...common} />
    <Composition id="Reel02-Formul" component={Reel02Formul} durationInFrames={REEL02_FRAMES} {...common} />
  </>
);
