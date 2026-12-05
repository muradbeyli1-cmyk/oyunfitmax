import type { ComponentType } from "react";
import type { GameProps } from "./kit";
import * as A from "./games-a";
import * as B from "./games-b";
import * as C from "./games-c";
import * as D from "./games-d";

export const GAME_COMPONENTS: Record<string, ComponentType<GameProps>> = {
  // Diqqət
  "deve-cuce": B.DeveCuce,
  "renk-karmasasi": B.RenkKarmasasi,
  "kacan-top": D.KacanTop,
  "pes-pese": B.PesPese,
  "gozumden-kacmaz": B.GozumdenKacmaz,
  "seker-kapmaca": B.SekerKapmaca,
  "daginik-oda": B.DaginikOda,
  "esini-bul": B.EsiniBul,
  "gorsel-dikkat": B.GorselDikkat,
  "kosullu-ifadeler": B.KosulluIfadeler,
  // Yaddaş
  "hafiza-kartlari": D.HafizaKartlari,
  "ucan-kartlar": C.UcanKartlar,
  "yuz-tanima": C.YuzTanima,
  enstrumanlarim: C.Enstrumanlarim,
  "gordum-gormedim": C.GordumGormedim,
  "sesli-rakamlar": C.SesliRakamlar,
  "harita-animsama": C.HaritaAnimsama,
  "desen-animsama": C.DesenAnimsama,
  "renkli-lambalar": C.RenkliLambalar,
  "kelime-hafizasi": C.KelimeHafizasi,
  "kus-sesleri": C.KusSesleri,
  "ciz-bakalim": C.CizBakalim,
  // Vizual zəka
  aynalama: B.Aynalama,
  "dondur-bul": B.DondurBul,
  "sag-el-sol-el": B.SagElSolEl,
  "eksik-parcayi-bul": B.EksikParcayiBul,
  "karmasik-sekiller": B.KarmasikSekiller,
  kuleler: B.Kuleler,
  "kup-sayisi": B.KupSayisi,
  tangram: D.Tangram,
  // Sözlü zəka
  "gorsel-tanimlama": A.GorselTanimlama,
  "bul-bakalim": A.BulBakalim,
  "es-anlam-zit-anlam": A.EsAnlamZitAnlam,
  "kelimeyi-tamamla": A.KelimeyiTamamla,
  "kelimeyi-bul": A.KelimeyiBul,
  adlandirma: A.Adlandirma,
  siniflandirma: A.Siniflandirma,
  "iliskiyi-bul": A.IliskiyiBul,
  // Məntiq / Riyaziyyat
  "uzay-yolculugu": A.UzayYolculugu,
  "onu-bul": B.OnuBul,
  "sayilari-sirala": B.SayilariSirala,
  "islemi-dogrula": A.IslemiDogrula,
  "iliskisel-operatorler": A.IliskiselOperatorler,
  "islemi-bul": A.IslemiBul,
  "tek-mi-cift-mi": A.TekMiCiftMi,
  "mantik-toplari": D.MantikToplari,
};
