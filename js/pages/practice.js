/*
 * practice.js – de pagina Oefenen van één college (adres: #/c1/oefenen).
 *
 * Je krijgt één vraag per keer, in een vaste volgorde. Of een vraag goed of onjuist staat,
 * hangt af van je laatste poging (zie results.js). Een onjuiste vraag komt een paar vragen
 * later terug als 'Herhaling', en blijft terugkomen tot je hem goed hebt. Bij een herhaling
 * staan de onderdelen die je de vorige keer al goed had er meteen in; je doet alleen de rest.
 * Aan het eind van de ronde komen alle vragen die nog onjuist staan achter elkaar.
 */

'use strict';

/** Tekent de pagina Oefenen van een college. */
function renderPractice(page, college) {
  const items = college.items;
  const active = activeItems(items); // zonder de vragen die je negeert

  if (!active.length) {
    add(
      page,
      h(
        'div',
        { class: 'card' },
        h('h2', {}, 'Geen vragen'),
        h('p', {}, 'Je negeert alle vragen van dit college. Haal ze terug bij Voortgang.'),
      ),
    );
    return;
  }

  /** De plek van de eerstvolgende vraag na 'from' die je niet negeert; -1 als die er niet is. */
  function nextIndex(from) {
    for (let i = from + 1; i < items.length; i++) {
      if (!ignored(items[i])) {
        return i;
      }
    }
    return -1;
  }

  /** De plek van de vorige vraag vóór 'from' die je niet negeert; -1 als die er niet is. */
  function previousIndex(from) {
    for (let i = from - 1; i >= 0; i--) {
      if (!ignored(items[i])) {
        return i;
      }
    }
    return -1;
  }

  /**
   * De plek van de eerstvolgende vraag die je in deze ronde nog niet gedaan hebt (en niet negeert).
   * Eerst wordt na 'from' gezocht; is daar niets meer, dan vanaf het begin. Zo krijg je aan het eind
   * van de ronde ook vragen die je hebt overgeslagen, bijvoorbeeld vragen die later aan de site
   * zijn toegevoegd op een plek waar je al voorbij was. -1 als alles gedaan is.
   */
  function nextTodoIndex(from) {
    const isTodo = (i) => i !== from && !ignored(items[i]) && !state.book[items[i].code];
    for (let i = from + 1; i < items.length; i++) {
      if (isTodo(i)) {
        return i;
      }
    }
    for (let i = 0; i < from; i++) {
      if (isTodo(i)) {
        return i;
      }
    }
    return -1;
  }

  // index = de plek van de huidige vraag in de ronde (0 = de eerste vraag).
  // Negeer je die vraag, dan schuif je door naar de volgende (of anders de vorige).
  let index = Math.min(state.pos[college.id] || 0, items.length - 1);
  if (ignored(items[index])) {
    const next = nextIndex(index);
    index = next >= 0 ? next : previousIndex(index);
    state.pos[college.id] = index;
  }
  // De laatste vraag van de ronde: daarna is er geen vraag meer die je nog niet gedaan hebt.
  const isLast = nextTodoIndex(index) === -1;
  // De teller telt alleen vragen die je niet negeert.
  const number = active.indexOf(items[index]) + 1;
  const position = `${number} / ${active.length}`;
  const bar = h(
    'div',
    { class: 'prog' },
    h('i', { style: `width:${(number / active.length) * 100}%` }),
  );

  /** Zet een vraag in de rij met herhalingen: hij komt REPEAT_AFTER vragen later terug. */
  function queueAgain(code) {
    if (!state.retry[college.id]) {
      state.retry[college.id] = [];
    }
    state.retry[college.id].push({ code, due: index + REPEAT_AFTER });
  }

  /**
   * De knop Volgende: eerst een herhaling die aan de beurt is (aan het eind van de ronde: alle),
   * anders de volgende vraag. Is alles gedaan, dan ga je naar Voortgang.
   */
  function advance() {
    // Alleen vragen die nog steeds onjuist staan, blijven in de rij.
    const retries = (state.retry[college.id] || []).filter(
      // byCode[...] ontbreekt als een vraag later van de site is gehaald; zo'n herhaling vervalt.
      (retry) =>
        byCode[retry.code] &&
        !ignored(byCode[retry.code]) &&
        state.book[retry.code] &&
        status(byCode[retry.code]) === 'bad',
    );
    state.retry[college.id] = retries;

    if (isLast) {
      // Aan het eind komen ook onjuiste vragen die nog niet in de rij stonden
      // (bijvoorbeeld uit een oudere versie van de site).
      for (const other of active) {
        const isOpenNow = other.code === state.rnow[college.id];
        const isQueued = retries.some((retry) => retry.code === other.code);
        if (status(other) === 'bad' && !isOpenNow && !isQueued) {
          retries.push({ code: other.code, due: 0 });
        }
      }
    }

    const dueIndex = retries.findIndex((retry) => isLast || retry.due <= index);
    if (dueIndex >= 0) {
      // Er is een herhaling aan de beurt: haal hem uit de rij en zet hem open.
      const dueRetry = retries.splice(dueIndex, 1)[0];
      state.rnow[college.id] = dueRetry.code;
      save();
      render();
      return;
    }
    if (isLast) {
      save();
      go(`#/${college.id}/voortgang`);
      return;
    }
    state.pos[college.id] = nextTodoIndex(index);
    save();
    render();
  }

  /**
   * Hoeveel herhalingen er nog komen, deze meegeteld. Alleen vragen die nog onjuist staan
   * tellen mee (een vraag die je intussen bij Review goed had, komt niet meer terug).
   */
  function retriesLeft() {
    const queued = (state.retry[college.id] || []).filter(
      (retry) =>
        byCode[retry.code] && !ignored(byCode[retry.code]) && status(byCode[retry.code]) === 'bad',
    );
    return queued.length + 1;
  }

  /** Toont een herhaling: een vraag die je eerder in deze ronde onjuist had. */
  function showRetry(item) {
    let correct = null; // null = nog niet beantwoord, daarna true of false
    // Rechts boven staat bij een herhaling niet 'N / totaal' (dan lijkt de teller vast te staan),
    // maar hoeveel herhalingen er nog komen.
    const left = retriesLeft();
    const retryCounter = left === 1 ? 'laatste herhaling' : `nog ${left} herhalingen`;

    const nextButton = button(
      'Volgende →',
      () => {
        delete state.rnow[college.id];
        if (correct === false) {
          queueAgain(item.code); // weer onjuist: hij komt later nog een keer
        }
        advance();
      },
      '',
      { disabled: true, 'data-next': 1 },
    );

    // De onderdelen die je bij je vorige poging al goed had, hoef je niet nog eens te doen
    // (alleen bij vragen met meer invulvelden of sleepkaartjes; zie keepRight in question.js).
    const lastAnswer = state.book[item.code] ? state.book[item.code].given : null;
    const question = renderQuestion(item, {
      keepRight: lastAnswer,
      onAnswer: (score, max, given) => {
        if (correct !== null) {
          return;
        }
        correct = score === max;
        recordAgain(item, correct, given);
        nextButton.disabled = false;
        nextButton.classList.add('primary');
        focusLater(nextButton);
      },
      onOverride: () => {
        correct = true;
        override(item, false);
      },
    });

    add(
      page,
      bar,
      crumb(
        item,
        [h('b', { class: 'again' }, 'Herhaling'), ` · ${item.num}. ${item.title}`],
        retryCounter,
      ),
      question,
      h(
        'p',
        { class: 'muted small' },
        'Deze vraag had je eerder in deze ronde onjuist. Hij komt terug tot je hem goed hebt.',
      ),
      h('div', { class: 'btns end' }, nextButton),
    );
  }

  /** Toont de gewone vraag op de huidige plek in de ronde. */
  function showCurrent(item) {
    const queuedRetries = (state.retry[college.id] || []).length;
    const wrongItems = active.filter((other) => status(other) === 'bad').length;
    const nothingPending = queuedRetries + wrongItems === 0;

    const prevButton = button(
      '← Vorige',
      () => {
        state.pos[college.id] = previousIndex(index);
        save();
        render();
      },
      '',
      { disabled: previousIndex(index) === -1 },
    );
    const nextLabel = isLast && nothingPending ? 'Naar voortgang →' : 'Volgende →';
    const nextButton = button(nextLabel, advance, '', { 'data-next': 1 });

    let question;
    if (state.book[item.code]) {
      // Al beantwoord in deze ronde: alleen bekijken. Had je hem onjuist, dan kun je hem
      // met de knop 'Nu opnieuw proberen' meteen nog een keer doen.
      question = answeredCard(item, () => {
        const again = tryAgainCard(item, () => {
          nextButton.classList.add('primary');
          focusLater(nextButton);
        });
        question.replaceWith(again);
        question = again;
      });
    } else {
      question = renderQuestion(item, {
        onAnswer: (score, max, given) => {
          recordFirst(item, score, max, given);
          if (score < max) {
            queueAgain(item.code);
            save();
          }
          nextButton.classList.add('primary');
          focusLater(nextButton);
        },
        onOverride: () => override(item, true),
      });
    }

    add(
      page,
      bar,
      crumb(item, `${item.num}. ${item.title}`, position),
      question,
      h('div', { class: 'btns between' }, prevButton, nextButton),
    );
  }

  // Staat er een herhaling open, dan komt die eerst. Anders de vraag op de huidige plek.
  const retryCode = state.rnow[college.id];
  if (retryCode && byCode[retryCode] && !ignored(byCode[retryCode]) && state.book[retryCode]) {
    showRetry(byCode[retryCode]);
    return;
  }
  if (retryCode) {
    // De herhaling wijst naar een vraag die niet (meer) bestaat of niet beantwoord is: vergeet hem.
    delete state.rnow[college.id];
  }
  showCurrent(items[index]);
}

