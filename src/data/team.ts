import { url } from '../lib/url';

// Cutouts from the old site; their bottom ~30px holds a baked-in caption that CSS crops away.
// `face` = background-position that centres the face in a round avatar.
// Texts from https://accuratus-treuhand.ch/über-uns
export const team = [
  {
    name: 'Theo Herger',
    role: 'Geschäftsführer',
    src: url('/team/theo-header-slider.png'),
    face: '35% 14%',
    credentials: ['Mandatsleiter', 'Treuhänder mit eidg. Fachausweis', 'Zugelassener Revisionsexperte'],
    motto: 'Wer nichts tut, kann nichts bewegen',
    mottoBy: 'Wilhelm Hasenclever',
    bio: [
      'Wenn man seinen Beruf jeden Tag aufs Neue abwechslungsreich und spannend findet, dann weiss man, dass man den richtigen Beruf hat.',
      'Es ist ein Privileg, dass ich mein über 30-jähriges Know-how täglich für meine Kunden einsetzen darf. Denn schliesslich stehen hinter jeder Buchhaltung und jeder Steuererklärung Menschen. Ich denke, die Kunden spüren und schätzen, wie sehr mir mein Beruf Spass macht und wie sehr ich mich persönlich für sie engagiere. Unsere Kunden wissen, dass sie bei uns nicht nur eine Nummer sind.',
    ],
  },
  {
    name: 'Andrea Jenzer-Schoch',
    short: 'Andrea Jenzer',  // the hero caption is one nowrap line; the double name overlaps the avatars
    role: 'Mandatsleiterin',
    src: url('/team/andrea-header-slider.png'),
    face: '41% 30%',
    credentials: ['Treuhänderin mit eidg. Fachausweis'],
    motto: 'Das gute Gelingen ist zwar nichts Kleines, fängt aber mit Kleinigkeiten an',
    mottoBy: 'Sokrates',
    bio: [
      'Die Treuhandbranche ist für mich – auch nach langjähriger Berufserfahrung – ein sehr interessantes und abwechslungsreiches Tätigkeitsgebiet. Nebst den wiederkehrenden Arbeiten bietet es immer wieder neue und spannende Herausforderungen.',
      'Dazu schätze ich den direkten Kontakt mit unseren Kunden sowie die Möglichkeit, in einem kompetenten und gut eingespielten Team tätig zu sein.',
    ],
  },
  {
    name: 'Rupa Herger',
    role: 'HR-Spezialistin',
    src: url('/team/rupa-header-slider.png'),
    face: '35% 4%',
    credentials: ['Human Resources Fachfrau mit eidg. Fachausweis', 'Bachelor Psychomotoriktherapeutin'],
    motto: 'Erfahrung ist verstandene Wahrnehmung',
    mottoBy: 'Immanuel Kant',
    bio: [
      'Es ist schön, dass ich meinen Ehemann und das Team bei den Tätigkeiten unterstützen kann. Meine langjährige Berufserfahrung setze ich beratend und unterstützend ein. Ich halte gerne im Hintergrund die Fäden zusammen, damit im Vordergrund alles rund läuft.',
    ],
  },
  {
    name: 'Kerstin Möri',
    role: 'Mandatsleiterin',
    src: url('/team/kerstin-moeri-header-slider.png'),
    face: '50% 12%',
    credentials: ['Dipl. Treuhandexpertin'],
    motto: 'Das Geheimnis des Erfolges ist es, den Standpunkt des anderen zu verstehen',
    mottoBy: 'Henry Ford',
    bio: [
      'Seit November 2017 bin ich ein Teil des Teams der Accuratus-Treuhand GmbH. Insbesondere schätze ich an meinem Beruf die Vielfalt. Jede Buchhaltung, jede Steuererklärung und jeder Kunde ist unterschiedlich und bietet eine neue Herausforderung, was mir die Möglichkeit gibt, mein Wissen stets zu erweitern.',
      'Die gute und vertrauensvolle Zusammenarbeit mit Ihnen und innerhalb unseres Teams ermöglicht es uns, Sie optimal in Ihren finanziellen Angelegenheiten zu unterstützen.',
    ],
  },
];
