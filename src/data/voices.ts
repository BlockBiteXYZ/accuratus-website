// Client testimonials from the original site. `short` feeds the homepage ticker, `quote` is the full text.
export const voices = [
  {
    name: 'Beat Eschmann',
    org: 'Bildhaueratelier Beat Eschmann GmbH',
    href: 'http://www.bildhaueratelier.ch',
    short: 'Als Steinbildhauer sind Zahlen nicht so meine Stärke. Aus diesem Grund bin ich froh, dass Accuratus für mich seit mehr als 6 Jahren die gesamte Buchhaltung erledigt.',
    quote: 'Als Steinbildhauer sind Zahlen nicht so meine Stärke. Aus diesem Grund bin ich froh, dass Accuratus für mich seit mehr als 6 Jahren die gesamte Buchhaltung erledigt und mir auch bei steuerlichen und geschäftlichen Fragen professionell zu Seite steht.',
  },
  {
    name: 'suter plus GmbH',
    org: 'Architekturbüro',
    href: 'https://www.suterplus.ch/',
    short: 'Theo Herger und sein Team begleiten unser Geschäft seit der Gründung. Es ist beruhigend, einen pflichtbewussten Treuhand-Partner an seiner Seite zu wissen.',
    quote: 'Theo Herger und sein Team begleiten unser Geschäft seit der Gründung. Damit wir uns auf unsere Kernkompetenz, die Architektur, konzentrieren können, ist es beruhigend, einen pflichtbewussten Treuhand-Partner an seiner Seite zu wissen. Sie unterstützen uns bei strategischen Entscheiden und kümmern sich um die Buchführung, Mehrwertsteuerabrechnung, Jahresabschluss und Steuern.',
  },
  {
    name: 'Katia Corino',
    org: 'Corino GmbH',
    href: 'http://www.corino.ch/',
    short: 'Als Startup-Unternehmen gibt es so vieles, woran zu denken ist. Mit Herrn Herger und seinem Team habe ich einen Vertrauenspartner gefunden.',
    quote: 'Als Startup-Unternehmen gibt es so vieles, woran zu denken ist. Mit Herrn Herger und seinem Team habe ich einen Vertrauenspartner gefunden, der mich in allen treuhänderischen Fragen verständlich und situationsgerecht begleitet.',
  },
  {
    name: 'Maurizio Tondolo',
    org: 'tondolo one gmbh',
    href: 'http://tondolo.one/',
    short: 'Geldangelegenheiten & Treuhand sind Vertrauenssache – und mein Vertrauen hat Herr Herger bereits beim ersten Kontakt gewonnen.',
    quote: 'In Herrn Herger sowie der Accuratus-Treuhand GmbH durfte ich einen verlässlichen und sehr sympathischen Partner finden, der mich versteht und den ich verstehe. Geldangelegenheiten & Treuhand sind Vertrauenssache – und mein Vertrauen hat Herr Herger bereits beim ersten Kontakt anhaltend gewonnen.',
  },
  {
    name: 'Sunconnect GmbH',
    org: 'Solaranlagen',
    href: 'https://www.solaranlage-sunconnect.ch/',
    short: 'Dank Theo Herger und seiner Accuratus-Treuhand kann ich mich auf mein Kerngeschäft konzentrieren – im Wissen, dass Buchhaltung und Steuern jeder Prüfung standhalten.',
    quote: 'Dank Theo Herger und seiner Accuratus-Treuhand kann ich mich auf mein Kerngeschäft konzentrieren. Dies im Wissen, dass Buchhaltung und Steuern jeder Prüfung standhalten. Sein umfassendes, praxisnahes Wissen und seine langjährige Erfahrung machen ihn zum idealen Partner für mich.',
  },
  {
    name: 'Claude Ribaux',
    org: 'clauderibaux.ch',
    href: 'http://www.clauderibaux.ch',
    short: 'Accuratus ist für uns als KMU seit über 10 Jahren der ideale Partner. Die sehr speditive Abwicklung ist für uns ein direkter Mehrwert.',
    quote: 'Accuratus ist für uns als KMU seit über 10 Jahren der ideale Partner. Unsere Zeitersparnis und die sehr speditive Abwicklung stellen für uns einen direkten Mehrwert bei exzellenter Qualität dar.',
  },
  {
    name: 'Bea Ribaux',
    org: 'bea-ribaux.ch',
    href: 'http://www.bea-ribaux.ch',
    short: 'Accuratus ist schnell und effektiv. Die Unterstützung ist immer aufs Wesentliche und Notwendige konzentriert.',
    quote: 'Accuratus ist schnell und effektiv. Die Unterstützung ist immer aufs Wesentliche und Notwendige konzentriert und von der Geschäftspraxis und Strategie des Kunden geleitet.',
  },
];

export const voice = (name: string) => voices.find((v) => v.name === name)!;