/**
 * Een vraag die je in deze ronde al beantwoord hebt, blijft zichtbaar maar staat op slot.
 * Had je hem goed, dan zie je de oplossing. Had je hem onjuist, dan niet: hij komt nog terug,
 * maar met de knop 'Nu opnieuw proberen' (onTryAgain) kun je hem ook meteen nog eens doen.
 */
function answeredCard(item, onTryAgain) {
  const correct = status(item) === 'good';
  const fixedLater = correct && Boolean(state.book[item.code].fixed);
  const comesBackSoon = !correct && inRetry(item);

  let headline;
  if (fixedLater) {
    headline = 'Deze vraag had je eerst onjuist; later had je hem goed.';
  } else if (correct) {
    headline = 'Deze vraag heb je al goed beantwoord.';
  } else {
    headline = 'Deze vraag had je bij je laatste poging onjuist.';
  }

  let explanation;
  if (correct) {
    explanation = 'Je laatste poging was goed. Onjuiste vragen komen terug tot je ze goed hebt.';
  } else if (comesBackSoon) {
    explanation = 'Hij komt verderop in deze ronde nog een keer terug.';
  } else {
    explanation = 'Hij komt terug als je verder oefent.';
  }

  // Had je hem onjuist, dan zie je je eigen antwoord van toen terug (als dat bewaard is).
  const given = state.book[item.code].given;
  const card = renderQuestion(item, {
    view: correct ? 'solved' : 'locked',
    given,
  });
  const feedback = h(
    'div',
    { class: 'feedback show ' + (correct ? 'good' : 'bad') },
    h('div', { class: 'score' }, headline),
    h('div', {}, explanation),
  );
  if (!correct && !hasAnswer(given)) {
    // Antwoorden uit een oudere versie van de site (of een leeg nagekeken vraag) hebben niets bewaard.
    add(feedback, h('div', { class: 'muted small' }, 'Je antwoord van toen is niet bewaard.'));
  }
  add(feedback, refLine(item));
  if (!correct && onTryAgain) {
    add(feedback, h('div', { class: 'btns' }, button('Nu opnieuw proberen', onTryAgain)));
  }
  return add(card, feedback);
}

