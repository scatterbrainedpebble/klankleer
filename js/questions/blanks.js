/*
 * blanks.js – vraagsoort 'invullen'.
 *
 * Een zin met één of meer invulvelden. Nakijken gaat met de knop of met Enter.
 * Een tikfout mag (zie checking.js).
 *
 * Velden in data.js:
 *   question  de vraag boven de zin
 *   segs      de stukjes van de zin, in volgorde. Een stukje is gewone tekst ({ text })
 *             of een invulveld ({ blank }) met de lijst antwoorden die goed zijn
 *   correct   het juiste antwoord als tekst, voor in de uitslag
 */

'use strict';

/** Vult de kaart met een invulvraag. Wat er in 'parts' zit, staat in question.js. */
function drawBlanks({ item, view, given, keepRight, card, feedback, figure, finish, remember }) {
  // Per invulveld de antwoorden die goed zijn. Het eerste is 'het' antwoord dat we laten zien.
  const answers = item.segs.filter((segment) => segment.blank).map((segment) => segment.blank);

  // De zin: tekst en invulvelden achter elkaar.
  const INPUT_HTML =
    '<input class="blank" autocomplete="off" autocapitalize="off" spellcheck="false">';
  const lineHtml = item.segs.map((segment) => (segment.blank ? INPUT_HTML : segment.text)).join('');
  const line = h('div', { class: 'blankline', html: lineHtml });
  const fields = [...line.querySelectorAll('input')];

  // Bij een herhaling: de velden die je de vorige keer al goed had, staan er al in, op slot.
  // Dat gebeurt alleen als er meer dan één veld is; één veld vraag je gewoon opnieuw.
  let keptCount = 0;
  if (!view && Array.isArray(keepRight) && fields.length > 1) {
    const keepable = fields
      .map((field, index) => index)
      .filter((index) => keepRight[index] != null && blankOK(keepRight[index], answers[index]));
    // Waren ze toen allemaal al goed (kan eigenlijk niet bij een herhaling), dan gewoon opnieuw.
    if (keepable.length < fields.length) {
      for (const index of keepable) {
        const field = fields[index];
        field.value = keepRight[index];
        field.disabled = true;
        field.classList.add('good', 'kept');
        keptCount++;
      }
    }
  }
  // De velden die je nu nog moet invullen.
  const openFields = fields.filter((field) => !field.classList.contains('kept'));

  const checkButton = h('button', { class: 'btn primary', onclick: check }, 'Nakijken');

  function check() {
    if (checkButton.hidden) {
      return; // er is al nagekeken
    }
    let score = 0;
    fields.forEach((field, index) => {
      const correct = blankOK(field.value, answers[index]);
      if (correct) {
        score++;
      }
      field.disabled = true;
      field.classList.add(correct ? 'good' : 'bad');
      if (!correct) {
        // Zet het juiste antwoord achter het veld.
        field.after(h('span', { class: 'sol' }, answers[index][0]));
      }
    });
    checkButton.hidden = true;
    remember(fields.map((field) => field.value));

    const allCorrect = score === fields.length;
    const headline = allCorrect ? 'Goed!' : `${score} van ${fields.length} goed`;
    const solution = item.correct ? h('div', {}, 'Juiste antwoord: ' + item.correct) : null;
    finish(score, fields.length, headline, solution);
  }

  openFields.forEach((field) => onEnter(field, check));
  add(card, h('h2', { html: item.question }), figure, line);
  if (keptCount > 0) {
    add(card, keptHint()); // zie question.js
  }

  if (view) {
    // Alleen bekijken: velden op slot. Bij 'solved' het juiste antwoord erin,
    // bij 'locked' wat je toen zelf had ingevuld (groen of rood), maar niet de oplossing.
    fields.forEach((field, index) => {
      field.disabled = true;
      if (view === 'solved') {
        field.value = answers[index][0];
        field.classList.add('good');
      } else if (given && given[index] != null) {
        field.value = given[index];
        field.classList.add(blankOK(given[index], answers[index]) ? 'good' : 'bad');
      }
    });
    return;
  }

  add(card, h('div', { class: 'btns' }, checkButton), feedback);

  // Zet de cursor alvast in het eerste open veld (even wachten tot de kaart op de pagina staat).
  setTimeout(() => {
    if (openFields[0]) {
      openFields[0].focus({ preventScroll: true });
    }
  }, 0);
}
