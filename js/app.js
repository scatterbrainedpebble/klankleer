/*
 * app.js – het startpunt van de site.
 *
 * De site is één HTML-pagina. Welke 'pagina' je ziet, hangt af van het stukje
 * achter het # in de adresbalk:
 *
 *   #/                                  Home
 *   #/overzicht                         Overzicht per onderwerp
 *   #/review                            Review: kiezen wat je wilt reviewen
 *   #/review/c1+c2/lastig+bladwijzer    Review: de vragen bij die keuze
 *   #/c1/oefenen                        Oefenen van college 1
 *   #/c1/voortgang                      Voortgang van college 1
 *   #/c1/nieuwe-ronde                   Nieuwe ronde van college 1
 *   #/vraag/KLC2D16V1                   Eén losse vraag (om als link te delen)
 *   #/sessie                            Dagelijkse sessie van 5 vragen (alleen in de app)
 *   #/gewoonte                          Gewoontetracker tot het tentamen (alleen in de app)
 *
 * render() leest het adres, maakt de pagina leeg en laat de juiste functie
 * uit de map pages/ de nieuwe pagina tekenen. Dat gebeurt bij het openen
 * van de site en elke keer dat het adres verandert.
 */

'use strict';

/** Gaat naar een ander adres. Sta je daar al, dan wordt de pagina opnieuw getekend. */
function go(hash) {
  if (location.hash === hash) {
    render();
  } else {
    location.hash = hash; // de browser meldt de verandering; daarna volgt render() vanzelf
  }
}

/** Tekent de pagina die bij het adres hoort. */
function render() {
  // Het adres in stukjes: '#/c1/oefenen' wordt ['c1', 'oefenen'].
  const [first, second, third] = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const college = colById[first]; // het college uit het adres, als het eerste stukje er een is

  // Adressen uit oudere versies van de site doorsturen naar het adres van nu.
  if (first === 'nieuwe-ronde') {
    go(colById[second] ? `#/${second}/nieuwe-ronde` : '#/');
    return;
  }
  if (college && second === 'review') {
    go(`#/review/${college.id}/${OLD_REVIEW_TYPES[third] || 'lastig+bladwijzer'}`);
    return;
  }
  // Een onbekend adres gaat naar Home.
  // Sessie en gewoontetracker bestaan alleen in de Android-app (zie IN_APP in helpers.js).
  const knownPages = ['overzicht', 'review', 'vraag'].concat(IN_APP ? ['sessie', 'gewoonte'] : []);
  if (first && !college && !knownPages.includes(first)) {
    go('#/');
    return;
  }

  const page = $('#page');
  const nav = $('#nav');
  page.innerHTML = '';
  nav.innerHTML = '';

  if (first !== 'review') {
    stopReview(); // een review begint opnieuw als je hem verlaten hebt
  }
  $('#brand').textContent = college ? 'Klankleer 1 · ' + college.title : 'Klankleer 1';

  /** Maakt één tabblad in de balk bovenaan. active = dit is de pagina waar je nu bent. */
  function tab(label, hash, active) {
    // Klik je op het tabblad van de pagina waar je al bent, dan verandert het adres niet
    // en zou er niets gebeuren. Daarom tekenen we de pagina dan opnieuw, vanaf het begin.
    const onclick = (event) => {
      if (location.hash === hash) {
        event.preventDefault();
        render();
      }
    };
    return h('a', { href: hash, class: active ? 'on' : '', onclick }, label);
  }

  if (college) {
    // Binnen een college: terug naar Home, Oefenen en Voortgang.
    const sub = second || 'oefenen';
    nav.append(
      h('a', { href: '#/', class: 'back' }, '← Home'),
      tab('Oefenen', `#/${college.id}/oefenen`, sub === 'oefenen'),
      tab('Voortgang', `#/${college.id}/voortgang`, sub === 'voortgang' || sub === 'nieuwe-ronde'),
    );
    if (sub === 'voortgang') {
      renderProgress(page, college);
    } else if (sub === 'nieuwe-ronde') {
      renderNewRound(page, college);
    } else {
      renderPractice(page, college);
    }
  } else {
    // Buiten de colleges: Home, Review en Overzicht.
    // add() slaat de lege plek (null) over als de knop Sessie er niet is (buiten de app);
    // nav.append() zou daar het woord 'null' neerzetten.
    add(
      nav,
      tab('Home', '#/', !first),
      tab('Review', '#/review', first === 'review'),
      tab('Overzicht', '#/overzicht', first === 'overzicht'),
      IN_APP ? tab('Sessie', '#/sessie', first === 'sessie' || first === 'gewoonte') : null,
    );
    const selection = first === 'review' ? parseSelection(second, third) : null;
    if (!first) {
      renderHome(page);
    } else if (first === 'overzicht') {
      renderOverview(page);
    } else if (first === 'vraag') {
      renderSingle(page, second);
    } else if (first === 'sessie') {
      renderSession(page);
    } else if (first === 'gewoonte') {
      renderHabit(page);
    } else if (selection) {
      renderReview(page, selection);
    } else {
      renderReviewSetup(page);
    }
  }

  // Heb je net een vraag genegeerd? Dan bovenaan een melding met 'Ongedaan maken'.
  const notice = ignoredNotice();
  if (notice) {
    page.prepend(notice);
  }

  window.scrollTo({ top: 0 });
}

/*
 * Toetsenbord: Enter = Volgende.
 * Dit geldt alleen als de focus nergens op staat dat Enter zelf afhandelt (een knop,
 * een invulveld) en er niets meer na te kijken of om te draaien is. Zo kun je na
 * 'Ik had deze wel goed' gewoon met Enter verder.
 */
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.defaultPrevented || event.repeat) {
    return;
  }
  const target = event.target;
  const handlesEnterItself =
    target && !target.disabled && /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(target.tagName);
  if (handlesEnterItself) {
    return;
  }
  // Staat er nog een blauwe knop in de vraag (Nakijken of Draai om), dan moet dat eerst.
  if ($('.card .btn.primary:not([hidden]):not([disabled])')) {
    return;
  }
  const nextButton = $('[data-next]:not([disabled])');
  if (nextButton) {
    event.preventDefault();
    nextButton.click();
  }
});

/* ---------- starten ---------- */

window.addEventListener('hashchange', render);
render();

// Zijn er PDF's van dia's gekoppeld? Die worden na het starten ingelezen (zie js/slides.js).
// Zodra ze er zijn, wordt de pagina nog één keer getekend, nu met links naar de dia's.
loadSlides().then((found) => {
  if (found) {
    render();
  }
});