/** Is er bij een antwoord iets ingevuld of gekozen? (Een leeg veld of lege lijst telt niet.) */
function hasAnswer(given) {
  if (given == null) {
    return false;
  }
  if (Array.isArray(given)) {
    return given.some((value) => String(value).trim() !== '');
  }
  if (typeof given === 'object') {
    return Object.keys(given).length > 0;
  }
  return String(given).trim() !== '';
}

/**
 * Een vraag die je in deze ronde onjuist had, nog een keer doen vanaf zijn gewone plek.
 * Het telt als een herhaling: goed = de vraag staat op goed en komt niet meer terug;
 * onjuist = hij blijft onjuist en komt later nog terug. De onderdelen die je de vorige keer
 * al goed had, staan er meteen in. done() wordt aangeroepen na het nakijken.
 */
function tryAgainCard(item, done) {
  const lastAnswer = state.book[item.code].given;
  let answered = false;
  return renderQuestion(item, {
    keepRight: lastAnswer,
    onAnswer: (score, max, given) => {
      if (answered) {
        return;
      }
      answered = true;
      const correct = score === max;
      // Weer onjuist? Dan blijft hij onjuist staan; aan het eind van de ronde komen alle
      // onjuiste vragen nog een keer (zie advance in renderPractice).
      recordAgain(item, correct, given);
      done();
    },
    onOverride: () => override(item, false),
  });
}
