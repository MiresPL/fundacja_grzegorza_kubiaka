import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../components/ui/accordion";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "../components/ui/carousel";
import { Dialog, DialogContent, DialogTitle } from "../components/ui/dialog";
import { InstagramEmbed } from "../components/ui/InstagramEmbed.tsx";
import { ZoomIn } from "lucide-react";
import { useState } from "react";

function ProgramGallery({ images, itemId }: { images: string[]; itemId: string }) {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  return (
    <>
      <Carousel opts={{ loop: true }} className="w-full max-w-2xl mx-auto">
        <CarouselContent>
          {images.map((image, idx) => (
            <CarouselItem key={`${itemId}-${idx}`}>
              <div className="relative rounded-lg overflow-hidden bg-gray-200 aspect-video">
                <img src={image} alt={`Spotkanie ${idx + 1}`} className="w-full h-full object-contain" />
                <button
                  type="button"
                  onClick={() => setLightboxImage(image)}
                  className="absolute top-2 right-2 bg-black/60 text-white p-2 rounded-full hover:bg-black/80 transition-colors"
                  aria-label="Powiększ zdjęcie"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {images.length > 1 && (
          <>
            <CarouselPrevious />
            <CarouselNext />
          </>
        )}
      </Carousel>

      <Dialog open={lightboxImage !== null} onOpenChange={(open) => !open && setLightboxImage(null)}>
        <DialogContent className="max-w-[95vw] sm:max-w-5xl w-fit p-2 bg-black/90 border-none flex items-center justify-center">
          <DialogTitle className="sr-only">Powiększone zdjęcie</DialogTitle>
          {lightboxImage && (
            <img src={lightboxImage} alt="Powiększone zdjęcie" className="max-w-full max-h-[90vh] w-auto h-auto object-contain rounded" />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

type PartnerLink = {
  name: string;
  logo: string;
  url: string;
};

type ProgramItem = {
  id: string;
  title: string;
  fullText: string;
  images: string[];
  instagramEmbedCode: string;
};

type ProgramSubsection = {
  id: string;
  name: string;
  items: ProgramItem[];
};

type Program = {
  id: number;
  name: string;
  fullText: string;
  logo: string;
  images: string[];
  instagramEmbedCode: string;
  subprograms: ProgramSubsection[];
};

export function Partners() {
  const [openProgram, setOpenProgram] = useState<string | undefined>(undefined);

  const getPreviewText = (text: string, limit = 110) => {
    if (text.length <= limit) return text;
    return `${text.slice(0, limit).trimEnd()}...`;
  };

  const strategicPartners: PartnerLink[] = [
    {
      name: "Ministerstwo Sportu i Turystyki",
      logo: "/pages/partners/msit.png",
      url: "https://www.gov.pl/web/sport/ministerstwo-sportu-i-turystyki"
    },
    {
      name: "Polski Związek Jeździecki (PZJ)",
      logo: "/pages/partners/image20.png",
      url: "https://pzj.pl/"
    },
    {
      name: "Warszawsko-Mazowiecki Związek Jeździecki (WMZJ)",
      logo: "/pages/partners/image19.png",
      url: "https://wmzj.waw.pl/"
    },
    {
      name: "Aktywni Lokalnie",
      logo: "/pages/partners/aktywni_lokalnie.png",
      url: "https://aktywni-lokalnie.pl/"
    },
    {
      name: "Orły Sportu Fundacja",
      logo: "/pages/partners/orly_sportu.png",
      url: "https://orlysportu.pl/"
    },
    {
      name: "Gmina Piaseczno",
      logo: "/pages/partners/piaseczno.png",
      url: "https://piaseczno.eu/"
    }
  ];

  const sponsors: PartnerLink[] = [
    {
      name: "Koński Świat",
      logo: "/pages/partners/image16.jpeg",
      url: "https://salonkonskiswiat.pl/"
    },
    {
      name: "Fundacja Studencka \"Młodzi-Młodszym\"",
      logo: "/pages/partners/image17.png",
      url: "https://fsmm.pl/"
    },
    {
      name: "Chrupka",
      logo: "/pages/partners/image18.jpeg",
      url: "https://chrupka.pl/"
    },
    {
      name: "OverHorse",
      logo: "/pages/partners/overHorse.png",
      url: "https://over-horse.com/"
    },
    {
      name: "Winderen",
      logo: "/pages/partners/winderen.PNG",
      url: "https://www.winderen.com"
    },
    {
      name: "Equi Projekt",
      logo: "/pages/partners/equiProjekt.png",
      url: "https://equiprojekt.pl/"
    },
    {
      name: "M&A Michnik",
      logo: "/pages/partners/m&a_michnik.jpg",
      url: "https://ma-michnik.pl/"
    }
  ];

  const programs: Program[] = [
    {
      id: 1,
      name: "Aktywni Lokalnie",
      fullText:
        "Program Aktywni Lokalnie to inicjatywa wspierająca lokalną społeczność poprzez promocję jeździectwa i aktywnego spędzania czasu. Program obejmuje szereg spotkań i warsztatów edukacyjnych dla jeźdźców wszystkich poziomów zaawansowania.",
      logo: "/pages/baner_Aktywni Lokalnie.png",
      images: [],
      instagramEmbedCode: "",
      subprograms: [
        {
          id: "al-1",
          name: "Cykl spotkań \"Piaseczno na koniu\" (2-5 dni)",
          items: [
            {
              id: "al-1-a",
              title: "Treningi Ośrodek jeździecki Łoś",
              fullText: "",
              images: [
                "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/osrodek-los/1.JPG",
                "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/osrodek-los/2.JPG",
                "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/osrodek-los/3.JPG",
                "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/osrodek-los/4.JPG",
                "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/osrodek-los/5.JPG",
                "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/osrodek-los/6.JPG",
                "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/osrodek-los/7.JPG",
                "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/osrodek-los/8.JPG",
                "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/osrodek-los/9.JPG",
                "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/osrodek-los/10.JPG",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "al-1-b",
              title: "Technikum Hodowli Koni",
              fullText: "W dniu 8 października 2026 r. Fundacja Grzegorza Kubiaka-Rozwój i Pasja została zaproszona do Zespołu Szkół Nr 3 im. Cecylii Plater-Zyberkówny w Piasecznie.\n" +
                  "Spotkanie odbyło się w ramach programu Ministerstwa Sportu i Turystyki „Aktywni Lokalnie” w ramach cyklu spotkań „Piaseczno na koniu”. \nW spotkaniu wzięło udział ponad 60 uczniów klas od I-V, którzy tłumnie stawili się na spotkanie z Grzegorzem Kubiakiem. \n" +
                  "Ten wybitny jeździec i trener zgłębiał wraz z młodzieżą tajniki techniki i taktyki jazdy. Merytorycznie odpowiadał na wszystkie pytania. Chętnie analizował z młodzieżą własne przejazdy z Olimpiady i Mistrzostw Polski. \n" +
                  "Spotkanie obfitowało w wiele cennych rad i uwag, które następnie uczniowie wdrożyli w życie, przystępując do części praktycznej spotkania.",
              images: [
                  "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/technikum-hodowli/1.jpeg",
                  "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/technikum-hodowli/2.jpeg",
                  "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/technikum-hodowli/3.jpeg",
                  "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/technikum-hodowli/4.jpeg",
                  "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/technikum-hodowli/5.jpeg",
                  "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/technikum-hodowli/6.jpeg",
                  "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/technikum-hodowli/7.jpeg",
                  "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/technikum-hodowli/8.jpeg",
                  "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/technikum-hodowli/9.jpeg",
                  "pages/partners/programs/aktywni-lokalnie/piaseczno-na-koniu/technikum-hodowli/10.jpeg",
              ],
              instagramEmbedCode: ""
            }
          ]
        },
        {
          id: "al-2",
          name: "Cykl spotkań \"Poznajemy życie stajenne-od czyszczenia do treningu\" (2-5 dni)",
          items: [
            {
              id: "al-1-a",
              title: "12 sierpnia 2026 Caritas",
              fullText: "W dniu 12 sierpnia 2026 r. w ramach programu Ministerstwa Sportu i\n" +
                  "Turystyki - Aktywni Lokalnie Fundacja Grzegorza Kubiaka-Rozwój i Pasja\n" +
                  "zaprosiła do stajni w Siedliskach małych i dużych mieszkańców\n" +
                  "Piaseczna i okolic.\n\n" +
                  "Gości powitała przedstawicielka Fundacji Magdalena Sapieszko-Kopania,\n" +
                  "a następnie wolontariuszki i pracownicy stajni zaopiekowali się\n" +
                  "gośćmi.\n\n" +
                  "W ramach wizyty nasi goście zapoznali się z życiem stajennym, dzieci\n" +
                  "pomagały przy czyszczeniu i siodłaniu koni. Następnie wszyscy\n" +
                  "uczestniczyli w treningu pokazowym, gdzie na koniach zaprezentowały\n" +
                  "się zawodniczki Fundacji Grzegorza Kubiaka-Rozwój i Pasja oraz sam\n" +
                  "Trener Grzegorz Kubiak. Trening przyciągnął uwagę gości, ponieważ\n" +
                  "konie skakały znakomicie, a treningi skokowe są zawsze bardzo\n" +
                  "widowiskowe. Po treningu dzieci mogły przygotować posiłek dla koni, a\n" +
                  "następnie przy pomocy pracowników Fundacji rozdawały konikom obiad.\n" +
                  "Trener Grzegorz Kubiak jako uznany hodowca gołębi sportowych\n" +
                  "zafundował dzieciom niespodziankę i zabrał chętnych do gołębnika,\n" +
                  "gdzie dzieci mogły nakarmić gołębie.\n\n" +
                  "Po pełnym atrakcji dniu wszyscy goście zostali zaproszeni na\n" +
                  "przygotowany poczęstunek.  Na zakończenie dzieci mogły wybrać sobie\n" +
                  "upominki z pudełka niespodzianek. Maskotki dla Uczestników ufundowała\n" +
                  "Firma Chrupka.\n\n" +
                  "Dziękujemy mieszkańcom za wizytę w naszej stajni. Mamy nadzieję, że\n" +
                  "był to dzień pełen niezapomnianych wrażeń.",
              images: [
                  "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/12-sierpnia-caritas/1.jpg",
                  "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/12-sierpnia-caritas/2.jpg",
                  "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/12-sierpnia-caritas/3.jpg",
                  "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/12-sierpnia-caritas/4.jpg",
                  "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/12-sierpnia-caritas/5.jpg",
                  "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/12-sierpnia-caritas/6.jpg",
                  "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/12-sierpnia-caritas/7.jpg",
                  "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/12-sierpnia-caritas/8.jpg",
                  "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/12-sierpnia-caritas/9.jpg",
                  "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/12-sierpnia-caritas/10.jpg",
                  "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/12-sierpnia-caritas/11.jpg",
                  "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/12-sierpnia-caritas/12.jpg",
                  "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/12-sierpnia-caritas/13.jpg",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "al-1-b",
              title: "13 sierpnia 2026 Caritas",
              fullText: "Podobnie jak dzień wcześniej na zaproszenie Fundacji Grzegorza Kubiaka-Rozwój i Pasja w ramach programu Ministerstwa Sportu i Turystyki Aktywni Lokalnie kolejna grupa dzieci z Piaseczna i okolic wraz z opiekunami miała okazję odwiedzić stajnię, gdzie czekało na nie wiele ciekawych atrakcji i niezapomnianych chwil. \n\n" +
                  "Była to doskonała okazja do bezpośredniego kontaktu z końmi, poznania ich zwyczajów oraz zdobycia nowych doświadczeń. \n\n" +
                  "Podczas pobytu dzieci zwiedziły stajnię i dowiedziały się, jak wygląda codzienna opieka nad końmi. Zobaczyły, czym konie są karmione, jak przygotowuje się je do jazdy oraz jak należy o nie dbać. \n\n" +
                  "Dużym zainteresowaniem cieszyło się czyszczenie koni, dzieci z zaangażowaniem szczotkowały ich sierść i uczyły się, jak bezpiecznie podchodzić do zwierząt. \n\n" +
                  "Najwięcej emocji wzbudził trening skokowy. Skoki przez przeszkody to zawsze bardzo widowiskowy i emocjonujący element pracy z koniem. Dla wielu dzieci było to pierwsze spotkanie z końmi z tak bliska, dlatego początkowo pojawiało się trochę niepewności. Szybko jednak zastąpiły ją uśmiechy, ciekawość i ogromna radość. \n\n" +
                  "Na wszystkich uczestników spotkania czekał poczęstunek oraz pudełko z niespodziankami. Maskotki ufundowała Firma Chrupka 😀 \n\n" +
                  "Dziękujemy !!! \n\n" +
                  "Wizyta w stajni była nie tylko świetną zabawą, ale również wartościową lekcją odpowiedzialności, cierpliwości i szacunku do zwierząt. Dzieci wróciły pełne pozytywnych emocji, nowych doświadczeń i pięknych wspomnień. \n\n" +
                  "Z pewnością chętnie odwiedzą stajnię ponownie!",
              images: [
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/13-sierpnia-caritas/1.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/13-sierpnia-caritas/2.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/13-sierpnia-caritas/3.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/13-sierpnia-caritas/4.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/13-sierpnia-caritas/5.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/13-sierpnia-caritas/6.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/13-sierpnia-caritas/7.jpg",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "al-1-c",
              title: "17 sierpnia 2026 Caritas",
              fullText: "17 sierpnia 2026 r na zaproszenie Fundacji Grzegorza Kubiaka-Rozwój i Pasja w ramach programu Ministerstwa Sportu i Turystyki Aktywni Lokalnie grupa dzieci z Piaseczna i okolic wraz z opiekunami miała okazję odwiedzić stajnię , gdzie czekało na nie wiele ciekawych atrakcji i niezapomnianych chwil. Była to doskonała okazja do bezpośredniego kontaktu z końmi, poznania ich zwyczajów oraz zdobycia nowych doświadczeń.\n" +
                  "\n" +
                  "Podczas pobytu dzieci zwiedziły stajnię i dowiedziały się, jak wygląda codzienna opieka nad końmi. Zobaczyły, czym konie są karmione, jak przygotowuje się je do jazdy oraz jak należy o nie dbać. Dużym zainteresowaniem cieszyło się czyszczenie koni – dzieci z zaangażowaniem szczotkowały ich sierść i uczyły się, jak bezpiecznie podchodzić do zwierząt.\n" +
                  "\n" +
                  "Najwięcej emocji wzbudził trening skokowy. Skoki przez przeszkody to zawsze bardzo widowiskowy i emocjonujący element pracy z koniem. Dla wielu dzieci było to pierwsze spotkanie z końmi z tak bliska, dlatego początkowo pojawiało się trochę niepewności. Szybko jednak zastąpiły ją uśmiechy, ciekawość i ogromna radość.\n" +
                  "\n" +
                  "Na wszystkich uczestników spotkania czekał poczęstunek oraz pudełko z niespodziankami. Maskotki ufundowała Firma Chrupka 😀 Dziękujemy !!!\n" +
                  "\n" +
                  "Wizyta w stajni była nie tylko świetną zabawą, ale również wartościową lekcją odpowiedzialności, cierpliwości i szacunku do zwierząt. Dzieci wróciły pełne pozytywnych emocji, nowych doświadczeń i pięknych wspomnień. Z pewnością chętnie odwiedzą stajnię ponownie!",
              images: [
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/17-sierpnia-caritas/1.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/17-sierpnia-caritas/2.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/17-sierpnia-caritas/3.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/17-sierpnia-caritas/4.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/17-sierpnia-caritas/5.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/17-sierpnia-caritas/6.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/17-sierpnia-caritas/7.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/17-sierpnia-caritas/8.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/17-sierpnia-caritas/9.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/17-sierpnia-caritas/10.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/17-sierpnia-caritas/11.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/17-sierpnia-caritas/12.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/17-sierpnia-caritas/13.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/17-sierpnia-caritas/14.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/17-sierpnia-caritas/15.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/17-sierpnia-caritas/16.jpg",
                "pages/partners/programs/aktywni-lokalnie/poznajemy-zycie-stajenne/17-sierpnia-caritas/17.jpg",
              ],
              instagramEmbedCode: ""
            }
          ]
        },
        {
          id: "al-3",
          name: "Zajęcia sportowe z treningiem ujeżdżeniowo-skokowym (10 bloków - 136 godzin)",
          items: [
            {
              id: "al-1-a",
              title: "29 sierpnia 2026",
              fullText: "W ramach programu Ministerstwa Sportu i Turystyki oraz Fundacji Orły Sportu Aktywni Lokalnie zawodniczki i zawodnicy Fundacji Grzegorza Kubiaka -Rozwój i Pasja biorą udział w zajęciach sportowych z treningiem ujeżdżeniowo-skokowym. Uczestnicy pod okiem doświadczonego trenera Grzegorza Kubiaka doskonalą swe umiejętności zarówno w zakresie ujeżdżenia jak i techniki skoków. Treningi odbywają się cyklicznie 3-5 razy w tygodniu.",
              images: [
                  "pages/partners/programs/aktywni-lokalnie/treningi/29_sierpnia_2026/1.jpg",
                  "pages/partners/programs/aktywni-lokalnie/treningi/29_sierpnia_2026/2.jpg",
                  "pages/partners/programs/aktywni-lokalnie/treningi/29_sierpnia_2026/3.jpg",
                  "pages/partners/programs/aktywni-lokalnie/treningi/29_sierpnia_2026/4.jpg",
                  "pages/partners/programs/aktywni-lokalnie/treningi/29_sierpnia_2026/5.jpg",
                  "pages/partners/programs/aktywni-lokalnie/treningi/29_sierpnia_2026/6.jpg"
              ],
              instagramEmbedCode: ""
            },
            {
              id: "al-1-b",
              title: "1 września 2026",
              fullText: "W ramach programu Ministerstwa Sportu i Turystyki oraz Fundacji Orły Sportu Aktywni Lokalnie zawodniczki i zawodnicy Fundacji Grzegorza Kubiaka -Rozwój i Pasja biorą udział w zajęciach sportowych z treningiem ujeżdżeniowo-skokowym. Uczestnicy pod okiem doświadczonego trenera Grzegorza Kubiaka doskonalą swe umiejętności zarówno w zakresie ujeżdżenia jak i techniki skoków. Treningi odbywają się cyklicznie 3-5 razy w tygodniu.",
              images: [
                "pages/partners/programs/aktywni-lokalnie/treningi/1_września_2026/1.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/1_września_2026/2.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/1_września_2026/3.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/1_września_2026/4.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/1_września_2026/5.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/1_września_2026/6.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/1_września_2026/7.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/1_września_2026/8.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/1_września_2026/9.jpg",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "al-1-c",
              title: "8 września 2026",
              fullText: "W ramach programu Ministerstwa Sportu i Turystyki oraz Fundacji Orły Sportu Aktywni Lokalnie zawodniczki i zawodnicy Fundacji Grzegorza Kubiaka -Rozwój i Pasja biorą udział w zajęciach sportowych z treningiem ujeżdżeniowo-skokowym. Uczestnicy pod okiem doświadczonego trenera Grzegorza Kubiaka doskonalą swe umiejętności zarówno w zakresie ujeżdżenia jak i techniki skoków. Treningi odbywają się cyklicznie 3-5 razy w tygodniu.",
              images: [
                "pages/partners/programs/aktywni-lokalnie/treningi/8_września_2026/1.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/8_września_2026/2.jpg",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "al-1-d",
              title: "15 września 2026",
              fullText: "W ramach programu Ministerstwa Sportu i Turystyki oraz Fundacji Orły Sportu Aktywni Lokalnie zawodniczki i zawodnicy Fundacji Grzegorza Kubiaka -Rozwój i Pasja biorą udział w zajęciach sportowych z treningiem ujeżdżeniowo-skokowym. Uczestnicy pod okiem doświadczonego trenera Grzegorza Kubiaka doskonalą swe umiejętności zarówno w zakresie ujeżdżenia jak i techniki skoków. Treningi odbywają się cyklicznie 3-5 razy w tygodniu.",
              images: [
                "pages/partners/programs/aktywni-lokalnie/treningi/15_września_2026/1.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/15_września_2026/2.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/15_września_2026/3.jpg",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "al-1-e",
              title: "3 październik 2026",
              fullText: "W ramach programu Ministerstwa Sportu i Turystyki oraz Fundacji Orły Sportu Aktywni Lokalnie zawodniczki i zawodnicy Fundacji Grzegorza Kubiaka -Rozwój i Pasja biorą udział w zajęciach sportowych z treningiem ujeżdżeniowo-skokowym. Uczestnicy pod okiem doświadczonego trenera Grzegorza Kubiaka doskonalą swe umiejętności zarówno w zakresie ujeżdżenia jak i techniki skoków. Treningi odbywają się cyklicznie 3-5 razy w tygodniu.",
              images: [
                "pages/partners/programs/aktywni-lokalnie/treningi/3_październik_2026/1.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/3_październik_2026/2.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/3_październik_2026/3.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/3_październik_2026/4.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/3_październik_2026/5.jpg",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "al-1-f",
              title: "7 październik 2026",
              fullText: "W ramach programu Ministerstwa Sportu i Turystyki oraz Fundacji Orły Sportu Aktywni Lokalnie zawodniczki i zawodnicy Fundacji Grzegorza Kubiaka -Rozwój i Pasja biorą udział w zajęciach sportowych z treningiem ujeżdżeniowo-skokowym. Uczestnicy pod okiem doświadczonego trenera Grzegorza Kubiaka doskonalą swe umiejętności zarówno w zakresie ujeżdżenia jak i techniki skoków. Treningi odbywają się cyklicznie 3-5 razy w tygodniu.",
              images: [
                "pages/partners/programs/aktywni-lokalnie/treningi/7_październik_2026/1.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/7_październik_2026/2.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/7_październik_2026/3.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/7_październik_2026/4.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/7_październik_2026/5.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/7_październik_2026/6.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/7_październik_2026/7.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/7_październik_2026/8.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/7_październik_2026/9.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/7_październik_2026/10.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/7_październik_2026/11.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/7_październik_2026/12.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/7_październik_2026/13.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/7_październik_2026/14.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/7_październik_2026/15.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/7_październik_2026/16.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/7_październik_2026/17.jpg",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "al-1-g",
              title: "Treningi Madzi i Igi",
              fullText: "W ramach programu Ministerstwa Sportu i Turystyki oraz Fundacji Orły Sportu Aktywni Lokalnie zawodniczki i zawodnicy Fundacji Grzegorza Kubiaka -Rozwój i Pasja biorą udział w zajęciach sportowych z treningiem ujeżdżeniowo-skokowym. Uczestnicy pod okiem doświadczonego trenera Grzegorza Kubiaka doskonalą swe umiejętności zarówno w zakresie ujeżdżenia jak i techniki skoków. Treningi odbywają się cyklicznie 3-5 razy w tygodniu.",
              images: [
                "pages/partners/programs/aktywni-lokalnie/treningi/madzia_i_iga/1.jpeg",
                "pages/partners/programs/aktywni-lokalnie/treningi/madzia_i_iga/2.jpeg",
                "pages/partners/programs/aktywni-lokalnie/treningi/madzia_i_iga/3.jpeg",
                "pages/partners/programs/aktywni-lokalnie/treningi/madzia_i_iga/4.jpeg",
                "pages/partners/programs/aktywni-lokalnie/treningi/madzia_i_iga/5.jpeg",
                "pages/partners/programs/aktywni-lokalnie/treningi/madzia_i_iga/6.jpeg",
                "pages/partners/programs/aktywni-lokalnie/treningi/madzia_i_iga/7.jpeg",
                "pages/partners/programs/aktywni-lokalnie/treningi/madzia_i_iga/8.jpeg",
                "pages/partners/programs/aktywni-lokalnie/treningi/madzia_i_iga/9.jpeg",
                "pages/partners/programs/aktywni-lokalnie/treningi/madzia_i_iga/10.jpeg",
                "pages/partners/programs/aktywni-lokalnie/treningi/madzia_i_iga/11.jpeg",
                "pages/partners/programs/aktywni-lokalnie/treningi/madzia_i_iga/12.jpeg",
                "pages/partners/programs/aktywni-lokalnie/treningi/madzia_i_iga/13.jpeg",
                "pages/partners/programs/aktywni-lokalnie/treningi/madzia_i_iga/14.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/madzia_i_iga/15.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/madzia_i_iga/16.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/madzia_i_iga/17.jpg",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "al-1-h",
              title: "4 listopad 2026",
              fullText: "W ramach programu Ministerstwa Sportu i Turystyki oraz Fundacji Orły Sportu Aktywni Lokalnie zawodniczki i zawodnicy Fundacji Grzegorza Kubiaka -Rozwój i Pasja biorą udział w zajęciach sportowych z treningiem ujeżdżeniowo-skokowym. Uczestnicy pod okiem doświadczonego trenera Grzegorza Kubiaka doskonalą swe umiejętności zarówno w zakresie ujeżdżenia jak i techniki skoków. Treningi odbywają się cyklicznie 3-5 razy w tygodniu.",
              images: [
                "pages/partners/programs/aktywni-lokalnie/treningi/4_listopad_2026/1.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/4_listopad_2026/2.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/4_listopad_2026/3.jpg",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "al-1-i",
              title: "14 listopad 2026",
              fullText: "W ramach programu Ministerstwa Sportu i Turystyki oraz Fundacji Orły Sportu Aktywni Lokalnie zawodniczki i zawodnicy Fundacji Grzegorza Kubiaka -Rozwój i Pasja biorą udział w zajęciach sportowych z treningiem ujeżdżeniowo-skokowym. Uczestnicy pod okiem doświadczonego trenera Grzegorza Kubiaka doskonalą swe umiejętności zarówno w zakresie ujeżdżenia jak i techniki skoków. Treningi odbywają się cyklicznie 3-5 razy w tygodniu.",
              images: [
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/1.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/2.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/3.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/4.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/5.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/6.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/7.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/8.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/9.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/10.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/11.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/12.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/13.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/14.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/15.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/16.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/17.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/18.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/19.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/20.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/14_listopad_2026/21.jpg",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "al-1-j",
              title: "17 listopad 2026",
              fullText: "W ramach programu Ministerstwa Sportu i Turystyki oraz Fundacji Orły Sportu Aktywni Lokalnie zawodniczki i zawodnicy Fundacji Grzegorza Kubiaka -Rozwój i Pasja biorą udział w zajęciach sportowych z treningiem ujeżdżeniowo-skokowym. Uczestnicy pod okiem doświadczonego trenera Grzegorza Kubiaka doskonalą swe umiejętności zarówno w zakresie ujeżdżenia jak i techniki skoków. Treningi odbywają się cyklicznie 3-5 razy w tygodniu.",
              images: [
                "pages/partners/programs/aktywni-lokalnie/treningi/17_listopad_2026/1.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/17_listopad_2026/2.jpg",
                "pages/partners/programs/aktywni-lokalnie/treningi/17_listopad_2026/3.jpg",
              ],
              instagramEmbedCode: ""
            }
          ]
        }
      ]
    },
    {
      id: 2,
      name: "Wielki Mistrz",
      fullText:
        "Program Wielki Mistrz to zaawansowany program szkoleniowy pod patronatem Ministerstwa Sportu i Turystyki. Program ma na celu wychowanie przyszłych mistrzów sportu jeździeckiego poprzez profesjonalne szkolenie prowadzone przez doświadczonych trenerów.",
      logo: "/pages/baner_Wielki Mistrz.jpg",
      images: [],
      instagramEmbedCode: "",
      subprograms: [
        {
          id: "wm-1",
          name: "Rozmowy z Mistrzem",
          items: [
            {
              id: "wm-1-a",
              title: "Rozmowy z Mistrzem w Viart Kampinos",
              fullText: "W ramach programu Ministerstwa Sportu i Turystyki Wielki Mistrz w stajni ViArt Kampinos odbyła się lekcja z Mistrzem na temat rodzajów wędzideł.\n" +
                  "Podczas lekcji w stajni Grzegorz Kubiak zaprezentował  różne rodzaje wędzideł stosowanych u koni oraz opowiedział jakie mają zastosowanie. Wędzidło jest elementem ogłowia, który znajduje się w pysku konia i za pomocą wodzy umożliwia jeźdźcowi przekazywanie sygnałów.\n" +
                  "\n" +
                  "Na początku Trener omówił podstawowe rodzaje wędzideł. Poznaliśmy między innymi wędzidła pojedynczo łamane, podwójnie łamane oraz proste. Dowiedzieliśmy się, że różnią się one budową, sposobem działania i siłą nacisku. Zwróciliśmy również uwagę na materiał, z którego są wykonane  oraz na ich odpowiedni rozmiar.\n" +
                  "\n" +
                  "Podczas zajęć nauczyliśmy się, że wybór wędzidła powinien być dopasowany do konkretnego konia, jego budowy pyska, wyszkolenia i wrażliwości. Ważne jest również prawidłowe dopasowanie wędzidła oraz delikatne używanie wodzy. Zbyt mocne działanie ręką może powodować u konia ból i dyskomfort.\n" +
                  "\n" +
                  "Lekcja była bardzo ciekawa i praktyczna. Mogliśmy obejrzeć różne wędzidła i porównać ich budowę. Dowiedzieliśmy się, że sprzęt jeździecki powinien być używany odpowiedzialnie, a przede wszystkim z troską o dobro i komfort konia.\n" +
                  "\n" +
                  "Podsumowując, lekcja pozwoliła nam lepiej poznać znaczenie wędzideł w jeździectwie oraz nauczyła nas, jak ważne jest właściwe dopasowanie sprzętu i delikatne obchodzenie się z koniem.\n" +
                  "\n" +
                  "Panie Trenerze to była bardzo ciekawa lekcja, wiele się nauczyliśmy i czekamy na kolejne z cyklu Rozmowy z Mistrzem.",
              images: [
                  "/pages/partners/programs/wielki-mistrz/rozmowy-z-mistrzem/ViArt/1.jpg",
                  "/pages/partners/programs/wielki-mistrz/rozmowy-z-mistrzem/ViArt/2.jpg",
                  "/pages/partners/programs/wielki-mistrz/rozmowy-z-mistrzem/ViArt/3.jpg",
                  "/pages/partners/programs/wielki-mistrz/rozmowy-z-mistrzem/ViArt/4.jpg",
                  "/pages/partners/programs/wielki-mistrz/rozmowy-z-mistrzem/ViArt/5.jpg",
                  "/pages/partners/programs/wielki-mistrz/rozmowy-z-mistrzem/ViArt/6.jpg"
              ],
              instagramEmbedCode: ""
            },
            {
              id: "wm-1-b",
              title: "Rozmowy z Mistrzem w Technikum Hodowli Koni",
              fullText: "Doskonalenie techniki jazdy na wyższym poziomie",
              images: [
                "pages/partners/programs/wielki-mistrz/rozmowy-z-mistrzem/technikum_hodowli/1.jpg",
                "pages/partners/programs/wielki-mistrz/rozmowy-z-mistrzem/technikum_hodowli/2.jpg",
                "pages/partners/programs/wielki-mistrz/rozmowy-z-mistrzem/technikum_hodowli/3.jpg",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "wm-1-c",
              title: "Rozmowy z Mistrzem z klasą kawalerii konnej",
              fullText: "17 września 2026 r. w stajni w Siedliskach na zaproszenie Fundacji Grzegorza Kubiaka-Rozwój i Pasja odbyło się spotkanie z uczniami i nauczycielami LXXVI Liceum Ogólnokształcącego im. Marszałka Józefa Piłsudskiego w Warszawie z 4 klasy kawalerii konnej.\n\n" +
                  "Spotkanie odbyło się w ramach programu Ministerstwa Sportu i Turystyki - Wielki Mistrz, którego beneficjentem jest Fundacja Grzegorza Kubiaka-Rozwój i Pasja.\n\n" +
                  "Jak nazwa programu wskazuje była z nami wielka osobowość polskiego jeździectwa Grzegorz Kubiak.\n\n" +
                  "Spotkanie rozpoczęło się od prezentacji przejazdu Grzegorza Kubiaka podczas Olimpiady w Atenach w 2004 r, następnie młodzież obejrzała przejazd z Mistrzostw Polski oraz z Cavaliady. Po obejrzeniu tych niezwykle ciekawych konkursów młodzież zadawała wiele ciekawych pytań, były anegdoty z życia Trenera, było dużo nauki i dużo śmiechu. Następnie wolontariuszki opowiedziały o koniach oraz o ich zwyczajach i predyspozycjach sportowych. Później nadszedł czas na słodki poczęstunek, a nasze zawodniczki przygotowały się w tym czasie do treningu pokazowego. Trening skokowy zawsze wzbudza wiele emocji, konie prezentowały się znakomicie i skakały wysoko i bezbłędnie.\n\n" +
                  "Spotkanie przebiegło w fantastycznej atmosferze, na koniec konie dostały od uczniów nagrodę w postaci marchewki i jabłka.\n\n" +
                  "Dziękujemy Ministerstwu Sportu i Turystyki za umożliwienie nam zorganizowania takiego spotkania w ramach przekazanych środków finansowych.",
              images: [
                  "pages/partners/programs/wielki-mistrz/rozmowy-z-mistrzem/klasa_kawalerii_konnej/1.png",
                  "pages/partners/programs/wielki-mistrz/rozmowy-z-mistrzem/klasa_kawalerii_konnej/2.jpg",
                  "pages/partners/programs/wielki-mistrz/rozmowy-z-mistrzem/klasa_kawalerii_konnej/3.jpg",
                  "pages/partners/programs/wielki-mistrz/rozmowy-z-mistrzem/klasa_kawalerii_konnej/4.jpg",
                  "pages/partners/programs/wielki-mistrz/rozmowy-z-mistrzem/klasa_kawalerii_konnej/5.jpg",
                  "pages/partners/programs/wielki-mistrz/rozmowy-z-mistrzem/klasa_kawalerii_konnej/6.jpg",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "wm-1-d",
              title: "Rozmowy z Mistrzem spotkanie na temat hejtu i social mediów z panią mecenas",
              fullText: "Doskonalenie techniki jazdy na wyższym poziomie",
              images: [],
              instagramEmbedCode: ""
            },
          ]
        },
        {
          id: "wm-2",
          name: "Treningi z Mistrzem (25 godzin)",
          items: [
            {
              id: "wm-2-a",
              title: "Treningi dzieci z Częstochowy",
              fullText: "Fundacja Grzegorza Kubiaka Rozwój i Pasja w ramach programu " +
                  "Ministerstwa Sportu i Turystyki Wielki Mistrz gościła w swojej stajni " +
                  "zawodniczki z klubu Don Camillo w Konopiskach k/Częstochowy. " +
                  "Dziewczynki uczestniczyły przez tydzień w treningu " +
                  "ujeżdżeniowo-skokowym pod okiem wybitnego zawodnika i trenera " +
                  "Grzegorza Kubiaka. Zawodniczki miały możliwość doskonalenia swoich " +
                  "umiejętności, słuchania cennych uwag, a także obserwowania codziennej " +
                  "pracy Wielkiego Mistrza z koniem i innymi zawodniczkami. Swoje " +
                  "umiejętności jeździeckie zawodniczki będą miały szansę zaprezentować " +
                  "podczas udziału w kolejnych zawodach w skokach przez przeszkody. " +
                  "To był bardzo fajny czas spędzony na treningach i ciekawych rozmowach, " +
                  "czas obfitujący w nowe doświadczenia i nowe umiejętności.",
              images: [
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/czestochowa/1.jpg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/czestochowa/2.jpg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/czestochowa/3.jpg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/czestochowa/4.jpg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/czestochowa/5.jpg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/czestochowa/6.jpg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/czestochowa/7.jpg",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "wm-2-b",
              title: "Treningi w ViArt Kampinos",
              fullText: "W ramach programu Ministerstwa Sportu i Turystyki Wielki Mistrz Wiktoria Jannasz z Klubu ViArt Kampinos co tydzień trenuje z Grzegorzem Kubiakiem.\n" +
                  "Treningi odbywają się cyklicznie, Wiktoria trenuje na sześciu koniach, z którymi przygotowuje się do Mistrzostw Polski.\n" +
                  "Wiktoria Jannasz jest zawodniczką kadry narodowej dzieci i młodzieży i przygotowuje się z Grzegorzem Kubiakiem do najważniejszych startów kadrowych do Pucharu Narodów, Mistrzostw Europy.\n" +
                  "Treningi są bardzo wartościowe, dają wiele nowych doświadczeń i skutkują znakomitymi wynikami Wiktorii w zawodach krajowych i międzynarodowych.",
              images: [
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/1.jpg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/2.jpg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/3.jpg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/4.jpg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/5.jpg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/6.jpg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/7.jpg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/8.jpg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/9.jpg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/10.jpeg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/11.jpeg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/12.jpeg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/13.jpeg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/14.jpeg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/15.jpeg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/16.jpeg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/17.jpeg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/18.jpeg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/19.jpeg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/20.jpeg",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/21.JPG",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/22.JPG",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/23.JPG",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/24.JPG",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/2.JPG",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/26.JPG",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/27.JPG",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/28.JPG",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/29.JPG",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/30.JPG",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/31.JPG",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/32.JPG",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/33.JPG",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/34.JPG",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/35.JPG",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/36.JPG",
                  "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/ViArt/37.JPG",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "wm-2-c",
              title: "Treningi z Karoliną Badowską",
              fullText: "",
              images: [
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/karolina_badowska/1.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/karolina_badowska/2.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/karolina_badowska/3.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/karolina_badowska/4.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/karolina_badowska/5.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/karolina_badowska/6.JPG",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/karolina_badowska/7.JPG",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/karolina_badowska/8.JPG",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/karolina_badowska/9.JPG",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/karolina_badowska/10.JPG",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "wm-2-d",
              title: "Trening w Siedliskach",
              fullText: "",
              images: [
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_01_09_2026/1.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_01_09_2026/2.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_01_09_2026/3.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_01_09_2026/4.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_01_09_2026/5.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_01_09_2026/6.jpg",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "wm-2-e",
              title: "Trening w Siedliskach",
              fullText: "",
              images: [
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_xx_xx_2026/1.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_xx_xx_2026/2.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_xx_xx_2026/3.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_xx_xx_2026/4.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_xx_xx_2026/5.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_xx_xx_2026/6.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_xx_xx_2026/7.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_xx_xx_2026/8.jpg"
              ],
              instagramEmbedCode: ""
            },
            {
              id: "wm-2-f",
              title: "Trening w Siedliskach",
              fullText: "",
              images: [
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_14_09_2026/1.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_14_09_2026/2.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_14_09_2026/3.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_14_09_2026/4.jpg",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "wm-2-h",
              title: "Trening klasa kawalerii konnej",
              fullText: "17 września 2026 r. w stajni w Siedliskach na zaproszenie Fundacji Grzegorza Kubiaka-Rozwój i Pasja odbyło się spotkanie z uczniami i nauczycielami LXXVI Liceum Ogólnokształcącego im. Marszałka Józefa Piłsudskiego w Warszawie z 4 klasy kawalerii konnej. \n\n" +
                  "Spotkanie odbyło się w ramach programu Ministerstwa Sportu i Turystyki - Wielki Mistrz, którego beneficjentem jest Fundacja Grzegorza Kubiaka-Rozwój i Pasja. \n\n" +
                  "Jak nazwa programu wskazuje była z nami wielka osobowość polskiego jeździectwa Grzegorz Kubiak. \n\n" +
                  "Trener wraz z naszymi zawodniczkami przygotował dla naszych gości trening pokazowy. Trening skokowy zawsze wzbudza wiele emocji, konie prezentowały się znakomicie i skakały wysoko i bezbłędnie. \n\n" +
                  "Spotkanie przebiegło w fantastycznej atmosferze, na koniec konie dostały od uczniów nagrodę w postaci marchewki i jabłka. \n\n" +
                  "Dziękujemy Ministerstwu Sportu i Turystyki za umożliwienie nam zorganizowania takiego spotkania w ramach przekazanych środków finansowych.\n" +
                  "\n",
              images: [
                "pages/partners/programs/wielki-mistrz/trening-z-mistrzem/klasa_kawalerii_konnej/1.jpg",
                "pages/partners/programs/wielki-mistrz/trening-z-mistrzem/klasa_kawalerii_konnej/2.jpg",
                "pages/partners/programs/wielki-mistrz/trening-z-mistrzem/klasa_kawalerii_konnej/3.jpg"
              ],
              instagramEmbedCode: ""
            },
            {
              id: "wm-2-i",
              title: "Trening w Siedliskach",
              fullText: "",
              images: [
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_03_10_2026/1.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_03_10_2026/2.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_03_10_2026/3.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_03_10_2026/4.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_03_10_2026/5.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_03_10_2026/6.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_03_10_2026/7.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_03_10_2026/8.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_03_10_2026/9.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_03_10_2026/10.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_03_10_2026/11.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_03_10_2026/12.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_03_10_2026/13.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_03_10_2026/14.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_03_10_2026/15.jpg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_03_10_2026/16.jpg",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "wm-2-j",
              title: "Trening Technikum Hodowli Koni",
              fullText: "W dniu 8 października 2026 r. Fundacja Grzegorza Kubiaka-Rozwój i Pasja została zaproszona do Zespołu Szkół Nr 3 im. Cecylii Plater-Zyberkówny w Piasecznie.\n\n" +
                  "Spotkanie odbyło się w ramach programu Ministerstwa Sportu i Turystyki „Wielki Mistrz”. \n" +
                  "Główną postacią tego wydarzenia był Grzegorz Kubiak, wybitny jeździec i trener. \n\n" +
                  "Młodzież tłumnie przybyła na spotkanie z Mistrzem jeździectwa. " +
                  "Po części teoretycznej, młodzież miała okazję odbyć trening z Trenerem. Było dużo cennych rad, były też uwagi i wskazówki techniczne. Grzegorz Kubiak od lat pracuje z młodzieżą, jako Trener kadry narodowej dzieci i młodzieży, dlatego spotkanie z uczniami szkoły miało dla niego ogromna wartość emocjonalną i edukacyjną. \n" +
                  "Dla każdego Trenera jest bardzo cenne, jeśli może podzielić się swoją wiedzą i doświadczeniem z młodymi adeptami sztuki jeździeckiej.",
              images: [
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/technikum-hodowli/1.jpeg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/technikum-hodowli/2.jpeg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/technikum-hodowli/3.jpeg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/technikum-hodowli/4.jpeg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/technikum-hodowli/5.jpeg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/technikum-hodowli/6.jpeg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/technikum-hodowli/7.jpeg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/technikum-hodowli/8.jpeg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/technikum-hodowli/9.jpeg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/technikum-hodowli/10.jpeg",
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/technikum-hodowli/11.jpeg",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "wm-2-k",
              title: "Trening w Siedliskach",
              fullText: "",
              images: [
                "/pages/partners/programs/wielki-mistrz/trening-z-mistrzem/siedliska_26_11_2026/1.jpg",
              ],
              instagramEmbedCode: ""
            }
          ]
        },
        {
          id: "wm-3",
          name: "Kliniki z Mistrzem",
          items: [
            {
              id: "wm-3-a",
              title: "Klinika szkoleniowa z Mistrzem ViArt Kampinos",
              fullText: "Za nami dwudniowa Klinika szkoleniowa pod patronatem Ministerstwa Sportu i Turystyki w ramach programu Wielki Mistrz. Klinikę prowadził wybitny jeździec i trener Grzegorz Kubiak.\n" +
                  "Było jak zawsze dużo treningu, dużo cennych uwag, był śmiech i pot, a także profesjonalne parkury. Klinikę zakończyliśmy pełni wiedzy, bogatsi w doświadczenie oraz umocnieni dobrym słowem Trenera, który każdemu dał wskazówki na dalszą pracę treningowa.\n" +
                  "Czekamy na kolejne wydarzenia pod patronatem MSiT z udziałem naszego MIstrza Grzegorza Kubiaka.",
              images: [
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/1.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/2.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/3.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/4.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/5.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/6.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/7.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/8.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/9.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/10.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/11.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/12.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/13.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/14.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/15.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/16.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/17.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/18.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/19.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/20.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/21.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/22.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/23.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/24.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/25.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/26.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/27.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/28.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/29.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/30.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/31.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/32.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/33.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/34.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/35.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/36.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/37.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/viart/38.JPG",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "wm-3-b",
              title: "Klinika szkoleniowa z Mistrzem w Erren Szumawa",
              fullText: "Za nami wyjątkowo udane wydarzenie, które odbyło się w dniach 19-20 września w Klubie Jeździeckim Erren Bobrowiec - klinika szkoleniowa w skokach przez przeszkody z wybitnym jeźdźcem i trenerem Grzegorzem Kubiakiem! \n" +
                  "\n" +
                  "Treningi z Mistrzem to cykl szkoleń, które odbywają się w ramach programu Wielki Mistrz pod patronatem Ministerstwa Sportu i Turystyki. Podczas treningów zawodnicy doskonalili technikę jazdy, pracę nad rytmem oraz prawidłowe najazdy na przeszkody. Nie zabrakło cennych wskazówek, nowych wyzwań i wielu sportowych emocji.\n" +
                  "\n" +
                  "Każdy trening był okazją do zdobycia nowych doświadczeń i pracy nad własnymi umiejętnościami.\n" +
                  "\n" +
                  "Dzięki wsparciu i współpracy z Ministerstwem Sportu i Turystki mogliśmy zorganizować ciekawe i wyjątkowe wydarzenie.  Dziękujemy wszystkim uczestnikom za zaangażowanie, pozytywną atmosferę i wspólnie spędzony czas, a KJ Erren Bobrowiec za gościnę.  Do zobaczenia na kolejnych treningach!",
              images: [
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/szumawa/1.jpg",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/szumawa/2.jpg",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/szumawa/3.jpg",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/szumawa/4.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/szumawa/5.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/szumawa/6.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/szumawa/7.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/szumawa/8.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/szumawa/9.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/szumawa/10.JPG",
                "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/szumawa/11.JPG",
              ],
              instagramEmbedCode: ""
            },
            {
              id: "wm-3-c",
              title: "Klinika szkoleniowa z Mistrzem Częstochowa",
              fullText: "W dniach 1-2 sierpnia 2026 r. odbyła się Klinika szkoleniowa pod patronatem Ministerstwa Sportu i Turystyki w ramach programu Wielki Mistrz zorganizowana przez Fundację Grzegorza Kubiaka Rozwój i Pasja w Stajni Don Camillo w Konopiskach k/Częstochowy. \n\n" +
                  "Treningi prowadził Grzegorz Kubiak. \n\n" +
                  "Klinika szkoleniowa w skokach przez przeszkody była wartościowym doświadczeniem dla wszystkich uczestników, niezależnie od poziomu zaawansowania. Zajęcia poświęcone były poprawie techniki jazdy, równowagi jeźdźca oraz precyzji najazdu na przeszkody. " +
                  "Trener zwracał szczególną uwagę na prawidłową pozycję w siodle, pracę rąk i nóg oraz utrzymanie rytmu galopu. \n\n" +
                  "Podczas treningu wykonywano ćwiczenia na drągach, szeregi gimnastyczne oraz pojedyncze przeszkody, co pozwoliło lepiej zrozumieć mechanikę skoku i poprawić współpracę z koniem. \n\n" +
                  "Uczestnicy otrzymywali indywidualne wskazówki, które pomogły im skorygować błędy i zwiększyć pewność siebie. Uczestnicy mieli okazję skorzystać z wielu cennych uwag i wskazówek, a zdobytą wiedzę zaprezentowali w ostatnim dniu na parkurze. \n\n" +
                  "Klinika przebiegła w przyjaznej atmosferze, sprzyjającej nauce i wymianie doświadczeń. Zdobyta wiedza i praktyka z pewnością przyczynią się do dalszego rozwoju umiejętności jeździeckich.  \n\n" +
                  "Dziękujemy Wszystkim Uczestnikom za zaangażowanie, chęć do pracy, ambicję oraz świetną atmosferę.",
              images: [
                  "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/czestochowa/4.jpg",
                  "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/czestochowa/5.jpg",
                  "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/czestochowa/6.jpg",
                  "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/czestochowa/7.jpg",
                  "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/czestochowa/8.jpg",
                  "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/czestochowa/9.jpg",
                  "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/czestochowa/11.jpg",
                  "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/czestochowa/12.jpg",
                  "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/czestochowa/13.jpg",
                  "/pages/partners/programs/wielki-mistrz/kliniki-z-mistrzem/czestochowa/14.jpg",
              ],
              instagramEmbedCode: ""
            },
          ]
        },

      ]
    },
    {
      id: 3,
      name: "Minigrant Burmistrza Miasta i Gminy Piaseczno",
      fullText: "Projekt jest realizowany na terenie obiektu w Siedliskach, gdzie posiadamy stajnie na 27 boksów dla naszych koni, pełnowymiarowy zewnętrzny plac ujeżdżeniowo-skokowy z kompletem przeszkód, halę ujeżdżeniowo-skokową oraz zaplecze socjalno-sanitarne. Celem projektu jest profesjonalne szkolenie młodzieży i przygotowanie jej do reprezentowania Polski na najważniejszych imprezach w kraju i za granicą w dyscyplinie olimpijskiej jaką jest jeździectwo - skoki przez przeszkody. Projekt zakłada promocję gminy Piaseczno, poprzez promowanie zawodniczek trenujących w klubie znajdującym się na terenie gminy. Klub skupia 19 zawodniczek z aktualną licencją PZJ.\n" +
          "\n" +
          "Jako Klub sportowy prowadzimy szkolenia na najwyższym poziomie, a prowadzi je  Olimpijczyk i 8-krotny Mistrza Polski Grzegorz Kubiak. \n" +
          "\n" +
          "Wspieramy naszych podopiecznych poprzez profesjonalny system szkolenia kształtujemy przyszłych mistrzów pod okiem legendy.",
      logo: "/pages/partners/piaseczno.png",
      images: [],
      instagramEmbedCode: "",
      subprograms: [
        {
          id: "al-1",
          name: "Jezdziectwo na olimpijskim poziomie",
          items: [
            {
              id: "al-1-a",
              title: "Treningi na Olimpijskim poziomie",
              fullText: "",
              images: [
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/1.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/2.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/3.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/4.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/5.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/6.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/7.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/8.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/9.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/10.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/11.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/12.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/13.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/14.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/15.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/16.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/17.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/18.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/19.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/20.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/21.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/22.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/23.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/24.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/25.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/26.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/27.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/28.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/29.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/30.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/31.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/32.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/33.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/34.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/35.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/36.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/37.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/38.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/39.jpg",
                 // "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/40.jpg",
                  //"/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/41.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/43.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/44.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/45.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/46.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/47.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/48.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/49.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/50.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/51.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/52.jpg",
                  "/pages/partners/programs/minigrant-piaseczno/jezdziectwo/treningi/53.jpg",
               ],
              instagramEmbedCode: ""
            },
          ]
        },
      ]
    },
  ];

  const mdColsClassMap = {
    1: "md:grid-cols-1",
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
    5: "md:grid-cols-5"
  } as const;

  const getMdColsClass = (count: number, max: 1 | 2 | 3 | 4 | 5) => {
    const normalized = Math.min(Math.max(count, 1), max) as 1 | 2 | 3 | 4 | 5;
    return mdColsClassMap[normalized];
  };

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-4">Partnerzy i Programy</h1>
        <p className="text-xl text-gray-600 mb-12">Wspólnie rozwijamy polskie jeździectwo i wspieramy młode talenty</p>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Partnerzy strategiczni</h2>
          <div className={`grid grid-cols-1 ${getMdColsClass(strategicPartners.length, 3)} gap-6`}>
            {strategicPartners.map((partner) => (
              <a
                key={partner.url}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow text-center cursor-pointer"
              >
                <div className="h-28 bg-gray-50 rounded-lg p-4 flex items-center justify-center mb-4">
                  <img src={partner.logo} alt={`Logo ${partner.name}`} className="max-h-full max-w-full object-contain" />
                </div>
                <h3 className="font-semibold text-lg">{partner.name}</h3>
              </a>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Sponsorzy</h2>
          <div className="bg-gray-50 rounded-lg p-8">
            <div className={`grid grid-cols-2 sm:grid-cols-3 ${getMdColsClass(sponsors.length, 5)} gap-6`}>
              {sponsors.map((sponsor) => (
                <a
                  key={sponsor.url}
                  href={sponsor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-lg p-4 flex items-center justify-center min-h-[110px] shadow-sm hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <img src={sponsor.logo} alt={`Logo ${sponsor.name}`} className="max-h-16 max-w-full object-contain" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Nasze Programy</h2>
          <Accordion type="single" collapsible className="w-full space-y-4" onValueChange={setOpenProgram} value={openProgram}>
            {programs.map((program) => (
              <AccordionItem key={program.id} value={`program-${program.id}`} className="border rounded-lg overflow-hidden bg-white shadow-md">
                <AccordionTrigger className="px-4 sm:px-6 py-4 hover:bg-gray-50 hover:no-underline">
                  <div className="flex items-start gap-3 sm:gap-4 text-left w-full">
                    <img src={program.logo} alt={program.name} className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-full flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm sm:text-lg break-words mt-1">{program.name}</h3>
                      {openProgram !== `program-${program.id}` && (
                        <p className="mt-1 text-xs sm:text-sm text-gray-600">{getPreviewText(program.fullText)}</p>
                      )}
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6 pt-0">
                  <div className="space-y-6 mt-2 bg-gray-50 p-6 rounded-lg">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">O programie</h4>
                      <p className="text-gray-700 whitespace-pre-line">{program.fullText}</p>
                    </div>

                    {program.subprograms.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Podprogramy</h4>
                        <Accordion type="single" collapsible className="w-full space-y-3">
                          {program.subprograms.map((subprogram) => (
                            <AccordionItem key={subprogram.id} value={`subprogram-${subprogram.id}`} className="border rounded-lg overflow-hidden bg-white shadow-sm">
                              <AccordionTrigger className="px-4 py-3 hover:bg-gray-50 hover:no-underline">
                                <h5 className="font-semibold text-base text-gray-900">{subprogram.name}</h5>
                              </AccordionTrigger>
                              <AccordionContent className="px-4 pb-4 pt-0">
                                <div className="space-y-4 mt-3">
                                  {/* Każdy element subprogramu jako własny, zwijany AccordionItem */}
                                  <Accordion type="single" collapsible className="w-full space-y-3">
                                    {subprogram.items.map((item) => (
                                      <AccordionItem key={item.id} value={`item-${item.id}`} className="border rounded-lg overflow-hidden bg-white shadow-sm">
                                        <AccordionTrigger className="px-4 py-3 hover:bg-gray-50">
                                          <h5 className="font-semibold text-base text-gray-900">{item.title}</h5>
                                        </AccordionTrigger>
                                        <AccordionContent className="px-4 pb-4 pt-0">
                                          <div className="space-y-4 mt-2 bg-gray-50 p-4 rounded-lg">
                                            <div>
                                              <p className="text-gray-700 whitespace-pre-line">{item.fullText}</p>
                                            </div>

                                            {item.images.length > 0 && (
                                              <div>
                                                <h4 className="font-semibold text-gray-900 mb-3">Galeria</h4>
                                                <ProgramGallery images={item.images} itemId={item.id} />
                                              </div>
                                            )}

                                            {item.instagramEmbedCode && (
                                              <div>
                                                <h4 className="font-semibold text-gray-900 mb-3">Wideo</h4>
                                                <div className="flex justify-center">
                                                  <InstagramEmbed html={item.instagramEmbedCode} />
                                                </div>
                                              </div>
                                            )}
                                          </div>
                                        </AccordionContent>
                                      </AccordionItem>
                                    ))}
                                  </Accordion>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Zostań naszym partnerem</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Dołącz do grona firm i osób, które aktywnie wspierają rozwój polskiego jeździectwa.
            Razem możemy wychować przyszłych mistrzów olimpijskich!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:funcjacja.grzegorza.kubiaka@gmail.com"
              className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
            >
              Skontaktuj się z nami
            </a>
            <a
              href="/downloads/Fundacja_Grzegorz_Kubiak-propozycja_współpracy.pdf"
              className="inline-block border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white/10 transition-colors font-semibold"
            >
              Pobierz ofertę współpracy (PDF)
            </a>
          </div>
        </section>

        <section className="mt-16 text-center">
          <p className="text-xl text-gray-700">
            Serdecznie dziękujemy wszystkim partnerom, sponsorom i przyjaciołom za wsparcie
            i wiarę w naszą misję. Dzięki Wam możemy pomagać młodym zawodniczkom spełniać
            ich jeździeckie marzenia i reprezentować Polskę na międzynarodowych parkurach!
          </p>
          <p className="text-lg text-gray-600 mt-4 italic">- Zespół Fundacji Grzegorza Kubiaka</p>
        </section>
      </div>
    </div>
  );
}
