/*
 * home.js – de pagina Home (adres: #/).
 *
 * Bovenaan je totale voortgang, daaronder één kaart per college, en onderaan
 * het blok Back-up (zie backup.js). Elke collegekaart heeft ook de knop
 * 'Dia's toevoegen' (zie slides-dialog.js).
 */

'use strict';

/** De extra koppen op Home, onder de hoorcolleges: welke groep uit data.js en welke uitleg. */
const EXTRA_SECTIONS = [
  {
    group: 'werkcollege',
    title: 'Oefenopdrachten werkcolleges',
    text: 'De opdrachten uit de werkcolleges, met de vragen en antwoorden zoals ze in het werkcollege besproken zijn.',
  },
  {
    group: 'verdieping',
    title: 'Verdieping werkcolleges',
    text: 'Extra oefeningen in de stijl van de werkcolleges. Deze vragen komen niet uit de colleges zelf.',
  },
  {
    group: 'huiswerk',
    title: 'Huiswerkopdrachten',
    text:
      'De vragen uit de huiswerkopdrachten, met de antwoorden zoals ze in de colleges besproken zijn. ' +
      'Opdracht 4 is nog niet besproken: daar staan modelantwoorden die niet van de docent komen.',
  },
];

/** Tekent de pagina Home. */
function renderHome(page) {
  const total = counts(ALL);

  add(
    page,
    h(
      'div',
      { class: 'card' },
      h('h2', {}, 'Je voortgang'),
      statBoxes(total),
      progressBar(total),
      legend(),
      h(
        'div',
        { class: 'btns' },
        button('Review', () => go('#/review'), 'primary'),
        button('Overzicht per onderwerp', () => go('#/overzicht')),
      ),
    ),
    IN_APP ? sessionCard() : null, // alleen in de Android-app
  );

  // Eerst de hoorcolleges; daarna, elk onder een eigen kop, de oefenopdrachten van de werkcolleges
  // (group: 'werkcollege' in data.js), de verdieping (group: 'verdieping') en de huiswerkopdrachten
  // (group: 'huiswerk').
  const grid = h('div', { class: 'grid' });
  for (const college of COLLEGES.filter((college) => !college.group)) {
    grid.append(collegeCard(college));
  }
  add(page, grid);
  for (const section of EXTRA_SECTIONS) {
    const colleges = COLLEGES.filter((college) => college.group === section.group);
    if (!colleges.length) {
      continue;
    }
    const sectionGrid = h('div', { class: 'grid' });
    for (const college of colleges) {
      sectionGrid.append(collegeCard(college));
    }
    add(
      page,
      h('h2', { class: 'section-head' }, section.title),
      h('p', { class: 'muted' }, section.text),
      sectionGrid,
    );
  }
  add(page, backupCard());
}

/** De kaart van één college: titel, voortgang en de knoppen om te oefenen. */
function collegeCard(college) {
  const tally = counts(college.items);
  const done = roundIsDone(college);
  const hasStarted = started(college);
  const earlierRounds = roundsOf(college).length;

  function startNewRound() {
    go(`#/${college.id}/nieuwe-ronde`);
  }

  // Bovenaan: de week, en vanaf de tweede ronde ook het nummer van de ronde.
  const weekLine = college.week + (earlierRounds ? ` · ronde ${earlierRounds + 1}` : '');

  // De blauwe knop: verder oefenen, of een nieuwe ronde als deze ronde af is.
  let mainButton;
  if (done) {
    mainButton = button('Nieuwe ronde', startNewRound, 'primary');
  } else {
    const label = hasStarted ? 'Verder oefenen' : 'Oefenen';
    mainButton = button(label, () => go(`#/${college.id}/oefenen`), 'primary');
  }

  // Zolang de ronde niet af is, staat 'Nieuwe ronde' er als gewone knop bij.
  let newRoundButton = null;
  if (!done) {
    newRoundButton = button('Nieuwe ronde', startNewRound, '', {
      disabled: !hasStarted,
      title: 'Oefenen van dit college opnieuw beginnen',
    });
  }

  return h(
    'div',
    { class: 'card col' },
    h('div', { class: 'muted small' }, weekLine),
    h('h3', {}, college.title),
    h('p', { class: 'muted' }, college.sub),
    progressBar(tally),
    h('div', { class: 'nums' }, `${numsText(tally)} · ${tally.n} vragen`),
    done ? h('div', { class: 'small done' }, '✓ Ronde afgerond') : null,
    h(
      'div',
      { class: 'btns' },
      mainButton,
      button('Voortgang', () => go(`#/${college.id}/voortgang`)),
      newRoundButton,
      slidesButton(college),
    ),
  );
}

/** De kaart van de dagelijkse sessie: hoeveel sessies je vandaag gedaan hebt, en de knoppen. */
function sessionCard() {
  const done = slotsDone(dateKey());
  const dots = SLOTS.map((slot) => (done.includes(slot.id) ? '●' : '○')).join(' ');
  return h(
    'div',
    { class: 'card' },
    h('h3', {}, 'Dagelijkse sessie'),
    h(
      'p',
      { class: 'muted' },
      `Vandaag ${dots} (${done.length} van ${SLOTS.length}). Elke sessie is ${SESSION_SIZE} vragen.`,
    ),
    h(
      'div',
      { class: 'btns' },
      button('Start een sessie', () => go('#/sessie'), 'primary'),
      button('Gewoontetracker', () => go('#/gewoonte')),
    ),
  );
}
