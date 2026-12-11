import type { ImageMetadata } from 'astro';
import alessandraSoi from '../assets/work/alessandra-soi.jpg';
import evaDiez from '../assets/work/eva-diez.jpg';
import vapInformatica from '../assets/work/vap-informatica.jpg';
import aquaora from '../assets/work/aquaora.jpg';

import type { Lang } from '../i18n/ui';

/** Client websites I built as a freelancer, shown under the QA projects. */
export interface ClientSite {
  name: string;
  url: string;
  image: ImageMetadata;
  sector: Record<Lang, string>;
  description: Record<Lang, string>;
}

export const clientSites: ClientSite[] = [
  {
    name: 'Alessandra Soi',
    url: 'https://alessandrasoi.it/',
    image: alessandraSoi,
    sector: { en: 'Speech therapist', es: 'Logopeda', it: 'Logopedista' },
    description: {
      en: 'Website for a speech therapist with practices in Dolianova and Assemini: therapy paths, how sessions work, guides and contact.',
      es: 'Web para una logopeda con consulta en Dolianova y Assemini: tratamientos, cómo funcionan las sesiones, guías y contacto.',
      it: 'Sito per una logopedista con studio a Dolianova e Assemini: percorsi di terapia, come si svolgono le sedute, guide e contatti.',
    },
  },
  {
    name: 'Eva Díez',
    url: 'https://eva-diez.com/',
    image: evaDiez,
    sector: { en: 'Actress', es: 'Actriz', it: 'Attrice' },
    description: {
      en: 'Official website of an actress working in film, TV and theatre: bio, CV, demo reel, gallery and contact, in Spanish, English and Italian.',
      es: 'Web oficial de una actriz de cine, televisión y teatro: bio, CV, videobook, galería y contacto, en español, inglés e italiano.',
      it: 'Sito ufficiale di un’attrice di cinema, televisione e teatro: biografia, CV, showreel, galleria e contatti, in spagnolo, inglese e italiano.',
    },
  },  {
    name: 'VAP Informatica',
    url: 'https://vapinformatica.it/',
    image: vapInformatica,
    sector: { en: 'IT shop & services', es: 'Tienda y servicios IT', it: 'Negozio e servizi informatici' },
    description: {
      en: 'Website for an IT shop and service provider in Cagliari: repairs, business IT, hotel and school solutions, gaming PCs, shop and guides.',
      es: 'Web para una tienda y empresa de servicios IT en Cagliari: reparaciones, IT para empresas, soluciones para hoteles y escuelas, PC gaming, tienda y guías.',
      it: 'Sito per un negozio e fornitore di servizi informatici a Cagliari: riparazioni, informatica per aziende, soluzioni per hotel e scuole, PC gaming, shop e guide.',
    },
  },
  {
    name: 'Aquaora',
    url: 'https://aquaora.it/',
    image: aquaora,
    sector: { en: 'Water purification', es: 'Depuración de agua', it: 'Depurazione dell’acqua' },
    description: {
      en: 'Website for a water purifier company in Sardinia: reverse-osmosis systems for homes, businesses, HoReCa and municipalities, water kiosks and a free water test.',
      es: 'Web para una empresa de depuradores de agua en Cerdeña: equipos de ósmosis inversa para hogares, empresas, hostelería y ayuntamientos, fuentes de agua y test gratuito del agua.',
      it: 'Sito per un’azienda di depuratori d’acqua in Sardegna: impianti a osmosi inversa per case, aziende, HoReCa e comuni, casette dell’acqua e analisi dell’acqua gratuita.',
    },
  },
];
