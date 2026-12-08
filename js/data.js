/*
 * data.js – alle colleges en vragen van de site.
 *
 * LET OP: dit bestand wordt automatisch gemaakt door het bouwscript (export_site.py).
 * Pas het niet met de hand aan: bij de volgende keer bouwen wordt het overschreven.
 *
 * Elke vraag heeft in elk geval:
 *   code   de vaste code van de vraag (KLC<college>D<dia>V<vraag>); de voortgang hangt eraan,
 *          dus een code mag nooit veranderen
 *   num    het nummer in de oefenvolgorde
 *   title  de titel boven de vraag ("Categorie – onderwerp")
 *   cat    het onderwerp, voor de pagina's Voortgang en Overzicht
 *   type   de soort vraag: card, blanks, mc, click, ipa of drag
 *   ref    de verwijzing naar de dia ("Zie: week 1, college 1, dia 14")
 *   theory een stukje theorie (HTML) dat na het antwoorden boven de verwijzing verschijnt
 * De overige velden verschillen per soort; ze staan uitgelegd bovenaan het bestand
 * van die soort in de map js/questions/.
 */
const DATA = {
  "colleges": [
    {
      "id": "c1",
      "title": "College 1",
      "week": "Week 1 · hoorcollege 1",
      "sub": "Introductie in de fonetiek en fonologie",
      "items": [
        {
          "code": "KLC1D14V1",
          "num": 1,
          "title": "Fonetiek – deelgebieden",
          "cat": "Fonetiek",
          "type": "drag",
          "question": "Sleep elk deelgebied van de fonetiek naar wat het bestudeert.",
          "size": {
            "width": 600,
            "height": 360
          },
          "bg": "images/KLC1D14V1.webp",
          "els": [
            {
              "text": "<p>articulatorisch</p>",
              "x": 73.2,
              "y": 79.44444444444444,
              "w": 7.6,
              "h": 2
            },
            {
              "text": "<p>akoestisch</p>",
              "x": 6.533333333333334,
              "y": 79.44444444444444,
              "w": 7.6,
              "h": 2
            },
            {
              "text": "<p>perceptief</p>",
              "x": 39.86666666666667,
              "y": 79.44444444444444,
              "w": 7.6,
              "h": 2
            }
          ],
          "zones": [
            {
              "x": 5.833333333333333,
              "y": 50,
              "w": 8.125,
              "h": 2.5,
              "single": true,
              "correct": [
                0
              ],
              "label": "spraakproductie"
            },
            {
              "x": 39.166666666666664,
              "y": 50,
              "w": 8.125,
              "h": 2.5,
              "single": true,
              "correct": [
                1
              ],
              "label": "spraakgeluid"
            },
            {
              "x": 72.5,
              "y": 50,
              "w": 8.125,
              "h": 2.5,
              "single": true,
              "correct": [
                2
              ],
              "label": "spraakperceptie"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 14",
          "theory": "<p>Dit zijn de deelgebieden van de spraakketen tussen spreker en luisteraar. Het vak Klankleer 1 richt zich met name op het articulatorische deel.</p>"
        },
        {
          "code": "KLC1D19V1",
          "num": 2,
          "title": "Fonetiek – fonetiek en fonologie",
          "cat": "Fonetiek",
          "type": "mc",
          "question": "<p>Welke van deze twee zinnen is waar?</p>",
          "answers": [
            {
              "text": "<div>Fonologie is een subdomein van fonetiek.</div>",
              "correct": false
            },
            {
              "text": "<div>Fonetiek is een subdomein van fonologie.</div>",
              "correct": true
            }
          ],
          "ref": "Zie: week 1, college 1, dia 19",
          "theory": "<p>Fonetiek is het instrument om de klanken van een taal te beschrijven, wat helpt met het begrijpen van het klanksysteem.</p>"
        },
        {
          "code": "KLC1D18V1",
          "num": 3,
          "title": "Fonetiek – fonologie",
          "cat": "Fonetiek",
          "type": "blanks",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "<p>Fonologie is een deelgebied van taalkunde dat zich bezighoudt met "
            },
            {
              "blank": [
                "klanksystemen"
              ]
            },
            {
              "text": ".</p>"
            }
          ],
          "correct": "klanksystemen",
          "ref": "Zie: week 1, college 1, dia 18",
          "image": null,
          "alt": "",
          "theory": "<p>Fonologie vraagt: wat is het klanksysteem van een taal, welke functie heeft een klank, en met welke andere klanken kan hij voorkomen?</p>"
        },
        {
          "code": "KLC1D14V2",
          "num": 4,
          "title": "Fonetiek – deelgebieden",
          "cat": "Fonetiek",
          "type": "blanks",
          "question": "<p>Hoe heet het deelgebied van de fonetiek dat de productie van spraakklanken bestudeert?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "articulatorisch"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "articulatorisch",
          "ref": "Zie: week 1, college 1, dia 14",
          "image": null,
          "alt": "",
          "theory": "<p>Articulatorische fonetiek gaat over hoe je klanken maakt met je spraakorganen.</p>"
        },
        {
          "code": "KLC1D13V1",
          "num": 5,
          "title": "Fonetiek – wat bestudeert fonetiek",
          "cat": "Fonetiek",
          "type": "card",
          "front": "<p>Welke drie onderdelen van de fonetiek zijn uit dit schema weggehaald?</p>",
          "back": "<p>spraakproductie, spraakgeluid, spraakperceptie</p>",
          "ref": "Zie: week 1, college 1, dia 13",
          "image": "images/image-2bIuHTAJ.webp",
          "alt": "Schema spraakketen, dia 13, met de drie onderdelen van de fonetiek afgedekt",
          "theory": "<p>De fonetiek bestudeert de hele spraakketen tussen spreker en luisteraar: het maken van spraak, het geluid zelf en het waarnemen ervan.</p>"
        },
        {
          "code": "KLC1D31V1",
          "num": 6,
          "title": "Systemen – bron en filter",
          "cat": "Systemen",
          "type": "drag",
          "question": "Sleep elk onderdeel naar de juiste component.",
          "size": {
            "width": 600,
            "height": 450
          },
          "bg": "images/KLC1D31V1.webp",
          "els": [
            {
              "text": "<p>energiebron</p>",
              "x": 8.0,
              "y": 72,
              "w": 9,
              "h": 2
            },
            {
              "text": "<p>geluidsbron</p>",
              "x": 36.0,
              "y": 72,
              "w": 9,
              "h": 2
            },
            {
              "text": "<p>filter</p>",
              "x": 64.0,
              "y": 72,
              "w": 9,
              "h": 2
            }
          ],
          "zones": [
            {
              "x": 2.5,
              "y": 38.88888888888889,
              "w": 10.625,
              "h": 3.125,
              "single": true,
              "correct": [
                0
              ],
              "label": "subglottale component"
            },
            {
              "x": 35.833333333333336,
              "y": 38.88888888888889,
              "w": 10.625,
              "h": 3.125,
              "single": true,
              "correct": [
                1
              ],
              "label": "glottale component"
            },
            {
              "x": 69.16666666666667,
              "y": 38.88888888888889,
              "w": 10.625,
              "h": 3.125,
              "single": true,
              "correct": [
                2
              ],
              "label": "supraglottale component"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 30–31",
          "theory": "<p>Voor spraak heb je een energiebron, een geluidsbron en een filter nodig. Met deze drie componenten kun je de articulatorische eigenschappen van klanken classificeren.</p>"
        },
        {
          "code": "KLC1D15V1",
          "num": 7,
          "title": "Fonetiek – taal en spraak",
          "cat": "Fonetiek",
          "type": "card",
          "front": "<p>Wat is het verschil tussen taal en spraak?</p>",
          "back": "<p>Spraak is de productie van individuele klanken.</p><p>Taal is het gebruik van spraak om te communiceren. </p>",
          "ref": "Zie: week 1, college 1, dia 15",
          "image": null,
          "alt": "",
          "theory": "<p>Bij spraak vraag je: hoe maken we klanken met onze longen en ons spraakkanaal?</p><p>Bij taal vraag je: hoe communiceren we daarmee, en wat betekent een woord?</p>"
        },
        {
          "code": "KLC1D20V1",
          "num": 8,
          "title": "Fonetiek – fonetisch of fonologisch",
          "cat": "Fonetiek",
          "type": "card",
          "front": "<p>rood ~ lood</p><p>Is dit een fonetisch of een fonologisch verschil, en waarom?</p>",
          "back": "<p>Beide. </p><p><strong>Fonetisch</strong>: de r en de l klinken anders.</p><p><strong>Fonologisch</strong>: het klankverschil zorgt ook voor verschil in betekenis.</p>",
          "ref": "Zie: week 1, college 1, dia 20",
          "image": null,
          "alt": "",
          "theory": "<p>Fonetiek gaat over de productie van klanken, fonologie over hun functie: welke klanken maken betekenisonderscheid. Rood en lood zijn twee verschillende woorden, dus r en l zijn ook fonologisch verschillend.</p>"
        },
        {
          "code": "KLC1D18V2",
          "num": 9,
          "title": "Fonetiek – vakgebieden",
          "cat": "Fonetiek",
          "type": "blanks",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "Fonologie"
              ]
            },
            {
              "text": " is een deelgebied van taalkunde dat zich bezighoudt met klanksystemen.</p>"
            }
          ],
          "correct": "fonologie",
          "ref": "Zie: week 1, college 1, dia 18",
          "image": null,
          "alt": "",
          "theory": "<p>Fonologie gaat over het systeem en de functie van klanken. Fonetiek gaat over de klanken zelf: productie, geluid en perceptie.</p>"
        },
        {
          "code": "KLC1D30V4",
          "num": 10,
          "title": "Systemen – effect",
          "cat": "Systemen",
          "type": "blanks",
          "question": "<p>Het subglottale systeem zorgt voor spierspanning en luchtaanvoer van de longen. Wat is het effect hiervan?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "volume"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "volume",
          "ref": "Zie: week 1, college 1, dia 30",
          "image": null,
          "alt": "",
          "theory": "<p>Energiebron geeft volume, geluidsbron geeft toonhoogte, filter geeft timbre. Meer lucht en spierspanning geeft een luidere klank.</p>"
        },
        {
          "code": "KLC1D24V1",
          "num": 11,
          "title": "Systemen",
          "cat": "Systemen",
          "type": "blanks",
          "question": "<p>Naar welk systeem van het spraakproductieapparaat wijst A?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "supraglottale systeem",
                "supraglottaal systeem",
                "supraglottaal",
                "supraglottale"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "supraglottale systeem",
          "ref": "Zie: week 1, college 1, dia 24",
          "image": "images/KLC1D24.webp",
          "alt": "Doorsnede van het hoofd met drie gemarkeerde gebieden A, B en C",
          "theory": "<p>Supra betekent boven: dit is alles boven de glottis, dus de mond-keelholte en de neusholte. Het werkt als filter van spraak.</p>"
        },
        {
          "code": "KLC1D24V4",
          "num": 12,
          "title": "Systemen – model van spraak",
          "cat": "Systemen",
          "type": "blanks",
          "question": "<p>Hoe heet het model van spraak dat bestaat uit het subglottale, glottale en supraglottale systeem?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "power-source-filter model",
                "power-source-filter",
                "power source filter model",
                "power-source-filtermodel"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "power-source-filter model",
          "ref": "Zie: week 1, college 1, dia 24",
          "image": null,
          "alt": "",
          "theory": "<p>Power is de energiebron (subglottaal), source de geluidsbron (glottaal) en filter het spraakkanaal (supraglottaal). Dia 30 noemt het ook de bron-filtertheorie.</p>"
        },
        {
          "code": "KLC1D30V1",
          "num": 13,
          "title": "Systemen – functie",
          "cat": "Systemen",
          "type": "card",
          "front": "<p>Wat doet het subglottale systeem?</p>",
          "back": "<p>Spierspanning, luchtaanvoer van de longen</p>",
          "ref": "Zie: week 1, college 1, dia 30",
          "image": null,
          "alt": "",
          "theory": "<p>Het subglottale systeem is de energiebron. Het effect dat je ervan hoort is volume.</p>"
        },
        {
          "code": "KLC1D25V1",
          "num": 14,
          "title": "Systemen – onderdelen",
          "cat": "Systemen",
          "type": "card",
          "front": "<p>Uit welke onderdelen bestaat het subglottale systeem?</p>",
          "back": "<p>Longen (en bijbehorende spieren), trachea (luchtpijp), luchtwegen onder de larynx (strottenhoofd)</p>",
          "ref": "Zie: week 1, college 1, dia 25",
          "image": null,
          "alt": "",
          "theory": "<p>Het subglottale systeem is alles onder de glottis. Het levert de lucht en is daarmee de energiebron van spraak.</p>"
        },
        {
          "code": "KLC1D27V19",
          "num": 15,
          "title": "Spraakorganen",
          "cat": "Spraakorganen",
          "type": "drag",
          "question": "Sleep elk spraakorgaan naar het juiste vak.",
          "size": {
            "width": 900,
            "height": 948
          },
          "bg": "images/KLC1D27V19.webp",
          "els": [
            {
              "text": "<p>neusholte</p>",
              "x": 1.9821605550049552,
              "y": 73.09501411100658,
              "w": 7.972001982160554,
              "h": 4.013875123885034
            },
            {
              "text": "<p>mondholte</p>",
              "x": 18.13676907829534,
              "y": 73.09501411100658,
              "w": 7.972001982160554,
              "h": 4.013875123885034
            },
            {
              "text": "<p>hard gehemelte (palatum)</p>",
              "x": 34.29137760158573,
              "y": 73.09501411100658,
              "w": 7.972001982160554,
              "h": 4.013875123885034
            },
            {
              "text": "<p>tandkassen (alveolen)</p>",
              "x": 50.44598612487612,
              "y": 73.09501411100658,
              "w": 7.972001982160554,
              "h": 4.013875123885034
            },
            {
              "text": "<p>zacht gehemelte (velum)</p>",
              "x": 66.6005946481665,
              "y": 73.09501411100658,
              "w": 7.972001982160554,
              "h": 4.013875123885034
            },
            {
              "text": "<p>keelholte (pharynx)</p>",
              "x": 82.7552031714569,
              "y": 73.09501411100658,
              "w": 7.972001982160554,
              "h": 4.013875123885034
            },
            {
              "text": "<p>tong</p>",
              "x": 1.9821605550049552,
              "y": 81.74976481655692,
              "w": 7.972001982160554,
              "h": 4.013875123885034
            },
            {
              "text": "<p>strotklep (epiglottis)</p>",
              "x": 18.13676907829534,
              "y": 81.74976481655692,
              "w": 7.972001982160554,
              "h": 4.013875123885034
            },
            {
              "text": "<p>lippen</p>",
              "x": 34.29137760158573,
              "y": 81.74976481655692,
              "w": 7.972001982160554,
              "h": 4.013875123885034
            },
            {
              "text": "<p>strottenhoofd (larynx)</p>",
              "x": 50.44598612487612,
              "y": 81.74976481655692,
              "w": 7.972001982160554,
              "h": 4.013875123885034
            },
            {
              "text": "<p>stemspleet (glottis)</p>",
              "x": 66.6005946481665,
              "y": 81.74976481655692,
              "w": 7.972001982160554,
              "h": 4.013875123885034
            },
            {
              "text": "<p>luchtpijp (trachea)</p>",
              "x": 82.7552031714569,
              "y": 81.74976481655692,
              "w": 7.972001982160554,
              "h": 4.013875123885034
            },
            {
              "text": "<p>slokdarm (esophagus)</p>",
              "x": 1.9821605550049552,
              "y": 90.40451552210725,
              "w": 7.972001982160554,
              "h": 4.013875123885034
            }
          ],
          "zones": [
            {
              "x": 65.75817641228939,
              "y": 12.982126058325495,
              "w": 7.972001982160554,
              "h": 4.013875123885034,
              "single": true,
              "correct": [
                0
              ],
              "label": "neusholte"
            },
            {
              "x": 25.074331020812686,
              "y": 15.522107243650046,
              "w": 7.972001982160554,
              "h": 4.013875123885034,
              "single": true,
              "correct": [
                1
              ],
              "label": "mondholte"
            },
            {
              "x": 44.49950445986125,
              "y": 18.438381937911572,
              "w": 7.972001982160554,
              "h": 4.013875123885034,
              "single": true,
              "correct": [
                2
              ],
              "label": "hard gehemelte (palatum)"
            },
            {
              "x": 69.87115956392468,
              "y": 23.142050799623707,
              "w": 7.972001982160554,
              "h": 4.013875123885034,
              "single": true,
              "correct": [
                3
              ],
              "label": "tandkassen (alveolen)"
            },
            {
              "x": 20.614469772051535,
              "y": 24.082784571966133,
              "w": 7.972001982160554,
              "h": 4.013875123885034,
              "single": true,
              "correct": [
                4
              ],
              "label": "zacht gehemelte (velum)"
            },
            {
              "x": 25.074331020812686,
              "y": 31.796801505174038,
              "w": 7.972001982160554,
              "h": 4.013875123885034,
              "single": true,
              "correct": [
                5
              ],
              "label": "keelholte (pharynx)"
            },
            {
              "x": 51.238850346878095,
              "y": 37.723424270931325,
              "w": 7.972001982160554,
              "h": 4.013875123885034,
              "single": true,
              "correct": [
                6
              ],
              "label": "tong"
            },
            {
              "x": 20.614469772051535,
              "y": 40.35747883349012,
              "w": 7.972001982160554,
              "h": 4.013875123885034,
              "single": true,
              "correct": [
                7
              ],
              "label": "strotklep (epiglottis)"
            },
            {
              "x": 85.72844400396433,
              "y": 41.11006585136406,
              "w": 7.972001982160554,
              "h": 4.013875123885034,
              "single": true,
              "correct": [
                8
              ],
              "label": "lippen"
            },
            {
              "x": 2.8245787908820614,
              "y": 45.06114769520226,
              "w": 7.972001982160554,
              "h": 4.013875123885034,
              "single": true,
              "correct": [
                9
              ],
              "label": "strottenhoofd (larynx)"
            },
            {
              "x": 4.360753221010902,
              "y": 53.5277516462841,
              "w": 7.972001982160554,
              "h": 4.013875123885034,
              "single": true,
              "correct": [
                10
              ],
              "label": "stemspleet (glottis)"
            },
            {
              "x": 61.34786917740337,
              "y": 64.25211665098777,
              "w": 7.972001982160554,
              "h": 4.013875123885034,
              "single": true,
              "correct": [
                11
              ],
              "label": "luchtpijp (trachea)"
            },
            {
              "x": 18.434093161546087,
              "y": 64.39322671683914,
              "w": 7.972001982160554,
              "h": 4.013875123885034,
              "single": true,
              "correct": [
                12
              ],
              "label": "slokdarm (esophagus)"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 27",
          "theory": "<p>Van boven naar beneden: neusholte, mondholte en keelholte (supraglottaal), dan strottenhoofd met de stemspleet (glottaal), dan de luchtpijp (subglottaal).</p>"
        },
        {
          "code": "KLC1D14V3",
          "num": 16,
          "title": "Fonetiek – deelgebieden",
          "cat": "Fonetiek",
          "type": "blanks",
          "question": "<p>Hoe heet het deelgebied van de fonetiek dat het overbrengen van spraakklanken bestudeert?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "akoestisch"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "akoestisch",
          "ref": "Zie: week 1, college 1, dia 14",
          "image": null,
          "alt": "",
          "theory": "<p>Akoestische fonetiek gaat over het spraakgeluid zelf: de geluidsgolven tussen spreker en luisteraar.</p>"
        },
        {
          "code": "KLC1D20V2",
          "num": 17,
          "title": "Fonetiek – fonetisch of fonologisch",
          "cat": "Fonetiek",
          "type": "card",
          "front": "<p>[ʀoːt] ~ [roːt]</p><p>Is dit een fonetisch of een fonologisch verschil, en waarom?</p>",
          "back": "<p>Alleen fonetisch. </p><p>De [ʀ] en de [r] klinken anders, maar het blijft hetzelfde woord (rood).</p><p>Het verschil maakt in het Nederlands geen betekenisonderscheid.</p>",
          "ref": "Zie: week 1, college 1, dia 20",
          "image": null,
          "alt": "",
          "theory": "<p>[ʀ] is de huig-r en [r] de tongpunt-r: twee manieren om dezelfde r te maken. Fonologie is taalspecifiek: in het Nederlands maakt geen ander woord.</p>"
        },
        {
          "code": "KLC1D27V20",
          "num": 18,
          "title": "Spraakorganen – de tong",
          "cat": "Spraakorganen",
          "type": "drag",
          "question": "Sleep elk deel van de tong naar het juiste vak.",
          "size": {
            "width": 900,
            "height": 974
          },
          "bg": "images/KLC1D27V20.webp",
          "els": [
            {
              "text": "<p>tongrug</p>",
              "x": 2.600780234070221,
              "y": 73.5576923076923,
              "w": 10.533159947984394,
              "h": 6.217490247074122
            },
            {
              "text": "<p>tongblad</p>",
              "x": 23.927178153446032,
              "y": 73.5576923076923,
              "w": 10.533159947984394,
              "h": 6.217490247074122
            },
            {
              "text": "<p>tongpunt</p>",
              "x": 45.25357607282184,
              "y": 73.5576923076923,
              "w": 10.533159947984394,
              "h": 6.217490247074122
            },
            {
              "text": "<p>tongwortel</p>",
              "x": 66.57997399219767,
              "y": 73.5576923076923,
              "w": 10.533159947984394,
              "h": 6.217490247074122
            },
            {
              "text": "<p>tongbeen</p>",
              "x": 2.600780234070221,
              "y": 86.17788461538461,
              "w": 10.533159947984394,
              "h": 6.217490247074122
            }
          ],
          "zones": [
            {
              "x": 19.700910273081927,
              "y": 0.1201923076923077,
              "w": 10.533159947984394,
              "h": 6.217490247074122,
              "single": true,
              "correct": [
                0
              ],
              "label": "tongrug"
            },
            {
              "x": 59.687906371911566,
              "y": 3.8461538461538463,
              "w": 10.533159947984394,
              "h": 6.217490247074122,
              "single": true,
              "correct": [
                1
              ],
              "label": "tongblad"
            },
            {
              "x": 81.20936280884266,
              "y": 12.920673076923078,
              "w": 10.533159947984394,
              "h": 6.217490247074122,
              "single": true,
              "correct": [
                2
              ],
              "label": "tongpunt"
            },
            {
              "x": 0.13003901170351106,
              "y": 15.985576923076922,
              "w": 10.533159947984394,
              "h": 6.217490247074122,
              "single": true,
              "correct": [
                3
              ],
              "label": "tongwortel"
            },
            {
              "x": 54.0962288686606,
              "y": 60.87740384615385,
              "w": 10.533159947984394,
              "h": 6.217490247074122,
              "single": true,
              "correct": [
                4
              ],
              "label": "tongbeen"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 27",
          "theory": "<p>Van voor naar achter: tongpunt, tongblad, tongrug, tongwortel. Het tongbeen zit eronder. Deze namen komen terug bij de plaatsen van articulatie.</p>"
        },
        {
          "code": "KLC1D30V5",
          "num": 19,
          "title": "Systemen – effect",
          "cat": "Systemen",
          "type": "blanks",
          "question": "<p>Het glottale systeem zorgt voor beweging van de stembanden. Wat is het effect hiervan?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "toonhoogte"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "toonhoogte",
          "ref": "Zie: week 1, college 1, dia 30",
          "image": null,
          "alt": "",
          "theory": "<p>Energiebron geeft volume, geluidsbron geeft toonhoogte, filter geeft timbre. Sneller trillende stembanden geven een hogere toon.</p>"
        },
        {
          "code": "KLC1D24V2",
          "num": 20,
          "title": "Systemen",
          "cat": "Systemen",
          "type": "blanks",
          "question": "<p>Naar welk systeem van het spraakproductieapparaat wijst B?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "glottale systeem",
                "glottaal systeem",
                "glottaal",
                "glottale"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "glottale systeem",
          "ref": "Zie: week 1, college 1, dia 24",
          "image": "images/KLC1D24.webp",
          "alt": "Doorsnede van het hoofd met drie gemarkeerde gebieden A, B en C",
          "theory": "<p>Dit is het gebied rond de glottis: het strottenhoofd met de stembanden. Het is de geluidsbron van spraak.</p>"
        },
        {
          "code": "KLC1D28V10",
          "num": 21,
          "title": "Spraakorganen – spraakkanaal",
          "cat": "Spraakorganen",
          "type": "drag",
          "question": "Sleep elk spraakorgaan naar het juiste vak.",
          "size": {
            "width": 900,
            "height": 913
          },
          "bg": "images/KLC1D28V10.webp",
          "els": [
            {
              "text": "<p>zacht gehemelte (velum)</p>",
              "x": 2.1052631578947367,
              "y": 77.17842323651453,
              "w": 8.526315789473683,
              "h": 5.032894736842105
            },
            {
              "text": "<p>tongrug</p>",
              "x": 19.36842105263158,
              "y": 77.17842323651453,
              "w": 8.526315789473683,
              "h": 5.032894736842105
            },
            {
              "text": "<p>lippen</p>",
              "x": 36.63157894736842,
              "y": 77.17842323651453,
              "w": 8.526315789473683,
              "h": 5.032894736842105
            },
            {
              "text": "<p>tongwortel</p>",
              "x": 53.89473684210526,
              "y": 77.17842323651453,
              "w": 8.526315789473683,
              "h": 5.032894736842105
            },
            {
              "text": "<p>tongpunt</p>",
              "x": 71.15789473684211,
              "y": 77.17842323651453,
              "w": 8.526315789473683,
              "h": 5.032894736842105
            },
            {
              "text": "<p>faryngale wand</p>",
              "x": 2.1052631578947367,
              "y": 88.07053941908714,
              "w": 8.526315789473683,
              "h": 5.032894736842105
            },
            {
              "text": "<p>strotklep (epiglottis)</p>",
              "x": 19.36842105263158,
              "y": 88.07053941908714,
              "w": 8.526315789473683,
              "h": 5.032894736842105
            },
            {
              "text": "<p>strottenhoofd (larynx)</p>",
              "x": 36.63157894736842,
              "y": 88.07053941908714,
              "w": 8.526315789473683,
              "h": 5.032894736842105
            },
            {
              "text": "<p>stemplooien</p>",
              "x": 53.89473684210526,
              "y": 88.07053941908714,
              "w": 8.526315789473683,
              "h": 5.032894736842105
            }
          ],
          "zones": [
            {
              "x": 13.210526315789473,
              "y": 6.690871369294606,
              "w": 8.526315789473683,
              "h": 5.032894736842105,
              "single": true,
              "correct": [
                0
              ],
              "label": "zacht gehemelte (velum)"
            },
            {
              "x": 51.89473684210526,
              "y": 11.825726141078837,
              "w": 8.526315789473683,
              "h": 5.032894736842105,
              "single": true,
              "correct": [
                1
              ],
              "label": "tongrug"
            },
            {
              "x": 84.73684210526315,
              "y": 15.819502074688796,
              "w": 8.526315789473683,
              "h": 5.032894736842105,
              "single": true,
              "correct": [
                2
              ],
              "label": "lippen"
            },
            {
              "x": 7.473684210526316,
              "y": 25.72614107883817,
              "w": 8.526315789473683,
              "h": 5.032894736842105,
              "single": true,
              "correct": [
                3
              ],
              "label": "tongwortel"
            },
            {
              "x": 76.84210526315789,
              "y": 29.66804979253112,
              "w": 8.526315789473683,
              "h": 5.032894736842105,
              "single": true,
              "correct": [
                4
              ],
              "label": "tongpunt"
            },
            {
              "x": 46.8421052631579,
              "y": 37.0850622406639,
              "w": 8.526315789473683,
              "h": 5.032894736842105,
              "single": true,
              "correct": [
                5
              ],
              "label": "faryngale wand"
            },
            {
              "x": 11.578947368421053,
              "y": 40.04149377593361,
              "w": 8.526315789473683,
              "h": 5.032894736842105,
              "single": true,
              "correct": [
                6
              ],
              "label": "strotklep (epiglottis)"
            },
            {
              "x": 11.578947368421053,
              "y": 50.20746887966805,
              "w": 8.526315789473683,
              "h": 5.032894736842105,
              "single": true,
              "correct": [
                7
              ],
              "label": "strottenhoofd (larynx)"
            },
            {
              "x": 11.578947368421053,
              "y": 60.37344398340249,
              "w": 8.526315789473683,
              "h": 5.032894736842105,
              "single": true,
              "correct": [
                8
              ],
              "label": "stemplooien"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 28",
          "theory": "<p>Het spraakkanaal loopt van de stemplooien tot de lippen. Het is het filter van spraak: hier krijgt het geluid zijn klankkleur (dia 30).</p><p>Op het plaatje:</p><ul><li><b>Ovaal:</b> de stemplooien, van boven gezien.</li><li><b>Opening in het ovaal:</b> de glottis.</li><li><b>Zwarte stukjes ernaast:</b> kraakbeen van het strottenhoofd (voorin schildkraakbeen, achterin bekerkraakbeentjes). Niet benoemd op de dia; zie college 5, dia 9–10.</li></ul>"
        },
        {
          "code": "KLC1D30V2",
          "num": 22,
          "title": "Systemen – functie",
          "cat": "Systemen",
          "type": "card",
          "front": "<p>Wat doet het glottale systeem?</p>",
          "back": "<p>Beweging van de stembanden (vocal fold vibration)</p>",
          "ref": "Zie: week 1, college 1, dia 30",
          "image": null,
          "alt": "",
          "theory": "<p>Het glottale systeem is de geluidsbron. Het effect dat je ervan hoort is toonhoogte.</p>"
        },
        {
          "code": "KLC1D29V2",
          "num": 23,
          "title": "Systemen – onderdelen",
          "cat": "Systemen",
          "type": "card",
          "front": "<p>Uit welke onderdelen bestaat het glottale systeem?</p>",
          "back": "<p>Strottenhoofd, glottis (= opening tussen de stembanden), stembanden</p>",
          "ref": "Zie: week 1, college 1, dia 29",
          "image": null,
          "alt": "",
          "theory": "<p>Het glottale systeem zit tussen de luchtpijp en de keelholte. Hier ontstaat het geluid: het is de geluidsbron van spraak.</p>"
        },
        {
          "code": "KLC1D14V4",
          "num": 24,
          "title": "Fonetiek – deelgebieden",
          "cat": "Fonetiek",
          "type": "blanks",
          "question": "<p>Hoe heet het deelgebied van de fonetiek dat de perceptie van spraakklanken bestudeert?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "perceptief"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "perceptief",
          "ref": "Zie: week 1, college 1, dia 14",
          "image": null,
          "alt": "",
          "theory": "<p>Perceptieve fonetiek gaat over hoe de luisteraar spraakklanken waarneemt.</p>"
        },
        {
          "code": "KLC1D30V6",
          "num": 25,
          "title": "Systemen – effect",
          "cat": "Systemen",
          "type": "blanks",
          "question": "<p>Het supraglottale systeem zorgt voor resonantie in de spraakbuis. Wat is het effect hiervan?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "timbre",
                "klankkleur",
                "timbre of klankkleur"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "timbre of klankkleur",
          "ref": "Zie: week 1, college 1, dia 30",
          "image": null,
          "alt": "",
          "theory": "<p>Energiebron geeft volume, geluidsbron geeft toonhoogte, filter geeft timbre. De vorm van mond-, keel- en neusholte bepaalt welke klank je hoort.</p>"
        },
        {
          "code": "KLC1D27V1",
          "num": 26,
          "title": "Spraakorganen",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk spraakorgaan wijst A?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "neusholte"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "neusholte",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": "images/KLC1D27a.webp",
          "alt": "Doorsnede van het hoofd met de spraakorganen, labels vervangen door letters A tot en met M",
          "theory": "<p>De holte boven het gehemelte. Bij nasalen zoals [m] en [n] ontsnapt de lucht hierlangs. Hoort bij het supraglottale systeem.</p>"
        },
        {
          "code": "KLC1D27V14",
          "num": 27,
          "title": "Spraakorganen – de tong",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk deel van de tong wijst A?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "tongrug"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "tongrug",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": "images/KLC1D27b.webp",
          "alt": "Doorsnede van de tong, labels vervangen door letters A tot en met E",
          "theory": "<p>Het bovenste, achterste deel van de tong. Hiermee maak je onder andere velaire klanken: de tongrug tegen het zachte gehemelte.</p>"
        },
        {
          "code": "KLC1D28V6",
          "num": 28,
          "title": "Spraakorganen – spraakkanaal",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk spraakorgaan wijst F?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "faryngale wand"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "faryngale wand",
          "ref": "Zie: week 1, college 1, dia 28",
          "image": "images/KLC1D28.webp",
          "alt": "Doorsnede van het spraakkanaal, labels vervangen door letters A tot en met I",
          "theory": "<p>De achterwand van de keelholte (farynx). Faryngale klanken worden gemaakt door de tongwortel hier dichtbij te brengen.</p>"
        },
        {
          "code": "KLC1D27V22",
          "num": 29,
          "title": "Spraakorganen – ander woord",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Geef een ander woord voor tandkassen.</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "alveolen",
                "alveoli"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "alveolen",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": null,
          "alt": "",
          "theory": "<p>Van alveolen komt alveolair, de naam van de plaats van articulatie bij de tandkassen.</p>"
        },
        {
          "code": "KLC1D24V3",
          "num": 30,
          "title": "Systemen",
          "cat": "Systemen",
          "type": "blanks",
          "question": "<p>Naar welk systeem van het spraakproductieapparaat wijst C?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "subglottale systeem",
                "subglottaal systeem",
                "subglottaal",
                "subglottale"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "subglottale systeem",
          "ref": "Zie: week 1, college 1, dia 24",
          "image": "images/KLC1D24.webp",
          "alt": "Doorsnede van het hoofd met drie gemarkeerde gebieden A, B en C",
          "theory": "<p>Sub betekent onder: dit is alles onder de glottis, dus de longen en de luchtpijp. Het is de energiebron van spraak.</p>"
        },
        {
          "code": "KLC1D30V3",
          "num": 31,
          "title": "Systemen – functie",
          "cat": "Systemen",
          "type": "card",
          "front": "<p>Wat doet het supraglottale systeem?</p>",
          "back": "<p>Resonantie in de spraakbuis (het spraakkanaal)</p>",
          "ref": "Zie: week 1, college 1, dia 30",
          "image": null,
          "alt": "",
          "theory": "<p>Het supraglottale systeem is het filter. Het effect dat je ervan hoort is timbre of klankkleur.</p>"
        },
        {
          "code": "KLC1D26V1",
          "num": 32,
          "title": "Systemen – onderdelen",
          "cat": "Systemen",
          "type": "card",
          "front": "<p>Uit welke onderdelen bestaat het supraglottale systeem?</p>",
          "back": "<p>De mond-keelholte en de neusholte (ook wel: spraakkanaal of spraakbuis)</p>",
          "ref": "Zie: week 1, college 1, dia 26",
          "image": null,
          "alt": "",
          "theory": "<p>Het supraglottale systeem is alles boven de glottis. Het geluid van de stembanden krijgt hier zijn vorm: het is het filter van spraak.</p>"
        },
        {
          "code": "KLC1D27V2",
          "num": 33,
          "title": "Spraakorganen",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk spraakorgaan wijst B?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "mondholte"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "mondholte",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": "images/KLC1D27a.webp",
          "alt": "Doorsnede van het hoofd met de spraakorganen, labels vervangen door letters A tot en met M",
          "theory": "<p>De ruimte tussen de lippen en de keelholte. Hier worden de meeste vernauwingen voor consonanten gemaakt. Hoort bij het supraglottale systeem.</p>"
        },
        {
          "code": "KLC1D27V15",
          "num": 34,
          "title": "Spraakorganen – de tong",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk deel van de tong wijst B?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "tongblad"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "tongblad",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": "images/KLC1D27b.webp",
          "alt": "Doorsnede van de tong, labels vervangen door letters A tot en met E",
          "theory": "<p>Het deel net achter de tongpunt. Hiermee maak je onder andere alveolaire en postalveolaire klanken.</p>"
        },
        {
          "code": "KLC1D28V9",
          "num": 35,
          "title": "Spraakorganen – spraakkanaal",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk spraakorgaan wijst I?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "stemplooien",
                "stembanden",
                "stemplooi",
                "stemband"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "stemplooien (stembanden)",
          "ref": "Zie: week 1, college 1, dia 28",
          "image": "images/KLC1D28.webp",
          "alt": "Doorsnede van het spraakkanaal, labels vervangen door letters A tot en met I",
          "theory": "<p>Stemplooien is een ander woord voor stembanden. Als ze trillen is een klank stemhebbend (dia 43). De opening ertussen is de glottis.</p><p>Op het plaatje:</p><ul><li><b>Ovaal:</b> de stemplooien, van boven gezien.</li><li><b>Opening in het ovaal:</b> de glottis.</li><li><b>Zwarte stukjes ernaast:</b> kraakbeen van het strottenhoofd (voorin schildkraakbeen, achterin bekerkraakbeentjes). Niet benoemd op de dia; zie college 5, dia 9–10.</li></ul>"
        },
        {
          "code": "KLC1D27V26",
          "num": 36,
          "title": "Spraakorganen – ander woord",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Geef een ander woord voor strottenhoofd.</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "larynx"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "larynx",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": null,
          "alt": "",
          "theory": "<p>Van larynx komen laryngaal en supralaryngaal (dia 66). In het strottenhoofd zitten de stembanden.</p>"
        },
        {
          "code": "KLC1D27V3",
          "num": 37,
          "title": "Spraakorganen",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk spraakorgaan wijst C?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "hard gehemelte",
                "palatum"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "hard gehemelte (palatum)",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": "images/KLC1D27a.webp",
          "alt": "Doorsnede van het hoofd met de spraakorganen, labels vervangen door letters A tot en met M",
          "theory": "<p>Het harde, voorste deel van het gehemelte. Klanken die hier gemaakt worden heten palataal, zoals [j].</p>"
        },
        {
          "code": "KLC1D27V16",
          "num": 38,
          "title": "Spraakorganen – de tong",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk deel van de tong wijst C?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "tongpunt"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "tongpunt",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": "images/KLC1D27b.webp",
          "alt": "Doorsnede van de tong, labels vervangen door letters A tot en met E",
          "theory": "<p>Het uiterste puntje van de tong. Hiermee maak je onder andere dentale en alveolaire klanken, zoals de tongpunt-r [r].</p>"
        },
        {
          "code": "KLC1D27V23",
          "num": 39,
          "title": "Spraakorganen – ander woord",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Geef een ander woord voor zacht gehemelte.</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "velum"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "velum",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": null,
          "alt": "",
          "theory": "<p>Van velum komt velair, de naam van de plaats van articulatie bij het zachte gehemelte.</p>"
        },
        {
          "code": "KLC1D32V1",
          "num": 40,
          "title": "Luchtstroom – richting",
          "cat": "Luchtstroom",
          "type": "drag",
          "question": "Klankindeling op luchtstroommechanismen: sleep elke term naar de juiste omschrijving.",
          "size": {
            "width": 600,
            "height": 450
          },
          "bg": "images/KLC1D32V1.webp",
          "els": [
            {
              "text": "<p>egressief</p>",
              "x": 8.0,
              "y": 72,
              "w": 9,
              "h": 2
            },
            {
              "text": "<p>ingressief</p>",
              "x": 50.0,
              "y": 72,
              "w": 9,
              "h": 2
            }
          ],
          "zones": [
            {
              "x": 10.833333333333334,
              "y": 38.88888888888889,
              "w": 10.625,
              "h": 3.125,
              "single": true,
              "correct": [
                0
              ],
              "label": "luchtstroom naar buiten"
            },
            {
              "x": 60.83333333333333,
              "y": 38.88888888888889,
              "w": 10.625,
              "h": 3.125,
              "single": true,
              "correct": [
                1
              ],
              "label": "lucht van buiten naar binnen"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 32",
          "theory": "<p>De meeste talen gebruiken alleen egressieve klanken. Ingressief zijn bijvoorbeeld Frans 'ouais' en Noors 'ja'. Ook het Nederlandse 'ja' kan ingressief gebruikt worden.</p>"
        },
        {
          "code": "KLC1D27V4",
          "num": 41,
          "title": "Spraakorganen",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk spraakorgaan wijst D?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "tandkassen",
                "alveolen"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "tandkassen (alveolen)",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": "images/KLC1D27a.webp",
          "alt": "Doorsnede van het hoofd met de spraakorganen, labels vervangen door letters A tot en met M",
          "theory": "<p>De rand vlak achter de boventanden. Klanken die hier gemaakt worden heten alveolair, zoals [t], [d], [n] en [s].</p>"
        },
        {
          "code": "KLC1D27V17",
          "num": 42,
          "title": "Spraakorganen – de tong",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk deel van de tong wijst D?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "tongwortel"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "tongwortel",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": "images/KLC1D27b.webp",
          "alt": "Doorsnede van de tong, labels vervangen door letters A tot en met E",
          "theory": "<p>Het achterste deel van de tong, onder in de keelholte, tegenover de faryngale wand. Bij faryngale klanken gaat de tong naar achteren en omlaag.</p>"
        },
        {
          "code": "KLC1D35V1",
          "num": 43,
          "title": "Luchtstroom – energiebron",
          "cat": "Luchtstroom",
          "type": "drag",
          "question": "Klanken geclassificeerd door de energiebron: sleep elke term naar de juiste omschrijving.",
          "size": {
            "width": 600,
            "height": 450
          },
          "bg": "images/KLC1D35V1.webp",
          "els": [
            {
              "text": "<p>pulmonisch</p>",
              "x": 8.0,
              "y": 72,
              "w": 9,
              "h": 2
            },
            {
              "text": "<p>glottalisch</p>",
              "x": 36.0,
              "y": 72,
              "w": 9,
              "h": 2
            },
            {
              "text": "<p>lingual</p>",
              "x": 64.0,
              "y": 72,
              "w": 9,
              "h": 2
            }
          ],
          "zones": [
            {
              "x": 2.5,
              "y": 38.88888888888889,
              "w": 10.625,
              "h": 3.125,
              "single": true,
              "correct": [
                0
              ],
              "label": "longen"
            },
            {
              "x": 35.833333333333336,
              "y": 38.88888888888889,
              "w": 10.625,
              "h": 3.125,
              "single": true,
              "correct": [
                1
              ],
              "label": "larynx"
            },
            {
              "x": 69.16666666666667,
              "y": 38.88888888888889,
              "w": 10.625,
              "h": 3.125,
              "single": true,
              "correct": [
                2
              ],
              "label": "tong"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 35",
          "theory": "<p>De meeste spraakklanken zijn pulmonisch: de lucht wordt gestuurd door de longen. Bij sommige klanken stuurt de larynx (glottis) of de tong de lucht.</p>"
        },
        {
          "code": "KLC1D27V28",
          "num": 44,
          "title": "Spraakorganen – ander woord",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Geef een ander woord voor luchtpijp.</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "trachea"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "trachea",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": null,
          "alt": "",
          "theory": "<p>De trachea hoort bij het subglottale systeem (dia 25).</p>"
        },
        {
          "code": "KLC1D27V5",
          "num": 45,
          "title": "Spraakorganen",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk spraakorgaan wijst E?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "zacht gehemelte",
                "velum"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "zacht gehemelte (velum)",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": "images/KLC1D27a.webp",
          "alt": "Doorsnede van het hoofd met de spraakorganen, labels vervangen door letters A tot en met M",
          "theory": "<p>Het zachte, achterste deel van het gehemelte. Klanken die hier gemaakt worden heten velair, zoals [k] en [ŋ].</p>"
        },
        {
          "code": "KLC1D36V1",
          "num": 46,
          "title": "Luchtstroom – energiebron",
          "cat": "Luchtstroom",
          "type": "drag",
          "question": "Sleep elk soort klank naar de juiste energiebron.",
          "size": {
            "width": 600,
            "height": 450
          },
          "bg": "images/KLC1D36V1.webp",
          "els": [
            {
              "text": "<p>ejectives</p>",
              "x": 8.0,
              "y": 72,
              "w": 9,
              "h": 2
            },
            {
              "text": "<p>clicks</p>",
              "x": 50.0,
              "y": 72,
              "w": 9,
              "h": 2
            }
          ],
          "zones": [
            {
              "x": 10.833333333333334,
              "y": 38.88888888888889,
              "w": 10.625,
              "h": 3.125,
              "single": true,
              "correct": [
                0
              ],
              "label": "glottaal"
            },
            {
              "x": 60.83333333333333,
              "y": 38.88888888888889,
              "w": 10.625,
              "h": 3.125,
              "single": true,
              "correct": [
                1
              ],
              "label": "lingual"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 36",
          "theory": "<p>Bij ejectives, zoals [pʼ], stuurt de larynx de lucht. Bij clicks, zoals [ʘ], doet de tong dat. Klikklanken komen voor in het Xhosa en zijn ingressief.</p>"
        },
        {
          "code": "KLC1D27V18",
          "num": 47,
          "title": "Spraakorganen – de tong",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk deel van de tong wijst E?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "tongbeen"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "tongbeen",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": "images/KLC1D27b.webp",
          "alt": "Doorsnede van de tong, labels vervangen door letters A tot en met E",
          "theory": "<p>Het botje onder de tongwortel waar de tong aan vastzit. Het is zelf geen articulator.</p>"
        },
        {
          "code": "KLC1D27V21",
          "num": 48,
          "title": "Spraakorganen – ander woord",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Geef een ander woord voor hard gehemelte.</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "palatum"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "palatum",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": null,
          "alt": "",
          "theory": "<p>Van palatum komt palataal, de naam van de plaats van articulatie bij het harde gehemelte.</p>"
        },
        {
          "code": "KLC1D43V4",
          "num": 49,
          "title": "Stem – stemhebbend of stemloos",
          "cat": "Stem",
          "type": "drag",
          "question": "Sleep elke klank naar stemhebbend of stemloos.",
          "size": {
            "width": 600,
            "height": 450
          },
          "bg": "images/KLC1D43V4.webp",
          "els": [
            {
              "text": "<p>[p]</p>",
              "x": 6.0,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**p**iano"
            },
            {
              "text": "<p>[z]</p>",
              "x": 17.5,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**z**ee"
            },
            {
              "text": "<p>[d]</p>",
              "x": 29.0,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**d**oek"
            },
            {
              "text": "<p>[k]</p>",
              "x": 40.5,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**k**ool"
            },
            {
              "text": "<p>[b]</p>",
              "x": 52.0,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**b**oek"
            },
            {
              "text": "<p>[s]</p>",
              "x": 63.5,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**s**torm"
            },
            {
              "text": "<p>[t]</p>",
              "x": 75.0,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**t**ak"
            },
            {
              "text": "<p>[g]</p>",
              "x": 86.5,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**g**oal"
            }
          ],
          "zones": [
            {
              "x": 3.3333333333333335,
              "y": 15.555555555555555,
              "w": 16.25,
              "h": 11.25,
              "single": false,
              "correct": [
                1,
                2,
                4,
                7
              ],
              "label": "stemhebbend"
            },
            {
              "x": 53.333333333333336,
              "y": 15.555555555555555,
              "w": 16.25,
              "h": 11.25,
              "single": false,
              "correct": [
                0,
                3,
                5,
                6
              ],
              "label": "stemloos"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 43",
          "theory": "<p>De klanken vormen paren die alleen in stem verschillen: [p] en [b], [t] en [d], [k] en [g], [s] en [z].</p>"
        },
        {
          "code": "KLC1D27V6",
          "num": 50,
          "title": "Spraakorganen",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk spraakorgaan wijst F?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "keelholte",
                "pharynx",
                "farynx"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "keelholte (pharynx)",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": "images/KLC1D27a.webp",
          "alt": "Doorsnede van het hoofd met de spraakorganen, labels vervangen door letters A tot en met M",
          "theory": "<p>De ruimte achter de mondholte, boven het strottenhoofd. Klanken die hier gemaakt worden heten faryngaal. Hoort bij het supraglottale systeem.</p>"
        },
        {
          "code": "KLC1D27V25",
          "num": 51,
          "title": "Spraakorganen – ander woord",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Geef een ander woord voor strotklep.</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "epiglottis"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "epiglottis",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": null,
          "alt": "",
          "theory": "<p>Epi betekent op of boven: de epiglottis is het klepje boven de glottis.</p>"
        },
        {
          "code": "KLC1D43V2",
          "num": 52,
          "title": "Stem",
          "cat": "Stem",
          "type": "blanks",
          "question": "<p>Hoe heet een klank waarbij je je stembanden gebruikt?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "stemhebbend",
                "stemhebbende",
                "stemhebbende klank"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "stemhebbend",
          "ref": "Zie: week 1, college 1, dia 43",
          "image": null,
          "alt": "",
          "theory": "<p>Bij een stemhebbende klank trillen de stembanden, zoals bij [b], [d] en [g]. Je voelt dat met je vingers op je keel.</p>"
        },
        {
          "code": "KLC1D45V1",
          "num": 53,
          "title": "Stem",
          "cat": "Stem",
          "type": "blanks",
          "question": "<p>Hoe heten klanken die gemaakt worden door middel van vernauwing in de spraakbuis, die ervoor zorgt dat de lucht deels of geheel wordt onderbroken?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "consonanten",
                "medeklinkers",
                "consonant",
                "medeklinker"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "consonanten (medeklinkers)",
          "ref": "Zie: week 1, college 1, dia 45",
          "image": null,
          "alt": "",
          "theory": "<p>Het verschil met vocalen zit in de vernauwing: bij consonanten wordt de luchtstroom deels of helemaal onderbroken, bij vocalen niet.</p>"
        },
        {
          "code": "KLC1D43V1",
          "num": 54,
          "title": "Stem",
          "cat": "Stem",
          "type": "card",
          "front": "<p>Wat is stemhebbendheid?</p>",
          "back": "<p>Klanken kunnen gemaakt worden met (stemhebbend) of zonder (stemloos) trilling van de stembanden.</p>",
          "ref": "Zie: week 1, college 1, dia 43",
          "image": null,
          "alt": "",
          "theory": "<p>De vraag is steeds: gebruik je je stembanden bij het maken van de klank? Voorbeelden van paren: [s] en [z], [p] en [b].</p>"
        },
        {
          "code": "KLC1D44V1",
          "num": 55,
          "title": "Stem – aspiratie en stemkwaliteit",
          "cat": "Stem",
          "type": "card",
          "front": "<p>Wat is aspiratie?</p>",
          "back": "<p>De trilling van de stembanden kan vertraagd zijn: er ontsnapt eerst wat lucht voor de volgende klank begint. Bijvoorbeeld thee ~ tea: [teː] ~ [tʰiː].</p>",
          "ref": "Zie: week 1, college 1, dia 44",
          "image": null,
          "alt": "",
          "theory": "<p>Vergelijk Nederlands thee [teː] met Engels tea [tʰiː]. De kleine ʰ is het teken voor aspiratie. Net als stemhebbendheid is dit een glottaal kenmerk.</p>"
        },
        {
          "code": "KLC1D51V1",
          "num": 56,
          "title": "Plaats – passieve articulatoren",
          "cat": "Plaats",
          "type": "drag",
          "question": "Passieve articulatoren zijn de plekken in het spraakkanaal waar een actieve articulator (bijvoorbeeld de tong) naartoe beweegt. Sleep elke passieve articulator naar het juiste vak.",
          "size": {
            "width": 1000,
            "height": 658.3
          },
          "bg": "images/KLC1D51V1.webp",
          "els": [
            {
              "text": "<p>velar</p>",
              "x": 7.567,
              "y": 75.138,
              "w": 4.375,
              "h": 2.625
            },
            {
              "text": "<p>labio&shy;dental</p>",
              "x": 27.033,
              "y": 75.138,
              "w": 4.375,
              "h": 2.625
            },
            {
              "text": "<p>post&shy;alveolar</p>",
              "x": 46.5,
              "y": 75.138,
              "w": 4.375,
              "h": 2.625
            },
            {
              "text": "<p>bilabial</p>",
              "x": 65.967,
              "y": 75.138,
              "w": 4.375,
              "h": 2.625
            },
            {
              "text": "<p>glottal</p>",
              "x": 85.433,
              "y": 75.138,
              "w": 4.375,
              "h": 2.625
            },
            {
              "text": "<p>alveolar</p>",
              "x": 7.567,
              "y": 87.594,
              "w": 4.375,
              "h": 2.625
            },
            {
              "text": "<p>uvular</p>",
              "x": 27.033,
              "y": 87.594,
              "w": 4.375,
              "h": 2.625
            },
            {
              "text": "<p>palatal</p>",
              "x": 46.5,
              "y": 87.594,
              "w": 4.375,
              "h": 2.625
            },
            {
              "text": "<p>pharyn&shy;geal</p>",
              "x": 65.967,
              "y": 87.594,
              "w": 4.375,
              "h": 2.625
            },
            {
              "text": "<p>dental</p>",
              "x": 85.433,
              "y": 87.594,
              "w": 4.375,
              "h": 2.625
            }
          ],
          "zones": [
            {
              "x": 56.0,
              "y": 1.006,
              "w": 5.417,
              "h": 2.792,
              "single": true,
              "correct": [
                2
              ],
              "label": "postalveolar"
            },
            {
              "x": 44.867,
              "y": 3.437,
              "w": 5.458,
              "h": 2.792,
              "single": true,
              "correct": [
                7
              ],
              "label": "palatal"
            },
            {
              "x": 65.2,
              "y": 6.475,
              "w": 4.458,
              "h": 2.792,
              "single": true,
              "correct": [
                5
              ],
              "label": "alveolar"
            },
            {
              "x": 32.867,
              "y": 8.602,
              "w": 5.417,
              "h": 2.792,
              "single": true,
              "correct": [
                0
              ],
              "label": "velar"
            },
            {
              "x": 67.067,
              "y": 14.273,
              "w": 4.458,
              "h": 2.833,
              "single": true,
              "correct": [
                9
              ],
              "label": "dental"
            },
            {
              "x": 28.333,
              "y": 18.425,
              "w": 5.417,
              "h": 2.792,
              "single": true,
              "correct": [
                6
              ],
              "label": "uvular"
            },
            {
              "x": 69.0,
              "y": 23.286,
              "w": 4.458,
              "h": 2.792,
              "single": true,
              "correct": [
                3
              ],
              "label": "bilabial"
            },
            {
              "x": 28.333,
              "y": 31.084,
              "w": 5.417,
              "h": 2.833,
              "single": true,
              "correct": [
                8
              ],
              "label": "pharyngeal"
            },
            {
              "x": 66.6,
              "y": 32.198,
              "w": 5.083,
              "h": 2.833,
              "single": true,
              "correct": [
                1
              ],
              "label": "labiodental"
            },
            {
              "x": 25.933,
              "y": 44.755,
              "w": 5.375,
              "h": 2.833,
              "single": true,
              "correct": [
                4
              ],
              "label": "glottal"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 51",
          "theory": "<p>De passieve articulator is de plek waar de actieve articulator naartoe beweegt (college 2, dia 3). De plaatsen lopen van de lippen (bilabiaal) tot de stembanden (glottaal).</p>"
        },
        {
          "code": "KLC1D45V3",
          "num": 57,
          "title": "Stem – ander woord",
          "cat": "Stem",
          "type": "blanks",
          "question": "<p>Geef een ander woord voor medeklinkers.</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "consonanten",
                "consonant"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "consonanten",
          "ref": "Zie: week 1, college 1, dia 45",
          "image": null,
          "alt": "",
          "theory": "<p>Consonant is de vakterm voor medeklinker: een klank met een vernauwing in de spraakbuis.</p>"
        },
        {
          "code": "KLC1D27V7",
          "num": 58,
          "title": "Spraakorganen",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk spraakorgaan wijst G?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "tong"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "tong",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": "images/KLC1D27a.webp",
          "alt": "Doorsnede van het hoofd met de spraakorganen, labels vervangen door letters A tot en met M",
          "theory": "<p>De tong is de belangrijkste actieve articulator: het deel dat beweegt (college 2, dia 3). De delen van de tong hebben elk een eigen naam.</p>"
        },
        {
          "code": "KLC1D27V29",
          "num": 59,
          "title": "Spraakorganen – ander woord",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Geef een ander woord voor slokdarm.</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "esophagus",
                "oesophagus"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "esophagus (ook: oesophagus)",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": null,
          "alt": "",
          "theory": "<p>De slokdarm ligt achter de luchtpijp en speelt geen rol bij het maken van spraakklanken.</p>"
        },
        {
          "code": "KLC1D43V3",
          "num": 60,
          "title": "Stem",
          "cat": "Stem",
          "type": "blanks",
          "question": "<p>Hoe heet een klank waarbij je je stembanden niet gebruikt?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "stemloos",
                "stemloze",
                "stemloze klank"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "stemloos",
          "ref": "Zie: week 1, college 1, dia 43",
          "image": null,
          "alt": "",
          "theory": "<p>Bij een stemloze klank trillen de stembanden niet, zoals bij [p], [t] en [k].</p>"
        },
        {
          "code": "KLC1D45V2",
          "num": 61,
          "title": "Stem",
          "cat": "Stem",
          "type": "blanks",
          "question": "<p>Hoe heten klanken waarbij er (bijna) geen vernauwing in de spraakbuis is, zodat de luchtstroom niet wordt onderbroken en gelijkmatig blijft?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "vokalen",
                "klinkers",
                "vocalen",
                "vokaal",
                "klinker",
                "vocaal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "vokalen (klinkers)",
          "ref": "Zie: week 1, college 1, dia 45",
          "image": null,
          "alt": "",
          "theory": "<p>Het verschil met consonanten zit in de vernauwing: bij vocalen stroomt de lucht vrij door, bij consonanten wordt hij deels of helemaal onderbroken.</p>"
        },
        {
          "code": "KLC1D44V2",
          "num": 62,
          "title": "Stem – aspiratie en stemkwaliteit",
          "cat": "Stem",
          "type": "card",
          "front": "<p>Wat is stemkwaliteit?</p>",
          "back": "<p>Het gebruik van de stembanden kan een stem <em>breathy</em> of <em>krakend</em> laten klinken.</p>",
          "ref": "Zie: week 1, college 1, dia 44",
          "image": null,
          "alt": "",
          "theory": "<p>In IPA schrijf je dat met een teken onder de klinker: [e̤] is breathy en [ḛ] is krakend. Ook dit is een glottaal kenmerk.</p>"
        },
        {
          "code": "KLC1D45V4",
          "num": 63,
          "title": "Stem – ander woord",
          "cat": "Stem",
          "type": "blanks",
          "question": "<p>Geef een ander woord voor klinkers.</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "vocalen",
                "vokalen",
                "vocaal",
                "vokaal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "vocalen (ook: vokalen)",
          "ref": "Zie: week 1, college 1, dia 45",
          "image": null,
          "alt": "",
          "theory": "<p>Vocaal is de vakterm voor klinker: een klank waarbij de luchtstroom niet wordt onderbroken.</p>"
        },
        {
          "code": "KLC1D43V5",
          "num": 64,
          "title": "Stem",
          "cat": "Stem",
          "type": "blanks",
          "question": "<p>Bij welk systeem van het spraakproductieapparaat hoort stemhebbendheid: het subglottale, glottale of supraglottale systeem?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "glottaal",
                "glottale",
                "glottale systeem",
                "glottaal systeem",
                "het glottale systeem"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "het glottale systeem",
          "ref": "Zie: week 1, college 1, dia 42–43",
          "image": null,
          "alt": "",
          "theory": "<p>Stemhebbendheid gaat over de stembanden, en die zitten in het glottale systeem. Dia 43 noemt het daarom een glottaal kenmerk.</p>"
        },
        {
          "code": "KLC1D48V1",
          "num": 65,
          "title": "Classificatie – drie kenmerken",
          "cat": "Classificatie",
          "type": "card",
          "front": "<p>Welke drie kenmerken gebruik je bij de articulatorische classificatie van consonanten?</p>",
          "back": "<p>Plaats van articulatie, stemhebbendheid en wijze van articulatie</p>",
          "ref": "Zie: week 1, college 1, dia 48",
          "image": null,
          "alt": "",
          "theory": "<p>Plaats: waar is de constrictie? Stemhebbendheid: trillen de stembanden? Wijze: hoe sterk is de constrictie? Zo is [p] een stemloze bilabiale plosief.</p>"
        },
        {
          "code": "KLC1D51V2",
          "num": 66,
          "title": "Plaats – passieve articulatoren",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Naar welke plaats van articulatie (kolommen in de IPA-tabel) wijst A?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "postalveolar",
                "postalveolair",
                "postalveolaar"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "postalveolar (postalveolair)",
          "ref": "Zie: week 1, college 1, dia 51",
          "image": "images/KLC1D51.webp",
          "alt": "Doorsnede van het hoofd met de passieve articulatoren, labels vervangen door letters A tot en met J",
          "theory": "<p>Net achter de tandkassen, vóór het harde gehemelte.</p>"
        },
        {
          "code": "KLC1D47V4",
          "num": 67,
          "title": "Plaats – definities",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Benoem de plaats: de onderlip tegen de bovenlip?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "bilabial",
                "bilabiaal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "bilabial (bilabiaal)",
          "ref": "Zie: week 1, college 1, dia 47 en 51",
          "image": null,
          "alt": "",
          "theory": "<p>Bi betekent twee, labiaal betekent van de lippen. Nederlandse bilabialen zijn [p], [b] en [m].</p>"
        },
        {
          "code": "KLC1D47V29",
          "num": 68,
          "title": "Plaats – IPA-tabel",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze kolom?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "palatal",
                "palataal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Palatal (palataal)",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V29.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>Het harde gehemelte. Hier staan [c], [ɟ], [ɲ] en [j].</p>"
        },
        {
          "code": "KLC1D27V8",
          "num": 69,
          "title": "Spraakorganen",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk spraakorgaan wijst H?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "strotklep",
                "epiglottis"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "strotklep (epiglottis)",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": "images/KLC1D27a.webp",
          "alt": "Doorsnede van het hoofd met de spraakorganen, labels vervangen door letters A tot en met M",
          "theory": "<p>Het klepje boven het strottenhoofd. Bij het slikken sluit het de luchtpijp af.</p>"
        },
        {
          "code": "KLC1D27V24",
          "num": 70,
          "title": "Spraakorganen – ander woord",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Geef een ander woord voor keelholte.</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "pharynx",
                "farynx"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "pharynx (ook: farynx)",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": null,
          "alt": "",
          "theory": "<p>Van farynx komt faryngaal, de naam van de plaats van articulatie in de keelholte.</p>"
        },
        {
          "code": "KLC1D49V1",
          "num": 71,
          "title": "Plaats – definitie",
          "cat": "Plaats",
          "type": "card",
          "front": "<p>Wat is plaats van articulatie?</p>",
          "back": "<p>De plaats in het spraakkanaal waar de vernauwing plaatsvindt die turbulentie in de luchtstroom veroorzaakt; soms wordt ook het deel van de tong (actieve articulator) dat tegen de passieve articulator beweegt aangeduid.</p>",
          "ref": "Zie: week 1, college 1, dia 49",
          "image": null,
          "alt": "",
          "theory": "<p>Waar wordt de constrictie gemaakt? (dia 50).</p><p>Het is een van de drie kenmerken van consonanten, naast stemhebbendheid en wijze van articulatie.</p>"
        },
        {
          "code": "KLC1D51V3",
          "num": 72,
          "title": "Plaats – passieve articulatoren",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Naar welke plaats van articulatie (kolommen in de IPA-tabel) wijst B?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "palatal",
                "palataal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "palatal (palataal)",
          "ref": "Zie: week 1, college 1, dia 51",
          "image": "images/KLC1D51.webp",
          "alt": "Doorsnede van het hoofd met de passieve articulatoren, labels vervangen door letters A tot en met J",
          "theory": "<p>Bij het harde gehemelte (palatum), tussen postalveolair en velair.</p>"
        },
        {
          "code": "KLC1D47V11",
          "num": 73,
          "title": "Plaats – definities",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Benoem de plaats: de tongrug tegen het zachte gehemelte?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "velar",
                "velair",
                "velaar"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "velar (velair)",
          "ref": "Zie: week 1, college 1, dia 47 en 51",
          "image": null,
          "alt": "",
          "theory": "<p>Genoemd naar het velum. Nederlandse velairen zijn [k], [x], [ɣ] en [ŋ].</p>"
        },
        {
          "code": "KLC1D47V25",
          "num": 74,
          "title": "Plaats – IPA-tabel",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze kolom?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "dental",
                "dentaal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Dental (dentaal)",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V25.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>Tanden. Dentaal, alveolair en postalveolair liggen vlak bij elkaar en delen in de tabel vaak een vak.</p>"
        },
        {
          "code": "KLC1D27V9",
          "num": 75,
          "title": "Spraakorganen",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk spraakorgaan wijst I?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "lippen"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "lippen",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": "images/KLC1D27a.webp",
          "alt": "Doorsnede van het hoofd met de spraakorganen, labels vervangen door letters A tot en met M",
          "theory": "<p>Met de lippen maak je bilabiale klanken (twee lippen), zoals [p], [b] en [m]. De onderlip is de actieve articulator (college 2, dia 3). De lippen zijn het voorste eind van het spraakkanaal.</p>"
        },
        {
          "code": "KLC1D27V27",
          "num": 76,
          "title": "Spraakorganen – ander woord",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Geef een ander woord voor stemspleet.</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "glottis"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "glottis",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": null,
          "alt": "",
          "theory": "<p>Van glottis komen glottaal, subglottaal en supraglottaal. De glottis is de opening tussen de stembanden (dia 29).</p>"
        },
        {
          "code": "KLC1D51V4",
          "num": 77,
          "title": "Plaats – passieve articulatoren",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Naar welke plaats van articulatie (kolommen in de IPA-tabel) wijst C?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "alveolar",
                "alveolair",
                "alveolaar"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "alveolar (alveolair)",
          "ref": "Zie: week 1, college 1, dia 51",
          "image": "images/KLC1D51.webp",
          "alt": "Doorsnede van het hoofd met de passieve articulatoren, labels vervangen door letters A tot en met J",
          "theory": "<p>Bij de tandkassen (alveolen), de rand vlak achter de boventanden.</p>"
        },
        {
          "code": "KLC1D47V7",
          "num": 78,
          "title": "Plaats – definities",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Benoem de plaats: de tongpunt of het tongblad tegen de tandkassen?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "alveolar",
                "alveolair",
                "alveolaar"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "alveolar (alveolair)",
          "ref": "Zie: week 1, college 1, dia 47 en 51",
          "image": null,
          "alt": "",
          "theory": "<p>Genoemd naar de alveolen, de rand achter de boventanden. Nederlandse alveolairen zijn onder andere [t], [d], [n], [s], [z] en [l].</p>"
        },
        {
          "code": "KLC1D47V32",
          "num": 79,
          "title": "Plaats – IPA-tabel",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze kolom?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "pharyngeal",
                "faryngaal",
                "pharyngaal",
                "faryngeaal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Pharyngeal (faryngaal)",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V32.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>De keelholte. Deze kolom is leeg in de Nederlandse klankentabel.</p>"
        },
        {
          "code": "KLC1D27V10",
          "num": 80,
          "title": "Spraakorganen",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk spraakorgaan wijst J?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "strottenhoofd",
                "larynx"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "strottenhoofd (larynx)",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": "images/KLC1D27a.webp",
          "alt": "Doorsnede van het hoofd met de spraakorganen, labels vervangen door letters A tot en met M",
          "theory": "<p>Hierin zitten de stembanden (stemplooien). Het strottenhoofd hoort bij het glottale systeem, de geluidsbron van spraak (dia 29).</p><p>Op het plaatje:</p><ul><li><b>Grote cirkel:</b> het strottenhoofd.</li><li><b>Ovaal:</b> de stemplooien, van boven gezien.</li><li><b>Opening in het ovaal:</b> de glottis.</li><li><b>Zwarte stukjes ernaast:</b> kraakbeen van het strottenhoofd (voorin schildkraakbeen, achterin bekerkraakbeentjes). Niet benoemd op de dia; zie college 5, dia 9–10.</li></ul>"
        },
        {
          "code": "KLC1D28V11",
          "num": 81,
          "title": "Spraakorganen – ander woord",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Geef een ander woord voor stembanden.</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "stemplooien",
                "stemplooi"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "stemplooien",
          "ref": "Zie: week 1, college 1, dia 28 en 29",
          "image": null,
          "alt": "",
          "theory": "<p>Dia 28 noemt ze stemplooien, dia 29 stembanden: het is hetzelfde. Als ze trillen is een klank stemhebbend.</p>"
        },
        {
          "code": "KLC1D51V5",
          "num": 82,
          "title": "Plaats – passieve articulatoren",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Naar welke plaats van articulatie (kolommen in de IPA-tabel) wijst D?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "velar",
                "velair",
                "velaar"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "velar (velair)",
          "ref": "Zie: week 1, college 1, dia 51",
          "image": "images/KLC1D51.webp",
          "alt": "Doorsnede van het hoofd met de passieve articulatoren, labels vervangen door letters A tot en met J",
          "theory": "<p>Bij het zachte gehemelte (velum), achter het harde gehemelte.</p>"
        },
        {
          "code": "KLC1D47V14",
          "num": 83,
          "title": "Plaats – definities",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Benoem de plaats: de stembanden dicht bij elkaar?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "glottal",
                "glottaal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "glottal (glottaal)",
          "ref": "Zie: week 1, college 1, dia 47 en 51",
          "image": null,
          "alt": "",
          "theory": "<p>Genoemd naar de glottis, de opening tussen de stembanden. Nederlandse glottalen zijn [ʔ] en [h].</p>"
        },
        {
          "code": "KLC1D47V23",
          "num": 84,
          "title": "Plaats – IPA-tabel",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze kolom?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "bilabial",
                "bilabiaal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Bilabial (bilabiaal)",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V23.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>De onderlip tegen de bovenlip: helemaal voor in de mond. Hier staan [p], [b] en [m]. Daarna komt labiodentaal.</p>"
        },
        {
          "code": "KLC1D47V2",
          "num": 85,
          "title": "Wijze – IPA-tabel",
          "cat": "Wijze",
          "type": "drag",
          "question": "Sleep elke wijze van articulatie naar de juiste rij.",
          "size": {
            "width": 1100,
            "height": 760
          },
          "bg": "images/KLC1D47V2.webp",
          "els": [
            {
              "text": "<p>Fricative</p>",
              "x": 11.455,
              "y": 70.614,
              "w": 7.75,
              "h": 2.625
            },
            {
              "text": "<p>Lateral approximant</p>",
              "x": 33.273,
              "y": 70.614,
              "w": 7.75,
              "h": 2.625
            },
            {
              "text": "<p>Nasal</p>",
              "x": 55.091,
              "y": 70.614,
              "w": 7.75,
              "h": 2.625
            },
            {
              "text": "<p>Tap or Flap</p>",
              "x": 76.909,
              "y": 70.614,
              "w": 7.75,
              "h": 2.625
            },
            {
              "text": "<p>Approximant</p>",
              "x": 11.455,
              "y": 84.649,
              "w": 7.75,
              "h": 2.625
            },
            {
              "text": "<p>Plosive</p>",
              "x": 33.273,
              "y": 84.649,
              "w": 7.75,
              "h": 2.625
            },
            {
              "text": "<p>Lateral fricative</p>",
              "x": 55.091,
              "y": 84.649,
              "w": 7.75,
              "h": 2.625
            },
            {
              "text": "<p>Trill</p>",
              "x": 76.909,
              "y": 84.649,
              "w": 7.75,
              "h": 2.625
            }
          ],
          "zones": [
            {
              "x": 1.091,
              "y": 8.947,
              "w": 7.875,
              "h": 2.75,
              "single": true,
              "correct": [
                5
              ],
              "label": "Plosive"
            },
            {
              "x": 1.091,
              "y": 15.263,
              "w": 7.875,
              "h": 2.75,
              "single": true,
              "correct": [
                2
              ],
              "label": "Nasal"
            },
            {
              "x": 1.091,
              "y": 21.579,
              "w": 7.875,
              "h": 2.75,
              "single": true,
              "correct": [
                7
              ],
              "label": "Trill"
            },
            {
              "x": 1.091,
              "y": 27.895,
              "w": 7.875,
              "h": 2.75,
              "single": true,
              "correct": [
                3
              ],
              "label": "Tap or Flap"
            },
            {
              "x": 1.091,
              "y": 34.211,
              "w": 7.875,
              "h": 2.75,
              "single": true,
              "correct": [
                0
              ],
              "label": "Fricative"
            },
            {
              "x": 1.091,
              "y": 40.526,
              "w": 7.875,
              "h": 2.75,
              "single": true,
              "correct": [
                6
              ],
              "label": "Lateral fricative"
            },
            {
              "x": 1.091,
              "y": 46.842,
              "w": 7.875,
              "h": 2.75,
              "single": true,
              "correct": [
                4
              ],
              "label": "Approximant"
            },
            {
              "x": 1.091,
              "y": 53.158,
              "w": 7.875,
              "h": 2.75,
              "single": true,
              "correct": [
                1
              ],
              "label": "Lateral approximant"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>De rijen van de IPA-tabel zijn de wijzen van articulatie. Elke combinatie van plaats (kolom) en wijze (rij) heeft een eigen symbool.</p>"
        },
        {
          "code": "KLC1D27V11",
          "num": 86,
          "title": "Spraakorganen",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk spraakorgaan wijst K?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "stemspleet",
                "glottis"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "stemspleet (glottis)",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": "images/KLC1D27a.webp",
          "alt": "Doorsnede van het hoofd met de spraakorganen, labels vervangen door letters A tot en met M",
          "theory": "<p>De glottis is de opening tussen de stembanden (dia 29). De drie systemen zijn ernaar genoemd: sub-, supra- en glottaal. Samen met het strottenhoofd en de stembanden vormt de glottis het glottale systeem.</p><p>Op het plaatje:</p><ul><li><b>Ovaal:</b> de stemplooien, van boven gezien.</li><li><b>Opening in het ovaal:</b> de glottis.</li><li><b>Zwarte stukjes ernaast:</b> kraakbeen van het strottenhoofd (voorin schildkraakbeen, achterin bekerkraakbeentjes). Niet benoemd op de dia; zie college 5, dia 9–10.</li></ul>"
        },
        {
          "code": "KLC1D51V6",
          "num": 87,
          "title": "Plaats – passieve articulatoren",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Naar welke plaats van articulatie (kolommen in de IPA-tabel) wijst E?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "dental",
                "dentaal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "dental (dentaal)",
          "ref": "Zie: week 1, college 1, dia 51",
          "image": "images/KLC1D51.webp",
          "alt": "Doorsnede van het hoofd met de passieve articulatoren, labels vervangen door letters A tot en met J",
          "theory": "<p>Bij de boventanden.</p>"
        },
        {
          "code": "KLC1D64V2",
          "num": 88,
          "title": "Wijze – klanken indelen",
          "cat": "Wijze",
          "type": "drag",
          "question": "Sleep elke klank naar de juiste wijze van articulatie.",
          "size": {
            "width": 600,
            "height": 450
          },
          "bg": "images/KLC1D64V2.webp",
          "els": [
            {
              "text": "<p>[p]</p>",
              "x": 12.0,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**p**iano"
            },
            {
              "text": "<p>[v]</p>",
              "x": 28.667,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**v**ier"
            },
            {
              "text": "<p>[ŋ]</p>",
              "x": 45.333,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "ba**ng**"
            },
            {
              "text": "<p>[d]</p>",
              "x": 62.0,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**d**oek"
            },
            {
              "text": "<p>[s]</p>",
              "x": 78.667,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**s**torm"
            }
          ],
          "zones": [
            {
              "x": 1.667,
              "y": 15.556,
              "w": 11.25,
              "h": 11.25,
              "single": false,
              "correct": [
                0,
                3
              ],
              "label": "Plosieven"
            },
            {
              "x": 35.0,
              "y": 15.556,
              "w": 11.25,
              "h": 11.25,
              "single": false,
              "correct": [
                1,
                4
              ],
              "label": "Fricatieven"
            },
            {
              "x": 68.333,
              "y": 15.556,
              "w": 11.25,
              "h": 11.25,
              "single": false,
              "correct": [
                2
              ],
              "label": "Nasalen"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 56–62",
          "theory": "<p>Plosief: volledige afsluiting, dan een plofje. Fricatief: ruis door een turbulente luchtstroom. Nasaal: mond dicht, lucht via de neus.</p>"
        },
        {
          "code": "KLC1D47V9",
          "num": 89,
          "title": "Plaats – definities",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Benoem de plaats: de naar achteren omgekrulde tongpunt tegen het gebied achter de tandkassen?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "retroflex"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "retroflex",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": null,
          "alt": "",
          "theory": "<p>Retroflex = teruggebogen: de tongpunt krult naar achteren.</p><p>Staat alleen als kolom in de IPA-tabel (dia 47), niet op dia 51. Het standaard-Nederlands heeft geen retroflexe klanken.</p>"
        },
        {
          "code": "KLC1D47V27",
          "num": 90,
          "title": "Plaats – IPA-tabel",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze kolom?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "postalveolar",
                "postalveolair",
                "postalveolaar"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Postalveolar (postalveolair)",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V27.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>Tussen alveolair en retroflex. Hier staan [ʃ] en [ʒ]. Dentaal, alveolair en postalveolair liggen vlak bij elkaar en delen in de tabel vaak een vak.</p>"
        },
        {
          "code": "KLC1D27V12",
          "num": 91,
          "title": "Spraakorganen",
          "cat": "Spraakorganen",
          "type": "blanks",
          "question": "<p>Naar welk spraakorgaan wijst L?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "luchtpijp",
                "trachea"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "luchtpijp (trachea)",
          "ref": "Zie: week 1, college 1, dia 27",
          "image": "images/KLC1D27a.webp",
          "alt": "Doorsnede van het hoofd met de spraakorganen, labels vervangen door letters A tot en met M",
          "theory": "<p>De luchtpijp brengt de lucht van de longen naar het strottenhoofd. Hij hoort bij het subglottale systeem (dia 25).</p>"
        },
        {
          "code": "KLC1D64V3",
          "num": 92,
          "title": "Wijze – klanken indelen",
          "cat": "Wijze",
          "type": "drag",
          "question": "Sleep elke klank naar de juiste wijze van articulatie.",
          "size": {
            "width": 600,
            "height": 450
          },
          "bg": "images/KLC1D64V3.webp",
          "els": [
            {
              "text": "<p>[l]</p>",
              "x": 12.0,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**l**eren"
            },
            {
              "text": "<p>[r]</p>",
              "x": 28.667,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**r**amp (tongpunt-r)"
            },
            {
              "text": "<p>[j]</p>",
              "x": 45.333,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**j**aar"
            },
            {
              "text": "<p>[ʋ]</p>",
              "x": 62.0,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**w**aar"
            },
            {
              "text": "<p>[ʀ]</p>",
              "x": 78.667,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**r**amp (huig-r)"
            }
          ],
          "zones": [
            {
              "x": 1.667,
              "y": 15.556,
              "w": 11.25,
              "h": 11.25,
              "single": false,
              "correct": [
                0
              ],
              "label": "Lateralen"
            },
            {
              "x": 35.0,
              "y": 15.556,
              "w": 11.25,
              "h": 11.25,
              "single": false,
              "correct": [
                1,
                4
              ],
              "label": "Trilklanken"
            },
            {
              "x": 68.333,
              "y": 15.556,
              "w": 11.25,
              "h": 11.25,
              "single": false,
              "correct": [
                2,
                3
              ],
              "label": "Approximanten"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 56–62",
          "theory": "<ul><li><b>Lateraal:</b> lucht langs de zijkanten van de tong.</li><li><b>Trilklank:</b> serie korte afsluitingen. [r] = tongpunt-r (rollende r), [ʀ] = huig-r (keel-r).</li><li><b>Approximant:</b> nauwelijks vernauwing. [ʋ] = de w in <i><b>w</b>at</i> (onderlip vlak bij de boventanden).</li></ul>"
        },
        {
          "code": "KLC1D54V1",
          "num": 93,
          "title": "Wijze – definitie",
          "cat": "Wijze",
          "type": "card",
          "front": "<p>Wat is wijze van articulatie?</p>",
          "back": "<p>Definieert de mate van de vernauwing tussen de actieve en de passieve articulatoren.</p>",
          "ref": "Zie: week 1, college 1, dia 54",
          "image": null,
          "alt": "",
          "theory": "<p>Kort gezegd: hoe sterk is de (lucht)constrictie? (dia 55). Van helemaal dicht (plosief) tot bijna open (approximant).</p>"
        },
        {
          "code": "KLC1D47V15",
          "num": 94,
          "title": "Wijze – definities",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Hoe heet de wijze van articulatie waarbij de luchtstroom in de mondholte volledig wordt afgesloten en het ontsnappen van de lucht een kleine plofklank creëert?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "plosive",
                "plosief",
                "plosieven",
                "plofklank"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "plosive (plosief)",
          "ref": "Zie: week 1, college 1, dia 56",
          "image": null,
          "alt": "",
          "theory": "<p>Plosieven heten ook plofklanken (Engels: plosives). De Nederlandse plosieven op de dia zijn [p], [b], [t], [d], [k] en [g].</p>"
        },
        {
          "code": "KLC1D56V3",
          "num": 95,
          "title": "Wijze – plosieven en fricatieven",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Wat is een ander Nederlands woord voor plosieven?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "plofklanken",
                "plofklank"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "plofklanken",
          "ref": "Zie: week 1, college 1, dia 56",
          "image": null,
          "alt": "",
          "theory": "<p>De naam zegt wat je hoort: bij een plosief wordt de lucht helemaal tegengehouden en ontsnapt ze daarna met een plofje.</p>"
        },
        {
          "code": "KLC1D47V38",
          "num": 96,
          "title": "Wijze – IPA-tabel",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze rij?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "fricative",
                "fricatief",
                "fricatieven",
                "wrijfklank"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Fricative (fricatief)",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V38.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>Een turbulente luchtstroom geeft een ruisachtig geluid.</p>"
        },
        {
          "code": "KLC1D64V1",
          "num": 97,
          "title": "Wijze – overzicht",
          "cat": "Wijze",
          "type": "card",
          "front": "<p>Noem de zeven wijzen van articulatie.</p>",
          "back": "<p>Plosieven, fricatieven, nasalen, lateralen, trilklanken (ratelaars), taps, approximanten<br>Engels: plosive, fricative, nasal, lateral, trill, tap/flap, approximant</p>",
          "ref": "Zie: week 1, college 1, dia 64",
          "image": null,
          "alt": "",
          "theory": "<p>De wijze zegt hoe sterk de constrictie is. Plosieven sluiten de luchtstroom helemaal af; approximanten hebben nauwelijks constrictie.</p>"
        },
        {
          "code": "KLC1D51V7",
          "num": 98,
          "title": "Plaats – passieve articulatoren",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Naar welke plaats van articulatie (kolommen in de IPA-tabel) wijst F?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "uvular",
                "uvulair",
                "uvulaar"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "uvular (uvulair)",
          "ref": "Zie: week 1, college 1, dia 51",
          "image": "images/KLC1D51.webp",
          "alt": "Doorsnede van het hoofd met de passieve articulatoren, labels vervangen door letters A tot en met J",
          "theory": "<p>Bij de huig (uvula), het uiteinde van het zachte gehemelte.</p>"
        },
        {
          "code": "KLC1D47V5",
          "num": 99,
          "title": "Plaats – definities",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Benoem de plaats: de onderlip tegen de boventanden?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "labiodental",
                "labiodentaal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "labiodental (labiodentaal)",
          "ref": "Zie: week 1, college 1, dia 47 en 51",
          "image": null,
          "alt": "",
          "theory": "<p>Labio is lip, dentaal is tand. Nederlandse labiodentalen zijn [f], [v] en [ʋ].</p>"
        },
        {
          "code": "KLC1D47V30",
          "num": 100,
          "title": "Plaats – IPA-tabel",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze kolom?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "velar",
                "velair",
                "velaar"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Velar (velair)",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V30.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>Het zachte gehemelte. Hier staan [k], [g], [ŋ], [x] en [ɣ].</p>"
        },
        {
          "code": "KLC1D64V4",
          "num": 101,
          "title": "Wijze – klanken indelen",
          "cat": "Wijze",
          "type": "drag",
          "question": "Sleep elke klank naar de juiste wijze van articulatie.",
          "size": {
            "width": 600,
            "height": 450
          },
          "bg": "images/KLC1D64V4.webp",
          "els": [
            {
              "text": "<p>[k]</p>",
              "x": 15.333,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**k**ool"
            },
            {
              "text": "<p>[m]</p>",
              "x": 35.333,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**m**aat"
            },
            {
              "text": "<p>[ɹ]</p>",
              "x": 55.333,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "maa**r** (Gooise r)"
            },
            {
              "text": "<p>[b]</p>",
              "x": 75.333,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**b**oek"
            }
          ],
          "zones": [
            {
              "x": 1.667,
              "y": 15.556,
              "w": 11.25,
              "h": 11.25,
              "single": false,
              "correct": [
                0,
                3
              ],
              "label": "Plosieven"
            },
            {
              "x": 35.0,
              "y": 15.556,
              "w": 11.25,
              "h": 11.25,
              "single": false,
              "correct": [
                1
              ],
              "label": "Nasalen"
            },
            {
              "x": 68.333,
              "y": 15.556,
              "w": 11.25,
              "h": 11.25,
              "single": false,
              "correct": [
                2
              ],
              "label": "Approximanten"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 56–62",
          "theory": "<p>[ɹ] is de Gooische r: een approximant, geen trilklank. Plosief: volledige afsluiting. Nasaal: lucht via de neus.</p>"
        },
        {
          "code": "KLC1D47V19",
          "num": 102,
          "title": "Wijze – definities",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Hoe heet de wijze van articulatie waarbij een turbulente luchtstroom een ruisachtig geluid geeft?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "fricative",
                "fricatief",
                "fricatieven",
                "wrijfklank"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "fricative (fricatief)",
          "ref": "Zie: week 1, college 1, dia 56",
          "image": null,
          "alt": "",
          "theory": "<p>Fricatieven heten ook wrijfklanken. De vernauwing is nauw, maar niet helemaal dicht. Voorbeelden op de dia: [f], [v], [s], [z] en [χ].</p>"
        },
        {
          "code": "KLC1D58V1",
          "num": 103,
          "title": "Wijze – nasalen",
          "cat": "Wijze",
          "type": "card",
          "front": "<p>Zijn nasalen in het Nederlands stemhebbend of stemloos?</p>",
          "back": "<p>In het Nederlands altijd stemhebbend.</p>",
          "ref": "Zie: week 1, college 1, dia 58",
          "image": null,
          "alt": "",
          "theory": "<p>Stemloze nasalen zijn zeldzaam, maar komen bijvoorbeeld voor in het Faeröers (<em>einki</em>).</p>"
        },
        {
          "code": "KLC1D47V35",
          "num": 104,
          "title": "Wijze – IPA-tabel",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze rij?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "nasal",
                "nasaal",
                "nasalen"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Nasal (nasaal)",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V35.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>De mondholte is volledig afgesloten en de lucht ontsnapt via de neusholte. Hier staan [m], [ɱ], [n], [ɲ] en [ŋ].</p>"
        },
        {
          "code": "KLC1D51V8",
          "num": 105,
          "title": "Plaats – passieve articulatoren",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Naar welke plaats van articulatie (kolommen in de IPA-tabel) wijst G?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "bilabial",
                "bilabiaal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "bilabial (bilabiaal)",
          "ref": "Zie: week 1, college 1, dia 51",
          "image": "images/KLC1D51.webp",
          "alt": "Doorsnede van het hoofd met de passieve articulatoren, labels vervangen door letters A tot en met J",
          "theory": "<p>Bij de lippen: de onderlip beweegt naar de bovenlip.</p>"
        },
        {
          "code": "KLC1D47V12",
          "num": 106,
          "title": "Plaats – definities",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Benoem de plaats: de achterkant van de tong tegen de huig?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "uvular",
                "uvulair",
                "uvulaar"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "uvular (uvulair)",
          "ref": "Zie: week 1, college 1, dia 47 en 51",
          "image": null,
          "alt": "",
          "theory": "<p>Genoemd naar de uvula, de huig. De huig-r [ʀ] is uvulair, net als [χ] in <i><b>g</b>ans</i>.</p>"
        },
        {
          "code": "KLC1D47V33",
          "num": 107,
          "title": "Plaats – IPA-tabel",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze kolom?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "glottal",
                "glottaal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Glottal (glottaal)",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V33.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>Helemaal achterin, genoemd naar de glottis, de opening tussen de stembanden. Hier staan [ʔ] en [h].</p>"
        },
        {
          "code": "KLC1D64V5",
          "num": 108,
          "title": "Wijze – klanken indelen",
          "cat": "Wijze",
          "type": "drag",
          "question": "Sleep elke klank naar de juiste wijze van articulatie.",
          "size": {
            "width": 600,
            "height": 450
          },
          "bg": "images/KLC1D64V5.webp",
          "els": [
            {
              "text": "<p>[r]</p>",
              "x": 20.333,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**r**amp (tongpunt-r)"
            },
            {
              "text": "<p>[ɾ]</p>",
              "x": 45.333,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "bu**r**eau (tongpunt-r, één tikje)"
            },
            {
              "text": "<p>[l]</p>",
              "x": 70.333,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**l**eren"
            }
          ],
          "zones": [
            {
              "x": 1.667,
              "y": 15.556,
              "w": 11.25,
              "h": 11.25,
              "single": false,
              "correct": [
                0
              ],
              "label": "Trilklanken"
            },
            {
              "x": 35.0,
              "y": 15.556,
              "w": 11.25,
              "h": 11.25,
              "single": false,
              "correct": [
                1
              ],
              "label": "Taps"
            },
            {
              "x": 68.333,
              "y": 15.556,
              "w": 11.25,
              "h": 11.25,
              "single": false,
              "correct": [
                2
              ],
              "label": "Lateralen"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 56–62",
          "theory": "<ul><li><b>[r]</b> trilklank: rollende tongpunt-r, zoals in <i><b>r</b>ood</i>.</li><li><b>[ɾ]</b> tap: één tikje van de tongpunt, zoals de r in <i>bu<b>r</b>eau</i>.</li><li><b>[l]</b> lateraal: lucht langs de zijkanten van de tong.</li></ul>"
        },
        {
          "code": "KLC1D47V16",
          "num": 109,
          "title": "Wijze – definities",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Hoe heet de wijze van articulatie waarbij de mondholte volledig is afgesloten en de lucht via de neusholte ontsnapt?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "nasal",
                "nasaal",
                "nasalen"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "nasal (nasaal)",
          "ref": "Zie: week 1, college 1, dia 58",
          "image": null,
          "alt": "",
          "theory": "<p>De nasalen op de dia zijn [m], [n] en [ŋ]. In het Nederlands zijn nasalen altijd stemhebbend.</p>"
        },
        {
          "code": "KLC1D60V1",
          "num": 110,
          "title": "Wijze – trilklanken",
          "cat": "Wijze",
          "type": "card",
          "front": "<p>Welke twee r-klanken zijn trilklanken?</p>",
          "back": "<p>[r] = tongpunt-r en [ʀ] = huig-r.</p>",
          "ref": "Zie: week 1, college 1, dia 60",
          "image": null,
          "alt": "",
          "theory": "<p>Bij een trilklank trilt de actieve articulator: de tongpunt of de huig.</p>"
        },
        {
          "code": "KLC1D47V3",
          "num": 111,
          "title": "Classificatie – Nederlandse klanken",
          "cat": "Classificatie",
          "type": "drag",
          "question": "De klanken van het Nederlands zijn uit de tabel gehaald. Sleep elke klank terug naar de juiste plek.",
          "size": {
            "width": 1100,
            "height": 760
          },
          "bg": "images/KLC1D47V3.webp",
          "els": [
            {
              "text": "<p>ʀ</p>",
              "x": 4.125,
              "y": 71.14,
              "w": 2.125,
              "h": 2.25,
              "example": "**r**amp (huig-r)"
            },
            {
              "text": "<p>m</p>",
              "x": 10.432,
              "y": 71.14,
              "w": 2.125,
              "h": 2.25,
              "example": "**m**aat"
            },
            {
              "text": "<p>ɣ</p>",
              "x": 16.739,
              "y": 71.14,
              "w": 2.125,
              "h": 2.25,
              "example": "derti**g** duizend"
            },
            {
              "text": "<p>j</p>",
              "x": 23.045,
              "y": 71.14,
              "w": 2.125,
              "h": 2.25,
              "example": "**j**aar"
            },
            {
              "text": "<p>ʋ</p>",
              "x": 29.352,
              "y": 71.14,
              "w": 2.125,
              "h": 2.25,
              "example": "**w**aar"
            },
            {
              "text": "<p>l</p>",
              "x": 35.659,
              "y": 71.14,
              "w": 2.125,
              "h": 2.25,
              "example": "**l**eren"
            },
            {
              "text": "<p>h</p>",
              "x": 41.966,
              "y": 71.14,
              "w": 2.125,
              "h": 2.25,
              "example": "**h**ulp"
            },
            {
              "text": "<p>k</p>",
              "x": 48.273,
              "y": 71.14,
              "w": 2.125,
              "h": 2.25,
              "example": "**k**ool"
            },
            {
              "text": "<p>ɟ</p>",
              "x": 54.58,
              "y": 71.14,
              "w": 2.125,
              "h": 2.25,
              "example": "a**di**eu (d + j tussen klinkers)"
            },
            {
              "text": "<p>w</p>",
              "x": 60.886,
              "y": 71.14,
              "w": 2.125,
              "h": 2.25,
              "example": "bou**w**en"
            },
            {
              "text": "<p>x</p>",
              "x": 67.193,
              "y": 71.14,
              "w": 2.125,
              "h": 2.25,
              "example": "**g**oud"
            },
            {
              "text": "<p>g</p>",
              "x": 73.5,
              "y": 71.14,
              "w": 2.125,
              "h": 2.25,
              "example": "**g**oal"
            },
            {
              "text": "<p>z</p>",
              "x": 79.807,
              "y": 71.14,
              "w": 2.125,
              "h": 2.25,
              "example": "**z**ee"
            },
            {
              "text": "<p>c</p>",
              "x": 86.114,
              "y": 71.14,
              "w": 2.125,
              "h": 2.25,
              "example": "po**tj**e"
            },
            {
              "text": "<p>ʒ</p>",
              "x": 92.42,
              "y": 71.14,
              "w": 2.125,
              "h": 2.25,
              "example": "baga**g**e"
            },
            {
              "text": "<p>d</p>",
              "x": 4.125,
              "y": 84.912,
              "w": 2.125,
              "h": 2.25,
              "example": "**d**oek"
            },
            {
              "text": "<p>p</p>",
              "x": 10.432,
              "y": 84.912,
              "w": 2.125,
              "h": 2.25,
              "example": "**p**iano"
            },
            {
              "text": "<p>ɹ</p>",
              "x": 16.739,
              "y": 84.912,
              "w": 2.125,
              "h": 2.25,
              "example": "maa**r** (Gooise r)"
            },
            {
              "text": "<p>b</p>",
              "x": 23.045,
              "y": 84.912,
              "w": 2.125,
              "h": 2.25,
              "example": "**b**oek"
            },
            {
              "text": "<p>ʃ</p>",
              "x": 29.352,
              "y": 84.912,
              "w": 2.125,
              "h": 2.25,
              "example": "dou**ch**e"
            },
            {
              "text": "<p>ɲ</p>",
              "x": 35.659,
              "y": 84.912,
              "w": 2.125,
              "h": 2.25,
              "example": "ora**nj**e"
            },
            {
              "text": "<p>f</p>",
              "x": 41.966,
              "y": 84.912,
              "w": 2.125,
              "h": 2.25,
              "example": "**f**ier"
            },
            {
              "text": "<p>ʔ</p>",
              "x": 48.273,
              "y": 84.912,
              "w": 2.125,
              "h": 2.25,
              "example": "be**_**amen"
            },
            {
              "text": "<p>ɱ</p>",
              "x": 54.58,
              "y": 84.912,
              "w": 2.125,
              "h": 2.25,
              "example": "o**n**weer"
            },
            {
              "text": "<p>s</p>",
              "x": 60.886,
              "y": 84.912,
              "w": 2.125,
              "h": 2.25,
              "example": "**s**torm"
            },
            {
              "text": "<p>r</p>",
              "x": 67.193,
              "y": 84.912,
              "w": 2.125,
              "h": 2.25,
              "example": "**r**amp (tongpunt-r)"
            },
            {
              "text": "<p>v</p>",
              "x": 73.5,
              "y": 84.912,
              "w": 2.125,
              "h": 2.25,
              "example": "**v**ier"
            },
            {
              "text": "<p>ŋ</p>",
              "x": 79.807,
              "y": 84.912,
              "w": 2.125,
              "h": 2.25,
              "example": "ba**ng**"
            },
            {
              "text": "<p>t</p>",
              "x": 86.114,
              "y": 84.912,
              "w": 2.125,
              "h": 2.25,
              "example": "**t**ak"
            },
            {
              "text": "<p>n</p>",
              "x": 92.42,
              "y": 84.912,
              "w": 2.125,
              "h": 2.25,
              "example": "**n**u"
            }
          ],
          "zones": [
            {
              "x": 13.098,
              "y": 9.211,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                16
              ],
              "label": "p"
            },
            {
              "x": 16.538,
              "y": 9.211,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                18
              ],
              "label": "b"
            },
            {
              "x": 36.273,
              "y": 9.211,
              "w": 2.25,
              "h": 2.5,
              "single": true,
              "correct": [
                28
              ],
              "label": "t"
            },
            {
              "x": 40.636,
              "y": 9.211,
              "w": 2.25,
              "h": 2.5,
              "single": true,
              "correct": [
                15
              ],
              "label": "d"
            },
            {
              "x": 60.007,
              "y": 9.211,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                13
              ],
              "label": "c"
            },
            {
              "x": 63.447,
              "y": 9.211,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                8
              ],
              "label": "ɟ"
            },
            {
              "x": 67.825,
              "y": 9.211,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                7
              ],
              "label": "k"
            },
            {
              "x": 71.265,
              "y": 9.211,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                11
              ],
              "label": "g"
            },
            {
              "x": 91.28,
              "y": 9.211,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                22
              ],
              "label": "ʔ"
            },
            {
              "x": 16.538,
              "y": 15.526,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                1
              ],
              "label": "m"
            },
            {
              "x": 24.356,
              "y": 15.526,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                23
              ],
              "label": "ɱ"
            },
            {
              "x": 38.273,
              "y": 15.526,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                29
              ],
              "label": "n"
            },
            {
              "x": 63.447,
              "y": 15.526,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                20
              ],
              "label": "ɲ"
            },
            {
              "x": 71.265,
              "y": 15.526,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                27
              ],
              "label": "ŋ"
            },
            {
              "x": 38.273,
              "y": 21.842,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                25
              ],
              "label": "r"
            },
            {
              "x": 79.084,
              "y": 21.842,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                0
              ],
              "label": "ʀ"
            },
            {
              "x": 20.916,
              "y": 34.474,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                21
              ],
              "label": "f"
            },
            {
              "x": 24.356,
              "y": 34.474,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                26
              ],
              "label": "v"
            },
            {
              "x": 36.553,
              "y": 34.474,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                24
              ],
              "label": "s"
            },
            {
              "x": 39.993,
              "y": 34.474,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                12
              ],
              "label": "z"
            },
            {
              "x": 44.371,
              "y": 34.474,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                19
              ],
              "label": "ʃ"
            },
            {
              "x": 47.811,
              "y": 34.474,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                14
              ],
              "label": "ʒ"
            },
            {
              "x": 67.825,
              "y": 34.474,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                10
              ],
              "label": "x"
            },
            {
              "x": 71.265,
              "y": 34.474,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                2
              ],
              "label": "ɣ"
            },
            {
              "x": 91.28,
              "y": 34.474,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                6
              ],
              "label": "h"
            },
            {
              "x": 16.538,
              "y": 47.105,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                9
              ],
              "label": "w"
            },
            {
              "x": 24.356,
              "y": 47.105,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                4
              ],
              "label": "ʋ"
            },
            {
              "x": 38.273,
              "y": 47.105,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                17
              ],
              "label": "ɹ"
            },
            {
              "x": 63.447,
              "y": 47.105,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                3
              ],
              "label": "j"
            },
            {
              "x": 38.273,
              "y": 53.421,
              "w": 2.5,
              "h": 2.5,
              "single": true,
              "correct": [
                5
              ],
              "label": "l"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 47 en college 2, dia 46–47",
          "theory": "<p>Elke klank heeft één plek: de kolom is de plaats, de rij de wijze. Binnen een vak staat links de stemloze en rechts de stemhebbende klank.</p>"
        },
        {
          "code": "KLC1D47V40",
          "num": 112,
          "title": "Wijze – IPA-tabel",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze rij?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "approximant",
                "approximanten",
                "halfvocaal",
                "halfklinker"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Approximant (approximanten)",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V40.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>Geen tot nauwelijks constrictie; niet echt een vocaal, maar ook niet echt een consonant.</p>"
        },
        {
          "code": "KLC1D51V9",
          "num": 113,
          "title": "Plaats – passieve articulatoren",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Naar welke plaats van articulatie (kolommen in de IPA-tabel) wijst H?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "pharyngeal",
                "faryngaal",
                "pharyngaal",
                "faryngeaal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "pharyngeal (faryngaal)",
          "ref": "Zie: week 1, college 1, dia 51",
          "image": "images/KLC1D51.webp",
          "alt": "Doorsnede van het hoofd met de passieve articulatoren, labels vervangen door letters A tot en met J",
          "theory": "<p>In de keelholte (farynx), tussen de huig en het strottenhoofd.</p>"
        },
        {
          "code": "KLC1D47V8",
          "num": 114,
          "title": "Plaats – definities",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Benoem de plaats: het tongblad tegen het gebied net achter de tandkassen?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "postalveolar",
                "postalveolair",
                "postalveolaar"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "postalveolar (postalveolair)",
          "ref": "Zie: week 1, college 1, dia 47 en 51",
          "image": null,
          "alt": "",
          "theory": "<p>Post betekent achter: net achter de alveolen. In het Nederlands zijn dat [ʃ] en [ʒ], zoals in <i>baga<b>g</b>e</i>.</p>"
        },
        {
          "code": "KLC1D47V26",
          "num": 115,
          "title": "Plaats – IPA-tabel",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze kolom?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "alveolar",
                "alveolair",
                "alveolaar"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Alveolar (alveolair)",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V26.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>Genoemd naar de alveolen, de rand achter de boventanden. Hier staan onder andere [t], [d], [n], [s], [z] en [l]. Dentaal, alveolair en postalveolair liggen vlak bij elkaar en delen in de tabel vaak een vak.</p>"
        },
        {
          "code": "KLC1D64V6",
          "num": 116,
          "title": "Wijze – klanken indelen",
          "cat": "Wijze",
          "type": "drag",
          "question": "Sleep elke klank naar de juiste wijze van articulatie.",
          "size": {
            "width": 600,
            "height": 450
          },
          "bg": "images/KLC1D64V6.webp",
          "els": [
            {
              "text": "<p>[χ]</p>",
              "x": 12.0,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**g**ans (harde g)"
            },
            {
              "text": "<p>[g]</p>",
              "x": 28.667,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**g**oal"
            },
            {
              "text": "<p>[n]</p>",
              "x": 45.333,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**n**u"
            },
            {
              "text": "<p>[w]</p>",
              "x": 62.0,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "bou**w**en"
            },
            {
              "text": "<p>[z]</p>",
              "x": 78.667,
              "y": 72,
              "w": 3.5,
              "h": 2,
              "example": "**z**ee"
            }
          ],
          "zones": [
            {
              "x": 1.667,
              "y": 15.556,
              "w": 8.125,
              "h": 11.25,
              "single": false,
              "correct": [
                0,
                4
              ],
              "label": "Fricatieven"
            },
            {
              "x": 26.667,
              "y": 15.556,
              "w": 8.125,
              "h": 11.25,
              "single": false,
              "correct": [
                1
              ],
              "label": "Plosieven"
            },
            {
              "x": 51.667,
              "y": 15.556,
              "w": 8.125,
              "h": 11.25,
              "single": false,
              "correct": [
                2
              ],
              "label": "Nasalen"
            },
            {
              "x": 76.667,
              "y": 15.556,
              "w": 8.125,
              "h": 11.25,
              "single": false,
              "correct": [
                3
              ],
              "label": "Approximanten"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 56–62",
          "theory": "<p>[χ] is de eerste klank in <i><b>g</b>ans</i>: een fricatief. [g] is de stemhebbende tegenhanger van [k], zoals in <i><b>g</b>oal</i>: een plosief. [w] is een approximant.</p>"
        },
        {
          "code": "KLC1D47V21",
          "num": 117,
          "title": "Wijze – definities",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Hoe heet de wijze van articulatie waarbij er geen tot nauwelijks constrictie is: niet echt een vocaal, maar ook niet echt een consonant?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "approximant",
                "approximanten",
                "halfvocaal",
                "halfklinker"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "approximant (approximanten)",
          "ref": "Zie: week 1, college 1, dia 62",
          "image": null,
          "alt": "",
          "theory": "<p>Approximanten heten ook halfvocalen of halfklinkers. Voorbeelden: [j] in <i><b>j</b>an</i> en [ʋ] in <i><b>w</b>esp</i>. Vergelijk [i] met [j].</p>"
        },
        {
          "code": "KLC1D62V1",
          "num": 118,
          "title": "Wijze – approximanten",
          "cat": "Wijze",
          "type": "card",
          "front": "<p>Waarom zeggen we dat approximanten tussen wal en schip vallen?</p>",
          "back": "<p>Ze zijn niet echt vocalen, maar ook niet echt consonanten: er is geen tot nauwelijks constrictie (vergelijk [i] met [j]).</p>",
          "ref": "Zie: week 1, college 1, dia 62",
          "image": null,
          "alt": "",
          "theory": "<p>Vergelijk de klinker [i] met de approximant [j]: ze lijken sterk op elkaar. Daarom heten approximanten ook halfvocalen of halfklinkers.</p>"
        },
        {
          "code": "KLC1D47V34",
          "num": 119,
          "title": "Wijze – IPA-tabel",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze rij?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "plosive",
                "plosief",
                "plosieven",
                "plofklank"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Plosive (plosief)",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V34.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>De luchtstroom in de mondholte wordt volledig afgesloten en het ontsnappen van de lucht geeft een kleine plofklank.</p><p>In elk vak staat links de stemloze en rechts de stemhebbende klank.</p>"
        },
        {
          "code": "KLC1D51V10",
          "num": 120,
          "title": "Plaats – passieve articulatoren",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Naar welke plaats van articulatie (kolommen in de IPA-tabel) wijst I?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "labiodental",
                "labiodentaal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "labiodental (labiodentaal)",
          "ref": "Zie: week 1, college 1, dia 51",
          "image": "images/KLC1D51.webp",
          "alt": "Doorsnede van het hoofd met de passieve articulatoren, labels vervangen door letters A tot en met J",
          "theory": "<p>Bij de boventanden, waar de onderlip tegenaan komt.</p>"
        },
        {
          "code": "KLC1D47V13",
          "num": 121,
          "title": "Plaats – definities",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Benoem de plaats: de tong naar achteren en omlaag, de keelholte in?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "pharyngeal",
                "faryngaal",
                "pharyngaal",
                "faryngeaal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "pharyngeal (faryngaal)",
          "ref": "Zie: week 1, college 1, dia 47 en 51",
          "image": null,
          "alt": "",
          "theory": "<p>Genoemd naar de farynx, de keelholte. Deze kolom is leeg in de Nederlandse klankentabel.</p>"
        },
        {
          "code": "KLC1D47V24",
          "num": 122,
          "title": "Plaats – IPA-tabel",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze kolom?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "labiodental",
                "labiodentaal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Labiodental (labiodentaal)",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V24.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>De onderlip tegen de boventanden. Hier staan [f], [v], [ʋ] en [ɱ].</p>"
        },
        {
          "code": "KLC1D47V17",
          "num": 123,
          "title": "Wijze – definities",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Hoe heet de wijze van articulatie waarbij er een serie zeer korte afsluitingen is tussen twee articulatoren (een passieve en een actieve), waardoor de actieve articulator gaat trillen?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "trill",
                "trilklank",
                "ratelaar",
                "trills"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "trill (trilklank)",
          "ref": "Zie: week 1, college 1, dia 60",
          "image": null,
          "alt": "",
          "theory": "<p>Trilklanken heten ook ratelaars. Voorbeelden zijn de tongpunt-r [r] en de huig-r [ʀ].</p>"
        },
        {
          "code": "KLC1D56V2",
          "num": 124,
          "title": "Wijze – plosieven en fricatieven",
          "cat": "Wijze",
          "type": "card",
          "front": "<p>Welke klank is [χ]?</p>",
          "back": "<p>De eerste klank in <em><b>g</b>ans</em> (een fricatief)</p>",
          "ref": "Zie: week 1, college 1, dia 56",
          "image": null,
          "alt": "",
          "theory": "<p>[χ] is een fricatief: een turbulente luchtstroom geeft een ruisachtig geluid. Het is de harde g.</p>"
        },
        {
          "code": "KLC1D47V37",
          "num": 125,
          "title": "Wijze – IPA-tabel",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze rij?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "tap or flap",
                "tap",
                "flap",
                "taps",
                "flap or tap",
                "tap of flap",
                "flap of tap",
                "tap",
                "flap",
                "flap",
                "tap",
                "flaps"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Tap or Flap",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V37.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>Een enkele, zeer korte afsluiting tussen twee articulatoren, zonder dat er spanning wordt opgebouwd.</p>"
        },
        {
          "code": "KLC1D51V11",
          "num": 126,
          "title": "Plaats – passieve articulatoren",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Naar welke plaats van articulatie (kolommen in de IPA-tabel) wijst J?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "glottal",
                "glottaal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "glottal (glottaal)",
          "ref": "Zie: week 1, college 1, dia 51",
          "image": "images/KLC1D51.webp",
          "alt": "Doorsnede van het hoofd met de passieve articulatoren, labels vervangen door letters A tot en met J",
          "theory": "<p>Bij de glottis, de opening tussen de stembanden. Dit is de achterste plaats van articulatie.</p>"
        },
        {
          "code": "KLC1D47V6",
          "num": 127,
          "title": "Plaats – definities",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Benoem de plaats: de tongpunt of het tongblad tegen de boventanden?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "dental",
                "dentaal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "dental (dentaal)",
          "ref": "Zie: week 1, college 1, dia 47 en 51",
          "image": null,
          "alt": "",
          "theory": "<p>Dentaal betekent van de tanden. Een bekend voorbeeld is de Engelse th.</p>"
        },
        {
          "code": "KLC1D47V31",
          "num": 128,
          "title": "Plaats – IPA-tabel",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze kolom?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "uvular",
                "uvulair",
                "uvulaar"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Uvular (uvulair)",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V31.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>De huig. Hier staat de huig-r [ʀ].</p>"
        },
        {
          "code": "KLC1D66V1",
          "num": 129,
          "title": "Classificatie – kenmerken van consonanten",
          "cat": "Classificatie",
          "type": "blanks",
          "question": "<p>Vul in.</p>",
          "segs": [
            {
              "text": "<p>In het Nederlands kunnen we consonanten (medeklinkers) indelen op "
            },
            {
              "blank": [
                "laryngale",
                "laryngaal"
              ]
            },
            {
              "text": " kenmerken en "
            },
            {
              "blank": [
                "supralaryngale",
                "supralaryngaal"
              ]
            },
            {
              "text": " kenmerken.</p>"
            }
          ],
          "correct": "In het Nederlands kunnen we consonanten (medeklinkers) indelen op laryngale kenmerken en supralaryngale kenmerken.",
          "ref": "Zie: week 1, college 1, dia 66",
          "image": null,
          "alt": "",
          "theory": "<p>Laryngaal betekent van de larynx (het strottenhoofd): stemhebbend of stemloos. Supralaryngaal betekent boven de larynx: plaats en wijze van articulatie.</p>"
        },
        {
          "code": "KLC1D47V18",
          "num": 130,
          "title": "Wijze – definities",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Hoe heet de wijze van articulatie waarbij er één enkele, zeer korte afsluiting is tussen twee articulatoren, zonder dat er spanning wordt opgebouwd (dus geen release burst)?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "tap or flap",
                "tap",
                "flap",
                "taps",
                "flap or tap",
                "tap of flap",
                "flap of tap",
                "tap",
                "flap",
                "flap",
                "tap",
                "flaps"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "tap or flap",
          "ref": "Zie: week 1, college 1, dia 61",
          "image": null,
          "alt": "",
          "theory": "<p>Een tap lijkt op een trilklank, maar heeft maar één afsluiting. Voorbeeld: [ɾ] in Amerikaans-Engels better.</p>"
        },
        {
          "code": "KLC1D58V2",
          "num": 131,
          "title": "Wijze – nasalen",
          "cat": "Wijze",
          "type": "card",
          "front": "<p>Wat is de relatie tussen nasalen en stops?</p>",
          "back": "<p>Alle nasalen zijn stops, maar niet alle stops zijn nasalen.</p>",
          "ref": "Zie: week 1, college 1, dia 58",
          "image": null,
          "alt": "",
          "theory": "<p>Bij een nasaal is de mondholte volledig afgesloten, net als bij een plosief. Het verschil is dat de lucht via de neusholte ontsnapt.</p>"
        },
        {
          "code": "KLC1D47V41",
          "num": 132,
          "title": "Wijze – IPA-tabel",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze rij?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "lateral approximant",
                "laterale approximant",
                "lateraal approximant"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Lateral approximant",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V41.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>De lucht stroomt langs de zijkanten van de tong, met geen tot nauwelijks constrictie.</p>"
        },
        {
          "code": "KLC1D47V10",
          "num": 133,
          "title": "Plaats – definities",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Benoem de plaats: het tongblad en het voorste deel van de tongrug tegen het harde gehemelte?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "palatal",
                "palataal"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "palatal (palataal)",
          "ref": "Zie: week 1, college 1, dia 47 en 51",
          "image": null,
          "alt": "",
          "theory": "<p>Genoemd naar het palatum. De Nederlandse [j] is palataal. Door assimilatie hoor je ook [ɲ], zoals in <i>aa<b>n</b>jagen</i>.</p>"
        },
        {
          "code": "KLC1D47V28",
          "num": 134,
          "title": "Plaats – IPA-tabel",
          "cat": "Plaats",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze kolom?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "retroflex"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Retroflex",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V28.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>De tongpunt is hier naar achteren gekruld. Deze kolom is leeg in de Nederlandse klankentabel.</p>"
        },
        {
          "code": "KLC1D65V1",
          "num": 135,
          "title": "Systemen – overzicht",
          "cat": "Systemen",
          "type": "card",
          "front": "<p>Welke drie systemen onderscheiden we in de anatomie van de spraakproductie?</p>",
          "back": "<p>Het subglottale systeem, het glottale systeem en het supraglottale systeem</p>",
          "ref": "Zie: week 1, college 1, dia 65",
          "image": null,
          "alt": "",
          "theory": "<p>De namen zeggen waar het systeem zit ten opzichte van de glottis: eronder (sub), erbij, of erboven (supra). Samen vormen ze het power-source-filter model.</p>"
        },
        {
          "code": "KLC1D47V20",
          "num": 136,
          "title": "Wijze – definities",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Hoe heet de wijze van articulatie waarbij de lucht langs de zijkanten van de tong stroomt en een turbulente luchtstroom een ruisachtig geluid geeft?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "lateral fricative",
                "laterale fricatief",
                "lateraal fricatief"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "lateral fricative (laterale fricatief)",
          "ref": "Zie: week 1, college 1, dia 56 en 59",
          "image": null,
          "alt": "",
          "theory": "<ul><li><b>Lateraal:</b> lucht langs de zijkanten van de tong.</li><li><b>Fricatief:</b> ruis door een smalle doorgang (turbulentie).</li><li><b>Zelf horen:</b> zeg een lange [l]: rustig, geen ruis (laterale approximant). Blaas dan met dezelfde tongstand hard en zonder stem: nu hoor je ruis langs de zijkanten. Dat is de laterale fricatief [ɬ].</li></ul>"
        },
        {
          "code": "KLC1D61V1",
          "num": 137,
          "title": "Wijze – taps",
          "cat": "Wijze",
          "type": "card",
          "front": "<p>Wat is het verschil tussen een tap en een trilklank?</p>",
          "back": "<p>Een trilklank is een serie van zeer korte afsluitingen; een tap heeft één enkele afsluiting. Bij een tap bouwt er geen spanning op en is er dus geen release burst.</p>",
          "ref": "Zie: week 1, college 1, dia 61",
          "image": null,
          "alt": "",
          "theory": "<p><b>[r]</b> trilklank: rollende tongpunt-r, zoals in <i><b>r</b>ood</i>.<br><b>[ɾ]</b> tap: één tikje van de tongpunt, zoals de r in <i>bu<b>r</b>eau</i>.<br>Op de dia: de tt in Amerikaans-Engels <i>be<b>tt</b>er</i> is ook een [ɾ].</p>"
        },
        {
          "code": "KLC1D47V36",
          "num": 138,
          "title": "Wijze – IPA-tabel",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze rij?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "trill",
                "trilklank",
                "ratelaar",
                "trills"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Trill (trilklank)",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V36.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<p>Een serie zeer korte afsluitingen tussen twee articulatoren, waardoor de actieve articulator gaat trillen.</p>"
        },
        {
          "code": "KLC1D47V1",
          "num": 139,
          "title": "Plaats – IPA-tabel",
          "cat": "Plaats",
          "type": "drag",
          "question": "Sleep elke plaats van articulatie naar de juiste kolom.",
          "size": {
            "width": 1100,
            "height": 760
          },
          "bg": "images/KLC1D47V1.webp",
          "els": [
            {
              "text": "<p>Velar</p>",
              "x": 8.649,
              "y": 70.088,
              "w": 5.0,
              "h": 3.0
            },
            {
              "text": "<p>Dental</p>",
              "x": 23.662,
              "y": 70.088,
              "w": 5.0,
              "h": 3.0
            },
            {
              "text": "<p>Glottal</p>",
              "x": 38.675,
              "y": 70.088,
              "w": 5.0,
              "h": 3.0
            },
            {
              "text": "<p>Bilabial</p>",
              "x": 53.688,
              "y": 70.088,
              "w": 5.0,
              "h": 3.0
            },
            {
              "text": "<p>Retro&shy;flex</p>",
              "x": 68.701,
              "y": 70.088,
              "w": 5.0,
              "h": 3.0
            },
            {
              "text": "<p>Uvular</p>",
              "x": 83.714,
              "y": 70.088,
              "w": 5.0,
              "h": 3.0
            },
            {
              "text": "<p>Alveolar</p>",
              "x": 11.152,
              "y": 84.386,
              "w": 5.0,
              "h": 3.0
            },
            {
              "text": "<p>Palatal</p>",
              "x": 28.667,
              "y": 84.386,
              "w": 5.0,
              "h": 3.0
            },
            {
              "text": "<p>Labio&shy;dental</p>",
              "x": 46.182,
              "y": 84.386,
              "w": 5.0,
              "h": 3.0
            },
            {
              "text": "<p>Pharyn&shy;geal</p>",
              "x": 63.697,
              "y": 84.386,
              "w": 5.0,
              "h": 3.0
            },
            {
              "text": "<p>Post&shy;alveolar</p>",
              "x": 81.212,
              "y": 84.386,
              "w": 5.0,
              "h": 3.0
            }
          ],
          "zones": [
            {
              "x": 12.909,
              "y": 1.579,
              "w": 5.125,
              "h": 3.25,
              "single": true,
              "correct": [
                3
              ],
              "label": "Bilabial"
            },
            {
              "x": 20.727,
              "y": 1.579,
              "w": 5.125,
              "h": 3.25,
              "single": true,
              "correct": [
                8
              ],
              "label": "Labiodental"
            },
            {
              "x": 28.545,
              "y": 1.579,
              "w": 5.125,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": "Dental"
            },
            {
              "x": 36.364,
              "y": 1.579,
              "w": 5.125,
              "h": 3.25,
              "single": true,
              "correct": [
                6
              ],
              "label": "Alveolar"
            },
            {
              "x": 44.182,
              "y": 1.579,
              "w": 5.125,
              "h": 3.25,
              "single": true,
              "correct": [
                10
              ],
              "label": "Postalveolar"
            },
            {
              "x": 52.0,
              "y": 1.579,
              "w": 5.125,
              "h": 3.25,
              "single": true,
              "correct": [
                4
              ],
              "label": "Retroflex"
            },
            {
              "x": 59.818,
              "y": 1.579,
              "w": 5.125,
              "h": 3.25,
              "single": true,
              "correct": [
                7
              ],
              "label": "Palatal"
            },
            {
              "x": 67.636,
              "y": 1.579,
              "w": 5.125,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": "Velar"
            },
            {
              "x": 75.455,
              "y": 1.579,
              "w": 5.125,
              "h": 3.25,
              "single": true,
              "correct": [
                5
              ],
              "label": "Uvular"
            },
            {
              "x": 83.273,
              "y": 1.579,
              "w": 5.125,
              "h": 3.25,
              "single": true,
              "correct": [
                9
              ],
              "label": "Pharyngeal"
            },
            {
              "x": 91.091,
              "y": 1.579,
              "w": 5.125,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": "Glottal"
            }
          ],
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>De kolommen van de IPA-tabel zijn de plaatsen van articulatie. Ze lopen van voor in de mond (de lippen) naar achter (de glottis).</p>"
        },
        {
          "code": "KLC1D66V2",
          "num": 140,
          "title": "Classificatie – laryngale kenmerken",
          "cat": "Classificatie",
          "type": "blanks",
          "question": "<p>In het Nederlands kunnen we consonanten indelen op laryngale kenmerken en supralaryngale kenmerken. Noem een laryngaal kenmerk.</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "stemhebbendheid",
                "stemhebbend ~ stemloos",
                "stemhebbend",
                "stemloos",
                "stemhebbend of stemloos"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "stemhebbendheid (stemhebbend ~ stemloos)",
          "ref": "Zie: week 1, college 1, dia 66",
          "image": null,
          "alt": "",
          "theory": "<p>Laryngaal betekent van de larynx. Daar zitten de stembanden, en die bepalen of een klank stemhebbend of stemloos is.</p>"
        },
        {
          "code": "KLC1D47V22",
          "num": 141,
          "title": "Wijze – definities",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Hoe heet de wijze van articulatie waarbij de lucht langs de zijkanten van de tong stroomt, met geen tot nauwelijks constrictie?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "lateral approximant",
                "laterale approximant",
                "lateraal approximant"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "lateral approximant",
          "ref": "Zie: week 1, college 1, dia 59 en 62",
          "image": null,
          "alt": "",
          "theory": "<ul><li><b>Lateraal:</b> lucht langs de zijkanten van de tong.</li><li><b>Approximant:</b> de tong komt dichtbij, maar niet zo dicht dat je ruis hoort.</li><li><b>Voorbeeld:</b> de [l] in <i><b>l</b>am</i>.</li><li><b>Zelf horen:</b> zeg een lange [l]: rustig, geen ruis. Blaas je met dezelfde tongstand hard en zonder stem, dan hoor je wel ruis: dat is de laterale fricatief [ɬ].</li></ul>"
        },
        {
          "code": "KLC1D63V1",
          "num": 142,
          "title": "Wijze – approximanten",
          "cat": "Wijze",
          "type": "card",
          "front": "<p>Welke andere namen zijn er voor approximanten?</p>",
          "back": "<p>Halfvocalen, halfklinkers, glides of glijklanken</p>",
          "ref": "Zie: week 1, college 1, dia 63",
          "image": null,
          "alt": "",
          "theory": "<p>Halfvocaal en halfklinker zeggen dat de klank tussen vocaal en consonant in zit. Glide en glijklank zeggen dat de klank een overgang tussen twee klanken is.</p>"
        },
        {
          "code": "KLC1D47V39",
          "num": 143,
          "title": "Wijze – IPA-tabel",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Welk woord hoort op de plek van het rode vraagteken in deze rij?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "lateral fricative",
                "laterale fricatief",
                "lateraal fricatief"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "Lateral fricative (laterale fricatief)",
          "ref": "Zie: week 1, college 1, dia 47",
          "image": "images/KLC1D47V39.webp",
          "alt": "IPA-tabel van de pulmonische consonanten met één kop vervangen door een rood vraagteken",
          "theory": "<ul><li><b>Lateraal:</b> lucht langs de zijkanten van de tong.</li><li><b>Fricatief:</b> ruis door een smalle doorgang (turbulentie).</li><li><b>Zelf horen:</b> zeg een lange [l]: rustig, geen ruis (laterale approximant). Blaas dan met dezelfde tongstand hard en zonder stem: nu hoor je ruis langs de zijkanten. Dat is de laterale fricatief [ɬ].</li></ul>"
        },
        {
          "code": "KLC1D66V3",
          "num": 144,
          "title": "Classificatie – supralaryngale kenmerken",
          "cat": "Classificatie",
          "type": "card",
          "front": "<p>In het Nederlands kunnen we consonanten indelen op laryngale kenmerken en supralaryngale kenmerken. Noem twee supralaryngale kenmerken.</p>",
          "back": "<p>Plaats van articulatie en wijze van articulatie</p>",
          "ref": "Zie: week 1, college 1, dia 66",
          "image": null,
          "alt": "",
          "theory": "<p>Supralaryngaal betekent boven de larynx. Plaats en wijze worden allebei bepaald in het spraakkanaal, dus boven het strottenhoofd.</p>"
        },
        {
          "code": "KLC1D58V3",
          "num": 145,
          "title": "Wijze – nasalen",
          "cat": "Wijze",
          "type": "card",
          "front": "<p>Welke klank is [ŋ]?</p>",
          "back": "<p>De laatste klank in <em>sla<b>ng</b></em></p>",
          "ref": "Zie: week 1, college 1, dia 58",
          "image": null,
          "alt": "",
          "theory": "<p>[ŋ] is een nasaal: de mond is afgesloten en de lucht gaat door de neus.</p>"
        },
        {
          "code": "KLC1D56V4",
          "num": 146,
          "title": "Wijze – plosieven en fricatieven",
          "cat": "Wijze",
          "type": "blanks",
          "question": "<p>Wat is een ander Nederlands woord voor fricatieven?</p>",
          "segs": [
            {
              "text": "<p>"
            },
            {
              "blank": [
                "wrijfklanken",
                "wrijfklank"
              ]
            },
            {
              "text": "</p>"
            }
          ],
          "correct": "wrijfklanken",
          "ref": "Zie: week 1, college 1, dia 56",
          "image": null,
          "alt": "",
          "theory": "<p>De naam zegt wat je hoort: bij een fricatief wrijft de lucht door een nauwe opening en hoor je ruis.</p>"
        },
        {
          "code": "KLC1D58V4",
          "num": 147,
          "title": "Wijze – nasalen",
          "cat": "Wijze",
          "type": "card",
          "front": "<p>Kunnen klinkers ook nasaal zijn? Geef een voorbeeld.</p>",
          "back": "<p>Ja, bijvoorbeeld in het Frans: <em><b>un</b> b<b>on</b> v<b>in</b> bl<b>an</b>c</em> → /œ̃ bɔ̃ vɛ̃ blɑ̃/</p>",
          "ref": "Zie: week 1, college 1, dia 58",
          "image": null,
          "alt": "",
          "theory": "<p>In IPA schrijf je een nasale klinker met een tilde (golfje) erboven. De vier klinkers in <i><b>un</b> b<b>on</b> v<b>in</b> bl<b>an</b>c</i> zijn alle vier nasaal.</p>"
        },
        {
          "code": "KLC1D63V2",
          "num": 148,
          "title": "Wijze – approximanten",
          "cat": "Wijze",
          "type": "card",
          "front": "<p>Wat is een glide (glijklank)? Geef een voorbeeld.</p>",
          "back": "<p>Een transitie tussen twee klanken, bijvoorbeeld in <em>th<b>ea</b>ter</em>, <em>po<b>w</b>er</em> en <em>jan<b>ua</b>ri</em>, met de glijklanken /j/ en /w/.</p>",
          "ref": "Zie: week 1, college 1, dia 63",
          "image": null,
          "alt": "",
          "theory": "<p>Tussen twee klinkers ontstaat vanzelf een overgangsklank: een /j/ in <i>th<b>ea</b>ter</i> en een /w/ in <i>po<b>w</b>er</i> en <i>jan<b>ua</b>ri</i>.</p>"
        }
      ]
    },
    {
      "id": "c2",
      "title": "College 2",
      "week": "Week 1 · hoorcollege 2",
      "sub": "Spraakprocessen en IPA-transcriptie",
      "items": [
        {
          "type": "card",
          "code": "KLC2D3V1",
          "title": "Articulatoren – definitie",
          "cat": "Articulatoren",
          "ref": "Zie: week 1, college 2, dia 3",
          "front": "<p>Wat is de actieve articulator?</p>",
          "back": "<p>Het deel dat beweegt (de onderlip of de tong).</p>",
          "image": null,
          "alt": "",
          "num": 1,
          "theory": "<p>Bij elke consonant beweegt de actieve articulator naar de passieve toe. Bij [p] is dat de onderlip, bij [t] de tong.</p>"
        },
        {
          "type": "card",
          "code": "KLC2D12V1",
          "title": "Vocalen – kenmerken",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 12",
          "front": "<p>Welk vocalisch kenmerk ontbreekt?</p><p>Vocalische kenmerken:<br><b>[…]</b> – plaats – ronding – (lengte/duur)</p>",
          "back": "<p><b>constrictie</b> – plaats – ronding – (lengte/duur)</p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welk vocalisch kenmerk ontbreekt?",
            "label": "Vocalische kenmerken",
            "parts": [
              "constrictie",
              "plaats",
              "ronding",
              "lengte/duur"
            ],
            "hide": 0,
            "opt": [
              3
            ]
          },
          "num": 2,
          "theory": "<p>Constrictie zegt hoe sterk de vernauwing is: gesloten, mid of open.</p>"
        },
        {
          "type": "click",
          "code": "KLC2D16V1",
          "title": "Vocalen – vocalendriehoek",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 16",
          "question": "Klik in de vocalendriehoek op de lijn van constrictie: gesloten (close).",
          "lines": [
            [
              0.0,
              0,
              225,
              0
            ],
            [
              36.9,
              57,
              225,
              57
            ],
            [
              73.1,
              113,
              225,
              113
            ],
            [
              110.0,
              170,
              225,
              170
            ],
            [
              0,
              0,
              110,
              170
            ],
            [
              113,
              0,
              167,
              170
            ],
            [
              225,
              0,
              225,
              170
            ]
          ],
          "target": 0,
          "num": 3,
          "theory": "<p>De horizontale lijnen geven de constrictie aan, van gesloten (boven) naar open (onder). Gesloten klinkers zijn [i], [y] en [u].</p>"
        },
        {
          "type": "card",
          "code": "KLC2D3V2",
          "title": "Articulatoren – definitie",
          "cat": "Articulatoren",
          "ref": "Zie: week 1, college 2, dia 3",
          "front": "<p>Wat is de passieve articulator?</p>",
          "back": "<p>De plek waar de actieve articulator naartoe beweegt.</p>",
          "image": null,
          "alt": "",
          "num": 4,
          "theory": "<p>De plaatsen van articulatie zijn naar de passieve articulator genoemd, zoals alveolair (tandkassen) en velair (velum).</p>"
        },
        {
          "type": "card",
          "code": "KLC2D12V2",
          "title": "Vocalen – kenmerken",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 12",
          "front": "<p>Welk vocalisch kenmerk ontbreekt?</p><p>Vocalische kenmerken:<br>constrictie – <b>[…]</b> – ronding – (lengte/duur)</p>",
          "back": "<p>constrictie – <b>plaats</b> – ronding – (lengte/duur)</p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welk vocalisch kenmerk ontbreekt?",
            "label": "Vocalische kenmerken",
            "parts": [
              "constrictie",
              "plaats",
              "ronding",
              "lengte/duur"
            ],
            "hide": 1,
            "opt": [
              3
            ]
          },
          "num": 5,
          "theory": "<p>Plaats zegt waar de constrictie gemaakt wordt: voor, mid of achterin.</p>"
        },
        {
          "type": "click",
          "code": "KLC2D16V5",
          "title": "Vocalen – vocalendriehoek",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 16",
          "question": "Klik in de vocalendriehoek op de lijn van plaats: voor (front).",
          "lines": [
            [
              0.0,
              0,
              225,
              0
            ],
            [
              36.9,
              57,
              225,
              57
            ],
            [
              73.1,
              113,
              225,
              113
            ],
            [
              110.0,
              170,
              225,
              170
            ],
            [
              0,
              0,
              110,
              170
            ],
            [
              113,
              0,
              167,
              170
            ],
            [
              225,
              0,
              225,
              170
            ]
          ],
          "target": 4,
          "num": 6,
          "theory": "<p>De lijnen van boven naar beneden geven de plaats aan. Links is voor in de mond: [i], [eː] en [ɛ].</p>"
        },
        {
          "type": "card",
          "code": "KLC2D13V1",
          "title": "Vocalen – kenmerken",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 13",
          "front": "<p>Hoe sterk kan de constrictie bij vocalen zijn?</p>",
          "back": "<p>Gesloten – mid – open</p>",
          "image": null,
          "alt": "",
          "num": 7,
          "theory": "<p>Bij een gesloten klinker is de mond bijna dicht, zoals bij [u] in <i>t<b>oe</b>kan</i>. Bij een open klinker is de mond ver open, zoals bij [a] in <i>sch<b>aa</b>p</i>.</p>"
        },
        {
          "type": "click",
          "code": "KLC2D16V2",
          "title": "Vocalen – vocalendriehoek",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 16",
          "question": "Klik in de vocalendriehoek op de lijn van constrictie: close-mid.",
          "lines": [
            [
              0.0,
              0,
              225,
              0
            ],
            [
              36.9,
              57,
              225,
              57
            ],
            [
              73.1,
              113,
              225,
              113
            ],
            [
              110.0,
              170,
              225,
              170
            ],
            [
              0,
              0,
              110,
              170
            ],
            [
              113,
              0,
              167,
              170
            ],
            [
              225,
              0,
              225,
              170
            ]
          ],
          "target": 1,
          "num": 8,
          "theory": "<p>De horizontale lijnen lopen van gesloten (boven) naar open (onder). Close-mid is half gesloten: [eː], [øː] en [oː].</p>"
        },
        {
          "type": "ipa",
          "code": "KLC2D21V4",
          "title": "Vocalen – IPA-symbool",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 21",
          "question": "Hoe schrijf je de 'ee' in b<b>ee</b>k in IPA?",
          "answers": [
            "e",
            "eː"
          ],
          "show": "e (in de vocalendriehoek: eː)",
          "num": 9,
          "theory": "<p>Een lange klinker: close-mid, voor, niet gerond. De korte e van <i>b<b>e</b>k</i> is [ɛ].</p>"
        },
        {
          "type": "card",
          "code": "KLC2D12V3",
          "title": "Vocalen – kenmerken",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 12",
          "front": "<p>Welk vocalisch kenmerk ontbreekt?</p><p>Vocalische kenmerken:<br>constrictie – plaats – <b>[…]</b> – (lengte/duur)</p>",
          "back": "<p>constrictie – plaats – <b>ronding</b> – (lengte/duur)</p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welk vocalisch kenmerk ontbreekt?",
            "label": "Vocalische kenmerken",
            "parts": [
              "constrictie",
              "plaats",
              "ronding",
              "lengte/duur"
            ],
            "hide": 2,
            "opt": [
              3
            ]
          },
          "num": 10,
          "theory": "<p>Ronding zegt of de lippen gerond zijn of niet. Zo is de [u] in <i>t<b>oe</b>kan</i> gerond en de [a] in <i>sch<b>aa</b>p</i> niet.</p>"
        },
        {
          "type": "ipa",
          "code": "KLC2D21V2",
          "title": "Vocalen – IPA-symbool",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 21",
          "question": "Hoe schrijf je de 'a' in b<b>a</b>k in IPA?",
          "answers": [
            "ɑ"
          ],
          "show": "ɑ",
          "num": 11,
          "theory": "<p>De korte a. [ɑ] is een open klinker achterin; de lange aa van kaak is [aː] en zit meer naar voren.</p>"
        },
        {
          "type": "ipa",
          "code": "KLC2D21V7",
          "title": "Vocalen – IPA-symbool",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 21",
          "question": "Hoe schrijf je de 'ie' in z<b>ie</b>k in IPA?",
          "answers": [
            "i"
          ],
          "show": "i",
          "num": 12,
          "theory": "<p>Gesloten, voor, niet gerond. De ie is kort; alleen vóór een r wordt hij lang: mier [iː].</p>"
        },
        {
          "type": "click",
          "code": "KLC2D16V6",
          "title": "Vocalen – vocalendriehoek",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 16",
          "question": "Klik in de vocalendriehoek op de lijn van plaats: mid (central).",
          "lines": [
            [
              0.0,
              0,
              225,
              0
            ],
            [
              36.9,
              57,
              225,
              57
            ],
            [
              73.1,
              113,
              225,
              113
            ],
            [
              110.0,
              170,
              225,
              170
            ],
            [
              0,
              0,
              110,
              170
            ],
            [
              113,
              0,
              167,
              170
            ],
            [
              225,
              0,
              225,
              170
            ]
          ],
          "target": 5,
          "num": 13,
          "theory": "<p>De lijnen van boven naar beneden geven de plaats aan. In het midden staat de sjwa [ə].</p>"
        },
        {
          "type": "ipa",
          "code": "KLC2D21V10",
          "title": "Vocalen – IPA-symbool",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 21",
          "question": "Hoe schrijf je de 'o' in b<b>o</b>t in IPA?",
          "answers": [
            "ɔ"
          ],
          "show": "ɔ",
          "num": 14,
          "theory": "<p>De korte o: open-mid, achter, gerond. Lang komt [ɔː] alleen in leenwoorden voor, zoals <i>z<b>o</b>ne</i>.</p>"
        },
        {
          "type": "ipa",
          "code": "KLC2D21V12",
          "title": "Vocalen – IPA-symbool",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 21",
          "question": "Hoe schrijf je de 'uu' in f<b>uu</b>t in IPA?",
          "answers": [
            "y"
          ],
          "show": "y",
          "num": 15,
          "theory": "<p>Gesloten, voor, gerond. De uu is kort; alleen vóór een r wordt hij lang: muur [yː].</p>"
        },
        {
          "type": "card",
          "code": "KLC2D13V2",
          "title": "Vocalen – kenmerken",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 13",
          "front": "<p>Waar kan de constrictie bij vocalen gemaakt worden?</p>",
          "back": "<p>Voor – mid – achterin</p>",
          "image": null,
          "alt": "",
          "num": 16,
          "theory": "<p>De [u] in <i>t<b>oe</b>kan</i> wordt achterin gemaakt. De [a] in <i>sch<b>aa</b>p</i> zit voor tot mid.</p>"
        },
        {
          "type": "ipa",
          "code": "KLC2D21V5",
          "title": "Vocalen – IPA-symbool",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 21",
          "question": "Hoe schrijf je de 'e' in b<b>e</b>k in IPA?",
          "answers": [
            "ɛ"
          ],
          "show": "ɛ",
          "num": 17,
          "theory": "<p>De korte e: open-mid, voor, niet gerond. Lang komt [ɛː] alleen in leenwoorden voor, zoals <i>cr<b>è</b>me</i>.</p>"
        },
        {
          "type": "ipa",
          "code": "KLC2D21V11",
          "title": "Vocalen – IPA-symbool",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 21",
          "question": "Hoe schrijf je de 'oe' in b<b>oe</b>k in IPA?",
          "answers": [
            "u"
          ],
          "show": "u",
          "num": 18,
          "theory": "<p>Gesloten, achter, gerond (zoals in <i>t<b>oe</b>kan</i>). De oe is kort; alleen vóór een r wordt hij lang: <i>m<b>oe</b>r</i> [uː].</p>"
        },
        {
          "type": "click",
          "code": "KLC2D16V3",
          "title": "Vocalen – vocalendriehoek",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 16",
          "question": "Klik in de vocalendriehoek op de lijn van constrictie: open-mid.",
          "lines": [
            [
              0.0,
              0,
              225,
              0
            ],
            [
              36.9,
              57,
              225,
              57
            ],
            [
              73.1,
              113,
              225,
              113
            ],
            [
              110.0,
              170,
              225,
              170
            ],
            [
              0,
              0,
              110,
              170
            ],
            [
              113,
              0,
              167,
              170
            ],
            [
              225,
              0,
              225,
              170
            ]
          ],
          "target": 2,
          "num": 19,
          "theory": "<p>De horizontale lijnen lopen van gesloten (boven) naar open (onder). Open-mid is half open: [ɛ] en [ɔ].</p>"
        },
        {
          "type": "ipa",
          "code": "KLC2D21V3",
          "title": "Vocalen – IPA-symbool",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 21",
          "question": "Hoe schrijf je de 'aa' in k<b>aa</b>k in IPA?",
          "answers": [
            "a",
            "aː"
          ],
          "show": "a (in de vocalendriehoek: aː)",
          "num": 20,
          "theory": "<p>De lange aa. [a] is een open klinker, niet gerond, voor tot mid (zoals in <i>sch<b>aa</b>p</i>).</p>"
        },
        {
          "type": "ipa",
          "code": "KLC2D21V8",
          "title": "Vocalen – IPA-symbool",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 21",
          "question": "Hoe schrijf je de 'i' in b<b>i</b>t in IPA?",
          "answers": [
            "ɪ"
          ],
          "show": "ɪ",
          "num": 21,
          "theory": "<p>[ɪ] staat in de vocalendriehoek net onder [i], de ie van ziek.</p>"
        },
        {
          "type": "card",
          "code": "KLC2D12V4",
          "title": "Vocalen – kenmerken",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 12",
          "front": "<p>Welk vocalisch kenmerk ontbreekt?</p><p>Vocalische kenmerken:<br>constrictie – plaats – ronding – (<b>[…]</b>)</p>",
          "back": "<p>constrictie – plaats – ronding – (<b>lengte/duur</b>)</p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welk vocalisch kenmerk ontbreekt?",
            "label": "Vocalische kenmerken",
            "parts": [
              "constrictie",
              "plaats",
              "ronding",
              "lengte/duur"
            ],
            "hide": 3,
            "opt": [
              3
            ]
          },
          "num": 22,
          "theory": "<p>Lengte zegt hoe lang de klinker is: lang of kort. In IPA is ː het lengteteken.</p>"
        },
        {
          "type": "ipa",
          "code": "KLC2D21V13",
          "title": "Vocalen – IPA-symbool",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 21",
          "question": "Hoe schrijf je de 'eu' in d<b>eu</b>k in IPA?",
          "answers": [
            "ø",
            "øː"
          ],
          "show": "ø (in de vocalendriehoek: øː)",
          "num": 23,
          "theory": "<p>Een lange klinker: close-mid, voor, gerond. Het is de geronde tegenhanger van [eː].</p>"
        },
        {
          "type": "ipa",
          "code": "KLC2D21V15",
          "title": "Diftongen – IPA-symbool",
          "cat": "Diftongen",
          "ref": "Zie: week 1, college 2, dia 21",
          "question": "Hoe schrijf je de 'ij' in d<b>ij</b>k in IPA?",
          "answers": [
            "ɛi̯"
          ],
          "show": "ɛi̯",
          "num": 24,
          "theory": "<p>Een diftong: de klank begint bij [ɛ] en beweegt naar [i]. Het boogje geeft aan dat de i geen eigen lettergreep is.</p>"
        },
        {
          "type": "click",
          "code": "KLC2D16V7",
          "title": "Vocalen – vocalendriehoek",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 16",
          "question": "Klik in de vocalendriehoek op de lijn van plaats: achter (back).",
          "lines": [
            [
              0.0,
              0,
              225,
              0
            ],
            [
              36.9,
              57,
              225,
              57
            ],
            [
              73.1,
              113,
              225,
              113
            ],
            [
              110.0,
              170,
              225,
              170
            ],
            [
              0,
              0,
              110,
              170
            ],
            [
              113,
              0,
              167,
              170
            ],
            [
              225,
              0,
              225,
              170
            ]
          ],
          "target": 6,
          "num": 25,
          "theory": "<p>De lijnen van boven naar beneden geven de plaats aan. Rechts is achter in de mond: [u], [oː], [ɔ] en [ɑ].</p>"
        },
        {
          "type": "ipa",
          "code": "KLC2D21V9",
          "title": "Vocalen – IPA-symbool",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 21",
          "question": "Hoe schrijf je de 'oo' in b<b>oo</b>t in IPA?",
          "answers": [
            "o",
            "oː"
          ],
          "show": "o (in de vocalendriehoek: oː)",
          "num": 26,
          "theory": "<p>Een lange klinker: close-mid, achter, gerond.</p>"
        },
        {
          "type": "ipa",
          "code": "KLC2D21V14",
          "title": "Vocalen – IPA-symbool",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 21",
          "question": "Hoe schrijf je de 'u' in b<b>u</b>s in IPA?",
          "answers": [
            "ʏ"
          ],
          "show": "ʏ",
          "num": 27,
          "theory": "<p>De korte u. [ʏ] staat in de vocalendriehoek net onder [y], de uu van fuut, en is gerond.</p>"
        },
        {
          "type": "card",
          "code": "KLC2D13V3",
          "title": "Vocalen – kenmerken",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 13",
          "front": "<p>Wat zegt het kenmerk ronding?</p>",
          "back": "<p>Of de lippen gerond zijn of niet</p>",
          "image": null,
          "alt": "",
          "num": 28,
          "theory": "<p>Vergelijk [i] in <i>z<b>ie</b>k</i> (niet gerond) met [y] in <i>f<b>uu</b>t</i> (gerond): de tong doet bijna hetzelfde, alleen de lippen verschillen.</p>"
        },
        {
          "type": "ipa",
          "code": "KLC2D21V6",
          "title": "Vocalen – IPA-symbool",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 21",
          "question": "Hoe schrijf je de 'e' in bak<b>e</b>n in IPA?",
          "answers": [
            "ə"
          ],
          "show": "ə",
          "num": 29,
          "theory": "<p>Dit is de sjwa, de klinker in het midden van de vocalendriehoek. Hij wordt op verschillende manieren gespeld: gemakkelijk, aardige.</p>"
        },
        {
          "type": "ipa",
          "code": "KLC2D21V16",
          "title": "Diftongen – IPA-symbool",
          "cat": "Diftongen",
          "ref": "Zie: week 1, college 2, dia 21",
          "question": "Hoe schrijf je de 'ou' in k<b>ou</b>d in IPA?",
          "answers": [
            "ɑu̯"
          ],
          "show": "ɑu̯",
          "num": 30,
          "theory": "<p>Een diftong: de klank begint bij [ɑ] en beweegt naar [u]. Het boogje geeft aan dat de u geen eigen lettergreep is.</p>"
        },
        {
          "type": "click",
          "code": "KLC2D16V4",
          "title": "Vocalen – vocalendriehoek",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 16",
          "question": "Klik in de vocalendriehoek op de lijn van constrictie: open.",
          "lines": [
            [
              0.0,
              0,
              225,
              0
            ],
            [
              36.9,
              57,
              225,
              57
            ],
            [
              73.1,
              113,
              225,
              113
            ],
            [
              110.0,
              170,
              225,
              170
            ],
            [
              0,
              0,
              110,
              170
            ],
            [
              113,
              0,
              167,
              170
            ],
            [
              225,
              0,
              225,
              170
            ]
          ],
          "target": 3,
          "num": 31,
          "theory": "<p>De horizontale lijnen lopen van gesloten (boven) naar open (onder). Open klinkers zijn [aː] en [ɑ].</p>"
        },
        {
          "type": "ipa",
          "code": "KLC2D21V17",
          "title": "Diftongen – IPA-symbool",
          "cat": "Diftongen",
          "ref": "Zie: week 1, college 2, dia 21",
          "question": "Hoe schrijf je de 'ui' in k<b>ui</b>ken in IPA?",
          "answers": [
            "œy̯",
            "œy̑"
          ],
          "show": "œy̑",
          "num": 32,
          "theory": "<p>Een diftong: de klank begint bij [œ] en beweegt naar [y]. Het boogje geeft aan dat de y geen eigen lettergreep is.</p>"
        },
        {
          "type": "card",
          "code": "KLC2D13V4",
          "title": "Vocalen – kenmerken",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 13",
          "front": "<p>Wat zegt het kenmerk lengte/duur?</p>",
          "back": "<p>Hoe lang de klinker is: lang – kort</p>",
          "image": null,
          "alt": "",
          "num": 33,
          "theory": "<p>In IPA geef je lengte aan met ː. Zo wordt de korte [i] lang vóór een r: mier [iː].</p>"
        },
        {
          "type": "drag",
          "code": "KLC2D21V1",
          "title": "Vocalen – Nederlandse klinkers in de vocalendriehoek",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 21",
          "question": "Sleep elke klinker naar de juiste plek in de vocalendriehoek.",
          "size": {
            "width": 1000,
            "height": 600
          },
          "bg": "images/KLC2D21V1.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 7.04,
              "y": 8.47,
              "w": 4.2,
              "h": 2.8,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 15.44,
              "y": 8.47,
              "w": 4.2,
              "h": 2.8,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 14.72,
              "y": 21.27,
              "w": 4.2,
              "h": 2.8,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 22.16,
              "y": 21.27,
              "w": 4.2,
              "h": 2.8,
              "single": true,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 65.6,
              "y": 8.47,
              "w": 4.2,
              "h": 2.8,
              "single": true,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 20.0,
              "y": 39.27,
              "w": 4.2,
              "h": 2.8,
              "single": true,
              "correct": [
                5
              ],
              "label": ""
            },
            {
              "x": 28.64,
              "y": 39.27,
              "w": 4.2,
              "h": 2.8,
              "single": true,
              "correct": [
                6
              ],
              "label": ""
            },
            {
              "x": 50.72,
              "y": 50.87,
              "w": 4.2,
              "h": 2.8,
              "single": true,
              "correct": [
                7
              ],
              "label": ""
            },
            {
              "x": 65.6,
              "y": 39.27,
              "w": 4.2,
              "h": 2.8,
              "single": true,
              "correct": [
                8
              ],
              "label": ""
            },
            {
              "x": 33.2,
              "y": 67.67,
              "w": 4.2,
              "h": 2.8,
              "single": true,
              "correct": [
                9
              ],
              "label": ""
            },
            {
              "x": 64.64,
              "y": 67.67,
              "w": 4.2,
              "h": 2.8,
              "single": true,
              "correct": [
                10
              ],
              "label": ""
            },
            {
              "x": 40.4,
              "y": 83.27,
              "w": 4.2,
              "h": 2.8,
              "single": true,
              "correct": [
                11
              ],
              "label": ""
            },
            {
              "x": 65.6,
              "y": 83.27,
              "w": 4.2,
              "h": 2.8,
              "single": true,
              "correct": [
                12
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "<span class=\"ipa\">i(ː)</span>",
              "x": 79.0,
              "y": 7.5,
              "w": 3.6,
              "h": 2.3,
              "example": "z**ie**k"
            },
            {
              "text": "<span class=\"ipa\">y(ː)</span>",
              "x": 89.0,
              "y": 7.5,
              "w": 3.6,
              "h": 2.3,
              "example": "f**uu**t"
            },
            {
              "text": "<span class=\"ipa\">ɪ</span>",
              "x": 79.0,
              "y": 20.0,
              "w": 3.6,
              "h": 2.3,
              "example": "b**i**t"
            },
            {
              "text": "<span class=\"ipa\">ʏ</span>",
              "x": 89.0,
              "y": 20.0,
              "w": 3.6,
              "h": 2.3,
              "example": "b**u**s"
            },
            {
              "text": "<span class=\"ipa\">u(ː)</span>",
              "x": 79.0,
              "y": 32.5,
              "w": 3.6,
              "h": 2.3,
              "example": "b**oe**k"
            },
            {
              "text": "<span class=\"ipa\">eː</span>",
              "x": 89.0,
              "y": 32.5,
              "w": 3.6,
              "h": 2.3,
              "example": "b**ee**k"
            },
            {
              "text": "<span class=\"ipa\">øː</span>",
              "x": 79.0,
              "y": 45.0,
              "w": 3.6,
              "h": 2.3,
              "example": "d**eu**k"
            },
            {
              "text": "<span class=\"ipa\">ə</span>",
              "x": 89.0,
              "y": 45.0,
              "w": 3.6,
              "h": 2.3,
              "example": "bak**e**n"
            },
            {
              "text": "<span class=\"ipa\">oː</span>",
              "x": 79.0,
              "y": 57.5,
              "w": 3.6,
              "h": 2.3,
              "example": "b**oo**t"
            },
            {
              "text": "<span class=\"ipa\">ɛ(ː)</span>",
              "x": 89.0,
              "y": 57.5,
              "w": 3.6,
              "h": 2.3,
              "example": "b**e**k"
            },
            {
              "text": "<span class=\"ipa\">ɔ(ː)</span>",
              "x": 79.0,
              "y": 70.0,
              "w": 3.6,
              "h": 2.3,
              "example": "b**o**t"
            },
            {
              "text": "<span class=\"ipa\">aː</span>",
              "x": 89.0,
              "y": 70.0,
              "w": 3.6,
              "h": 2.3,
              "example": "k**aa**k"
            },
            {
              "text": "<span class=\"ipa\">ɑ</span>",
              "x": 79.0,
              "y": 82.5,
              "w": 3.6,
              "h": 2.3,
              "example": "b**a**k"
            }
          ],
          "num": 34,
          "theory": "<p>Hoogte is constrictie (boven gesloten, onder open), links-rechts is plaats (links voor, rechts achter). Staan er twee klinkers naast elkaar, dan is de rechter gerond.</p>"
        },
        {
          "type": "card",
          "code": "KLC2D22V1",
          "title": "Vocalen – verlengde klinkers",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 22",
          "front": "<p>i, y en u zijn normaal korte klinkers. Wanneer worden ze verlengd?</p>",
          "back": "<p>Vóór een r-klank: [ɾ] [ɹ] [ʁ] [ʀ]</p>",
          "image": null,
          "alt": "",
          "num": 35,
          "theory": "<p>Voorbeelden: <i>m<b>ie</b>r</i> [iː], <i>m<b>uu</b>r</i> [yː], <i>m<b>oe</b>r</i> [uː]. Dia 22 noemt ook <i>anal<b>y</b>se</i>, <i>centrif<b>u</b>ge</i> en <i>z<b>oo</b>m</i>; dia 51 zegt: voor /r/ en in leenwoorden.</p>"
        },
        {
          "type": "card",
          "code": "KLC2D23V1",
          "title": "Diftongen – definitie",
          "cat": "Diftongen",
          "ref": "Zie: week 1, college 2, dia 23",
          "front": "<p>Wat is een diftong?</p>",
          "back": "<p>Een klinker die tijdens de articulatie van plaats verandert</p>",
          "image": null,
          "alt": "",
          "num": 36,
          "theory": "<p>Een ander woord is tweeklank. Het Nederlands kent er drie: de ij/ei, de ou/au en de ui.</p>"
        },
        {
          "type": "card",
          "code": "KLC2D36V1",
          "title": "IPA – consonantentabel",
          "cat": "IPA",
          "ref": "Zie: week 1, college 2, dia 36",
          "front": "<p>Wat betekenen de grijze vlakken in dit schema?</p>",
          "back": "<p>Die articulaties zijn onmogelijk.</p>",
          "image": "images/KLC2D36V1.webp",
          "alt": "IPA-tabel van de consonanten met grijze vlakken",
          "num": 37,
          "theory": "<p>Sommige combinaties van plaats en wijze kun je fysiek niet maken. Zo hebben lateralen altijd de tong nodig. Lege witte vakken zijn wel mogelijk, maar niet gerapporteerd.</p>"
        },
        {
          "type": "mc",
          "code": "KLC2D49V1",
          "title": "Diftongen – soort tweeklank",
          "cat": "Diftongen",
          "ref": "Zie: week 1, college 2, dia 49",
          "question": "<p>De Nederlandse diftongen zijn allemaal sluitende tweeklanken. Wat betekent dit?</p>",
          "answers": [
            {
              "text": "De klank eindigt meer gesloten dan hij begint.",
              "correct": true
            },
            {
              "text": "De klank eindigt meer open dan hij begint.",
              "correct": false
            },
            {
              "text": "De mond gaat aan het eind van de klank helemaal dicht.",
              "correct": false
            },
            {
              "text": "De klank blijft op dezelfde plek in de vocalendriehoek.",
              "correct": false
            }
          ],
          "num": 38,
          "theory": "<p>Alle drie eindigen op een gesloten klinker: [ɛi̯] eindigt bij [i], [œy̑] bij [y] en [ɑu̯] bij [u].</p>"
        },
        {
          "type": "card",
          "code": "KLC2D22V2",
          "title": "Vocalen – verlengde klinkers",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 22",
          "front": "<p>In wat voor woorden komen de lange klinkers ɛː, œː en ɔː voor?</p>",
          "back": "<p>In leenwoorden</p>",
          "image": null,
          "alt": "",
          "num": 39,
          "theory": "<p>Voorbeelden: <i>cr<b>è</b>me</i> [ɛː], <i><b>œu</b>vre</i> [œː] en <i>z<b>o</b>ne</i> [ɔː]. In Nederlandse woorden zijn [ɛ] en [ɔ] kort.</p>"
        },
        {
          "type": "drag",
          "code": "KLC2D49V2",
          "title": "Diftongen – spelling en IPA",
          "cat": "Diftongen",
          "ref": "Zie: week 1, college 2, dia 49",
          "question": "Het Nederlands heeft drie diftongen. Sleep de spelling naar de juiste IPA-klank.",
          "size": {
            "width": 900,
            "height": 360
          },
          "bg": "images/KLC2D49V2.webp",
          "hint": "Sleep de spelling naar de vakjes. Op een telefoon kun je ook eerst een spelling en dan een vakje aantikken. Met het toetsenbord: Tab naar een spelling en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 21.11,
              "y": 11.11,
              "w": 8.75,
              "h": 3.75,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 21.11,
              "y": 41.67,
              "w": 8.75,
              "h": 3.75,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 21.11,
              "y": 72.22,
              "w": 8.75,
              "h": 3.75,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "<span class=\"ipa\">ui</span>",
              "x": 71.11,
              "y": 12.5,
              "w": 5,
              "h": 3
            },
            {
              "text": "<span class=\"ipa\">ij</span>",
              "x": 71.11,
              "y": 43.06,
              "w": 5,
              "h": 3
            },
            {
              "text": "<span class=\"ipa\">ou</span>",
              "x": 71.11,
              "y": 73.61,
              "w": 5,
              "h": 3
            }
          ],
          "num": 40,
          "theory": "<p>Een diftong schrijf je met twee symbolen: waar de klank begint en waar hij naartoe beweegt. De ei schrijf je hetzelfde als de ij, en de au hetzelfde als de ou.</p>"
        },
        {
          "type": "blanks",
          "code": "KLC2D39V1",
          "title": "IPA – extra tekens",
          "cat": "IPA",
          "ref": "Zie: week 1, college 2, dia 39",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "IPA is niet altijd toereikend, daarom gebruiken we ook andere tekens om klanken specifieker weer te geven. Dit noem je "
            },
            {
              "blank": [
                "diakritische"
              ]
            },
            {
              "text": " tekens."
            }
          ],
          "correct": "diakritische",
          "image": "images/KLC2D39V1.webp",
          "alt": "tabel met tekens boven en onder IPA-symbolen",
          "num": 41,
          "theory": "<p>Diakritische tekens zijn kleine tekens boven of onder een IPA-symbool.</p>"
        },
        {
          "type": "mc",
          "code": "KLC2D50V1",
          "title": "Vocalen – uitspraakverschillen",
          "cat": "Vocalen",
          "ref": "Zie: week 1, college 2, dia 50",
          "question": "<p>Sommige sprekers van het Nederlands spreken lange klinkers (eː, øː, oː) uit als een diftong. Waar komt dit meer voor?</p>",
          "answers": [
            {
              "text": "Nederlands Nederlands",
              "correct": true
            },
            {
              "text": "Belgisch Nederlands",
              "correct": false
            }
          ],
          "num": 42,
          "theory": "<p>Diftongeren betekent dat de klinker tijdens het uitspreken van plaats verandert, zodat bijvoorbeeld [eː] richting [ei] gaat. In Belgisch Nederlands blijven deze klinkers meestal zuiver.</p>"
        },
        {
          "type": "drag",
          "code": "KLC2D51V1",
          "title": "IPA – complexe klanken",
          "cat": "IPA",
          "ref": "Zie: week 1, college 2, dia 51",
          "question": "Het Nederlands kent een aantal complexe klanken. Sleep elke klank naar de juiste categorie.",
          "size": {
            "width": 1000,
            "height": 770
          },
          "bg": "images/KLC2D51V1.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.0,
              "y": 32.47,
              "w": 29.06,
              "h": 6.88,
              "single": false,
              "correct": [
                0,
                1,
                10
              ],
              "label": ""
            },
            {
              "x": 51.5,
              "y": 32.47,
              "w": 29.06,
              "h": 6.88,
              "single": false,
              "correct": [
                14,
                7,
                3
              ],
              "label": ""
            },
            {
              "x": 2.0,
              "y": 57.14,
              "w": 29.06,
              "h": 6.88,
              "single": false,
              "correct": [
                6,
                4,
                12,
                8,
                2
              ],
              "label": ""
            },
            {
              "x": 51.5,
              "y": 57.14,
              "w": 29.06,
              "h": 6.88,
              "single": false,
              "correct": [
                5,
                11
              ],
              "label": ""
            },
            {
              "x": 2.0,
              "y": 81.82,
              "w": 29.06,
              "h": 6.88,
              "single": false,
              "correct": [
                13
              ],
              "label": ""
            },
            {
              "x": 51.5,
              "y": 81.82,
              "w": 29.06,
              "h": 6.88,
              "single": false,
              "correct": [
                9
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "<span class=\"ipa\">ɛː</span>",
              "x": 2.5,
              "y": 3.25,
              "w": 4,
              "h": 3,
              "example": "cr**è**me"
            },
            {
              "text": "<span class=\"ipa\">œː</span>",
              "x": 14.5,
              "y": 3.25,
              "w": 4,
              "h": 3,
              "example": "fr**eu**le"
            },
            {
              "text": "<span class=\"ipa\">ʒ</span>",
              "x": 26.5,
              "y": 3.25,
              "w": 4,
              "h": 3,
              "example": "baga**g**e"
            },
            {
              "text": "<span class=\"ipa\">uː</span>",
              "x": 38.5,
              "y": 3.25,
              "w": 4,
              "h": 3,
              "example": "b**oe**r"
            },
            {
              "text": "<span class=\"ipa\">ɟ</span>",
              "x": 50.5,
              "y": 3.25,
              "w": 4,
              "h": 3,
              "example": "a**di**eu (d + j tussen klinkers)"
            },
            {
              "text": "<span class=\"ipa\">ɱ</span>",
              "x": 62.5,
              "y": 3.25,
              "w": 4,
              "h": 3,
              "example": "o**n**weer"
            },
            {
              "text": "<span class=\"ipa\">c</span>",
              "x": 74.5,
              "y": 3.25,
              "w": 4,
              "h": 3,
              "example": "po**tj**e"
            },
            {
              "text": "<span class=\"ipa\">yː</span>",
              "x": 86.5,
              "y": 3.25,
              "w": 4,
              "h": 3,
              "example": "m**uu**r"
            },
            {
              "text": "<span class=\"ipa\">ʃ</span>",
              "x": 2.5,
              "y": 12.99,
              "w": 4,
              "h": 3,
              "example": "dou**ch**e"
            },
            {
              "text": "<span class=\"ipa\">ɹ</span>",
              "x": 14.5,
              "y": 12.99,
              "w": 4,
              "h": 3,
              "example": "maa**r** (Gooise r)"
            },
            {
              "text": "<span class=\"ipa\">ɔː</span>",
              "x": 26.5,
              "y": 12.99,
              "w": 4,
              "h": 3,
              "example": "z**o**ne"
            },
            {
              "text": "<span class=\"ipa\">ɲ</span>",
              "x": 38.5,
              "y": 12.99,
              "w": 4,
              "h": 3,
              "example": "ora**nj**e"
            },
            {
              "text": "<span class=\"ipa\">ɡ</span>",
              "x": 50.5,
              "y": 12.99,
              "w": 4,
              "h": 3,
              "example": "**g**oal"
            },
            {
              "text": "<span class=\"ipa\">ʔ</span>",
              "x": 62.5,
              "y": 12.99,
              "w": 4,
              "h": 3,
              "example": "be**_**amen"
            },
            {
              "text": "<span class=\"ipa\">iː</span>",
              "x": 74.5,
              "y": 12.99,
              "w": 4,
              "h": 3,
              "example": "m**ie**r"
            }
          ],
          "num": 43,
          "theory": "<p>Dit zijn klanken die alleen in bepaalde omgevingen voorkomen. Voorbeelden van de dia: crème, mier, bagage, onweer, aap en woord.</p>"
        },
        {
          "type": "drag",
          "code": "KLC2D49V3",
          "title": "Diftongen – vocalendriehoek",
          "cat": "Diftongen",
          "ref": "Zie: week 1, college 2, dia 49",
          "question": "Sleep elke diftong naar de juiste pijl in de vocalendriehoek.",
          "size": {
            "width": 945,
            "height": 865
          },
          "bg": "images/KLC2D49V3.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 6.03,
              "y": 3.82,
              "w": 6.0,
              "h": 3.75,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 24.02,
              "y": 3.82,
              "w": 6.0,
              "h": 3.75,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 86.98,
              "y": 3.82,
              "w": 6.0,
              "h": 3.75,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "<span class=\"ipa\">ɑu̯</span>",
              "x": 21.16,
              "y": 88.44,
              "w": 5,
              "h": 3,
              "example": "k**ou**d"
            },
            {
              "text": "<span class=\"ipa\">œy̑</span>",
              "x": 44.44,
              "y": 88.44,
              "w": 5,
              "h": 3,
              "example": "k**ui**ken"
            },
            {
              "text": "<span class=\"ipa\">ɛi̯</span>",
              "x": 67.72,
              "y": 88.44,
              "w": 5,
              "h": 3,
              "example": "d**ij**k"
            }
          ],
          "num": 44,
          "theory": "<p>De pijl begint bij de eerste klank en wijst naar de tweede. Alle pijlen gaan omhoog, want het zijn sluitende tweeklanken.</p>"
        },
        {
          "type": "card",
          "code": "KLC2D53V1",
          "title": "Processen – fonologische processen",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 53",
          "front": "<p>Welk fonologisch proces ontbreekt?</p><p>Fonologische processen die klanken kunnen beïnvloeden:<br><b>[…]</b> – coarticulatie – reductie</p>",
          "back": "<p><b>assimilatie</b> – coarticulatie – reductie</p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welk fonologisch proces ontbreekt?",
            "label": "Fonologische processen die klanken kunnen beïnvloeden",
            "parts": [
              "assimilatie",
              "coarticulatie",
              "reductie"
            ],
            "hide": 0,
            "opt": []
          },
          "num": 45,
          "theory": "<p>Bij assimilatie worden aangrenzende klanken meer gelijk aan elkaar.</p>"
        },
        {
          "type": "blanks",
          "code": "KLC2D54V1",
          "title": "Processen – definitie",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 54",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "blank": [
                "assimilatie"
              ]
            },
            {
              "text": " is een fonologisch proces dat ervoor zorgt dat aangrenzende klanken, die normaalgesproken van elkaar verschillen in kenmerken, worden geproduceerd op een manier dat ze meer gelijk aan elkaar worden."
            }
          ],
          "correct": "assimilatie",
          "image": null,
          "alt": "",
          "num": 46,
          "theory": "<p>Het is een aanpassingsproces: naburige klanken gaan één of meer kenmerken delen. De reden is uitspraakgemak.</p>"
        },
        {
          "type": "card",
          "code": "KLC2D59V1",
          "title": "Processen – assimilatie van stem",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 59",
          "front": "<p>Wat wordt bedoeld met assimilatie van stem?</p>",
          "back": "<p>Een klank past zich in stem aan aan de klank ernaast: hij wordt stemhebbend of stemloos, net als die buurklank.</p><p>Bijvoorbeeld <i>ij<b>s</b>beer</i>: de stemloze [s] wordt een stemhebbende [z] voor de stemhebbende [b].</p>",
          "image": null,
          "alt": "",
          "num": 47,
          "theory": "<p>Voorbeelden: <i>op<b>z</b>et</i>, <i>af<b>z</b>ien</i>, <i>ij<b>s</b>beer</i>, <i>za<b>k</b>doek</i>, <i>op <b>z</b>ee</i>, <i>lee<b>s</b> dat</i>. In <i>ij<b>s</b>beer</i> wordt de stemloze [s] een stemhebbende [z] voor de [b].</p>"
        },
        {
          "type": "card",
          "code": "KLC2D53V2",
          "title": "Processen – fonologische processen",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 53",
          "front": "<p>Welk fonologisch proces ontbreekt?</p><p>Fonologische processen die klanken kunnen beïnvloeden:<br>assimilatie – <b>[…]</b> – reductie</p>",
          "back": "<p>assimilatie – <b>coarticulatie</b> – reductie</p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welk fonologisch proces ontbreekt?",
            "label": "Fonologische processen die klanken kunnen beïnvloeden",
            "parts": [
              "assimilatie",
              "coarticulatie",
              "reductie"
            ],
            "hide": 1,
            "opt": []
          },
          "num": 48,
          "theory": "<p>De dia noemt drie fonologische processen die klanken kunnen beïnvloeden: assimilatie, coarticulatie en reductie.</p>"
        },
        {
          "type": "card",
          "code": "KLC2D63V1",
          "title": "Processen – assimilatie van plaats",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 63",
          "front": "<p>Wat wordt bedoeld met assimilatie van plaats?</p>",
          "back": "<p>Een klank past zich aan aan de plaats van articulatie van de klank ernaast.</p><p>Bijvoorbeeld <i>i<b>n</b>pakken</i>: de alveolaire [n] wordt een bilabiale [m] voor de bilabiale [p].</p>",
          "image": null,
          "alt": "",
          "num": 49,
          "theory": "<p>Voorbeelden: <i>i<b>n</b>pakken</i>, <i>o<b>n</b>weer</i>, <i>aa<b>n</b>jagen</i>, <i>i<b>n</b>kopen</i>, <i>i<b>n</b> Parijs</i>. In <i>i<b>n</b>pakken</i> wordt de alveolaire [n] een bilabiale [m] voor de [p].</p>"
        },
        {
          "type": "mc",
          "code": "KLC2D57V1",
          "title": "Processen – stem of plaats",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 59",
          "question": "<p>Bij <i>ij<b>s</b>beer</i> wordt [ʔɛi<u>s</u>beːɹ] uitgesproken als [ʔɛi<u>z</u>beːɹ]. Hier spreek je van assimilatie van …</p>",
          "answers": [
            {
              "text": "stem",
              "correct": true
            },
            {
              "text": "plaats",
              "correct": false
            }
          ],
          "num": 50,
          "theory": "<p>[s] is stemloos en [b] is stemhebbend. Door assimilatie worden beide stemhebbend: de [s] wordt een [z]. De plaats verandert niet.</p>"
        },
        {
          "type": "card",
          "code": "KLC2D54V2",
          "title": "Processen – definitie",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 54",
          "front": "<p>Wat is assimilatie?</p>",
          "back": "<p>Een fonologisch proces dat ervoor zorgt dat aangrenzende klanken, die normaalgesproken van elkaar verschillen in kenmerken, worden geproduceerd op een manier dat ze meer gelijk aan elkaar worden.</p>",
          "image": null,
          "alt": "",
          "num": 51,
          "theory": "<p>Het is een aanpassingsproces: naburige klanken gaan één of meer kenmerken delen. De reden is uitspraakgemak. Er is assimilatie van stem en van plaats.</p>"
        },
        {
          "type": "mc",
          "code": "KLC2D65V1",
          "title": "Processen – stem of plaats",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 66",
          "question": "<p>Bij <i>o<b>n</b>weer</i> wordt [ʔɔ<u>n</u>ʋeːɾ] uitgesproken als [ʔɔ<u>ɱ</u>ʋeːɾ]. Hier spreek je van assimilatie van …</p>",
          "answers": [
            {
              "text": "stem",
              "correct": false
            },
            {
              "text": "plaats",
              "correct": true
            }
          ],
          "num": 52,
          "theory": "<p>[n] is alveolair en [ʋ] is labiodentaal. Door assimilatie worden beide labiodentaal: de [n] wordt een [ɱ]. De stem verandert niet.</p>"
        },
        {
          "type": "card",
          "code": "KLC2D53V3",
          "title": "Processen – fonologische processen",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 53",
          "front": "<p>Welk fonologisch proces ontbreekt?</p><p>Fonologische processen die klanken kunnen beïnvloeden:<br>assimilatie – coarticulatie – <b>[…]</b></p>",
          "back": "<p>assimilatie – coarticulatie – <b>reductie</b></p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welk fonologisch proces ontbreekt?",
            "label": "Fonologische processen die klanken kunnen beïnvloeden",
            "parts": [
              "assimilatie",
              "coarticulatie",
              "reductie"
            ],
            "hide": 2,
            "opt": []
          },
          "num": 53,
          "theory": "<p>De dia noemt drie fonologische processen die klanken kunnen beïnvloeden: assimilatie, coarticulatie en reductie.</p>"
        },
        {
          "type": "mc",
          "code": "KLC2D63V2",
          "title": "Processen – stem of plaats",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 63",
          "question": "<p>Als assimilatie ervoor zorgt dat beide klanken bilabiaal zijn, heb je het over assimilatie van …</p>",
          "answers": [
            {
              "text": "stem",
              "correct": false
            },
            {
              "text": "plaats",
              "correct": true
            }
          ],
          "num": 54,
          "theory": "<p>Bilabiaal is een plaats van articulatie. Voorbeeld: inpakken, waar de alveolaire [n] een bilabiale [m] wordt voor de bilabiale [p].</p>"
        },
        {
          "type": "mc",
          "code": "KLC2D60V1",
          "title": "Processen – stem of plaats",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 61",
          "question": "<p>Bij <i>op <b>z</b>ee</i> wordt [ʔɔp<u>z</u>eː] uitgesproken als [ʔɔp<u>s</u>eː]. Hier spreek je van assimilatie van …</p>",
          "answers": [
            {
              "text": "stem",
              "correct": true
            },
            {
              "text": "plaats",
              "correct": false
            }
          ],
          "num": 55,
          "theory": "<p>[p] is stemloos en [z] is stemhebbend. Door assimilatie worden beide stemloos: de [z] wordt een [s]. De plaats verandert niet.</p>"
        },
        {
          "type": "mc",
          "code": "KLC2D64V1",
          "title": "Processen – woordgrenzen",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 64",
          "question": "<p>Spelen woordgrenzen een rol bij assimilatie?</p>",
          "answers": [
            {
              "text": "ja",
              "correct": false
            },
            {
              "text": "nee",
              "correct": true
            }
          ],
          "note": "Assimilatie gaat ook over een woordgrens heen: <i>i<b>n</b>pakken</i> [ʔɪmpɑkə] en <i>i<b>n</b> Parijs</i> [ʔɪmpaɾɛis] krijgen allebei een [m].",
          "num": 56,
          "theory": "<p>Assimilatie gaat ook over een woordgrens heen: <i>i<b>n</b>pakken</i> en <i>i<b>n</b> Parijs</i> krijgen allebei een [m] voor de [p]. (Deze vraag heeft al een toelichting op de site.)</p>"
        },
        {
          "type": "mc",
          "code": "KLC2D67V1",
          "title": "Processen – stem of plaats",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 68",
          "question": "<p>Bij <i>aa<b>n</b>jagen</i> wordt [ʔaː<u>n</u>jaːxə] uitgesproken als [ʔaː<u>ɲ</u>jaːxə]. Hier spreek je van assimilatie van …</p>",
          "answers": [
            {
              "text": "stem",
              "correct": false
            },
            {
              "text": "plaats",
              "correct": true
            }
          ],
          "num": 57,
          "theory": "<p>[n] is alveolair en [j] is palataal. Door assimilatie worden beide palataal: de [n] wordt een [ɲ]. De stem verandert niet.</p>"
        },
        {
          "type": "mc",
          "code": "KLC2D61V2",
          "title": "Processen – stem of plaats",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 61",
          "question": "<p>Als assimilatie ervoor zorgt dat beide klanken stemloos zijn, heb je het over assimilatie van …</p>",
          "answers": [
            {
              "text": "stem",
              "correct": true
            },
            {
              "text": "plaats",
              "correct": false
            }
          ],
          "num": 58,
          "theory": "<p>Stemloos en stemhebbend zijn kenmerken van stem. Voorbeeld: op zee, waar de [z] een [s] wordt na de stemloze [p].</p>"
        },
        {
          "type": "card",
          "code": "KLC2D70V1",
          "title": "Processen – soorten assimilatie",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 70",
          "front": "<p>Wat is progressieve assimilatie?</p>",
          "back": "<p>Een klank past zich aan aan de klank ervóór. Bijvoorbeeld <i>op<b>z</b>et</i>: de [z] wordt [s] na de stemloze [p].</p>",
          "image": null,
          "alt": "",
          "num": 59,
          "theory": "<p>Voorbeelden: <i>op<b>z</b>et</i>, <i>af<b>z</b>ien</i>, <i>af<b>v</b>al</i>. De eerste klank blijft gelijk en verandert de tweede: in <i>op<b>z</b>et</i> wordt de [z] een [s] na de stemloze [p].</p>"
        },
        {
          "type": "card",
          "code": "KLC2D74V1",
          "title": "Processen – soorten assimilatie",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 74",
          "front": "<p>Wat is interne assimilatie?</p>",
          "back": "<p>Assimilatie binnen een woord. Bijvoorbeeld <i>ij<b>s</b>beer</i>, <i>o<b>n</b>weer</i>.</p>",
          "image": null,
          "alt": "",
          "num": 60,
          "theory": "<p>Voorbeelden: <i>ij<b>s</b>beer</i> en <i>o<b>n</b>weer</i>. De twee klanken staan in hetzelfde woord.</p>"
        },
        {
          "type": "card",
          "code": "KLC2D71V1",
          "title": "Processen – soorten assimilatie",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 71",
          "front": "<p>Wat is regressieve assimilatie?</p>",
          "back": "<p>Een klank past zich aan aan de klank erna. Bijvoorbeeld <i>a<b>s</b>bak</i>: de [s] wordt [z] voor de stemhebbende [b].</p>",
          "image": null,
          "alt": "",
          "num": 61,
          "theory": "<p>Voorbeelden: <i>a<b>s</b>bak</i>, <i>brui<b>k</b>baar</i>, <i>i<b>n</b>pakken</i>. De tweede klank blijft gelijk en verandert de eerste: in <i>a<b>s</b>bak</i> wordt de [s] een [z] voor de stemhebbende [b].</p>"
        },
        {
          "type": "card",
          "code": "KLC2D75V1",
          "title": "Processen – soorten assimilatie",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 75",
          "front": "<p>Wat is externe assimilatie?</p>",
          "back": "<p>Assimilatie over een woordgrens heen. Bijvoorbeeld <i>i<b>n</b> Parijs</i>, <i>op <b>z</b>ee</i>.</p>",
          "image": null,
          "alt": "",
          "num": 62,
          "theory": "<p>Voorbeelden: <i>i<b>n</b> Parijs</i> en <i>op <b>z</b>ee</i>. De twee klanken staan in verschillende woorden. Woordgrenzen houden assimilatie niet tegen.</p>"
        },
        {
          "type": "card",
          "code": "KLC2D72V1",
          "title": "Processen – soorten assimilatie",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 72",
          "front": "<p>Wat is partiële assimilatie?</p>",
          "back": "<p>Een klank neemt één of enkele kenmerken van de buurklank over, maar wordt niet helemaal gelijk. Bijvoorbeeld <i>ij<b>s</b>beer</i>: [s] wordt [z], alleen de stem verandert.</p>",
          "image": null,
          "alt": "",
          "num": 63,
          "theory": "<p>Voorbeelden: <i>ij<b>s</b>beer</i>, <i>i<b>n</b>pakken</i>, <i>op <b>z</b>ee</i>. In <i>ij<b>s</b>beer</i> wordt [s] een [z]: alleen de stem verandert, het blijft een andere klank dan [b].</p>"
        },
        {
          "type": "card",
          "code": "KLC2D73V1",
          "title": "Processen – soorten assimilatie",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 73",
          "front": "<p>Wat is totale assimilatie?</p>",
          "back": "<p>Een klank wordt helemaal gelijk aan de buurklank. Bijvoorbeeld <i>o<b>p</b>bod</i>: de [p] wordt [b].</p>",
          "image": null,
          "alt": "",
          "num": 64,
          "theory": "<p>Voorbeelden: <i>i<b>n</b>maken</i> en <i>o<b>p</b>bod</i>. In <i>o<b>p</b>bod</i> wordt de [p] een [b] voor de [b]; in <i>i<b>n</b>maken</i> wordt de [n] een [m] voor de [m].</p>"
        },
        {
          "type": "drag",
          "code": "KLC2D75V2",
          "title": "Processen – soorten assimilatie",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 75",
          "question": "Sleep elk voorbeeld naar de juiste soort assimilatie.",
          "size": {
            "width": 900,
            "height": 470
          },
          "bg": "images/KLC2D75V2.webp",
          "hint": "Sleep de voorbeelden naar de vakjes. Op een telefoon kun je ook eerst een voorbeeld en dan een vakje aantikken. Met het toetsenbord: Tab naar een voorbeeld en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.22,
              "y": 42.55,
              "w": 25.94,
              "h": 14.38,
              "single": false,
              "correct": [
                0,
                1
              ],
              "label": ""
            },
            {
              "x": 51.67,
              "y": 42.55,
              "w": 25.94,
              "h": 14.38,
              "single": false,
              "correct": [
                3,
                2
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "ijsbeer",
              "x": 2.22,
              "y": 5.32,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "onweer",
              "x": 18.33,
              "y": 5.32,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "op zee",
              "x": 34.44,
              "y": 5.32,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "in Parijs",
              "x": 50.56,
              "y": 5.32,
              "w": 8,
              "h": 2.6
            }
          ],
          "num": 65,
          "theory": "<p>Staan de twee klanken in hetzelfde woord, dan is het intern. Zit er een woordgrens (een spatie) tussen, dan is het extern.</p>"
        },
        {
          "type": "drag",
          "code": "KLC2D71V2",
          "title": "Processen – soorten assimilatie",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 71",
          "question": "Sleep elk voorbeeld naar de juiste soort assimilatie.",
          "size": {
            "width": 900,
            "height": 470
          },
          "bg": "images/KLC2D71V2.webp",
          "hint": "Sleep de voorbeelden naar de vakjes. Op een telefoon kun je ook eerst een voorbeeld en dan een vakje aantikken. Met het toetsenbord: Tab naar een voorbeeld en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.22,
              "y": 42.55,
              "w": 25.94,
              "h": 14.38,
              "single": false,
              "correct": [
                1,
                4,
                0
              ],
              "label": ""
            },
            {
              "x": 51.67,
              "y": 42.55,
              "w": 25.94,
              "h": 14.38,
              "single": false,
              "correct": [
                5,
                2,
                3
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "afval",
              "x": 2.22,
              "y": 5.32,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "opzet",
              "x": 18.33,
              "y": 5.32,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "bruikbaar",
              "x": 34.44,
              "y": 5.32,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "inpakken",
              "x": 50.56,
              "y": 5.32,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "afzien",
              "x": 66.67,
              "y": 5.32,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "asbak",
              "x": 82.78,
              "y": 5.32,
              "w": 8,
              "h": 2.6
            }
          ],
          "num": 66,
          "theory": "<p>Kijk welke klank verandert. Verandert de tweede klank (door de klank ervoor), dan is het progressief. Verandert de eerste klank (door de klank erna), dan is het regressief.</p>"
        },
        {
          "type": "drag",
          "code": "KLC2D73V2",
          "title": "Processen – soorten assimilatie",
          "cat": "Processen",
          "ref": "Zie: week 1, college 2, dia 73",
          "question": "Sleep elk voorbeeld naar de juiste soort assimilatie.",
          "size": {
            "width": 900,
            "height": 470
          },
          "bg": "images/KLC2D73V2.webp",
          "hint": "Sleep de voorbeelden naar de vakjes. Op een telefoon kun je ook eerst een voorbeeld en dan een vakje aantikken. Met het toetsenbord: Tab naar een voorbeeld en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.22,
              "y": 42.55,
              "w": 25.94,
              "h": 14.38,
              "single": false,
              "correct": [
                4,
                3,
                0
              ],
              "label": ""
            },
            {
              "x": 51.67,
              "y": 42.55,
              "w": 25.94,
              "h": 14.38,
              "single": false,
              "correct": [
                1,
                2
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "op zee",
              "x": 2.22,
              "y": 5.32,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "inmaken",
              "x": 18.33,
              "y": 5.32,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "opbod",
              "x": 34.44,
              "y": 5.32,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "inpakken",
              "x": 50.56,
              "y": 5.32,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "ijsbeer",
              "x": 66.67,
              "y": 5.32,
              "w": 8,
              "h": 2.6
            }
          ],
          "num": 67,
          "theory": "<p>Kijk of de twee klanken na de assimilatie precies gelijk zijn. In inmaken ([mm]) en opbod ([bb]) is dat zo: totaal. In inpakken ([mp]) blijven het twee verschillende klanken: partieel.</p>"
        }
      ]
    },
    {
      "id": "c4",
      "title": "College 4",
      "week": "Week 3 · hoorcollege 3",
      "sub": "Geluid en de akoestiek van spraak",
      "items": [
        {
          "type": "mc",
          "code": "KLC4D20V1",
          "title": "Geluid – wat is geluid",
          "cat": "Geluid",
          "ref": "Zie: week 3, college 4, dia 20",
          "theory": "<p>Geluid = trillingen die zich in een golfbeweging verplaatsen (meestal door lucht) en die het menselijk oor kan waarnemen. Trillende lucht zorgt voor variatie in luchtdruk: verhoogde en verlaagde luchtdruk wisselen elkaar af.</p>",
          "question": "<p>Als je praat, laat je de lucht trillen. Die trillingen verplaatsen zich als een golf door de lucht naar het oor van de luisteraar. Wat verandert er in de lucht waardoor we geluid horen?</p>",
          "answers": [
            {
              "text": "De luchtdruk: die wordt afwisselend hoger en lager.",
              "correct": true
            },
            {
              "text": "De temperatuur van de lucht.",
              "correct": false
            },
            {
              "text": "De kleur van de lucht.",
              "correct": false
            },
            {
              "text": "De hoeveelheid zuurstof in de lucht.",
              "correct": false
            }
          ],
          "num": 1
        },
        {
          "type": "blanks",
          "code": "KLC4D20V2",
          "title": "Geluid – wat is geluid",
          "cat": "Geluid",
          "ref": "Zie: week 3, college 4, dia 20",
          "theory": "<p>Wat we horen als geluid, is variatie in luchtdruk: de lucht wordt afwisselend samengedrukt (hogere druk) en verdund (lagere druk).</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "Geluid zijn trillingen die zich in een golfbeweging verplaatsen. Trillende lucht zorgt voor variatie in "
            },
            {
              "blank": [
                "luchtdruk",
                "druk"
              ]
            },
            {
              "text": "."
            }
          ],
          "correct": "luchtdruk",
          "image": null,
          "alt": "",
          "num": 2
        },
        {
          "type": "mc",
          "code": "KLC4D21V1",
          "title": "Geluid – pure toon",
          "cat": "Geluid",
          "ref": "Zie: week 3, college 4, dia 21",
          "theory": "<p>Een pure toon is periodiek: na T seconde is de luchtdruk terug op het beginpunt en volgt een identieke trilling. Die tijd T heet de periode.</p>",
          "question": "<p>De eenvoudigste soort geluid is een pure toon (sinustoon). Die is periodiek: na een vaste tijd T is de luchtdruk weer terug bij het beginpunt. Wat gebeurt er daarna?</p>",
          "answers": [
            {
              "text": "Er volgt een precies dezelfde trilling.",
              "correct": true
            },
            {
              "text": "De toon stopt.",
              "correct": false
            },
            {
              "text": "Er volgt een trilling die twee keer zo snel is.",
              "correct": false
            },
            {
              "text": "De luchtdruk blijft vanaf dan gelijk.",
              "correct": false
            }
          ],
          "num": 3
        },
        {
          "type": "drag",
          "code": "KLC4D23V1",
          "title": "Geluid – meten en horen",
          "cat": "Geluid",
          "ref": "Zie: week 3, college 4, dia 23",
          "theory": "<p>Frequentie (aantal trillingen per seconde) hoor je als toonhoogte, amplitude (hoe groot de drukverschillen zijn) als luidheid, en de tijd als duur.</p>",
          "question": "Een geluidsgolf kun je meten (fysische grootheid). Wat je meet, hoor je op een bepaalde manier (perceptie). Sleep bij elke grootheid wat je ervan hoort.",
          "size": {
            "width": 900,
            "height": 333
          },
          "bg": "images/KLC4D23V1.webp",
          "hint": "Sleep de woorden naar de vakjes. Op een telefoon kun je ook eerst een woord en dan een vakje aantikken. Met het toetsenbord: Tab naar een woord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 38.89,
              "y": 37.54,
              "w": 15.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 38.89,
              "y": 57.36,
              "w": 15.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 38.89,
              "y": 77.18,
              "w": 15.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "toonhoogte",
              "x": 2.22,
              "y": 7.51,
              "w": 14,
              "h": 2.6
            },
            {
              "text": "duur",
              "x": 28.78,
              "y": 7.51,
              "w": 14,
              "h": 2.6
            },
            {
              "text": "luidheid",
              "x": 55.33,
              "y": 7.51,
              "w": 14,
              "h": 2.6
            }
          ],
          "num": 4
        },
        {
          "type": "card",
          "code": "KLC4D23V2",
          "title": "Geluid – periode",
          "cat": "Geluid",
          "ref": "Zie: week 3, college 4, dia 23",
          "theory": "<p>Hoe korter de periode, hoe meer trillingen er in één seconde passen, en hoe hoger dus de frequentie.</p>",
          "front": "<p>Wat is de periode van een geluidsgolf?</p>",
          "back": "<p>De tijd waarin één cyclus (één volledige trilling) zich afspeelt, in seconden.</p>",
          "image": null,
          "alt": "",
          "num": 5
        },
        {
          "type": "blanks",
          "code": "KLC4D27V1",
          "title": "Geluid – frequentie",
          "cat": "Geluid",
          "ref": "Zie: week 3, college 4, dia 27",
          "theory": "<p>Hertz = het aantal trillingen (cycli, oscillaties) per seconde. Een toon van 100 Hz trilt 100 keer per seconde.</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "Frequentie meet je in hertz (Hz). 1 Hz = 1 "
            },
            {
              "blank": [
                "trilling",
                "cyclus",
                "trillingen",
                "cycli",
                "oscillatie",
                "oscillaties"
              ]
            },
            {
              "text": " per seconde."
            }
          ],
          "correct": "trilling",
          "image": null,
          "alt": "",
          "num": 6
        },
        {
          "type": "mc",
          "code": "KLC4D27V2",
          "title": "Geluid – frequentie",
          "cat": "Geluid",
          "ref": "Zie: week 3, college 4, dia 27",
          "theory": "<p>Frequentie = aantal trillingen per seconde, in Hz. 300 trillingen per seconde = 300 Hz. Hoe meer trillingen per seconde, hoe hoger de toon klinkt.</p>",
          "question": "<p>Een pure toon trilt 300 keer per seconde. Wat is de frequentie van die toon?</p>",
          "answers": [
            {
              "text": "300 Hz",
              "correct": true
            },
            {
              "text": "3 Hz",
              "correct": false
            },
            {
              "text": "300 dB",
              "correct": false
            },
            {
              "text": "30 Hz",
              "correct": false
            }
          ],
          "num": 7
        },
        {
          "type": "mc",
          "code": "KLC4D25V1",
          "title": "Geluid – oscillogram",
          "cat": "Geluid",
          "ref": "Zie: week 3, college 4, dia 25",
          "theory": "<p>Een oscillogram registreert de trilling van de luchtdeeltjes. Je ziet de amplitude (wat we horen als luidheid), het type golfvorm en de duur van geluiden.</p>",
          "question": "<p>Een oscillogram is een plaatje van de trilling van de luchtdeeltjes door de tijd: van links naar rechts loopt de tijd, en hoe hoger de uitslag omhoog en omlaag, hoe groter de amplitude. Wat kun je dus aflezen aan een oscillogram?</p>",
          "answers": [
            {
              "text": "De amplitude (luidheid), de vorm van de golf en de duur van een geluid.",
              "correct": true
            },
            {
              "text": "Alleen de toonhoogte.",
              "correct": false
            },
            {
              "text": "Waar de tong in de mond staat.",
              "correct": false
            },
            {
              "text": "Welke taal er gesproken wordt.",
              "correct": false
            }
          ],
          "num": 8
        },
        {
          "type": "mc",
          "code": "KLC4D28V1",
          "title": "Geluid – gehoor",
          "cat": "Geluid",
          "ref": "Zie: week 3, college 4, dia 28",
          "theory": "<p>Het menselijk gehoor neemt frequenties waar tussen 20 Hz en 20.000 Hz (= 20 kHz). Als je ouder wordt, neemt dat af, tot ongeveer 40 Hz – 15.000 Hz.</p>",
          "question": "<p>Niet elke frequentie kunnen we horen. Een jong mens hoort van heel lage tonen tot heel hoge (fluit)tonen. Tussen welke frequenties ligt het menselijk gehoor?</p>",
          "answers": [
            {
              "text": "20 Hz – 20.000 Hz",
              "correct": true
            },
            {
              "text": "1 Hz – 100 Hz",
              "correct": false
            },
            {
              "text": "100 Hz – 500 Hz",
              "correct": false
            },
            {
              "text": "20.000 Hz – 100.000 Hz",
              "correct": false
            }
          ],
          "num": 9
        },
        {
          "type": "mc",
          "code": "KLC4D29V1",
          "title": "Geluid – frequenties in spraak",
          "cat": "Geluid",
          "ref": "Zie: week 3, college 4, dia 29",
          "theory": "<p>De belangrijkste frequenties in spraak liggen ongeveer tussen 100 en 5000 Hz. Onder 100 Hz noemen we laag, boven 5000 Hz hoog.</p>",
          "question": "<p>We horen van 20 tot 20.000 Hz, maar spraak gebruikt maar een deel daarvan. Tussen welke frequenties liggen de belangrijkste frequenties in spraak?</p>",
          "answers": [
            {
              "text": "Ongeveer 100 – 5000 Hz",
              "correct": true
            },
            {
              "text": "Ongeveer 20 – 50 Hz",
              "correct": false
            },
            {
              "text": "Ongeveer 10.000 – 20.000 Hz",
              "correct": false
            },
            {
              "text": "Ongeveer 5000 – 15.000 Hz",
              "correct": false
            }
          ],
          "num": 10
        },
        {
          "type": "blanks",
          "code": "KLC4D30V1",
          "title": "Geluid – luidheid",
          "cat": "Geluid",
          "ref": "Zie: week 3, college 4, dia 30",
          "theory": "<p>Decibel (dB) is een logaritmische eenheid voor de intensiteit van een geluid ten opzichte van een referentie. Bij dB SPL is die referentie de grens van het menselijk gehoor (20 micropascal).</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "De amplitude (wat we horen als luidheid) druk je uit in "
            },
            {
              "blank": [
                "decibel",
                "dB"
              ]
            },
            {
              "text": " (dB)."
            }
          ],
          "correct": "decibel",
          "image": null,
          "alt": "",
          "num": 11
        },
        {
          "type": "drag",
          "code": "KLC4D30V2",
          "title": "Geluid – decibelschaal",
          "cat": "Geluid",
          "ref": "Zie: week 3, college 4, dia 30",
          "theory": "<p>0 dB SPL = de grens van wat we kunnen horen; de meeste spraak ligt tussen 65 en 70 dB SPL; 130 dB SPL is de pijngrens.</p>",
          "question": "Op de decibelschaal (dB SPL) is 0 dB de zachtste toon die we nog kunnen horen. Sleep bij elk getal wat erbij hoort.",
          "size": {
            "width": 900,
            "height": 333
          },
          "bg": "images/KLC4D30V2.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 38.89,
              "y": 37.54,
              "w": 17.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 38.89,
              "y": 57.36,
              "w": 17.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 38.89,
              "y": 77.18,
              "w": 17.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "pijngrens",
              "x": 2.22,
              "y": 7.51,
              "w": 16,
              "h": 2.6
            },
            {
              "text": "grens van wat we horen",
              "x": 32.33,
              "y": 7.51,
              "w": 16,
              "h": 2.6
            },
            {
              "text": "de meeste spraak",
              "x": 62.44,
              "y": 7.51,
              "w": 16,
              "h": 2.6
            }
          ],
          "num": 12
        },
        {
          "type": "mc",
          "code": "KLC4D31V1",
          "title": "Geluid – decibelschaal",
          "cat": "Geluid",
          "ref": "Zie: week 3, college 4, dia 31",
          "theory": "<p>Een verhoging van 10 dB komt overeen met een verdubbeling van de waargenomen luidheid.</p>",
          "question": "<p>De decibelschaal is logaritmisch: een stapje erbij is meer dan je denkt. Hoeveel harder klinkt een geluid dat 10 dB luider is?</p>",
          "answers": [
            {
              "text": "Ongeveer twee keer zo hard.",
              "correct": true
            },
            {
              "text": "Tien keer zo hard.",
              "correct": false
            },
            {
              "text": "Een klein beetje harder: 10%.",
              "correct": false
            },
            {
              "text": "Honderd keer zo hard.",
              "correct": false
            }
          ],
          "num": 13
        },
        {
          "type": "mc",
          "code": "KLC4D20V3",
          "title": "Geluid – wat is geluid",
          "cat": "Geluid",
          "ref": "Zie: week 3, college 4, dia 20",
          "theory": "<p>Geluid = trillingen die zich in een golfbeweging verplaatsen (meestal door lucht) en die door het menselijk oor kunnen worden waargenomen.</p>",
          "question": "<p>Wat is geluid?</p>",
          "answers": [
            {
              "text": "Trillingen die zich in een golfbeweging verplaatsen en die het oor kan waarnemen.",
              "correct": true
            },
            {
              "text": "Lucht die van de longen naar buiten stroomt.",
              "correct": false
            },
            {
              "text": "De beweging van de tong in de mond.",
              "correct": false
            },
            {
              "text": "Een verandering in de temperatuur van de lucht.",
              "correct": false
            }
          ],
          "num": 14
        },
        {
          "type": "mc",
          "code": "KLC4D36V1",
          "title": "Frequenties – geluid in spraak",
          "cat": "Frequenties",
          "ref": "Zie: week 3, college 4, dia 36",
          "theory": "<p>In spraak trilt de lucht door periodieke variatie van de luchtdruk in het spraakkanaal. Dat komt door het periodiek open en dicht gaan van de glottis.</p>",
          "question": "<p>In spraak trilt de lucht door het periodiek open en dicht gaan van een opening in het strottenhoofd. Welke opening is dat?</p>",
          "answers": [
            {
              "text": "De glottis (de ruimte tussen de stembanden).",
              "correct": true
            },
            {
              "text": "De neusholte.",
              "correct": false
            },
            {
              "text": "De opening tussen de lippen.",
              "correct": false
            },
            {
              "text": "De luchtpijp.",
              "correct": false
            }
          ],
          "num": 15
        },
        {
          "type": "mc",
          "code": "KLC4D37V1",
          "title": "Frequenties – tonen in spraak",
          "cat": "Frequenties",
          "ref": "Zie: week 3, college 4, dia 37",
          "theory": "<p>Spraak bestaat uit complexe tonen. Een complexe toon is een combinatie van pure tonen, bijvoorbeeld 100, 200, 300 en 400 Hz tegelijk.</p>",
          "question": "<p>Een pure toon heeft één frequentie. Spraak bestaat niet uit pure tonen. Uit wat voor tonen bestaat spraak dan?</p>",
          "answers": [
            {
              "text": "Uit complexe tonen: een combinatie van meerdere frequenties tegelijk.",
              "correct": true
            },
            {
              "text": "Ook uit pure tonen, maar dan hardere.",
              "correct": false
            },
            {
              "text": "Uit tonen zonder frequentie.",
              "correct": false
            },
            {
              "text": "Uit één toon die steeds van frequentie wisselt.",
              "correct": false
            }
          ],
          "num": 16
        },
        {
          "type": "blanks",
          "code": "KLC4D37V2",
          "title": "Frequenties – laagste frequentie",
          "cat": "Frequenties",
          "ref": "Zie: week 3, college 4, dia 37",
          "theory": "<p>De grondtoon (f0, fundamental frequency) is de laagste frequentie in een complexe geluidsgolf: de frequentie waarmee de stembanden trillen. We horen hem als de toonhoogte van de stem.</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "De laagste frequentie in een complexe toon heet de "
            },
            {
              "blank": [
                "grondtoon",
                "fundamental frequency",
                "f0"
              ]
            },
            {
              "text": " (f0). Dat is de frequentie waarmee de stembanden trillen."
            }
          ],
          "correct": "grondtoon",
          "image": null,
          "alt": "",
          "num": 17
        },
        {
          "type": "mc",
          "code": "KLC4D37V3",
          "title": "Frequenties – grondtoon",
          "cat": "Frequenties",
          "ref": "Zie: week 3, college 4, dia 37",
          "theory": "<p>De f0 is de frequentie waarmee de stembanden trillen en wordt waargenomen als de toonhoogte van de stem.</p>",
          "question": "<p>Hoe snel je stembanden trillen, bepaalt de grondtoon (f0). Hoe nemen we de f0 waar?</p>",
          "answers": [
            {
              "text": "Als de toonhoogte van de stem.",
              "correct": true
            },
            {
              "text": "Als de luidheid van de stem.",
              "correct": false
            },
            {
              "text": "Als de duur van een klank.",
              "correct": false
            },
            {
              "text": "Als de klankkleur van een klinker.",
              "correct": false
            }
          ],
          "num": 18
        },
        {
          "type": "mc",
          "code": "KLC4D40V1",
          "title": "Frequenties – boventonen",
          "cat": "Frequenties",
          "ref": "Zie: week 3, college 4, dia 40",
          "theory": "<p>Boventonen zijn veelvouden van de f0: f0 × 2, f0 × 3, enzovoort. Bij f0 = 120 Hz: 240, 360, 480 Hz … De amplitude van de boventonen neemt af: de f0 is het luidst.</p>",
          "question": "<p>Boven de grondtoon klinken boventonen (harmonics). Dat zijn veelvouden van de f0: bij een f0 van 100 Hz is de 2e boventoon 200 Hz en de 3e 300 Hz. Wat is de 3e boventoon bij een f0 van 120 Hz?</p>",
          "answers": [
            {
              "text": "360 Hz",
              "correct": true
            },
            {
              "text": "240 Hz",
              "correct": false
            },
            {
              "text": "123 Hz",
              "correct": false
            },
            {
              "text": "480 Hz",
              "correct": false
            }
          ],
          "num": 19
        },
        {
          "type": "blanks",
          "code": "KLC4D37V4",
          "title": "Frequenties – veelvouden van de f0",
          "cat": "Frequenties",
          "ref": "Zie: week 3, college 4, dia 37",
          "theory": "<p>Een complexe toon = grondtoon (f0) + boventonen. De boventonen liggen op 2 × f0, 3 × f0, enzovoort.</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "De "
            },
            {
              "blank": [
                "boventonen",
                "harmonics",
                "boventoon"
              ]
            },
            {
              "text": " (harmonics) zijn veelvouden van de f0."
            }
          ],
          "correct": "boventonen",
          "image": null,
          "alt": "",
          "num": 20
        },
        {
          "type": "drag",
          "code": "KLC4D40V2",
          "title": "Frequenties – gemiddelde f0",
          "cat": "Frequenties",
          "ref": "Zie: week 3, college 4, dia 40",
          "theory": "<p>Gemiddelde f0: mannen 100–150 Hz, vrouwen 190–220 Hz.</p>",
          "question": "Mannen hebben gemiddeld langere stembanden dan vrouwen, en langere stembanden trillen langzamer. Sleep bij elke groep de gemiddelde f0.",
          "size": {
            "width": 900,
            "height": 267
          },
          "bg": "images/KLC4D40V2.webp",
          "hint": "Sleep de getallen naar de vakjes. Op een telefoon kun je ook eerst een getal en dan een vakje aantikken. Met het toetsenbord: Tab naar een getal en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 38.89,
              "y": 46.82,
              "w": 11.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 38.89,
              "y": 71.54,
              "w": 11.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "190 – 220 Hz",
              "x": 2.22,
              "y": 9.36,
              "w": 10,
              "h": 2.6
            },
            {
              "text": "100 – 150 Hz",
              "x": 21.67,
              "y": 9.36,
              "w": 10,
              "h": 2.6
            }
          ],
          "num": 21
        },
        {
          "type": "drag",
          "code": "KLC4D43V1",
          "title": "Spraakproductie – drie stappen",
          "cat": "Spraakproductie",
          "ref": "Zie: week 3, college 4, dia 43",
          "theory": "<p>Power-source-filter-theorie: de longen leveren de luchtstroom (power), de trillende stembanden maken het geluid (source), en het spraakkanaal vormt dat geluid (filter) tot spraak.</p>",
          "question": "Spraak maken gaat in drie stappen: energie, dan een geluidsbron, dan een filter dat het geluid vormt. Sleep bij elk lichaamsdeel zijn rol.",
          "size": {
            "width": 900,
            "height": 333
          },
          "bg": "images/KLC4D43V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 44.44,
              "y": 37.54,
              "w": 16.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 44.44,
              "y": 57.36,
              "w": 16.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 44.44,
              "y": 77.18,
              "w": 16.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "filter",
              "x": 2.22,
              "y": 7.51,
              "w": 15,
              "h": 2.6
            },
            {
              "text": "source (geluidsbron)",
              "x": 30.56,
              "y": 7.51,
              "w": 15,
              "h": 2.6
            },
            {
              "text": "power (energiebron)",
              "x": 58.89,
              "y": 7.51,
              "w": 15,
              "h": 2.6
            }
          ],
          "num": 22
        },
        {
          "type": "mc",
          "code": "KLC4D42V1",
          "title": "Spraakproductie – subsystemen",
          "cat": "Spraakproductie",
          "ref": "Zie: week 3, college 4, dia 42",
          "theory": "<p>Subglottaal = energiebron (spierspanning, luchtaanvoer van de longen); glottaal = geluidsbron (trillende stembanden); supraglottaal = filter (resonantie in de vocal tract).</p>",
          "question": "<p>Je kent de drie subsystemen van spraak: subglottaal, glottaal en supraglottaal. In welk subsysteem zit het filter: de resonantie in de keel-, mond- en neusholte?</p>",
          "answers": [
            {
              "text": "Supraglottaal",
              "correct": true
            },
            {
              "text": "Subglottaal",
              "correct": false
            },
            {
              "text": "Glottaal",
              "correct": false
            },
            {
              "text": "In geen van de drie",
              "correct": false
            }
          ],
          "num": 23
        },
        {
          "type": "mc",
          "code": "KLC4D44V1",
          "title": "Spraakproductie – het filter",
          "cat": "Spraakproductie",
          "ref": "Zie: week 3, college 4, dia 44",
          "theory": "<p>Het filter versterkt of dempt specifieke frequenties. Zo ontstaan de klanken die wij herkennen als spraak.</p>",
          "question": "<p>Het supraglottale (articulatorische) systeem vormt het brongeluid. De stand van tong, kaak en lippen verschilt per klank. Wat doet die stand met het brongeluid?</p>",
          "answers": [
            {
              "text": "Hij versterkt of dempt bepaalde frequenties.",
              "correct": true
            },
            {
              "text": "Hij maakt het brongeluid alleen harder.",
              "correct": false
            },
            {
              "text": "Hij laat de stembanden sneller trillen.",
              "correct": false
            },
            {
              "text": "Niets: het geluid komt ongewijzigd naar buiten.",
              "correct": false
            }
          ],
          "num": 24
        },
        {
          "type": "mc",
          "code": "KLC4D45V1",
          "title": "Spraakproductie – drie klinkers",
          "cat": "Spraakproductie",
          "ref": "Zie: week 3, college 4, dia 45",
          "theory": "<p>Hetzelfde brongeluid + verschillende filters = verschillende klanken.</p>",
          "question": "<p>Je zegt [i], [a] en [u] op dezelfde toonhoogte. Het brongeluid uit je stembanden is dan steeds hetzelfde. Waardoor klinken de drie klinkers toch verschillend?</p>",
          "answers": [
            {
              "text": "Door een ander filter: tong, kaak en lippen staan steeds anders.",
              "correct": true
            },
            {
              "text": "Door een andere grondtoon (f0).",
              "correct": false
            },
            {
              "text": "Doordat de longen steeds anders blazen.",
              "correct": false
            },
            {
              "text": "Doordat de stembanden steeds anders trillen.",
              "correct": false
            }
          ],
          "num": 25
        },
        {
          "type": "mc",
          "code": "KLC4D46V1",
          "title": "Resonantie – pieken in het spectrum",
          "cat": "Resonantie",
          "ref": "Zie: week 3, college 4, dia 46",
          "theory": "<p>Formanten zijn concentraties (pieken) van energie op het spectrum. Ze weerspiegelen de resonantiefrequenties van het spraakkanaal die door het filter worden gemaakt. We nummeren ze van laag naar hoog: F1, F2, F3.</p>",
          "question": "<p>Het filter versterkt sommige frequenties. Daardoor ontstaan op het spectrum pieken: concentraties van energie. Hoe heten die pieken?</p>",
          "answers": [
            {
              "text": "Formanten",
              "correct": true
            },
            {
              "text": "Boventonen",
              "correct": false
            },
            {
              "text": "Grondtonen",
              "correct": false
            },
            {
              "text": "Decibellen",
              "correct": false
            }
          ],
          "num": 26
        },
        {
          "type": "mc",
          "code": "KLC4D47V1",
          "title": "Resonantie – waarneming",
          "cat": "Resonantie",
          "ref": "Zie: week 3, college 4, dia 47",
          "theory": "<p>Formanten gebruiken we bij het waarnemen van klinkers: ze zijn verantwoordelijk voor de waargenomen klankkleur (vowel quality).</p>",
          "question": "<p>Formanten zijn de pieken die het filter maakt. Omdat elke stand van tong, kaak en lippen andere formanten geeft, gebruiken we ze bij het waarnemen van een bepaald soort klanken. Welke?</p>",
          "answers": [
            {
              "text": "Klinkers: formanten bepalen de klankkleur van een klinker.",
              "correct": true
            },
            {
              "text": "Alleen plofklanken.",
              "correct": false
            },
            {
              "text": "De toonhoogte van een zin.",
              "correct": false
            },
            {
              "text": "De luidheid van een woord.",
              "correct": false
            }
          ],
          "num": 27
        },
        {
          "type": "card",
          "code": "KLC4D46V2",
          "title": "Resonantie – definitie",
          "cat": "Resonantie",
          "ref": "Zie: week 3, college 4, dia 46",
          "theory": "<p>Let op het verschil: boventonen komen uit de bron (veelvouden van de f0), formanten komen van het filter.</p>",
          "front": "<p>Wat zijn formanten?</p>",
          "back": "<p>Concentraties (pieken) van energie op het spectrum: de resonantiefrequenties van het spraakkanaal, gemaakt door het filter.</p>",
          "image": null,
          "alt": "",
          "num": 28
        },
        {
          "type": "drag",
          "code": "KLC4D57V1",
          "title": "Resonantie – formanten en articulatie",
          "cat": "Resonantie",
          "ref": "Zie: week 3, college 4, dia 57",
          "theory": "<p>F1 = hoogte van tong en kaak (openheid); F2 = hoe ver naar voren de tong staat (voor – midden – achter); F3 = lipronding.</p>",
          "question": "Elke formant hangt samen met één onderdeel van de articulatie van een klinker. Sleep bij elke formant waarmee hij samenhangt.",
          "size": {
            "width": 900,
            "height": 393
          },
          "bg": "images/KLC4D57V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 15.56,
              "y": 47.07,
              "w": 23.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 15.56,
              "y": 63.87,
              "w": 23.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 15.56,
              "y": 80.66,
              "w": 23.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "hoogte van tong en kaak",
              "x": 2.22,
              "y": 6.36,
              "w": 22,
              "h": 2.6
            },
            {
              "text": "lipronding",
              "x": 43.0,
              "y": 6.36,
              "w": 22,
              "h": 2.6
            },
            {
              "text": "hoe ver naar voren de tong staat",
              "x": 2.22,
              "y": 21.63,
              "w": 22,
              "h": 2.6
            }
          ],
          "num": 29
        },
        {
          "type": "blanks",
          "code": "KLC4D57V2",
          "title": "Resonantie – F1",
          "cat": "Resonantie",
          "ref": "Zie: week 3, college 4, dia 57",
          "theory": "<p>F1 hangt omgekeerd samen met de hoogte van tong en kaak: hoe hoger de tong en kaak (hoe geslotener de klinker), hoe lager de F1.</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "Bij [i] staat de tong hoog, bij [a] laag. [i] heeft een F1 van ongeveer 300 Hz, [a] van ongeveer 800 Hz. Dus: hoe hoger de tong, hoe "
            },
            {
              "blank": [
                "lager",
                "lage"
              ]
            },
            {
              "text": " de F1."
            }
          ],
          "correct": "lager",
          "image": null,
          "alt": "",
          "num": 30
        },
        {
          "type": "blanks",
          "code": "KLC4D57V3",
          "title": "Resonantie – F2",
          "cat": "Resonantie",
          "ref": "Zie: week 3, college 4, dia 57",
          "theory": "<p>Hoe verder de tong naar voren staat, hoe hoger de F2. Voorklinkers ([i], [e]) hebben een hoge F2, achterklinkers ([u], [o]) een lage.</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "Bij [i] staat de tong voorin, bij [u] achterin. [i] heeft een F2 van ongeveer 2500 Hz, [u] van ongeveer 900 Hz. Dus: hoe verder naar voren de tong, hoe "
            },
            {
              "blank": [
                "hoger",
                "hoge"
              ]
            },
            {
              "text": " de F2."
            }
          ],
          "correct": "hoger",
          "image": null,
          "alt": "",
          "num": 31
        },
        {
          "type": "mc",
          "code": "KLC4D57V4",
          "title": "Resonantie – F3",
          "cat": "Resonantie",
          "ref": "Zie: week 3, college 4, dia 57",
          "theory": "<p>F3 hangt samen met lipronding: hoe meer lipronding, hoe lager de F3. [i] en [y] verschillen alleen in ronding.</p>",
          "question": "<p>Hoe meer je je lippen rondt, hoe lager de F3. Welke klinker heeft daarom een lagere F3: [i] (ongerond) of [y] (gerond)?</p>",
          "answers": [
            {
              "text": "<span class=\"ipa\">[y]</span>",
              "correct": true
            },
            {
              "text": "<span class=\"ipa\">[i]</span>",
              "correct": false
            },
            {
              "text": "Ze hebben precies dezelfde F3.",
              "correct": false
            }
          ],
          "num": 32
        },
        {
          "type": "mc",
          "code": "KLC4D68V1",
          "title": "Resonantie – formantwaarden",
          "cat": "Resonantie",
          "ref": "Zie: week 3, college 4, dia 68",
          "theory": "<p>Een hoge F1 betekent een lage tong en kaak: een open klinker zoals [a] (F1 ≈ 800 Hz). Gesloten klinkers zoals [i] en [u] hebben een lage F1 (≈ 300 Hz).</p>",
          "question": "<p>Een klinker heeft een hoge F1 (ongeveer 800 Hz). Je weet: hoe hoger de tong, hoe lager de F1. Welke klinker is het waarschijnlijk?</p>",
          "answers": [
            {
              "text": "<span class=\"ipa\">[a]</span>",
              "correct": true
            },
            {
              "text": "<span class=\"ipa\">[i]</span>",
              "correct": false
            },
            {
              "text": "<span class=\"ipa\">[u]</span>",
              "correct": false
            },
            {
              "text": "<span class=\"ipa\">[y]</span>",
              "correct": false
            }
          ],
          "num": 33
        },
        {
          "type": "mc",
          "code": "KLC4D68V2",
          "title": "Resonantie – formantwaarden",
          "cat": "Resonantie",
          "ref": "Zie: week 3, college 4, dia 68",
          "theory": "<p>Lage F1 = hoge tong (gesloten); hoge F2 = tong voorin. Gesloten voorklinker: [i] (F1 ≈ 300, F2 ≈ 2500). [u] heeft ook een lage F1, maar een lage F2 (≈ 900).</p>",
          "question": "<p>Een klinker heeft een lage F1 (ongeveer 300 Hz) en een hoge F2 (ongeveer 2500 Hz). Welke klinker is het?</p>",
          "answers": [
            {
              "text": "<span class=\"ipa\">[i]</span>",
              "correct": true
            },
            {
              "text": "<span class=\"ipa\">[u]</span>",
              "correct": false
            },
            {
              "text": "<span class=\"ipa\">[a]</span>",
              "correct": false
            },
            {
              "text": "<span class=\"ipa\">[ə]</span>",
              "correct": false
            }
          ],
          "num": 34
        },
        {
          "type": "mc",
          "code": "KLC4D58V1",
          "title": "Resonantie – waarom meten",
          "cat": "Resonantie",
          "ref": "Zie: week 3, college 4, dia 58",
          "theory": "<p>Ons gehoor is niet objectief (McGurk-effect). Oscillogrammen en spectrogrammen geven een visuele weergave van spraak; je kunt ze aflezen in plaats van keer op keer te luisteren.</p>",
          "question": "<p>Bij het McGurk-effect hoor je een andere klank als je naar de mond van de spreker kijkt dan als je je ogen dichtdoet, terwijl het geluid precies hetzelfde is. Wat laat dit zien?</p>",
          "answers": [
            {
              "text": "Ons gehoor is niet objectief; daarom zijn metingen zoals oscillogrammen en spectrogrammen nuttig.",
              "correct": true
            },
            {
              "text": "Dat oscillogrammen onbetrouwbaar zijn.",
              "correct": false
            },
            {
              "text": "Dat we beter kunnen kijken dan luisteren.",
              "correct": false
            },
            {
              "text": "Dat formanten niet bestaan.",
              "correct": false
            }
          ],
          "num": 35
        },
        {
          "type": "drag",
          "code": "KLC4D51V1",
          "title": "Spectrogram – spectrogram",
          "cat": "Spectrogram",
          "ref": "Zie: week 3, college 4, dia 51",
          "theory": "<p>Spectrogram: tijd op de x-as, frequentie op de y-as, en de intensiteit (z-as) als donkerheid: hoe donkerder, hoe meer energie in die frequentieband.</p>",
          "question": "Een spectrogram laat drie dingen tegelijk zien. Sleep bij elk onderdeel wat het weergeeft.",
          "size": {
            "width": 900,
            "height": 333
          },
          "bg": "images/KLC4D51V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 38.89,
              "y": 37.54,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 38.89,
              "y": 57.36,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 38.89,
              "y": 77.18,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "frequentie (Hz)",
              "x": 2.22,
              "y": 7.51,
              "w": 12,
              "h": 2.6
            },
            {
              "text": "intensiteit (dB)",
              "x": 25.22,
              "y": 7.51,
              "w": 12,
              "h": 2.6
            },
            {
              "text": "tijd (s)",
              "x": 48.22,
              "y": 7.51,
              "w": 12,
              "h": 2.6
            }
          ],
          "num": 36
        },
        {
          "type": "drag",
          "code": "KLC4D52V1",
          "title": "Spectrogram – golfvormen",
          "cat": "Spectrogram",
          "ref": "Zie: week 3, college 4, dia 52",
          "theory": "<p>Periodieke golfvormen herhalen zichzelf over een periode T: stemhebbende klanken (klinkers, glijklanken, nazalen, lateralen). Niet-periodieke golfvormen zijn onregelmatig: fricatieven, ruis.</p>",
          "question": "Stemhebbende klanken maken een regelmatige (periodieke) golf, omdat de stembanden regelmatig trillen. Ruis is onregelmatig. Sleep elke soort klank naar de juiste golfvorm.",
          "size": {
            "width": 900,
            "height": 385
          },
          "bg": "images/KLC4D52V1.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.22,
              "y": 42.86,
              "w": 25.94,
              "h": 12.5,
              "single": false,
              "correct": [
                5,
                3,
                1,
                0
              ],
              "label": ""
            },
            {
              "x": 51.67,
              "y": 42.86,
              "w": 25.94,
              "h": 12.5,
              "single": false,
              "correct": [
                2,
                4
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "glijklanken",
              "x": 2.22,
              "y": 6.49,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "lateralen",
              "x": 18.11,
              "y": 6.49,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "fricatieven",
              "x": 34.0,
              "y": 6.49,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "nazalen",
              "x": 49.89,
              "y": 6.49,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "ruis",
              "x": 65.78,
              "y": 6.49,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "klinkers",
              "x": 81.67,
              "y": 6.49,
              "w": 8,
              "h": 2.6
            }
          ],
          "num": 37
        },
        {
          "type": "mc",
          "code": "KLC4D53V1",
          "title": "Spectrogram – klinkers",
          "cat": "Spectrogram",
          "ref": "Zie: week 3, college 4, dia 53",
          "theory": "<p>Klinkers: periodiek (complex) signaal. De duur varieert (onder andere met spreeksnelheid): sjwa ≈ 50 ms, korte klinkers ≈ 100 ms, lange klinkers ≈ 300 ms.</p>",
          "question": "<p>Een klinker herken je in een oscillogram aan een periodieke golf. De duur verschilt per soort klinker. Welke rij is goed (van kort naar lang)?</p>",
          "answers": [
            {
              "text": "sjwa ≈ 50 ms – korte klinker ≈ 100 ms – lange klinker ≈ 300 ms",
              "correct": true
            },
            {
              "text": "korte klinker ≈ 50 ms – sjwa ≈ 100 ms – lange klinker ≈ 300 ms",
              "correct": false
            },
            {
              "text": "sjwa ≈ 5 ms – korte klinker ≈ 10 ms – lange klinker ≈ 30 ms",
              "correct": false
            },
            {
              "text": "alle klinkers duren even lang: ≈ 100 ms",
              "correct": false
            }
          ],
          "num": 38
        },
        {
          "type": "card",
          "code": "KLC4D61V1",
          "title": "Spectrogram – klinkers",
          "cat": "Spectrogram",
          "ref": "Zie: week 3, college 4, dia 61",
          "theory": "<p>Zo vind je in [sɑkduk] de klinkers: de grote regelmatige golven met duidelijke formanten. De [s] is ruis (niet-periodiek), de [d] een kleine regelmatige golf (stemhebbend).</p>",
          "front": "<p>Hoe herken je een klinker in een oscillogram, en hoe in een spectrogram?</p>",
          "back": "<p>Oscillogram: een periodieke geluidsgolf, meestal groter (luider) dan de medeklinkers.</p><p>Spectrogram: aan de formanten (donkere horizontale banden).</p>",
          "image": null,
          "alt": "",
          "num": 39
        },
        {
          "type": "mc",
          "code": "KLC4D65V1",
          "title": "Spectrogram – plofklanken",
          "cat": "Spectrogram",
          "ref": "Zie: week 3, college 4, dia 65",
          "theory": "<p>Stemloze plofklank: een periode zonder spectrale energie (de complete luchtafsluiting), gevolgd door het loslaten van de constrictie (de plof).</p>",
          "question": "<p>Bij een stemloze plofklank, zoals [p] in [apa], is de mond even helemaal dicht en trillen de stembanden niet. Hoe ziet dat eruit in een spectrogram?</p>",
          "answers": [
            {
              "text": "Een stukje zonder energie (wit), gevolgd door de plof als de mond opengaat.",
              "correct": true
            },
            {
              "text": "Een stuk met heel veel ruis in de hoge frequenties.",
              "correct": false
            },
            {
              "text": "Duidelijke formanten, net als bij een klinker.",
              "correct": false
            },
            {
              "text": "Een continue donkere balk onderin.",
              "correct": false
            }
          ],
          "num": 40
        },
        {
          "type": "mc",
          "code": "KLC4D65V2",
          "title": "Spectrogram – plofklanken",
          "cat": "Spectrogram",
          "ref": "Zie: week 3, college 4, dia 65",
          "theory": "<p>Stemhebbende plofklank: tijdens de hele afsluiting is er een continue periodieke component in de lage frequenties (de stembanden trillen).</p>",
          "question": "<p>Bij [b] in [aba] is de mond ook even dicht, maar de stembanden trillen door. Wat zie je dan tijdens de afsluiting in het spectrogram?</p>",
          "answers": [
            {
              "text": "Een continue periodieke component in de lage frequenties.",
              "correct": true
            },
            {
              "text": "Helemaal niets: een wit stuk.",
              "correct": false
            },
            {
              "text": "Ruis in de hoge frequenties rond 5000 Hz.",
              "correct": false
            },
            {
              "text": "Drie duidelijke formanten.",
              "correct": false
            }
          ],
          "num": 41
        },
        {
          "type": "mc",
          "code": "KLC4D66V1",
          "title": "Spectrogram – fricatieven",
          "cat": "Spectrogram",
          "ref": "Zie: week 3, college 4, dia 66",
          "theory": "<p>[s]: energie rond 5500 Hz. [x]: energie rond 1500 Hz. [f]: ruis redelijk evenredig verdeeld over het hele spectrum.</p>",
          "question": "<p>Fricatieven zijn ruis. Waar die ruis zit, hangt af van de plaats: hoe verder vooraan de vernauwing (en hoe kleiner de ruimte ervoor), hoe hoger de ruis. Bij welke fricatief zit de energie rond 5500 Hz?</p>",
          "answers": [
            {
              "text": "<span class=\"ipa\">[s]</span>",
              "correct": true
            },
            {
              "text": "<span class=\"ipa\">[x]</span>",
              "correct": false
            },
            {
              "text": "<span class=\"ipa\">[f]</span>",
              "correct": false
            },
            {
              "text": "<span class=\"ipa\">[h]</span>",
              "correct": false
            }
          ],
          "num": 42
        },
        {
          "type": "drag",
          "code": "KLC4D66V2",
          "title": "Spectrogram – fricatieven",
          "cat": "Spectrogram",
          "ref": "Zie: week 3, college 4, dia 66",
          "theory": "<p>[s] ≈ 5500 Hz, [x] ≈ 1500 Hz, [f] redelijk evenredig verdeeld.</p>",
          "question": "Sleep bij elke stemloze fricatief hoe zijn ruis eruitziet in een spectrogram.",
          "size": {
            "width": 900,
            "height": 393
          },
          "bg": "images/KLC4D66V2.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 11.11,
              "y": 47.07,
              "w": 18.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 11.11,
              "y": 63.87,
              "w": 18.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 11.11,
              "y": 80.66,
              "w": 18.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "energie rond 5500 Hz",
              "x": 2.22,
              "y": 6.36,
              "w": 17,
              "h": 2.6
            },
            {
              "text": "ruis over het hele spectrum",
              "x": 34.11,
              "y": 6.36,
              "w": 17,
              "h": 2.6
            },
            {
              "text": "energie rond 1500 Hz",
              "x": 2.22,
              "y": 21.63,
              "w": 17,
              "h": 2.6
            }
          ],
          "num": 43
        },
        {
          "type": "blanks",
          "code": "KLC4D66V3",
          "title": "Spectrogram – fricatieven",
          "cat": "Spectrogram",
          "ref": "Zie: week 3, college 4, dia 66",
          "theory": "<p>Stemhebbende fricatieven: in de lage frequenties zie je de voice bar. Bij stemloze fricatieven ontbreekt die.</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "Bij een stemhebbende fricatief zoals [z] trillen de stembanden mee. In het spectrogram zie je dan onderin, in de lage frequenties, een donkere balk: de "
            },
            {
              "blank": [
                "voice bar",
                "voicebar",
                "stembalk"
              ]
            },
            {
              "text": "."
            }
          ],
          "correct": "voice bar",
          "image": null,
          "alt": "",
          "num": 44
        },
        {
          "type": "mc",
          "code": "KLC4D64V1",
          "title": "Spectrogram – klinkerovergangen",
          "cat": "Spectrogram",
          "ref": "Zie: week 3, college 4, dia 64",
          "theory": "<p>De formantovergangen tussen medeklinker en klinker verschillen per plaats van articulatie (bilabiaal /ba/, alveolair /da/, velair /ga/).</p>",
          "question": "<p>Als een medeklinker overgaat in een klinker, buigen de formanten even af: een klinkerovergang. Die buiging is anders bij een bilabiale, alveolaire en velaire medeklinker. Wat kun je dus uit een klinkerovergang afleiden?</p>",
          "answers": [
            {
              "text": "De plaats van articulatie van de medeklinker ervoor.",
              "correct": true
            },
            {
              "text": "Of de spreker een man of een vrouw is.",
              "correct": false
            },
            {
              "text": "Hoe luid de klinker is.",
              "correct": false
            },
            {
              "text": "Of de klinker lang of kort is.",
              "correct": false
            }
          ],
          "num": 45
        }
      ]
    },
    {
      "id": "c5",
      "title": "College 5",
      "week": "Week 3 · hoorcollege 4",
      "sub": "Stemvorming en prosodie",
      "items": [
        {
          "type": "blanks",
          "code": "KLC5D7V1",
          "title": "Strottenhoofd – namen",
          "cat": "Strottenhoofd",
          "ref": "Zie: week 3, college 5, dia 7",
          "theory": "<p>Larynx = strottenhoofd. Daaronder zit de trachea (luchtpijp). De larynx hoort bij het glottale systeem.</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "De stembanden zitten in het strottenhoofd. Het Latijnse woord voor strottenhoofd is "
            },
            {
              "blank": [
                "larynx"
              ]
            },
            {
              "text": "."
            }
          ],
          "correct": "larynx",
          "image": null,
          "alt": "",
          "num": 1
        },
        {
          "type": "mc",
          "code": "KLC5D7V2",
          "title": "Strottenhoofd – namen",
          "cat": "Strottenhoofd",
          "ref": "Zie: week 3, college 5, dia 7",
          "theory": "<p>Trachea = luchtpijp. Via de trachea komt de lucht uit de longen bij de larynx.</p>",
          "question": "<p>De larynx (het strottenhoofd) zit boven op de buis die naar de longen loopt. Hoe heet die buis?</p>",
          "answers": [
            {
              "text": "De trachea (luchtpijp)",
              "correct": true
            },
            {
              "text": "De farynx (keelholte)",
              "correct": false
            },
            {
              "text": "De slokdarm",
              "correct": false
            },
            {
              "text": "De epiglottis",
              "correct": false
            }
          ],
          "num": 2
        },
        {
          "type": "mc",
          "code": "KLC5D7V3",
          "title": "Strottenhoofd – subsysteem",
          "cat": "Strottenhoofd",
          "ref": "Zie: week 3, college 5, dia 7",
          "theory": "<p>De larynx, met de stembanden en de glottis, hoort bij het glottale systeem.</p>",
          "question": "<p>Spraak heeft drie subsystemen: subglottaal (onder de stembanden), glottaal (de stembanden) en supraglottaal (erboven). Bij welk subsysteem hoort de larynx?</p>",
          "answers": [
            {
              "text": "Het glottale systeem",
              "correct": true
            },
            {
              "text": "Het subglottale systeem",
              "correct": false
            },
            {
              "text": "Het supraglottale systeem",
              "correct": false
            },
            {
              "text": "Bij geen van de drie",
              "correct": false
            }
          ],
          "num": 3
        },
        {
          "type": "drag",
          "code": "KLC5D8V1",
          "title": "Strottenhoofd – functies",
          "cat": "Strottenhoofd",
          "ref": "Zie: week 3, college 5, dia 8",
          "theory": "<p>De larynx helpt bij: het reguleren van de ademhaling (de stembanden verwijden), voorkomen dat we ons verslikken (de epiglottis, het strottenklepje, gaat omlaag) en stemvorming.</p>",
          "question": "De larynx doet meer dan alleen geluid maken. Sleep bij elke functie hoe de larynx dat doet.",
          "size": {
            "width": 900,
            "height": 393
          },
          "bg": "images/KLC5D8V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 32.22,
              "y": 47.07,
              "w": 18.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 32.22,
              "y": 63.87,
              "w": 18.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 32.22,
              "y": 80.66,
              "w": 18.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "de epiglottis gaat omlaag",
              "x": 2.22,
              "y": 6.36,
              "w": 17,
              "h": 2.6
            },
            {
              "text": "de stembanden trillen",
              "x": 34.11,
              "y": 6.36,
              "w": 17,
              "h": 2.6
            },
            {
              "text": "de stembanden verwijden",
              "x": 2.22,
              "y": 21.63,
              "w": 17,
              "h": 2.6
            }
          ],
          "num": 4
        },
        {
          "type": "drag",
          "code": "KLC5D9V1",
          "title": "Strottenhoofd – kraakbeen",
          "cat": "Strottenhoofd",
          "ref": "Zie: week 3, college 5, dia 9",
          "theory": "<p>Vooraanzicht: tong(kraak)been bovenaan, schildkraakbeen (thyroid cartilage) groot in het midden, ringkraakbeen (cricoid cartilage) eronder. Achteraanzicht: epiglottis (strotklepje) bovenaan, bekerkraakbeentjes (arytenoid cartilage) achterin.</p>",
          "question": "Het strottenhoofd bestaat uit kraakbeen, met erboven het tongbeen. Links zie je het strottenhoofd van voren, rechts van achteren. Sleep elke naam naar het juiste vak.",
          "size": {
            "width": 900,
            "height": 628
          },
          "bg": "images/KLC5D9V1.webp",
          "hint": "Sleep de namen naar de vakjes. Op een telefoon kun je ook eerst een naam en dan een vakje aantikken. Met het toetsenbord: Tab naar een naam en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 41.56,
              "y": 26.91,
              "w": 9.56,
              "h": 4.06,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 3.44,
              "y": 65.92,
              "w": 10.0,
              "h": 3.56,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 3.44,
              "y": 84.24,
              "w": 10.0,
              "h": 3.5,
              "single": true,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 82.78,
              "y": 39.65,
              "w": 8.81,
              "h": 4.0,
              "single": true,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 79.67,
              "y": 64.17,
              "w": 10.75,
              "h": 4.19,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "tongbeen",
              "x": 2.22,
              "y": 3.98,
              "w": 10.5,
              "h": 2.6
            },
            {
              "text": "bekerkraakbeentje",
              "x": 22.56,
              "y": 3.98,
              "w": 10.5,
              "h": 2.6
            },
            {
              "text": "schildkraakbeen",
              "x": 42.89,
              "y": 3.98,
              "w": 10.5,
              "h": 2.6
            },
            {
              "text": "ringkraakbeen",
              "x": 63.22,
              "y": 3.98,
              "w": 10.5,
              "h": 2.6
            },
            {
              "text": "epiglottis",
              "x": 2.22,
              "y": 13.54,
              "w": 10.5,
              "h": 2.6
            }
          ],
          "num": 5
        },
        {
          "type": "mc",
          "code": "KLC5D10V1",
          "title": "Strottenhoofd – stembanden",
          "cat": "Strottenhoofd",
          "ref": "Zie: week 3, college 5, dia 10",
          "theory": "<p>De stembanden lopen tussen het schildkraakbeen (thyroid cartilage) en het bekerkraakbeentje (arytenoid cartilage).</p>",
          "question": "<p>De stembanden lopen van het schildkraakbeen (voorin) naar de kleine kraakbeentjes achterin, die kunnen draaien en zo de stembanden openen en sluiten. Hoe heten die kraakbeentjes?</p>",
          "answers": [
            {
              "text": "De bekerkraakbeentjes (arytenoid cartilage)",
              "correct": true
            },
            {
              "text": "De ringkraakbeentjes (cricoid cartilage)",
              "correct": false
            },
            {
              "text": "De tongbeentjes",
              "correct": false
            },
            {
              "text": "De epiglottis",
              "correct": false
            }
          ],
          "num": 6
        },
        {
          "type": "blanks",
          "code": "KLC5D10V2",
          "title": "Strottenhoofd – stembanden",
          "cat": "Strottenhoofd",
          "ref": "Zie: week 3, college 5, dia 10",
          "theory": "<p>Glottis = de ruimte tussen de stembanden (de stemspleet). Daarom heet het subsysteem van de stembanden het glottale systeem.</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "De ruimte tussen de stembanden heet de stemspleet of "
            },
            {
              "blank": [
                "glottis"
              ]
            },
            {
              "text": "."
            }
          ],
          "correct": "glottis",
          "image": null,
          "alt": "",
          "num": 7
        },
        {
          "type": "mc",
          "code": "KLC5D11V1",
          "title": "Strottenhoofd – stembanden",
          "cat": "Strottenhoofd",
          "ref": "Zie: week 3, college 5, dia 11",
          "theory": "<p>Boven de stembanden liggen de 'false' vocal folds. Die worden onder andere gebruikt bij keelzang (throat singing) en metal growling en screaming.</p>",
          "question": "<p>Boven de echte stembanden liggen nog twee plooien. Die trillen bij gewone spraak niet mee. Hoe heten ze?</p>",
          "answers": [
            {
              "text": "De 'false' vocal folds (valse stembanden)",
              "correct": true
            },
            {
              "text": "De bekerkraakbeentjes",
              "correct": false
            },
            {
              "text": "De epiglottis",
              "correct": false
            },
            {
              "text": "De trachea",
              "correct": false
            }
          ],
          "num": 8
        },
        {
          "type": "drag",
          "code": "KLC5D15V1",
          "title": "Stemvorming – standen",
          "cat": "Stemvorming",
          "ref": "Zie: week 3, college 5, dia 15",
          "theory": "<p>Drie standen van de stembanden: A aangespannen = stemvorming (trilling); B ontspannen = normale ademhaling; C verwijd = diepe ademhaling.</p>",
          "question": "De stembanden kunnen in drie standen staan. Sleep bij elke stand waarvoor hij gebruikt wordt.",
          "size": {
            "width": 900,
            "height": 333
          },
          "bg": "images/KLC5D15V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 27.78,
              "y": 37.54,
              "w": 16.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 27.78,
              "y": 57.36,
              "w": 16.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 27.78,
              "y": 77.18,
              "w": 16.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "normale ademhaling",
              "x": 2.22,
              "y": 7.51,
              "w": 15,
              "h": 2.6
            },
            {
              "text": "diepe ademhaling",
              "x": 30.56,
              "y": 7.51,
              "w": 15,
              "h": 2.6
            },
            {
              "text": "stemvorming (trilling)",
              "x": 58.89,
              "y": 7.51,
              "w": 15,
              "h": 2.6
            }
          ],
          "num": 9
        },
        {
          "type": "mc",
          "code": "KLC5D16V1",
          "title": "Stemvorming – trilling",
          "cat": "Stemvorming",
          "ref": "Zie: week 3, college 5, dia 16",
          "theory": "<p>Zenuwimpulsen voor elke opening en sluiting gaan niet snel genoeg. Bij aangespannen stembanden + luchtstroom vindt de trilling automatisch plaats.</p>",
          "question": "<p>De stembanden trillen honderden keren per seconde. Sturen je hersenen voor elke trilling een seintje?</p>",
          "answers": [
            {
              "text": "Nee: bij aangespannen stembanden en een luchtstroom ontstaat de trilling vanzelf.",
              "correct": true
            },
            {
              "text": "Ja, elke trilling wordt apart door een zenuw aangestuurd.",
              "correct": false
            },
            {
              "text": "Ja, maar alleen bij hoge tonen.",
              "correct": false
            },
            {
              "text": "Nee, de stembanden trillen altijd, ook als je niet praat.",
              "correct": false
            }
          ],
          "num": 10
        },
        {
          "type": "mc",
          "code": "KLC5D18V1",
          "title": "Stemvorming – Bernoulli",
          "cat": "Stemvorming",
          "ref": "Zie: week 3, college 5, dia 18",
          "theory": "<p>Bernoulli-principe: de lage luchtdruk tussen de stembanden trekt ze weer naar elkaar toe. Daarna bouwt de subglottale druk weer op tot de stembanden opengaan. Die cyclus herhaalt zich.</p>",
          "question": "<p>Lucht uit de longen duwt de gesloten stembanden open. Daarna stroomt de lucht snel tussen de stembanden door. Snel stromende lucht geeft een lage druk. Wat doet die lage druk?</p>",
          "answers": [
            {
              "text": "Hij trekt de stembanden weer naar elkaar toe.",
              "correct": true
            },
            {
              "text": "Hij duwt de stembanden nog verder uit elkaar.",
              "correct": false
            },
            {
              "text": "Hij laat de longen leeglopen.",
              "correct": false
            },
            {
              "text": "Niets: de stembanden blijven open.",
              "correct": false
            }
          ],
          "num": 11
        },
        {
          "type": "blanks",
          "code": "KLC5D18V2",
          "title": "Stemvorming – Bernoulli",
          "cat": "Stemvorming",
          "ref": "Zie: week 3, college 5, dia 18",
          "theory": "<p>aDDuctie = sluiting van de stembanden (Denk: Dicht). aBDuctie = opening.</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "Het sluiten van de stembanden heet "
            },
            {
              "blank": [
                "adductie"
              ]
            },
            {
              "text": ", het openen heet "
            },
            {
              "blank": [
                "abductie"
              ]
            },
            {
              "text": "."
            }
          ],
          "correct": "adductie / abductie",
          "image": null,
          "alt": "",
          "num": 12
        },
        {
          "type": "card",
          "code": "KLC5D17V1",
          "title": "Stemvorming – MEAD-theorie",
          "cat": "Stemvorming",
          "ref": "Zie: week 3, college 5, dia 17",
          "theory": "<p>De MEAD-theorie werd beargumenteerd door Van den Berg (1958), aan de RUG. Volgens die theorie hoeven de stembanden niet voor elke trilling rechtstreeks aangestuurd te worden.</p>",
          "front": "<p>Wat drijft de stemvorming aan volgens de myo-elastisch-aerodynamische theorie (MEAD-theorie)?</p>",
          "back": "<p>Het luchtdrukverschil onder en boven de stembanden</p><p>de aanspanning van de stembanden</p><p>het Bernoulli-effect.</p>",
          "image": null,
          "alt": "",
          "num": 13
        },
        {
          "type": "drag",
          "code": "KLC5D20V1",
          "title": "Stemvorming – fonatietypes",
          "cat": "Stemvorming",
          "ref": "Zie: week 3, college 5, dia 20",
          "theory": "<p>Modaal = volledige sluiting, de standaardsetting tijdens spraak. Stemloos = glottis open. Breathy = stembanden iets van elkaar af, trillen bij veel lucht (Engels ahead [əɦɛd]). Falsetto = incomplete sluiting, alleen het bovenste deel trilt. Creak/vocal fry (gelaryngaliseerd) = volledige sluiting, gesloten segment langer dan open segment.</p>",
          "question": "Er zijn verschillende manieren van stemgeven (fonatietypes). Sleep bij elk type de beschrijving.",
          "size": {
            "width": 900,
            "height": 585
          },
          "bg": "images/KLC5D20V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 27.78,
              "y": 41.88,
              "w": 21.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 27.78,
              "y": 53.16,
              "w": 21.25,
              "h": 3.25,
              "single": true,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 27.78,
              "y": 64.44,
              "w": 21.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 27.78,
              "y": 75.73,
              "w": 21.25,
              "h": 3.25,
              "single": true,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 27.78,
              "y": 87.01,
              "w": 21.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "iets uit elkaar, trilt bij veel lucht",
              "x": 2.22,
              "y": 4.27,
              "w": 20,
              "h": 2.6
            },
            {
              "text": "volledige sluiting, de gewone stem",
              "x": 39.44,
              "y": 4.27,
              "w": 20,
              "h": 2.6
            },
            {
              "text": "gesloten deel duurt langer dan open",
              "x": 2.22,
              "y": 14.53,
              "w": 20,
              "h": 2.6
            },
            {
              "text": "glottis open, stembanden ontspannen",
              "x": 39.44,
              "y": 14.53,
              "w": 20,
              "h": 2.6
            },
            {
              "text": "alleen het bovenste deel trilt",
              "x": 2.22,
              "y": 24.79,
              "w": 20,
              "h": 2.6
            }
          ],
          "num": 14
        },
        {
          "type": "mc",
          "code": "KLC5D20V2",
          "title": "Stemvorming – fonatietypes",
          "cat": "Stemvorming",
          "ref": "Zie: week 3, college 5, dia 20",
          "theory": "<p>Modaal: volledige sluiting, stembanden gespannen. Dit is de gewone stem.</p>",
          "question": "<p>Welk fonatietype is de standaardsetting van de glottis tijdens spraak?</p>",
          "answers": [
            {
              "text": "Modaal",
              "correct": true
            },
            {
              "text": "Breathy",
              "correct": false
            },
            {
              "text": "Falsetto",
              "correct": false
            },
            {
              "text": "Creak (vocal fry)",
              "correct": false
            }
          ],
          "num": 15
        },
        {
          "type": "mc",
          "code": "KLC5D22V1",
          "title": "Plofklanken – definitie",
          "cat": "Plofklanken",
          "ref": "Zie: week 3, college 5, dia 22",
          "theory": "<p>Voice onset time (VOT) = de tijd vanaf het loslaten van de constrictie van een plofklank tot het moment dat de stemvorming begint.</p>",
          "question": "<p>Bij een plofklank zoals [p] in <i><b>p</b>a</i> gaat de mond open (de plof) en daarna begint de stem voor de [a]. De tijd tussen die twee momenten heeft een naam. Welke?</p>",
          "answers": [
            {
              "text": "Voice onset time (VOT)",
              "correct": true
            },
            {
              "text": "Grondtoon (f0)",
              "correct": false
            },
            {
              "text": "Formant",
              "correct": false
            },
            {
              "text": "Periode",
              "correct": false
            }
          ],
          "num": 16
        },
        {
          "type": "card",
          "code": "KLC5D22V2",
          "title": "Plofklanken – definitie",
          "cat": "Plofklanken",
          "ref": "Zie: week 3, college 5, dia 22",
          "theory": "<p>De VOT meet je in milliseconden (ms). Het nulpunt is het loslaten van de plofklank.</p>",
          "front": "<p>Wat is voice onset time (VOT)?</p>",
          "back": "<p>De tijd vanaf het loslaten van de constrictie (de plof) van een plofklank tot het moment dat de stemvorming begint.</p>",
          "image": null,
          "alt": "",
          "num": 17
        },
        {
          "type": "drag",
          "code": "KLC5D23V1",
          "title": "Plofklanken – soorten",
          "cat": "Plofklanken",
          "ref": "Zie: week 3, college 5, dia 23",
          "theory": "<p>Negatieve VOT: stemvorming begint vóór het loslaten (prevoicing). Korte positieve VOT: 0–35 ms erna. Lange positieve VOT: 35 ms of langer erna.</p>",
          "question": "Het nulpunt van de VOT is het moment van de plof. Begint de stem al eerder, dan is de VOT negatief. Sleep bij elke soort VOT wanneer de stem begint.",
          "size": {
            "width": 900,
            "height": 393
          },
          "bg": "images/KLC5D23V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 32.22,
              "y": 47.07,
              "w": 18.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 32.22,
              "y": 63.87,
              "w": 18.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 32.22,
              "y": 80.66,
              "w": 18.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "0–35 ms na de plof",
              "x": 2.22,
              "y": 6.36,
              "w": 17,
              "h": 2.6
            },
            {
              "text": "meer dan 35 ms na de plof",
              "x": 34.11,
              "y": 6.36,
              "w": 17,
              "h": 2.6
            },
            {
              "text": "al vóór de plof (prevoicing)",
              "x": 2.22,
              "y": 21.63,
              "w": 17,
              "h": 2.6
            }
          ],
          "num": 18
        },
        {
          "type": "mc",
          "code": "KLC5D23V2",
          "title": "Plofklanken – lange positieve VOT",
          "cat": "Plofklanken",
          "ref": "Zie: week 3, college 5, dia 23",
          "theory": "<p>Een lange positieve VOT hoor je als aspiratie: een h-achtige luchtstoot na de plofklank, geschreven met ʰ: [pʰ].</p>",
          "question": "<p>Bij een lange positieve VOT (meer dan 35 ms) komt er tussen de plof en de stem een stukje lucht naar buiten, zoals in Engels pack [pʰæk]. Hoe heet dat?</p>",
          "answers": [
            {
              "text": "Aspiratie",
              "correct": true
            },
            {
              "text": "Prevoicing",
              "correct": false
            },
            {
              "text": "Assimilatie",
              "correct": false
            },
            {
              "text": "Reductie",
              "correct": false
            }
          ],
          "num": 19
        },
        {
          "type": "drag",
          "code": "KLC5D31V1",
          "title": "Plofklanken – talen",
          "cat": "Plofklanken",
          "ref": "Zie: week 3, college 5, dia 31",
          "theory": "<p>Nederlands: bek/dek negatief, pek/thee kort positief. Engels: back kort positief, pack lang positief. Duits: Deck kort positief, Tee lang positief.</p>",
          "question": "Het Nederlands gebruikt bij b/p een negatieve en een korte positieve VOT; het Engels een korte en een lange positieve VOT. Sleep elk woord naar zijn VOT (kijk naar de eerste klank).",
          "size": {
            "width": 900,
            "height": 580
          },
          "bg": "images/KLC5D31V1.webp",
          "hint": "Sleep de woorden naar de vakjes. Op een telefoon kun je ook eerst een woord en dan een vakje aantikken. Met het toetsenbord: Tab naar een woord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.22,
              "y": 39.66,
              "w": 16.69,
              "h": 20.62,
              "single": false,
              "correct": [
                0,
                4
              ],
              "label": ""
            },
            {
              "x": 35.22,
              "y": 39.66,
              "w": 16.69,
              "h": 20.62,
              "single": false,
              "correct": [
                1,
                5,
                7,
                3
              ],
              "label": ""
            },
            {
              "x": 68.11,
              "y": 39.66,
              "w": 16.69,
              "h": 20.62,
              "single": false,
              "correct": [
                2,
                6
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "NL bek",
              "x": 2.22,
              "y": 4.31,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "NL pek",
              "x": 18.11,
              "y": 4.31,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "Eng. pack",
              "x": 34.0,
              "y": 4.31,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "Du. Deck",
              "x": 49.89,
              "y": 4.31,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "NL dek",
              "x": 65.78,
              "y": 4.31,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "Eng. back",
              "x": 81.67,
              "y": 4.31,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "Du. Tee",
              "x": 2.22,
              "y": 15.52,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "NL thee",
              "x": 18.11,
              "y": 15.52,
              "w": 8,
              "h": 2.6
            }
          ],
          "num": 20
        },
        {
          "type": "mc",
          "code": "KLC5D32V1",
          "title": "Plofklanken – talen",
          "cat": "Plofklanken",
          "ref": "Zie: week 3, college 5, dia 32",
          "theory": "<p>Nederlands, Engels en Duits maken het onderscheid stemhebbend/stemloos bij plofklanken met verschillende VOT-gebieden. Engels back en Nederlands pek hebben allebei een korte positieve VOT.</p>",
          "question": "<p>Een Nederlander zegt het Engelse back met een korte positieve VOT. Hoe klinkt de [b] dan voor een Nederlandse luisteraar?</p>",
          "answers": [
            {
              "text": "Als een [p]: in het Nederlands is een korte positieve VOT een p.",
              "correct": true
            },
            {
              "text": "Als een gewone Nederlandse [b].",
              "correct": false
            },
            {
              "text": "Als een [m].",
              "correct": false
            },
            {
              "text": "Als een geaspireerde [pʰ].",
              "correct": false
            }
          ],
          "num": 21
        },
        {
          "type": "mc",
          "code": "KLC5D34V1",
          "title": "Toonhoogte – stemhoogte",
          "cat": "Toonhoogte",
          "ref": "Zie: week 3, college 5, dia 34",
          "theory": "<p>Snellere beweging van de stembanden per seconde = hogere klank = hogere Hz-waarde. Ter vergelijking: de noot A4 = 440 Hz.</p>",
          "question": "<p>De grondtoon (f0) is hoe vaak de stembanden per seconde trillen. Wat gebeurt er met de toonhoogte als de stembanden sneller trillen?</p>",
          "answers": [
            {
              "text": "De toon wordt hoger (een hogere Hz-waarde).",
              "correct": true
            },
            {
              "text": "De toon wordt lager.",
              "correct": false
            },
            {
              "text": "De toon wordt luider maar niet hoger.",
              "correct": false
            },
            {
              "text": "Er verandert niets.",
              "correct": false
            }
          ],
          "num": 22
        },
        {
          "type": "mc",
          "code": "KLC5D37V1",
          "title": "Toonhoogte – stembanden",
          "cat": "Toonhoogte",
          "ref": "Zie: week 3, college 5, dia 37",
          "theory": "<p>Stembanden: 13–17 mm bij vrouwen, 17–24 mm bij mannen. Langere (en zwaardere) stembanden trillen langzamer: een lagere stem.</p>",
          "question": "<p>Mannen hebben gemiddeld een lagere stem dan vrouwen. Hoe zit het met de lengte van hun stembanden?</p>",
          "answers": [
            {
              "text": "Langer: ongeveer 17–24 mm, bij vrouwen 13–17 mm.",
              "correct": true
            },
            {
              "text": "Korter: ongeveer 13–17 mm, bij vrouwen 17–24 mm.",
              "correct": false
            },
            {
              "text": "Even lang: het verschil zit alleen in de longen.",
              "correct": false
            },
            {
              "text": "Langer: ongeveer 17–24 cm, bij vrouwen 13–17 cm.",
              "correct": false
            }
          ],
          "num": 23
        },
        {
          "type": "drag",
          "code": "KLC5D39V1",
          "title": "Toonhoogte – stemhoogte",
          "cat": "Toonhoogte",
          "ref": "Zie: week 3, college 5, dia 39",
          "theory": "<p>Anatomisch: langere stembanden = lagere stem, zwaardere stembanden = lagere stem, verstrakking (langer en dunner door spieraanspanning). Sociaal: cultuur, je sociale netwerk, sociale connotaties (gemiddelde f0 van vrouwen: Japan 232 Hz, Nederland 191 Hz).</p>",
          "question": "Waardoor verschilt de stemhoogte per persoon? Sleep elke oorzaak naar de goede groep.",
          "size": {
            "width": 900,
            "height": 450
          },
          "bg": "images/KLC5D39V1.webp",
          "hint": "Sleep de oorzaken naar de vakjes. Op een telefoon kun je ook eerst een oorzaak en dan een vakje aantikken. Met het toetsenbord: Tab naar een oorzaak en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.22,
              "y": 51.11,
              "w": 25.94,
              "h": 12.5,
              "single": false,
              "correct": [
                1,
                2,
                3
              ],
              "label": ""
            },
            {
              "x": 51.67,
              "y": 51.11,
              "w": 25.94,
              "h": 12.5,
              "single": false,
              "correct": [
                5,
                0,
                4
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "sociaal netwerk",
              "x": 2.22,
              "y": 5.56,
              "w": 13,
              "h": 2.6
            },
            {
              "text": "lengte van de stembanden",
              "x": 27.0,
              "y": 5.56,
              "w": 13,
              "h": 2.6
            },
            {
              "text": "gewicht van de stembanden",
              "x": 51.78,
              "y": 5.56,
              "w": 13,
              "h": 2.6
            },
            {
              "text": "verstrakking",
              "x": 2.22,
              "y": 20.0,
              "w": 13,
              "h": 2.6
            },
            {
              "text": "sociale connotaties",
              "x": 27.0,
              "y": 20.0,
              "w": 13,
              "h": 2.6
            },
            {
              "text": "cultuur",
              "x": 51.78,
              "y": 20.0,
              "w": 13,
              "h": 2.6
            }
          ],
          "num": 24
        },
        {
          "type": "blanks",
          "code": "KLC5D39V2",
          "title": "Toonhoogte – stemhoogte",
          "cat": "Toonhoogte",
          "ref": "Zie: week 3, college 5, dia 39",
          "theory": "<p>Lengte en gewicht: langer of zwaarder = lager. Verstrakking: door spieraanspanning worden de stembanden langer en dunner.</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "Langere en zwaardere stembanden trillen langzamer. Langere stembanden geven dus een "
            },
            {
              "blank": [
                "lagere",
                "lager",
                "lage"
              ]
            },
            {
              "text": " stem."
            }
          ],
          "correct": "lagere",
          "image": null,
          "alt": "",
          "num": 25
        },
        {
          "type": "card",
          "code": "KLC5D40V1",
          "title": "Toonhoogte – samenvatting",
          "cat": "Toonhoogte",
          "ref": "Zie: week 3, college 5, dia 40",
          "theory": "<p>Toonhoogte verschilt per persoon, vanwege anatomische en sociaal-culturele redenen.</p>",
          "front": "<p>Waardoor wordt onze stem geproduceerd?</p>",
          "back": "<p>Een egressieve luchtstroom</p><p>wisselende drukwerkingen (MEAD-theorie)</p><p>sluiting en opening van de stembanden.</p>",
          "image": null,
          "alt": "",
          "num": 26
        },
        {
          "type": "mc",
          "code": "KLC5D45V1",
          "title": "Spraakmelodie – definitie",
          "cat": "Spraakmelodie",
          "ref": "Zie: week 3, college 5, dia 45",
          "theory": "<p>Prosodie = \"het totaal van temporele en melodische verschijnselen in spraak\" (Rietveld & Van Heuven 1997). Toonhoogte is maar één van de prosodische kenmerken.</p>",
          "question": "<p>Spraak bestaat niet alleen uit klanken, maar ook uit melodie (hoog en laag) en tijd (lang en kort, snel en langzaam). Hoe heet het geheel van die verschijnselen?</p>",
          "answers": [
            {
              "text": "Prosodie",
              "correct": true
            },
            {
              "text": "Fonotactiek",
              "correct": false
            },
            {
              "text": "Assimilatie",
              "correct": false
            },
            {
              "text": "Articulatie",
              "correct": false
            }
          ],
          "num": 27
        },
        {
          "type": "mc",
          "code": "KLC5D48V1",
          "title": "Spraakmelodie – toon",
          "cat": "Spraakmelodie",
          "ref": "Zie: week 3, college 5, dia 48",
          "theory": "<p>In toontalen maakt toon betekenisonderscheid. In het Limburgs ook: [dɑːx˦˨˧] \"dag\" tegenover [daːx˦˨] \"dagen\".</p>",
          "question": "<p>In het Mandarijn betekent [má] (hoge toon) \"moeder\", [mǎ] (dalend-stijgend) \"hennep\" en [mà] (dalend) \"paard\". Wat doet de toonhoogte hier?</p>",
          "answers": [
            {
              "text": "Betekenis onderscheiden: het zijn verschillende woorden.",
              "correct": true
            },
            {
              "text": "Een vraag aangeven.",
              "correct": false
            },
            {
              "text": "Nadruk leggen.",
              "correct": false
            },
            {
              "text": "Een woordgrens aangeven.",
              "correct": false
            }
          ],
          "num": 28
        },
        {
          "type": "mc",
          "code": "KLC5D54V1",
          "title": "Spraakmelodie – toon transcriberen",
          "cat": "Spraakmelodie",
          "ref": "Zie: week 3, college 5, dia 54",
          "theory": "<p>Tooncontouren: ˦˦ = vlak hoog, ˧˨˧ = dalend-stijgend, ˥˨ = dalend. Zo werden de vier tonen van het Mandarijn getranscribeerd.</p>",
          "question": "<p>Toon schrijf je in het IPA met streepjes achter de klank: hoe hoger het streepje, hoe hoger de toon (˥ = hoogst, ˩ = laagst). Wat betekent [ma˥˨]?</p>",
          "answers": [
            {
              "text": "Een toon die hoog begint en daalt.",
              "correct": true
            },
            {
              "text": "Een toon die laag begint en stijgt.",
              "correct": false
            },
            {
              "text": "Een vlakke, middelhoge toon.",
              "correct": false
            },
            {
              "text": "Een toon die daalt en weer stijgt.",
              "correct": false
            }
          ],
          "num": 29
        },
        {
          "type": "card",
          "code": "KLC5D46V1",
          "title": "Spraakmelodie – functies van toonhoogte",
          "cat": "Spraakmelodie",
          "ref": "Zie: week 3, college 5, dia 46",
          "theory": "<p>Toon: betekenisonderscheid. Intonatie: nadruk en vragen. Accent: klemtoon (Tíjger). Markering: een woordgrens aangeven (bijvoorbeeld Welsh, Frans).</p>",
          "front": "<p>Welke functie van toonhoogte ontbreekt?</p><p>Functies van toonhoogte:<br><b>[…]</b> – intonatie – accent – markering</p>",
          "back": "<p><b>toon (in toontalen)</b> – intonatie – accent – markering</p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welke functie van toonhoogte ontbreekt?",
            "label": "Functies van toonhoogte",
            "parts": [
              "toon (in toontalen)",
              "intonatie",
              "accent",
              "markering"
            ],
            "hide": 0,
            "opt": []
          },
          "num": 30
        },
        {
          "type": "card",
          "code": "KLC5D46V2",
          "title": "Spraakmelodie – functies van toonhoogte",
          "cat": "Spraakmelodie",
          "ref": "Zie: week 3, college 5, dia 46",
          "theory": "<p>Toon: betekenisonderscheid. Intonatie: nadruk en vragen. Accent: klemtoon (Tíjger). Markering: een woordgrens aangeven (bijvoorbeeld Welsh, Frans).</p>",
          "front": "<p>Welke functie van toonhoogte ontbreekt?</p><p>Functies van toonhoogte:<br>toon (in toontalen) – <b>[…]</b> – accent – markering</p>",
          "back": "<p>toon (in toontalen) – <b>intonatie</b> – accent – markering</p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welke functie van toonhoogte ontbreekt?",
            "label": "Functies van toonhoogte",
            "parts": [
              "toon (in toontalen)",
              "intonatie",
              "accent",
              "markering"
            ],
            "hide": 1,
            "opt": []
          },
          "num": 31
        },
        {
          "type": "card",
          "code": "KLC5D46V3",
          "title": "Spraakmelodie – functies van toonhoogte",
          "cat": "Spraakmelodie",
          "ref": "Zie: week 3, college 5, dia 46",
          "theory": "<p>Toon: betekenisonderscheid. Intonatie: nadruk en vragen. Accent: klemtoon (Tíjger). Markering: een woordgrens aangeven (bijvoorbeeld Welsh, Frans).</p>",
          "front": "<p>Welke functie van toonhoogte ontbreekt?</p><p>Functies van toonhoogte:<br>toon (in toontalen) – intonatie – <b>[…]</b> – markering</p>",
          "back": "<p>toon (in toontalen) – intonatie – <b>accent</b> – markering</p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welke functie van toonhoogte ontbreekt?",
            "label": "Functies van toonhoogte",
            "parts": [
              "toon (in toontalen)",
              "intonatie",
              "accent",
              "markering"
            ],
            "hide": 2,
            "opt": []
          },
          "num": 32
        },
        {
          "type": "card",
          "code": "KLC5D46V4",
          "title": "Spraakmelodie – functies van toonhoogte",
          "cat": "Spraakmelodie",
          "ref": "Zie: week 3, college 5, dia 46",
          "theory": "<p>Toon: betekenisonderscheid. Intonatie: nadruk en vragen. Accent: klemtoon (Tíjger). Markering: een woordgrens aangeven (bijvoorbeeld Welsh, Frans).</p>",
          "front": "<p>Welke functie van toonhoogte ontbreekt?</p><p>Functies van toonhoogte:<br>toon (in toontalen) – intonatie – accent – <b>[…]</b></p>",
          "back": "<p>toon (in toontalen) – intonatie – accent – <b>markering</b></p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welke functie van toonhoogte ontbreekt?",
            "label": "Functies van toonhoogte",
            "parts": [
              "toon (in toontalen)",
              "intonatie",
              "accent",
              "markering"
            ],
            "hide": 3,
            "opt": []
          },
          "num": 33
        },
        {
          "type": "mc",
          "code": "KLC5D57V1",
          "title": "Spraakmelodie – intonatie",
          "cat": "Spraakmelodie",
          "ref": "Zie: week 3, college 5, dia 57",
          "theory": "<p>Intonatie voor nadruk: Háns (niet Jan) Veenstra; Hans Véénstra (niet Hans de Boer); is óúd (niet dom).</p>",
          "question": "<p>Met intonatie kun je nadruk leggen. Iemand zegt: \"Háns Veenstra is oud.\" Wat bedoelt de spreker?</p>",
          "answers": [
            {
              "text": "Hans is oud, niet Jan Veenstra.",
              "correct": true
            },
            {
              "text": "Hans Veenstra is oud, niet Hans de Boer.",
              "correct": false
            },
            {
              "text": "Hans Veenstra is oud, niet dom.",
              "correct": false
            },
            {
              "text": "Hij vraagt óf Hans Veenstra oud is.",
              "correct": false
            }
          ],
          "num": 34
        },
        {
          "type": "drag",
          "code": "KLC5D62V1",
          "title": "Spraakmelodie – functies van toonhoogte",
          "cat": "Spraakmelodie",
          "ref": "Zie: week 3, college 5, dia 62",
          "theory": "<p>Toon = betekenisonderscheid in toontalen; intonatie = nadruk en vragen; accent = klemtoon; markering = in sommige talen geeft een toonhoogte-accent een woordgrens aan (Welsh, Frans).</p>",
          "question": "Sleep bij elk voorbeeld welke functie van toonhoogte je ziet.",
          "size": {
            "width": 900,
            "height": 399
          },
          "bg": "images/KLC5D62V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 48.89,
              "y": 31.33,
              "w": 11.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 48.89,
              "y": 47.87,
              "w": 11.25,
              "h": 3.25,
              "single": true,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 48.89,
              "y": 64.41,
              "w": 11.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 48.89,
              "y": 80.95,
              "w": 11.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "accent",
              "x": 2.22,
              "y": 6.27,
              "w": 10,
              "h": 2.6
            },
            {
              "text": "markering",
              "x": 21.67,
              "y": 6.27,
              "w": 10,
              "h": 2.6
            },
            {
              "text": "toon",
              "x": 41.11,
              "y": 6.27,
              "w": 10,
              "h": 2.6
            },
            {
              "text": "intonatie",
              "x": 60.56,
              "y": 6.27,
              "w": 10,
              "h": 2.6
            }
          ],
          "num": 35
        },
        {
          "type": "card",
          "code": "KLC5D63V1",
          "title": "Klemtoon – definitie",
          "cat": "Klemtoon",
          "ref": "Zie: week 3, college 5, dia 63",
          "theory": "<p>Bijvoorbeeld tíjger, bóspad, hóning: de eerste lettergreep heeft de klemtoon.</p>",
          "front": "<p>Wat is klemtoon (stress)?</p>",
          "back": "<p>Een versterkte nadruk van een lettergreep in vergelijking met een andere lettergreep.</p>",
          "image": null,
          "alt": "",
          "num": 36
        },
        {
          "type": "mc",
          "code": "KLC5D64V4",
          "title": "Klemtoon – realisatie",
          "cat": "Klemtoon",
          "ref": "Zie: week 3, college 5, dia 64",
          "theory": "<p>Klemtoon wordt fonetisch gerealiseerd met toonhoogte, toonlengte (duur) en luidheid (en kwaliteit van de klinker, die we hier buiten beschouwing laten).</p>",
          "question": "<p>Zeg \"pluto\" een paar keer met de klemtoon op de eerste lettergreep. Wat verandert er aan die lettergreep?</p>",
          "answers": [
            {
              "text": "Hij wordt hoger, langer en luider.",
              "correct": true
            },
            {
              "text": "Hij wordt lager, korter en zachter.",
              "correct": false
            },
            {
              "text": "Alleen de medeklinker verandert.",
              "correct": false
            },
            {
              "text": "Er verandert niets hoorbaars.",
              "correct": false
            }
          ],
          "num": 37
        },
        {
          "type": "card",
          "code": "KLC5D64V1",
          "title": "Klemtoon – realisatie",
          "cat": "Klemtoon",
          "ref": "Zie: week 3, college 5, dia 64",
          "theory": "<p>Een beklemtoonde lettergreep is hoger, langer en luider.</p>",
          "front": "<p>Welk kenmerk van klemtoon ontbreekt?</p><p>Klemtoon wordt gerealiseerd met:<br><b>[…]</b> – toonlengte (duur) – luidheid</p>",
          "back": "<p><b>toonhoogte</b> – toonlengte (duur) – luidheid</p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welk kenmerk van klemtoon ontbreekt?",
            "label": "Klemtoon wordt gerealiseerd met",
            "parts": [
              "toonhoogte",
              "toonlengte (duur)",
              "luidheid"
            ],
            "hide": 0,
            "opt": []
          },
          "num": 38
        },
        {
          "type": "card",
          "code": "KLC5D64V2",
          "title": "Klemtoon – realisatie",
          "cat": "Klemtoon",
          "ref": "Zie: week 3, college 5, dia 64",
          "theory": "<p>Een beklemtoonde lettergreep is hoger, langer en luider.</p>",
          "front": "<p>Welk kenmerk van klemtoon ontbreekt?</p><p>Klemtoon wordt gerealiseerd met:<br>toonhoogte – <b>[…]</b> – luidheid</p>",
          "back": "<p>toonhoogte – <b>toonlengte (duur)</b> – luidheid</p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welk kenmerk van klemtoon ontbreekt?",
            "label": "Klemtoon wordt gerealiseerd met",
            "parts": [
              "toonhoogte",
              "toonlengte (duur)",
              "luidheid"
            ],
            "hide": 1,
            "opt": []
          },
          "num": 39
        },
        {
          "type": "card",
          "code": "KLC5D64V3",
          "title": "Klemtoon – realisatie",
          "cat": "Klemtoon",
          "ref": "Zie: week 3, college 5, dia 64",
          "theory": "<p>Een beklemtoonde lettergreep is hoger, langer en luider.</p>",
          "front": "<p>Welk kenmerk van klemtoon ontbreekt?</p><p>Klemtoon wordt gerealiseerd met:<br>toonhoogte – toonlengte (duur) – <b>[…]</b></p>",
          "back": "<p>toonhoogte – toonlengte (duur) – <b>luidheid</b></p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welk kenmerk van klemtoon ontbreekt?",
            "label": "Klemtoon wordt gerealiseerd met",
            "parts": [
              "toonhoogte",
              "toonlengte (duur)",
              "luidheid"
            ],
            "hide": 2,
            "opt": []
          },
          "num": 40
        },
        {
          "type": "blanks",
          "code": "KLC5D67V1",
          "title": "Klemtoon – verschillen tussen mensen",
          "cat": "Klemtoon",
          "ref": "Zie: week 3, college 5, dia 67",
          "theory": "<p>Cue trading: mensen verschillen in hoeverre ze de drie domeinen (toonhoogte, duur, luidheid) gebruiken in productie en perceptie.</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "Mensen verschillen in hoeverre ze toonhoogte, duur en luidheid gebruiken om klemtoon te maken en te horen. Dat heet cue "
            },
            {
              "blank": [
                "trading"
              ]
            },
            {
              "text": "."
            }
          ],
          "correct": "trading",
          "image": null,
          "alt": "",
          "num": 41
        },
        {
          "type": "drag",
          "code": "KLC5D68V1",
          "title": "Klemtoon – hoofd- en nevenklemtoon",
          "cat": "Klemtoon",
          "ref": "Zie: week 3, college 5, dia 68",
          "theory": "<p>Hoofdklemtoon: altijd aanwezig, weergegeven in woordenboeken (báriton, klarinét). Nevenklemtoon: in polysyllabische woorden (klàrinét, ònomatopéé, dìalectolóóg).</p>",
          "question": "Lange woorden kunnen meer dan één klemtoon hebben: een sterke en een of meer zwakkere. Sleep bij elk soort klemtoon de beschrijving.",
          "size": {
            "width": 900,
            "height": 267
          },
          "bg": "images/KLC5D68V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 27.78,
              "y": 46.82,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 27.78,
              "y": 71.54,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "extra, zwakkere klemtoon in lange woorden",
              "x": 2.22,
              "y": 9.36,
              "w": 24,
              "h": 2.6
            },
            {
              "text": "altijd aanwezig, staat in het woordenboek",
              "x": 46.56,
              "y": 9.36,
              "w": 24,
              "h": 2.6
            }
          ],
          "num": 42
        },
        {
          "type": "blanks",
          "code": "KLC5D68V2",
          "title": "Klemtoon – ritme",
          "cat": "Klemtoon",
          "ref": "Zie: week 3, college 5, dia 68",
          "theory": "<p>s = strong (sterk), w = weak (zwak).</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "Ritme is het patroon van "
            },
            {
              "blank": [
                "beklemtoonde",
                "beklemtoond",
                "sterke"
              ]
            },
            {
              "text": " (s) en onbeklemtoonde (w) syllaben."
            }
          ],
          "correct": "beklemtoonde",
          "image": null,
          "alt": "",
          "num": 43
        },
        {
          "type": "mc",
          "code": "KLC5D70V1",
          "title": "Klemtoon – oefenen",
          "cat": "Klemtoon",
          "ref": "Zie: week 3, college 5, dia 70",
          "theory": "<p>Individualíst: hoofdklemtoon op -list; Parallelográm op -gram; Sentimentalitéít op -teit.</p>",
          "question": "<p>In klarinét ligt de hoofdklemtoon op de laatste lettergreep. Waar ligt de hoofdklemtoon in individualist?</p>",
          "answers": [
            {
              "text": "in-di-vi-du-a-<b>list</b>",
              "correct": true
            },
            {
              "text": "<b>in</b>-di-vi-du-a-list",
              "correct": false
            },
            {
              "text": "in-di-<b>vi</b>-du-a-list",
              "correct": false
            },
            {
              "text": "in-di-vi-<b>du</b>-a-list",
              "correct": false
            }
          ],
          "num": 44
        },
        {
          "type": "mc",
          "code": "KLC5D71V1",
          "title": "Klemtoon – ritme",
          "cat": "Klemtoon",
          "ref": "Zie: week 3, college 5, dia 71",
          "theory": "<p>Parallelográm: swsws. Individualíst: swswws. Sentimentalitéít: swwsws.</p>",
          "question": "<p>Paral-lelo-gram heeft de hoofdklemtoon op de laatste lettergreep en nevenklemtonen op de 1e en 3e. Welk patroon van s (sterk) en w (zwak) hoort daarbij?</p>",
          "answers": [
            {
              "text": "swsws",
              "correct": true
            },
            {
              "text": "wswsw",
              "correct": false
            },
            {
              "text": "swwsws",
              "correct": false
            },
            {
              "text": "sswws",
              "correct": false
            }
          ],
          "num": 45
        },
        {
          "type": "mc",
          "code": "KLC5D73V1",
          "title": "Klemtoon – Amsterdam",
          "cat": "Klemtoon",
          "ref": "Zie: week 3, college 5, dia 73",
          "theory": "<p>De hoofdklemtoon ligt niet altijd vast: Amsterdám → Ámsterdamse gráchten, vierenvéértig → víérenveertig rózen.</p>",
          "question": "<p>Je zegt Amsterdám, maar Ámsterdamse gráchten. Je zegt speciáál, maar spéciale aanbieding. Wat gebeurt er?</p>",
          "answers": [
            {
              "text": "De hoofdklemtoon verschuift als er een woord met klemtoon op volgt.",
              "correct": true
            },
            {
              "text": "De klemtoon verdwijnt helemaal.",
              "correct": false
            },
            {
              "text": "Er komt een tweede hoofdklemtoon bij.",
              "correct": false
            },
            {
              "text": "Er verandert alleen een klinker.",
              "correct": false
            }
          ],
          "num": 46
        }
      ]
    },
    {
      "id": "c6",
      "title": "College 6",
      "week": "Week 4 · hoorcollege 5",
      "sub": "Fonologie",
      "items": [
        {
          "type": "drag",
          "code": "KLC6D7V1",
          "title": "Fonologie – fonetiek en fonologie",
          "cat": "Fonologie",
          "ref": "Zie: week 4, college 6, dia 7",
          "theory": "<p>Fonetiek = de studie van het spraakgeluid en de productie en perceptie daarvan. Fonologie = de studie van klanksystemen en de regels en patronen daarvan, met de focus op de functie van klanken.</p>",
          "question": "Fonetiek en fonologie gaan allebei over klanken, maar kijken er anders naar. Sleep bij elk vak de goede beschrijving.",
          "size": {
            "width": 900,
            "height": 327
          },
          "bg": "images/KLC6D7V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 22.22,
              "y": 56.57,
              "w": 27.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 22.22,
              "y": 76.76,
              "w": 27.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "klanksystemen en hun regels en patronen",
              "x": 2.22,
              "y": 7.65,
              "w": 26,
              "h": 2.6
            },
            {
              "text": "het spraakgeluid: productie en perceptie",
              "x": 2.22,
              "y": 25.99,
              "w": 26,
              "h": 2.6
            }
          ],
          "num": 1
        },
        {
          "type": "mc",
          "code": "KLC6D7V2",
          "title": "Fonologie – fonetiek en fonologie",
          "cat": "Fonologie",
          "ref": "Zie: week 4, college 6, dia 7",
          "theory": "<p>Fonologie: welke klanken heeft een taal, welke functie heeft een klank, welke klanken maken betekenisonderscheid? De andere vragen gaan over het spraakgeluid zelf: fonetiek.</p>",
          "question": "<p>Fonologie richt zich op de functie van klanken in een taal. Welke vraag is dus een fonologische vraag?</p>",
          "answers": [
            {
              "text": "Maakt het verschil tussen [r] en [ʀ] in het Nederlands een ander woord?",
              "correct": true
            },
            {
              "text": "Hoe lang duurt een [a] gemiddeld in milliseconden?",
              "correct": false
            },
            {
              "text": "Welke frequentie heeft de F2 van [i]?",
              "correct": false
            },
            {
              "text": "Hoe snel trillen de stembanden bij een [b]?",
              "correct": false
            }
          ],
          "num": 2
        },
        {
          "type": "blanks",
          "code": "KLC6D8V1",
          "title": "Fonologie – combinaties van klanken",
          "cat": "Fonologie",
          "ref": "Zie: week 4, college 6, dia 8",
          "theory": "<p>Fonotactiek beschrijft de mogelijke combinaties en volgordes van klanken in een taal.</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "Een fonologische vraag is ook: met welke andere klanken kan een klank samen voorkomen in een taal? Dat onderdeel heet "
            },
            {
              "blank": [
                "fonotactiek",
                "phonotactics"
              ]
            },
            {
              "text": "."
            }
          ],
          "correct": "fonotactiek",
          "image": null,
          "alt": "",
          "num": 3
        },
        {
          "type": "mc",
          "code": "KLC6D14V1",
          "title": "Fonologie – klanken",
          "cat": "Fonologie",
          "ref": "Zie: week 4, college 6, dia 14",
          "theory": "<p>Klanken van een taal hebben op zichzelf geen betekenis, en het geluid dat we produceren is vrij arbitrair. Het doel is onderscheid maken.</p>",
          "question": "<p>Heeft een klank, zoals [k], op zichzelf een betekenis?</p>",
          "answers": [
            {
              "text": "Nee: klanken dienen om woorden van elkaar te onderscheiden.",
              "correct": true
            },
            {
              "text": "Ja: elke klank heeft een eigen betekenis.",
              "correct": false
            },
            {
              "text": "Alleen klinkers hebben betekenis.",
              "correct": false
            },
            {
              "text": "Ja, maar alleen in toontalen.",
              "correct": false
            }
          ],
          "num": 4
        },
        {
          "type": "mc",
          "code": "KLC6D16V1",
          "title": "Betekenisonderscheid – foneem",
          "cat": "Betekenisonderscheid",
          "ref": "Zie: week 4, college 6, dia 16",
          "theory": "<p>Twee klanken zijn fonemen als ze betekenisonderscheid maken in een taal (ze zijn contrastief). Verwissel je een foneem voor een ander, dan verandert de betekenis.</p>",
          "question": "<p>Vervang je in [dɑk] (dak) de [d] door een [t], dan krijg je [tɑk] (tak): een ander woord. Wat zijn /d/ en /t/ dus in het Nederlands?</p>",
          "answers": [
            {
              "text": "Twee verschillende fonemen",
              "correct": true
            },
            {
              "text": "Twee allofonen van hetzelfde foneem",
              "correct": false
            },
            {
              "text": "Twee lettergrepen",
              "correct": false
            },
            {
              "text": "Twee formanten",
              "correct": false
            }
          ],
          "num": 5
        },
        {
          "type": "blanks",
          "code": "KLC6D16V2",
          "title": "Betekenisonderscheid – woordparen",
          "cat": "Betekenisonderscheid",
          "ref": "Zie: week 4, college 6, dia 16",
          "theory": "<p>Een minimaal paar laat zien dat twee klanken fonemen zijn: [dɑk] ~ [tɑk], [rot] ~ [lot].</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "Twee woorden die maar in één klank verschillen en een andere betekenis hebben, zoals [dɑk] en [tɑk], vormen een "
            },
            {
              "blank": [
                "minimaal paar",
                "minimaal"
              ]
            },
            {
              "text": "."
            }
          ],
          "correct": "minimaal paar",
          "image": null,
          "alt": "",
          "num": 6
        },
        {
          "type": "mc",
          "code": "KLC6D17V1",
          "title": "Betekenisonderscheid – allofoon",
          "cat": "Betekenisonderscheid",
          "ref": "Zie: week 4, college 6, dia 17",
          "theory": "<p>[rot] en [ʀot] vormen geen minimaal paar: [r] en [ʀ] maken geen betekenisonderscheid, zijn niet contrastief, en zijn dus allofonen van /r/.</p>",
          "question": "<p>Of je rood uitspreekt met een tong-r [rot] of met een huig-r [ʀot]: het blijft hetzelfde woord. Wat zijn [r] en [ʀ] in het Nederlands?</p>",
          "answers": [
            {
              "text": "Allofonen van hetzelfde foneem /r/",
              "correct": true
            },
            {
              "text": "Twee verschillende fonemen",
              "correct": false
            },
            {
              "text": "Een minimaal paar",
              "correct": false
            },
            {
              "text": "Twee formanten",
              "correct": false
            }
          ],
          "num": 7
        },
        {
          "type": "mc",
          "code": "KLC6D16V3",
          "title": "Betekenisonderscheid – minimaal paar",
          "cat": "Betekenisonderscheid",
          "ref": "Zie: week 4, college 6, dia 16",
          "theory": "<p>Een minimaal paar verschilt in precies één klank én in betekenis. [rot] ~ [ʀot] verschilt niet in betekenis; hond ~ honden verschilt in meer dan één klank.</p>",
          "question": "<p>Welk paar is een minimaal paar in het Nederlands?</p>",
          "answers": [
            {
              "text": "<span class=\"ipa\">[rot] ~ [lot]</span> (rood ~ lood)",
              "correct": true
            },
            {
              "text": "<span class=\"ipa\">[rot] ~ [ʀot]</span> (rood met tong-r en met huig-r)",
              "correct": false
            },
            {
              "text": "<span class=\"ipa\">[hɔnt] ~ [hɔndən]</span> (hond ~ honden)",
              "correct": false
            },
            {
              "text": "<span class=\"ipa\">[kɑt] ~ [kɑtən]</span> (kat ~ katten)",
              "correct": false
            }
          ],
          "num": 8
        },
        {
          "type": "card",
          "code": "KLC6D18V1",
          "title": "Betekenisonderscheid – allofoon",
          "cat": "Betekenisonderscheid",
          "ref": "Zie: week 4, college 6, dia 18",
          "theory": "<p>Allofonen zijn de variatie binnen één foneem. Als kind leer je die irrelevante verschillen te negeren. Of klankverschillen relevant zijn, ontdek je met minimale paren.</p>",
          "front": "<p>Wat zijn allofonen?</p>",
          "back": "<p>Varianten van één foneem: klanken waarvan de distributie voorspelbaar is. Verwissel je een klank voor een allofoon, dan verandert de betekenis niet.</p>",
          "image": null,
          "alt": "",
          "num": 9
        },
        {
          "type": "drag",
          "code": "KLC6D23V1",
          "title": "Betekenisonderscheid – notatie",
          "cat": "Betekenisonderscheid",
          "ref": "Zie: week 4, college 6, dia 23",
          "theory": "<p>Fonemen: schuine strepen, /d/ en /t/. Allofonen: vierkante haken, [ʀ] en [r]. Fonen (neutrale term voor een klank) ook tussen vierkante haken.</p>",
          "question": "Fonemen, allofonen en fonen schrijf je verschillend op. Sleep bij elk soort de goede notatie.",
          "size": {
            "width": 900,
            "height": 267
          },
          "bg": "images/KLC6D23V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 18.89,
              "y": 46.82,
              "w": 17.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 18.89,
              "y": 71.54,
              "w": 17.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "[ʀ]  (vierkante haken)",
              "x": 2.22,
              "y": 9.36,
              "w": 16,
              "h": 2.6
            },
            {
              "text": "/d/  (schuine strepen)",
              "x": 32.33,
              "y": 9.36,
              "w": 16,
              "h": 2.6
            }
          ],
          "num": 10
        },
        {
          "type": "blanks",
          "code": "KLC6D23V2",
          "title": "Betekenisonderscheid – neutrale term",
          "cat": "Betekenisonderscheid",
          "ref": "Zie: week 4, college 6, dia 23",
          "theory": "<p>Foon = neutrale term voor een klank, geschreven tussen vierkante haken.</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "Wil je een klank noemen zonder te zeggen of het een foneem of een allofoon is, dan gebruik je de neutrale term "
            },
            {
              "blank": [
                "foon",
                "fonen"
              ]
            },
            {
              "text": "."
            }
          ],
          "correct": "foon",
          "image": null,
          "alt": "",
          "num": 11
        },
        {
          "type": "mc",
          "code": "KLC6D20V1",
          "title": "Betekenisonderscheid – categorieën",
          "cat": "Betekenisonderscheid",
          "ref": "Zie: week 4, college 6, dia 20",
          "theory": "<p>Fonemen zijn abstracte categorieën (/r/); de allofonen ([ʀ], [χ] …) zijn concreet. Sprekers beschouwen verschillende allofonen van hetzelfde foneem als dezelfde klank.</p>",
          "question": "<p>Een spreker hoort [r] en [ʀ] als \"dezelfde klank\". Hoe kun je een foneem dan het best omschrijven?</p>",
          "answers": [
            {
              "text": "Als een abstracte categorie; de allofonen zijn de concrete uitspraken ervan.",
              "correct": true
            },
            {
              "text": "Als één precieze uitspraak die altijd gelijk is.",
              "correct": false
            },
            {
              "text": "Als een letter in de spelling.",
              "correct": false
            },
            {
              "text": "Als een lettergreep.",
              "correct": false
            }
          ],
          "num": 12
        },
        {
          "type": "blanks",
          "code": "KLC6D21V1",
          "title": "Betekenisonderscheid – distributie",
          "cat": "Betekenisonderscheid",
          "ref": "Zie: week 4, college 6, dia 21",
          "theory": "<p>Complementaire distributie: de allofonen verdelen de omgevingen. Bijvoorbeeld [l] aan het begin van een syllabe (<i><b>l</b>aatst</i>) en [ɫ] aan het eind (<i>lepe<b>l</b></i> [lepəɫ], <i>ba<b>l</b>k</i> [bɑɫk]).</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "Welke allofoon je hoort, hangt vaak af van de omgeving. Waar de ene voorkomt, komt de andere niet voor. Dat heet "
            },
            {
              "blank": [
                "complementaire",
                "complementair"
              ]
            },
            {
              "text": " distributie."
            }
          ],
          "correct": "complementaire",
          "image": null,
          "alt": "",
          "num": 13
        },
        {
          "type": "drag",
          "code": "KLC6D21V2",
          "title": "Betekenisonderscheid – distributie",
          "cat": "Betekenisonderscheid",
          "ref": "Zie: week 4, college 6, dia 21",
          "theory": "<p>NL [lepəɫ] ~ [laːtst] ~ [bɑɫk]: positie in de syllabe. NL [aːmpɑkə] ~ [aːndun]: plaats van articulatie van de volgende klank. FR [tχi] ~ [ɡʁi]: stemhebbendheid van de klank ervoor.</p>",
          "question": "Waar hangt de keuze voor een allofoon van af? Sleep bij elk voorbeeld wat de keuze bepaalt.",
          "size": {
            "width": 900,
            "height": 333
          },
          "bg": "images/KLC6D21V2.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 53.33,
              "y": 37.54,
              "w": 15.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 53.33,
              "y": 57.36,
              "w": 15.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 53.33,
              "y": 77.18,
              "w": 15.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "stemhebbendheid",
              "x": 2.22,
              "y": 7.51,
              "w": 14,
              "h": 2.6
            },
            {
              "text": "positie in de syllabe",
              "x": 28.78,
              "y": 7.51,
              "w": 14,
              "h": 2.6
            },
            {
              "text": "plaats van articulatie",
              "x": 55.33,
              "y": 7.51,
              "w": 14,
              "h": 2.6
            }
          ],
          "num": 14
        },
        {
          "type": "mc",
          "code": "KLC6D19V1",
          "title": "Betekenisonderscheid – Frans /r/",
          "cat": "Betekenisonderscheid",
          "ref": "Zie: week 4, college 6, dia 19",
          "theory": "<p>Er is geen minimaal paar, en de keuze is voorspelbaar: [χ] naast stemloze klanken (k, t), [ʁ] elders. Dus allofonen van één foneem /ʁ/.</p>",
          "question": "<p>In het Frans hoor je [χ] in [kχi] \"schreeuw\" en [tχi] \"sorteren\", en [ʁ] in [ʁi] \"rijst\" en [ɡʁi] \"grijs\". Zijn [χ] en [ʁ] contrastief in het Frans?</p>",
          "answers": [
            {
              "text": "Nee: het zijn allofonen. [χ] staat na een stemloze klank, [ʁ] in de andere gevallen.",
              "correct": true
            },
            {
              "text": "Ja: het zijn twee fonemen.",
              "correct": false
            },
            {
              "text": "Nee: [χ] staat altijd aan het eind van een woord.",
              "correct": false
            },
            {
              "text": "Ja: [kχi] en [ʁi] vormen een minimaal paar.",
              "correct": false
            }
          ],
          "num": 15
        },
        {
          "type": "mc",
          "code": "KLC6D24V1",
          "title": "Betekenisonderscheid – aantallen",
          "cat": "Betekenisonderscheid",
          "ref": "Zie: week 4, college 6, dia 24",
          "theory": "<p>Gemiddeld 30; Rotokas (Papoea-Nieuw-Guinea) 11; !Xóõ (Namibië/Botswana) 160; Nederlands 36 (Booij 1995).</p>",
          "question": "<p>Talen hebben gemiddeld zo'n 30 fonemen (Rotokas maar 11, !Xóõ wel 160). Hoeveel fonemen heeft het Nederlands volgens Booij (1995)?</p>",
          "answers": [
            {
              "text": "36",
              "correct": true
            },
            {
              "text": "11",
              "correct": false
            },
            {
              "text": "160",
              "correct": false
            },
            {
              "text": "26, net als het alfabet",
              "correct": false
            }
          ],
          "num": 16
        },
        {
          "type": "card",
          "code": "KLC6D16V4",
          "title": "Betekenisonderscheid – foneem",
          "cat": "Betekenisonderscheid",
          "ref": "Zie: week 4, college 6, dia 16",
          "theory": "<p>Voorbeeld: /d/ en /t/ in [dɑk] ~ [tɑk]. Fonemen schrijf je tussen schuine strepen.</p>",
          "front": "<p>Wat is een foneem?</p>",
          "back": "<p>Een klank die in een taal betekenisonderscheid maakt (contrastief is). Je toont het aan met een minimaal paar.</p>",
          "image": null,
          "alt": "",
          "num": 17
        },
        {
          "type": "mc",
          "code": "KLC6D26V1",
          "title": "Klankdistributie – Engels en Spaans",
          "cat": "Klankdistributie",
          "ref": "Zie: week 4, college 6, dia 26",
          "theory": "<p>[pita] ~ [piɾa] is een minimaal paar: in het Spaans zijn /t/ en /ɾ/ aparte fonemen. Dezelfde klanken kunnen in de ene taal fonemen en in de andere allofonen zijn.</p>",
          "question": "<p>In het Amerikaans-Engels zijn [t] (eat [it]) en [ɾ] (eating [iɾɪŋ]) allofonen van één foneem /t/. In het Spaans betekent [pita] \"agave\" en [piɾa] \"brandstapel\". Wat zijn [t] en [ɾ] in het Spaans?</p>",
          "answers": [
            {
              "text": "Twee aparte fonemen",
              "correct": true
            },
            {
              "text": "Allofonen van /t/, net als in het Engels",
              "correct": false
            },
            {
              "text": "Allofonen van /ɾ/",
              "correct": false
            },
            {
              "text": "Geen klanken van het Spaans",
              "correct": false
            }
          ],
          "num": 18
        },
        {
          "type": "mc",
          "code": "KLC6D28V1",
          "title": "Klankdistributie – Engels en Spaans",
          "cat": "Klankdistributie",
          "ref": "Zie: week 4, college 6, dia 28",
          "theory": "<p>Engels: /d/ en /ð/ zijn fonemen. Spaans: [d] en [ð] zijn allofonen van /d/. Klankdistributie is taalspecifiek.</p>",
          "question": "<p>In het Engels zijn die [daɪ] en thy [ðaɪ] verschillende woorden. In het Spaans hoor je [d] aan het begin ([donde] \"waar\") en [ð] tussen klinkers ([deðo] \"vinger\"), maar nooit een minimaal paar. Wat zijn [d] en [ð] in het Spaans?</p>",
          "answers": [
            {
              "text": "Allofonen van één foneem /d/",
              "correct": true
            },
            {
              "text": "Twee aparte fonemen, net als in het Engels",
              "correct": false
            },
            {
              "text": "Een minimaal paar",
              "correct": false
            },
            {
              "text": "Allofonen van /t/",
              "correct": false
            }
          ],
          "num": 19
        },
        {
          "type": "mc",
          "code": "KLC6D32V1",
          "title": "Klankdistributie – nieuwe taal",
          "cat": "Klankdistributie",
          "ref": "Zie: week 4, college 6, dia 32",
          "theory": "<p>Elke taal heeft een eigen klanksysteem. Je benadert een nieuwe taal vanuit je eerste taal; nieuwe contrasten moet je leren. Spaanstaligen hebben zo moeite met ship /ʃip/ en sheep… /ʃɪp/ en /ʃip/.</p>",
          "question": "<p>In het Nederlands zijn [æ] en [ɛ] geen aparte fonemen. Waarom vinden Nederlanders het Engelse bat /bæt/ en bet /bɛt/ dan moeilijk uit elkaar te houden?</p>",
          "answers": [
            {
              "text": "Omdat de klinkers in hun eerste taal niet contrasteren en dus eerst hetzelfde klinken.",
              "correct": true
            },
            {
              "text": "Omdat het Engels geen klinkers heeft.",
              "correct": false
            },
            {
              "text": "Omdat [æ] in het Nederlands vaker voorkomt dan in het Engels.",
              "correct": false
            },
            {
              "text": "Omdat bat en bet een minimaal paar zijn in het Nederlands.",
              "correct": false
            }
          ],
          "num": 20
        },
        {
          "type": "mc",
          "code": "KLC6D33V1",
          "title": "Klankdistributie – nieuwe taal",
          "cat": "Klankdistributie",
          "ref": "Zie: week 4, college 6, dia 33",
          "theory": "<p>Verschillen in klanksystemen zijn een reden voor een accent in een nieuwe taal. Maar dat we irrelevante verschillen leren negeren, maakt het interpreteren van taal veel makkelijker.</p>",
          "question": "<p>Is het een nadeel dat we niet alle klankverschillen horen?</p>",
          "answers": [
            {
              "text": "Nee, het is juist handig: we negeren irrelevante verschillen, en dat maakt luisteren makkelijker.",
              "correct": true
            },
            {
              "text": "Ja: daardoor verstaan we onze eigen taal slecht.",
              "correct": false
            },
            {
              "text": "Ja: daardoor hebben we een accent in onze eigen taal.",
              "correct": false
            },
            {
              "text": "Nee, want iedereen hoort toch alle verschillen.",
              "correct": false
            }
          ],
          "num": 21
        },
        {
          "type": "mc",
          "code": "KLC6D37V1",
          "title": "Fonotactiek – voorbeelden",
          "cat": "Fonotactiek",
          "ref": "Zie: week 4, college 6, dia 37",
          "theory": "<p>De cluster /brn/ komt niet voor in het Nederlands. Brno ligt in Tsjechië.</p>",
          "question": "<p>Fonotactiek is taalspecifiek: elke taal heeft eigen regels voor welke klanken achter elkaar mogen. Waarom ligt de stad Brno waarschijnlijk niet in Nederland?</p>",
          "answers": [
            {
              "text": "Omdat de combinatie /brn/ niet voorkomt in het Nederlands.",
              "correct": true
            },
            {
              "text": "Omdat de /o/ aan het eind niet kan in het Nederlands.",
              "correct": false
            },
            {
              "text": "Omdat het woord maar één lettergreep heeft.",
              "correct": false
            },
            {
              "text": "Omdat /b/ geen Nederlands foneem is.",
              "correct": false
            }
          ],
          "num": 22
        },
        {
          "type": "drag",
          "code": "KLC6D38V1",
          "title": "Fonotactiek – voorbeelden",
          "cat": "Fonotactiek",
          "ref": "Zie: week 4, college 6, dia 38",
          "theory": "<p>Japans heeft geen consonantclusters (garasu uit Nederlands glas). Spaans heeft geen /s/ + consonant aan het begin van een woord (Spaanse L1-sprekers zeggen \"eschildpad\"). Engels heeft play en clay, maar geen *tlay (in het Hebreeuws kan /tl/ wel: [tlulim]).</p>",
          "question": "Sprekers passen woorden aan de fonotactiek van hun eigen taal aan. Sleep bij elk voorbeeld de regel die erachter zit.",
          "size": {
            "width": 900,
            "height": 393
          },
          "bg": "images/KLC6D38V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 42.22,
              "y": 47.07,
              "w": 23.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 42.22,
              "y": 63.87,
              "w": 23.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 42.22,
              "y": 80.66,
              "w": 23.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "geen consonantclusters",
              "x": 2.22,
              "y": 6.36,
              "w": 22,
              "h": 2.6
            },
            {
              "text": "geen /tl/ aan het woordbegin",
              "x": 43.0,
              "y": 6.36,
              "w": 22,
              "h": 2.6
            },
            {
              "text": "geen /s/ + consonant aan het woordbegin",
              "x": 2.22,
              "y": 21.63,
              "w": 22,
              "h": 2.6
            }
          ],
          "num": 23
        },
        {
          "type": "card",
          "code": "KLC6D35V1",
          "title": "Fonotactiek – definitie",
          "cat": "Fonotactiek",
          "ref": "Zie: week 4, college 6, dia 35",
          "theory": "<p>Fonotactiek beantwoordt de vraag \"welke combinaties zijn mogelijk in mijn taal?\". Engels act [ækt] kan, *[ætk] niet; in het Arabisch kan [fatk] wel.</p>",
          "front": "<p>Wat is fonotactiek?</p>",
          "back": "<p>De mogelijke combinaties en volgordes van klanken in een taal. Fonotactiek is taalspecifiek.</p>",
          "image": null,
          "alt": "",
          "num": 24
        },
        {
          "type": "mc",
          "code": "KLC6D39V1",
          "title": "Fonotactiek – typologie",
          "cat": "Fonotactiek",
          "ref": "Zie: week 4, college 6, dia 39",
          "theory": "<p>Typologie = indeling van de talen van de wereld op basis van hun structurele kenmerken. Geen taal heeft alleen [b, d, ɡ]. En veel talen hebben aan het woordeinde alleen stemloze plosieven, maar het omgekeerde bestaat niet.</p>",
          "question": "<p>Typologie deelt talen in op basis van hun structuur. Sommige talen hebben stemloze en stemhebbende plosieven, sommige alleen stemloze. Welk systeem komt in geen enkele taal voor?</p>",
          "answers": [
            {
              "text": "Alleen stemhebbende plosieven (b, d, ɡ)",
              "correct": true
            },
            {
              "text": "Alleen stemloze plosieven (p, t, k)",
              "correct": false
            },
            {
              "text": "Stemloze en stemhebbende plosieven",
              "correct": false
            },
            {
              "text": "Aan het woordeinde alleen stemloze plosieven",
              "correct": false
            }
          ],
          "num": 25
        },
        {
          "type": "mc",
          "code": "KLC6D41V1",
          "title": "Fonotactiek – fonologische kennis",
          "cat": "Fonotactiek",
          "ref": "Zie: week 4, college 6, dia 41",
          "theory": "<p>Fonologie helpt beschrijven wat sprekers weten over het klanksysteem van hun eigen taal, ook over combinaties die ze nooit gehoord hebben.</p>",
          "question": "<p>Engelse sprekers vinden zowel *gmeif als *gdeif onmogelijk, maar gdeif vinden ze nog erger. Geen van beide clusters komt in het Engels voor. Wat laat dit zien?</p>",
          "answers": [
            {
              "text": "Sprekers hebben fonologische kennis die verder gaat dan de woorden die ze kennen.",
              "correct": true
            },
            {
              "text": "Dat [ɡm] wel in het Engels voorkomt.",
              "correct": false
            },
            {
              "text": "Dat sprekers geen fonotactische kennis hebben.",
              "correct": false
            },
            {
              "text": "Dat het Engels geen clusters heeft.",
              "correct": false
            }
          ],
          "num": 26
        },
        {
          "type": "mc",
          "code": "KLC6D45V1",
          "title": "Processen – inkopen",
          "cat": "Processen",
          "ref": "Zie: week 4, college 6, dia 45",
          "theory": "<p>Assimilatie: aangrenzende klanken nemen (een deel van) elkaars kenmerken over. In <i>i<b>n</b>pakken</i> [ɪmpɑkə], <i>aa<b>n</b>jagen</i> [aːɲjaːxə] en <i>i<b>n</b>kopen</i> [ɪŋkoːpə] assimileert de nasaal met de medeklinker erna.</p>",
          "question": "<p>Herhaling: bij assimilatie gaan buurklanken meer op elkaar lijken. In <i>i<b>n</b>kopen</i> hoor je [ɪŋkoːpə] in plaats van [ɪnkoːpə]. Wat gebeurt er met de nasaal?</p>",
          "answers": [
            {
              "text": "Hij neemt de plaats van articulatie (velair) van de [k] over.",
              "correct": true
            },
            {
              "text": "Hij valt helemaal weg.",
              "correct": false
            },
            {
              "text": "Hij wordt stemloos.",
              "correct": false
            },
            {
              "text": "Hij wisselt van plaats met de [k].",
              "correct": false
            }
          ],
          "num": 27
        },
        {
          "type": "mc",
          "code": "KLC6D46V1",
          "title": "Processen – tovenaar",
          "cat": "Processen",
          "ref": "Zie: week 4, college 6, dia 46",
          "theory": "<p>Dissimilatie: aangrenzende klanken worden zo uitgesproken dat ze minder op elkaar lijken. Dat maakt woord(vorm)en makkelijker te onderscheiden en komt veel voor in taalverandering.</p>",
          "question": "<p>Bij dissimilatie gaan buurklanken juist minder op elkaar lijken. Waarom zeggen we tovenaar en niet toveraar (vergelijk koper bij kopen)?</p>",
          "answers": [
            {
              "text": "Twee keer [r] kort na elkaar wordt vermeden: dissimilatie.",
              "correct": true
            },
            {
              "text": "De [r] wordt gekopieerd: assimilatie.",
              "correct": false
            },
            {
              "text": "Er verdwijnt een lettergreep: deletie.",
              "correct": false
            },
            {
              "text": "De klinker wordt langer: compensatorische rekking.",
              "correct": false
            }
          ],
          "num": 28
        },
        {
          "type": "mc",
          "code": "KLC6D47V1",
          "title": "Processen – een klank erbij",
          "cat": "Processen",
          "ref": "Zie: week 4, college 6, dia 47",
          "theory": "<p>Epenthese: er verschijnt een klank. Winschoten [ʋɪnsxotə] → [ʋɪntsxotə], melk → [mɛlək], harp → [hɑrəp]. Maar niet bij elk woord: *[sɔməs], *[hɑrət].</p>",
          "question": "<p>Bij epenthese verschijnt er een klank die er eerst niet was. In welk voorbeeld zie je epenthese?</p>",
          "answers": [
            {
              "text": "melk <span class=\"ipa\">[mɛlk]</span> → <span class=\"ipa\">[mɛlək]</span>",
              "correct": true
            },
            {
              "text": "kunststof <span class=\"ipa\">[kʏnststɔf]</span> → <span class=\"ipa\">[kʏnstɔf]</span>",
              "correct": false
            },
            {
              "text": "inpakken <span class=\"ipa\">[ɪnpɑkə]</span> → <span class=\"ipa\">[ɪmpɑkə]</span>",
              "correct": false
            },
            {
              "text": "wesp → weps",
              "correct": false
            }
          ],
          "num": 29
        },
        {
          "type": "mc",
          "code": "KLC6D50V1",
          "title": "Processen – een klank weg",
          "cat": "Processen",
          "ref": "Zie: week 4, college 6, dia 50",
          "theory": "<p>Deletie: Utrecht [ytrɛxt] → [ytrɛx], kunststof → [kʏnstɔf], feestje [festjə] → [feʃə]. Ook kinderen doen het: schaap /sxaːp/ → [xaːp], step /stɛp/ → [tɛp].</p>",
          "question": "<p>Bij deletie (elisie) verdwijnen klanken die wel in de onderliggende vorm zitten. In welk voorbeeld zie je deletie?</p>",
          "answers": [
            {
              "text": "kunststof <span class=\"ipa\">[kʏnststɔf]</span> → <span class=\"ipa\">[kʏnstɔf]</span>",
              "correct": true
            },
            {
              "text": "melk <span class=\"ipa\">[mɛlk]</span> → <span class=\"ipa\">[mɛlək]</span>",
              "correct": false
            },
            {
              "text": "inkopen <span class=\"ipa\">[ɪnkoːpə]</span> → <span class=\"ipa\">[ɪŋkoːpə]</span>",
              "correct": false
            },
            {
              "text": "aks in plaats van ask",
              "correct": false
            }
          ],
          "num": 30
        },
        {
          "type": "mc",
          "code": "KLC6D53V1",
          "title": "Processen – van plaats wisselen",
          "cat": "Processen",
          "ref": "Zie: week 4, college 6, dia 53",
          "theory": "<p>Metathese: klanken wisselen van plaats. weps/wesp, Engels aks/ask, Frans l'aréoport voor l'aéroport.</p>",
          "question": "<p>Bij metathese wisselen klanken van plaats. Welk voorbeeld is metathese?</p>",
          "answers": [
            {
              "text": "weps in plaats van wesp",
              "correct": true
            },
            {
              "text": "Utrecht <span class=\"ipa\">[ytrɛxt]</span> → <span class=\"ipa\">[ytrɛx]</span>",
              "correct": false
            },
            {
              "text": "Winschoten <span class=\"ipa\">[ʋɪnsxotə]</span> → <span class=\"ipa\">[ʋɪntsxotə]</span>",
              "correct": false
            },
            {
              "text": "regen <span class=\"ipa\">[reːxən]</span> → <span class=\"ipa\">[reːŋ]</span>",
              "correct": false
            }
          ],
          "num": 31
        },
        {
          "type": "mc",
          "code": "KLC6D54V1",
          "title": "Processen – Zwols",
          "cat": "Processen",
          "ref": "Zie: week 4, college 6, dia 54",
          "theory": "<p>Fusie: de [x] en de [n] (na deletie van de sjwa) fuseren tot een velaire nasaal [ŋ]: regen [reːŋ], tegen [teːŋ].</p>",
          "question": "<p>Bij fusie worden twee buurklanken één klank, met kenmerken van allebei. Rond Zwolle zeggen mensen [reːŋ] voor regen [reːxən]. Welke twee kenmerken zitten in de [ŋ]?</p>",
          "answers": [
            {
              "text": "Nasaal (van de [n]) en velair (van de [x]).",
              "correct": true
            },
            {
              "text": "Stemloos (van de [x]) en bilabiaal.",
              "correct": false
            },
            {
              "text": "Alleen de kenmerken van de [n].",
              "correct": false
            },
            {
              "text": "Lang (van de [eː]) en nasaal.",
              "correct": false
            }
          ],
          "num": 32
        },
        {
          "type": "mc",
          "code": "KLC6D57V1",
          "title": "Processen – Belgisch-Nederlands",
          "cat": "Processen",
          "ref": "Zie: week 4, college 6, dia 57",
          "theory": "<p>Compensatorische rekking: er valt een klank weg (deletie) en de klinker ervoor wordt ter compensatie langer aangehouden. Ook Brits Engels card [kɑːd] tegenover Amerikaans [kɑɹd].</p>",
          "question": "<p>In België zegt men [tɛːt] voor tijd ([tɛi̯t] in Nederland): de tweede helft van de tweeklank valt weg, en de [ɛ] wordt langer. Hoe heet dit?</p>",
          "answers": [
            {
              "text": "Compensatorische rekking",
              "correct": true
            },
            {
              "text": "Epenthese",
              "correct": false
            },
            {
              "text": "Metathese",
              "correct": false
            },
            {
              "text": "Dissimilatie",
              "correct": false
            }
          ],
          "num": 33
        },
        {
          "type": "drag",
          "code": "KLC6D44V1",
          "title": "Processen – overzicht",
          "cat": "Processen",
          "ref": "Zie: week 4, college 6, dia 44",
          "theory": "<p>Fonologische processen: assimilatie, dissimilatie, epenthese, deletie, metathese, fusie, reductie en compensatorische rekking.</p>",
          "question": "Sleep bij elk fonologisch proces wat er gebeurt.",
          "size": {
            "width": 900,
            "height": 651
          },
          "bg": "images/KLC6D44V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 26.67,
              "y": 37.63,
              "w": 20.25,
              "h": 3.25,
              "single": true,
              "correct": [
                5
              ],
              "label": ""
            },
            {
              "x": 26.67,
              "y": 47.77,
              "w": 20.25,
              "h": 3.25,
              "single": true,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 26.67,
              "y": 57.91,
              "w": 20.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 26.67,
              "y": 68.05,
              "w": 20.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 26.67,
              "y": 78.19,
              "w": 20.25,
              "h": 3.25,
              "single": true,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 26.67,
              "y": 88.33,
              "w": 20.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "er komt een klank bij",
              "x": 2.22,
              "y": 3.84,
              "w": 19,
              "h": 2.6
            },
            {
              "text": "er valt een klank weg",
              "x": 37.67,
              "y": 3.84,
              "w": 19,
              "h": 2.6
            },
            {
              "text": "twee klanken worden één",
              "x": 2.22,
              "y": 13.06,
              "w": 19,
              "h": 2.6
            },
            {
              "text": "klanken wisselen van plaats",
              "x": 37.67,
              "y": 13.06,
              "w": 19,
              "h": 2.6
            },
            {
              "text": "klanken gaan minder op elkaar lijken",
              "x": 2.22,
              "y": 22.27,
              "w": 19,
              "h": 2.6
            },
            {
              "text": "klanken gaan meer op elkaar lijken",
              "x": 37.67,
              "y": 22.27,
              "w": 19,
              "h": 2.6
            }
          ],
          "num": 34
        },
        {
          "type": "drag",
          "code": "KLC6D50V2",
          "title": "Processen – voorbeelden",
          "cat": "Processen",
          "ref": "Zie: week 4, college 6, dia 50",
          "theory": "<p>Epenthese: harp [hɑrəp], Winschoten [ʋɪntsxotə], Steentilstraat [stenstɪlstrat]. Deletie: Utrecht [ytrɛx], kastje [kɑʃə], kunststof [kʏnstɔf].</p>",
          "question": "Er komt een klank bij, of er valt er een weg? Sleep elk voorbeeld naar het juiste proces.",
          "size": {
            "width": 900,
            "height": 450
          },
          "bg": "images/KLC6D50V2.webp",
          "hint": "Sleep de voorbeelden naar de vakjes. Op een telefoon kun je ook eerst een voorbeeld en dan een vakje aantikken. Met het toetsenbord: Tab naar een voorbeeld en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.22,
              "y": 51.11,
              "w": 25.94,
              "h": 12.5,
              "single": false,
              "correct": [
                4,
                3,
                1
              ],
              "label": ""
            },
            {
              "x": 51.67,
              "y": 51.11,
              "w": 25.94,
              "h": 12.5,
              "single": false,
              "correct": [
                2,
                5,
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "kunststof → [kʏnstɔf]",
              "x": 2.22,
              "y": 5.56,
              "w": 16,
              "h": 2.6
            },
            {
              "text": "Steentilstraat → [stenstɪlstrat]",
              "x": 32.33,
              "y": 5.56,
              "w": 16,
              "h": 2.6
            },
            {
              "text": "Utrecht → [ytrɛx]",
              "x": 62.44,
              "y": 5.56,
              "w": 16,
              "h": 2.6
            },
            {
              "text": "Winschoten → [ʋɪntsxotə]",
              "x": 2.22,
              "y": 20.0,
              "w": 16,
              "h": 2.6
            },
            {
              "text": "harp → [hɑrəp]",
              "x": 32.33,
              "y": 20.0,
              "w": 16,
              "h": 2.6
            },
            {
              "text": "kastje → [kɑʃə]",
              "x": 62.44,
              "y": 20.0,
              "w": 16,
              "h": 2.6
            }
          ],
          "num": 35
        },
        {
          "type": "mc",
          "code": "KLC6D55V1",
          "title": "Processen – onbeklemtoonde lettergrepen",
          "cat": "Processen",
          "ref": "Zie: week 4, college 6, dia 55",
          "theory": "<p>Reductie = vermindering van duur, grootte of kracht van articulaties (energiebesparing), vooral in onbeklemtoonde lettergrepen. Vocalen worden vaak gereduceerd tot sjwa.</p>",
          "question": "<p>Een klinker in een onbeklemtoonde lettergreep wordt vaak korter en minder duidelijk, tot een sjwa [ə]. Hoe heet dit proces?</p>",
          "answers": [
            {
              "text": "Reductie",
              "correct": true
            },
            {
              "text": "Fusie",
              "correct": false
            },
            {
              "text": "Epenthese",
              "correct": false
            },
            {
              "text": "Metathese",
              "correct": false
            }
          ],
          "num": 36
        },
        {
          "type": "mc",
          "code": "KLC6D57V2",
          "title": "Processen – Brits Engels",
          "cat": "Processen",
          "ref": "Zie: week 4, college 6, dia 57",
          "theory": "<p>De [ɹ] is weggevallen (deletie) in Brits Engels, en om het gat op te vullen wordt de klinker langer gemaakt: compensatorische rekking (ook bear [bɛː]).</p>",
          "question": "<p>Een Brit zegt card als [kɑːd], een Amerikaan als [kɑɹd]. Welke twee processen zie je bij de Brit?</p>",
          "answers": [
            {
              "text": "Deletie van de [ɹ] en compensatorische rekking van de klinker",
              "correct": true
            },
            {
              "text": "Epenthese en metathese",
              "correct": false
            },
            {
              "text": "Assimilatie en fusie",
              "correct": false
            },
            {
              "text": "Alleen reductie",
              "correct": false
            }
          ],
          "num": 37
        }
      ]
    },
    {
      "id": "c7",
      "title": "College 7",
      "week": "Week 4 · hoorcollege 6",
      "sub": "Fonologische regels, features en syllabes",
      "items": [
        {
          "type": "drag",
          "code": "KLC7D9V1",
          "title": "Geschiedenis – fonologie door de tijd",
          "cat": "Geschiedenis",
          "ref": "Zie: week 4, college 7, dia 9",
          "theory": "<p>Pāṇini schreef rond 350 v.Chr. een van de eerste grammatica's van het Sanskriet. De Praagse school (Jakobson, Trubetzkoy) beschreef als eerste fonemen en kenmerkende eigenschappen. Chomsky & Halle werkten in The Sound Pattern of English (SPE, 1968) het klanksysteem van het Engels uit volgens de generatieve grammatica.</p>",
          "question": "De fonologie heeft een lange geschiedenis. Sleep bij elke naam waarmee die bekend is.",
          "size": {
            "width": 900,
            "height": 393
          },
          "bg": "images/KLC7D9V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 40.0,
              "y": 47.07,
              "w": 21.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 40.0,
              "y": 63.87,
              "w": 21.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 40.0,
              "y": 80.66,
              "w": 21.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "fonemen en kenmerken (features)",
              "x": 2.22,
              "y": 6.36,
              "w": 20,
              "h": 2.6
            },
            {
              "text": "The Sound Pattern of English",
              "x": 39.44,
              "y": 6.36,
              "w": 20,
              "h": 2.6
            },
            {
              "text": "grammatica van het Sanskriet",
              "x": 2.22,
              "y": 21.63,
              "w": 20,
              "h": 2.6
            }
          ],
          "num": 1
        },
        {
          "type": "mc",
          "code": "KLC7D8V1",
          "title": "Geschiedenis – Praagse school",
          "cat": "Geschiedenis",
          "ref": "Zie: week 4, college 7, dia 8",
          "theory": "<p>De Praagse school combineerde structuralisme met functionalisme. Twee fonemen onderscheiden zich van elkaar op basis van een verschil in ten minste één feature.</p>",
          "question": "<p>Volgens de Praagse school bestaat elk foneem uit verschillende kenmerken (features). Wanneer zijn twee klanken dan twee verschillende fonemen?</p>",
          "answers": [
            {
              "text": "Als ze in ten minste één feature verschillen.",
              "correct": true
            },
            {
              "text": "Als ze in alle features verschillen.",
              "correct": false
            },
            {
              "text": "Als ze in dezelfde taal voorkomen.",
              "correct": false
            },
            {
              "text": "Als ze dezelfde plaats van articulatie hebben.",
              "correct": false
            }
          ],
          "num": 2
        },
        {
          "type": "drag",
          "code": "KLC7D10V1",
          "title": "Geschiedenis – principles and parameters",
          "cat": "Geschiedenis",
          "ref": "Zie: week 4, college 7, dia 10",
          "theory": "<p>Generatieve grammatica: sommige aspecten van taal zijn aangeboren (Universele Grammatica). Alle talen hebben syllabes = principle; wat als syllabe geaccepteerd wordt, verschilt = parameter.</p>",
          "question": "De generatieve grammatica zegt: sommige aspecten van taal zijn universeel (principle), andere hebben per taal een eigen instelling (parameter). Sleep bij elke uitspraak wat het is.",
          "size": {
            "width": 900,
            "height": 267
          },
          "bg": "images/KLC7D10V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 66.67,
              "y": 46.82,
              "w": 11.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 66.67,
              "y": 71.54,
              "w": 11.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "parameter",
              "x": 2.22,
              "y": 9.36,
              "w": 10,
              "h": 2.6
            },
            {
              "text": "principle",
              "x": 21.67,
              "y": 9.36,
              "w": 10,
              "h": 2.6
            }
          ],
          "num": 3
        },
        {
          "type": "mc",
          "code": "KLC7D12V1",
          "title": "Geschiedenis – parsimonie",
          "cat": "Geschiedenis",
          "ref": "Zie: week 4, college 7, dia 12",
          "theory": "<p>Parsimonie: grammaticale regels zo beknopt en algemeen toepasbaar mogelijk. Eén regel die een hele groep klanken dekt, is beter dan een lijst losse gevallen.</p>",
          "question": "<p>Volgens het principe van parsimonie moet een regel zo beknopt en algemeen mogelijk zijn. Welke regel is dus het best?</p>",
          "answers": [
            {
              "text": "[n] wordt bilabiaal vóór een bilabiaal.",
              "correct": true
            },
            {
              "text": "[n] wordt [m] vóór [p], [n] wordt [m] vóór [b], [n] wordt [m] vóór [m].",
              "correct": false
            },
            {
              "text": "[n] wordt [m] in het woord inpakken.",
              "correct": false
            },
            {
              "text": "[n] wordt soms [m].",
              "correct": false
            }
          ],
          "num": 4
        },
        {
          "type": "drag",
          "code": "KLC7D13V1",
          "title": "Regels – onderliggend en gerealiseerd",
          "cat": "Regels",
          "ref": "Zie: week 4, college 7, dia 13",
          "theory": "<p>Onderliggende representaties (fonemen) zijn uniek en constant: /hɔnd/, /hɔnd/ + /ən/. Gerealiseerde vormen (allofonen) zijn variabel en geconditioneerd: [hɔnt], [hɔndən].</p>",
          "question": "Hond zeg je als [hɔnt], maar honden als [hɔndən]. Fonologen nemen aan dat er één vaste onderliggende vorm is, die soms anders wordt uitgesproken. Sleep bij elk begrip het goede voorbeeld.",
          "size": {
            "width": 900,
            "height": 267
          },
          "bg": "images/KLC7D13V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 54.44,
              "y": 46.82,
              "w": 9.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 54.44,
              "y": 71.54,
              "w": 9.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "[hɔnt]",
              "x": 2.22,
              "y": 9.36,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "/hɔnd/",
              "x": 18.11,
              "y": 9.36,
              "w": 8,
              "h": 2.6
            }
          ],
          "num": 5
        },
        {
          "type": "mc",
          "code": "KLC7D14V1",
          "title": "Regels – alternatie",
          "cat": "Regels",
          "ref": "Zie: week 4, college 7, dia 14",
          "theory": "<p>Final devoicing (eindklankverscherping): /d/ → [t] aan het eind van een lettergreep: [hɔnt], [hɔntskɔp], maar [hɔndən].</p>",
          "question": "<p>In hond hoor je [t], in honden [d]. De klank wisselt dus met de omgeving (alternatie). Waar wordt de /d/ een [t]?</p>",
          "answers": [
            {
              "text": "Aan het eind van een lettergreep",
              "correct": true
            },
            {
              "text": "Aan het begin van een woord",
              "correct": false
            },
            {
              "text": "Vóór een klinker",
              "correct": false
            },
            {
              "text": "Tussen twee klinkers",
              "correct": false
            }
          ],
          "num": 6
        },
        {
          "type": "drag",
          "code": "KLC7D16V1",
          "title": "Regels – notatie",
          "cat": "Regels",
          "ref": "Zie: week 4, college 7, dia 16",
          "theory": "<p>A → B / C __ D: A wordt B in de context van (/) C ervoor en D erna. Het streepje __ is de plek waar B wordt gerealiseerd. A tussen schuine strepen, B tussen vierkante haken.</p>",
          "question": "Een fonologische regel schrijf je als A → B / C __ D. Sleep bij elk onderdeel wat het betekent.",
          "size": {
            "width": 900,
            "height": 585
          },
          "bg": "images/KLC7D16V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 8.89,
              "y": 41.88,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 8.89,
              "y": 53.16,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 8.89,
              "y": 64.44,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 8.89,
              "y": 75.73,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 8.89,
              "y": 87.01,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "in de context van",
              "x": 2.22,
              "y": 4.27,
              "w": 24,
              "h": 2.6
            },
            {
              "text": "de allofoon (gerealiseerde vorm)",
              "x": 46.56,
              "y": 4.27,
              "w": 24,
              "h": 2.6
            },
            {
              "text": "de klank erna",
              "x": 2.22,
              "y": 14.53,
              "w": 24,
              "h": 2.6
            },
            {
              "text": "het foneem (onderliggende representatie)",
              "x": 46.56,
              "y": 14.53,
              "w": 24,
              "h": 2.6
            },
            {
              "text": "de klank ervoor",
              "x": 2.22,
              "y": 24.79,
              "w": 24,
              "h": 2.6
            }
          ],
          "num": 7
        },
        {
          "type": "drag",
          "code": "KLC7D16V2",
          "title": "Regels – grenssymbolen",
          "cat": "Regels",
          "ref": "Zie: week 4, college 7, dia 16",
          "theory": "<p># = woordgrens, $ = lettergreepgrens, + = morfeemgrens.</p>",
          "question": "In regels gebruik je symbolen voor grenzen. Sleep bij elk symbool de goede grens.",
          "size": {
            "width": 900,
            "height": 333
          },
          "bg": "images/KLC7D16V2.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 8.89,
              "y": 37.54,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 8.89,
              "y": 57.36,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 8.89,
              "y": 77.18,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "lettergreepgrens",
              "x": 2.22,
              "y": 7.51,
              "w": 12,
              "h": 2.6
            },
            {
              "text": "woordgrens",
              "x": 25.22,
              "y": 7.51,
              "w": 12,
              "h": 2.6
            },
            {
              "text": "morfeemgrens",
              "x": 48.22,
              "y": 7.51,
              "w": 12,
              "h": 2.6
            }
          ],
          "num": 8
        },
        {
          "type": "mc",
          "code": "KLC7D17V1",
          "title": "Regels – regel schrijven",
          "cat": "Regels",
          "ref": "Zie: week 4, college 7, dia 17",
          "theory": "<p>/d/ → [t] / __ $: het foneem /d/ wordt gerealiseerd als [t] vlak vóór een lettergreepgrens.</p>",
          "question": "<p>Je weet: A → B / C __ D, en $ = lettergreepgrens. Hoe schrijf je \"een /d/ wordt een [t] aan het einde van een lettergreep\"?</p>",
          "answers": [
            {
              "text": "/d/ → [t] / __ $",
              "correct": true
            },
            {
              "text": "/d/ → [t] / $ __",
              "correct": false
            },
            {
              "text": "[t] → /d/ / __ $",
              "correct": false
            },
            {
              "text": "/t/ → [d] / __ $",
              "correct": false
            }
          ],
          "num": 9
        },
        {
          "type": "mc",
          "code": "KLC7D17V2",
          "title": "Regels – regel lezen",
          "cat": "Regels",
          "ref": "Zie: week 4, college 7, dia 17",
          "theory": "<p>Het streepje staat vóór de i: de /k/ staat vóór de [i]. Stond er / i __, dan was het na een [i].</p>",
          "question": "<p>Wat betekent de regel /k/ → [c] / __ i ?</p>",
          "answers": [
            {
              "text": "Een /k/ wordt een [c] vóór een [i].",
              "correct": true
            },
            {
              "text": "Een /k/ wordt een [c] na een [i].",
              "correct": false
            },
            {
              "text": "Een [c] wordt een /k/ vóór een [i].",
              "correct": false
            },
            {
              "text": "Een /k/ wordt een [i].",
              "correct": false
            }
          ],
          "num": 10
        },
        {
          "type": "mc",
          "code": "KLC7D18V1",
          "title": "Regels – nulhypothese",
          "cat": "Regels",
          "ref": "Zie: week 4, college 7, dia 18",
          "theory": "<p>Productieve allomorfie: je past fonologische veranderingen ook toe op nieuwe woorden (verkleinwoorden van onbekende woorden). Dus moeten er regels zijn.</p>",
          "question": "<p>Volgens de nulhypothese komt elke uitspraak rechtstreeks uit het lexicon, zonder regels. Welk argument pleit tegen die hypothese?</p>",
          "answers": [
            {
              "text": "Je kunt een verkleinwoord maken van een woord dat je nog nooit hebt gehoord.",
              "correct": true
            },
            {
              "text": "Woorden hebben altijd maar één uitspraak.",
              "correct": false
            },
            {
              "text": "Kinderen leren alle woorden los uit hun hoofd.",
              "correct": false
            },
            {
              "text": "Het lexicon is heel groot.",
              "correct": false
            }
          ],
          "num": 11
        },
        {
          "type": "mc",
          "code": "KLC7D22V1",
          "title": "Regels – korter maken",
          "cat": "Regels",
          "ref": "Zie: week 4, college 7, dia 22",
          "theory": "<p>/ʁ/ → [χ] na een stemloze consonant (C[−voice]); in alle andere gevallen blijft het [ʁ]. Die regel is korter en efficiënter.</p>",
          "question": "<p>Frans: [kχi], [tχi] maar [ʁi], [ɡʁi]. Je kunt schrijven: /ʁ/ → [χ] / k __ en /ʁ/ → [χ] / t __. Welke ene regel is korter en vat beide samen?</p>",
          "answers": [
            {
              "text": "/ʁ/ → [χ] / C[−voice] __",
              "correct": true
            },
            {
              "text": "/ʁ/ → [χ] / __ i",
              "correct": false
            },
            {
              "text": "/ʁ/ → [χ] / # __",
              "correct": false
            },
            {
              "text": "/χ/ → [ʁ] / C[+voice] __",
              "correct": false
            }
          ],
          "num": 12
        },
        {
          "type": "mc",
          "code": "KLC7D23V1",
          "title": "Features – features",
          "cat": "Features",
          "ref": "Zie: week 4, college 7, dia 23",
          "theory": "<p>Fonemen zijn bundeltjes van distinctieve kenmerken (features). Features zijn binaire distincties: [+voice] b, d, z, ʁ; [−voice] p, t, s, χ.</p>",
          "question": "<p>In de vorige regel gebruikte je [−voice] voor \"stemloos\". Zo'n kenmerk heet een feature. Features zijn binair. Wat betekent dat?</p>",
          "answers": [
            {
              "text": "Een klank heeft het kenmerk (+) of niet (−).",
              "correct": true
            },
            {
              "text": "Een klank heeft altijd twee features.",
              "correct": false
            },
            {
              "text": "Een feature heeft een waarde van 1 tot 10.",
              "correct": false
            },
            {
              "text": "Features gelden alleen voor klinkers.",
              "correct": false
            }
          ],
          "num": 13
        },
        {
          "type": "blanks",
          "code": "KLC7D25V1",
          "title": "Features – groepen klanken",
          "cat": "Features",
          "ref": "Zie: week 4, college 7, dia 25",
          "theory": "<p>Natuurlijke klassen zijn groepen fonemen die dezelfde processen ondergaan, bepaald door de features die ze delen. Je hebt dus weinig features nodig om een klasse te beschrijven.</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "[m], [n] en [ŋ] delen het feature [+nasal] en doen mee aan dezelfde processen. Zo'n groep heet een natuurlijke "
            },
            {
              "blank": [
                "klasse",
                "klassen"
              ]
            },
            {
              "text": "."
            }
          ],
          "correct": "klasse",
          "image": null,
          "alt": "",
          "num": 14
        },
        {
          "type": "mc",
          "code": "KLC7D31V1",
          "title": "Features – welke feature",
          "cat": "Features",
          "ref": "Zie: week 4, college 7, dia 31",
          "theory": "<p>/s/ kun je aanhouden (sssss), /t/ niet: /s/ is [+continuant], /t/ [−continuant]. Beide zijn stemloos, niet nasaal en geen sonorant.</p>",
          "question": "<p>Het feature [±continuant] vraagt: kun je de klank verlengd uitspreken? Welk feature onderscheidt /s/ van /t/?</p>",
          "answers": [
            {
              "text": "[±continuant]",
              "correct": true
            },
            {
              "text": "[±voice]",
              "correct": false
            },
            {
              "text": "[±nasal]",
              "correct": false
            },
            {
              "text": "[±sonorant]",
              "correct": false
            }
          ],
          "num": 15
        },
        {
          "type": "drag",
          "code": "KLC7D31V2",
          "title": "Features – welke feature",
          "cat": "Features",
          "ref": "Zie: week 4, college 7, dia 31",
          "theory": "<p>[±voice] /t/–/d/; [±nasal] /s/–/n/; [±sonorant] /t/–/l/; [±coronal] /s/–/f/; [±anterior] /t/–/k/; [±continuant] /s/–/t/.</p>",
          "question": "Elk paar is het voorbeeld bij één feature; de vraag tussen haakjes zegt waar dat feature over gaat. Sleep bij elk paar het feature.",
          "size": {
            "width": 900,
            "height": 525
          },
          "bg": "images/KLC7D31V2.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 54.44,
              "y": 35.24,
              "w": 11.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 54.44,
              "y": 47.81,
              "w": 11.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 54.44,
              "y": 60.38,
              "w": 11.25,
              "h": 3.25,
              "single": true,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 54.44,
              "y": 72.95,
              "w": 11.25,
              "h": 3.25,
              "single": true,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 54.44,
              "y": 85.52,
              "w": 11.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "[±anterior]",
              "x": 2.22,
              "y": 4.76,
              "w": 10,
              "h": 2.6
            },
            {
              "text": "[±voice]",
              "x": 21.67,
              "y": 4.76,
              "w": 10,
              "h": 2.6
            },
            {
              "text": "[±nasal]",
              "x": 41.11,
              "y": 4.76,
              "w": 10,
              "h": 2.6
            },
            {
              "text": "[±sonorant]",
              "x": 60.56,
              "y": 4.76,
              "w": 10,
              "h": 2.6
            },
            {
              "text": "[±coronal]",
              "x": 2.22,
              "y": 16.19,
              "w": 10,
              "h": 2.6
            }
          ],
          "num": 16
        },
        {
          "type": "drag",
          "code": "KLC7D28V1",
          "title": "Features – klinkerkenmerken",
          "cat": "Features",
          "ref": "Zie: week 4, college 7, dia 28",
          "theory": "<p>/i/ [+high, −low]; /a/ [+low, −high]; /e/ [−high, −low]. /y/ [−back], /u/ [+back]. /e/ [+tense], /ɛ/ [−tense]. /i/ [−round], /y/ [+round].</p>",
          "question": "Klinkers beschrijf je met [±high], [±low], [±back], [±round] en [±tense]. Sleep bij elk paar het feature waarin ze verschillen.",
          "size": {
            "width": 900,
            "height": 399
          },
          "bg": "images/KLC7D28V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 18.89,
              "y": 31.33,
              "w": 10.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 18.89,
              "y": 47.87,
              "w": 10.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 18.89,
              "y": 64.41,
              "w": 10.25,
              "h": 3.25,
              "single": true,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 18.89,
              "y": 80.95,
              "w": 10.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "[±back]",
              "x": 2.22,
              "y": 6.27,
              "w": 9,
              "h": 2.6
            },
            {
              "text": "[±round]",
              "x": 19.89,
              "y": 6.27,
              "w": 9,
              "h": 2.6
            },
            {
              "text": "[±high]",
              "x": 37.56,
              "y": 6.27,
              "w": 9,
              "h": 2.6
            },
            {
              "text": "[±tense]",
              "x": 55.22,
              "y": 6.27,
              "w": 9,
              "h": 2.6
            }
          ],
          "num": 17
        },
        {
          "type": "mc",
          "code": "KLC7D28V2",
          "title": "Features – tense en lax",
          "cat": "Features",
          "ref": "Zie: week 4, college 7, dia 28",
          "theory": "<p>Tense/lax: tense klinkers hebben vaak een langere duur en extremere formanten (meer muscular tension): beet/bet, biet/bit.</p>",
          "question": "<p>Tense klinkers worden met meer spierspanning gemaakt dan lax klinkers. Wat is daarom vaak waar voor tense klinkers, zoals /e/ in beet?</p>",
          "answers": [
            {
              "text": "Ze duren langer en hebben extremere formanten.",
              "correct": true
            },
            {
              "text": "Ze zijn altijd stemloos.",
              "correct": false
            },
            {
              "text": "Ze zijn korter en hebben minder duidelijke formanten.",
              "correct": false
            },
            {
              "text": "Ze komen alleen in onbeklemtoonde lettergrepen voor.",
              "correct": false
            }
          ],
          "num": 18
        },
        {
          "type": "mc",
          "code": "KLC7D29V1",
          "title": "Features – syllabisch",
          "cat": "Features",
          "ref": "Zie: week 4, college 7, dia 29",
          "theory": "<p>[syllabic]: klinkers en soms medeklinkers die een syllabische rol vervullen, zoals syllabische nasalen ([koːpm̩]). [obstruent]: consonanten met een hoge graad van afsluiting (plosieven helemaal, fricatieven bijna).</p>",
          "question": "<p>In het Gronings klinkt kopen als [koːpm̩]: de [m] vormt zelf een lettergreep, zonder klinker. Welk feature heeft die [m] dan?</p>",
          "answers": [
            {
              "text": "[+syllabic]",
              "correct": true
            },
            {
              "text": "[−sonorant]",
              "correct": false
            },
            {
              "text": "[+obstruent]",
              "correct": false
            },
            {
              "text": "[−voice]",
              "correct": false
            }
          ],
          "num": 19
        },
        {
          "type": "drag",
          "code": "KLC7D35V1",
          "title": "Features – class features",
          "cat": "Features",
          "ref": "Zie: week 4, college 7, dia 35",
          "theory": "<p>Obstruenten: − + −. Sonoranten: − + +. Glijklanken: − − +. Klinkers: + − +. Alleen klinkers zijn [+syllabic]; alleen obstruenten zijn [−sonorant].</p>",
          "question": "Met drie features ([±syllabic], [±consonant], [±sonorant]) deel je alle klanken in vier klassen in. Sleep bij elke combinatie de klasse.",
          "size": {
            "width": 900,
            "height": 459
          },
          "bg": "images/KLC7D35V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 54.44,
              "y": 40.31,
              "w": 15.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 54.44,
              "y": 54.68,
              "w": 15.25,
              "h": 3.25,
              "single": true,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 54.44,
              "y": 69.06,
              "w": 15.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 54.44,
              "y": 83.44,
              "w": 15.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "klinkers (a, i, u)",
              "x": 2.22,
              "y": 5.45,
              "w": 14,
              "h": 2.6
            },
            {
              "text": "glijklanken (j, w)",
              "x": 28.78,
              "y": 5.45,
              "w": 14,
              "h": 2.6
            },
            {
              "text": "obstruenten (p, b, s, z)",
              "x": 55.33,
              "y": 5.45,
              "w": 14,
              "h": 2.6
            },
            {
              "text": "sonoranten (m, n, r)",
              "x": 2.22,
              "y": 18.52,
              "w": 14,
              "h": 2.6
            }
          ],
          "num": 20
        },
        {
          "type": "mc",
          "code": "KLC7D36V1",
          "title": "Features – final devoicing",
          "cat": "Features",
          "ref": "Zie: week 4, college 7, dia 36",
          "theory": "<p>Alleen obstruenten ([−sonorant]) worden stemloos aan het eind van een lettergreep; sonoranten zoals [m] en [w] niet. Met het feature [sonorant] wordt de regel algemeen. Je ziet hem ook in hebzucht.</p>",
          "question": "<p>Final devoicing: hond [hɔnt], huis [hœy̑s], rib [rɪp], schroef [sxruf]. Maar lam blijft [lɑm] en geeuw [ɣeːu̯]. Welke regel beschrijft dit het best?</p>",
          "answers": [
            {
              "text": "[−sonorant] → [−voice] / __ $",
              "correct": true
            },
            {
              "text": "[+sonorant] → [−voice] / __ $",
              "correct": false
            },
            {
              "text": "/d/ → [t] / __ $",
              "correct": false
            },
            {
              "text": "[+voice] → [−voice] / $ __",
              "correct": false
            }
          ],
          "num": 21
        },
        {
          "type": "mc",
          "code": "KLC7D40V1",
          "title": "Features – plaats",
          "cat": "Features",
          "ref": "Zie: week 4, college 7, dia 40",
          "theory": "<p>Labiaal /p, b, f, v/; alveolair /t, d, s, z/; palataal /c, ɟ, ʃ, ʒ/; velair /k, ɡ, x, ɣ/.</p>",
          "question": "<p>Fonologen groeperen klanken ook op plaats. Bij welke groep horen /p/, /b/, /f/ en /v/?</p>",
          "answers": [
            {
              "text": "labiaal",
              "correct": true
            },
            {
              "text": "alveolair",
              "correct": false
            },
            {
              "text": "palataal",
              "correct": false
            },
            {
              "text": "velair",
              "correct": false
            }
          ],
          "num": 22
        },
        {
          "type": "mc",
          "code": "KLC7D42V1",
          "title": "Features – oefening",
          "cat": "Features",
          "ref": "Zie: week 4, college 7, dia 42",
          "theory": "<p>Een stemloze klank wordt stemhebbend vóór een stemhebbende consonant: regressieve assimilatie van stem (ijsbeer, zakdoek, voetbal). Vóór [p] gebeurt het niet: [vutpɑt].</p>",
          "question": "<p>Kijk: /ɛi̯sbeːr/ → [ɛi̯zbeːr], /zɑkduk/ → [zɑɡduk], /vutbɑl/ → [vudbɑl], maar /vutpɑd/ → [vutpɑt]. Welke regel past?</p>",
          "answers": [
            {
              "text": "[−voice] → [+voice] / __ C[+voice]",
              "correct": true
            },
            {
              "text": "[+voice] → [−voice] / __ C[+voice]",
              "correct": false
            },
            {
              "text": "[−voice] → [+voice] / C[+voice] __",
              "correct": false
            },
            {
              "text": "/t/ → [d] / __ $",
              "correct": false
            }
          ],
          "num": 23
        },
        {
          "type": "mc",
          "code": "KLC7D41V1",
          "title": "Features – -er en -aar",
          "cat": "Features",
          "ref": "Zie: week 4, college 7, dia 41",
          "theory": "<p>-aar na een sjwa gevolgd door een sonorante coronale consonant (l, n, r): reken-aar, handel-aar, woeker-aar. Anders -er: zanik-er, balsem-er.</p>",
          "question": "<p>Rekenaar, handelaar, woekeraar, maar zaniker, bezemer. De regel is: /ər/ → [aːr] / ə [+sonorant, +consonantal, +coronal] + __. Wanneer krijg je dus -aar?</p>",
          "answers": [
            {
              "text": "Als de stam eindigt op sjwa + l, n of r.",
              "correct": true
            },
            {
              "text": "Als de stam eindigt op een klinker.",
              "correct": false
            },
            {
              "text": "Als de stam eindigt op een stemloze consonant.",
              "correct": false
            },
            {
              "text": "Altijd bij lange woorden.",
              "correct": false
            }
          ],
          "num": 24
        },
        {
          "type": "mc",
          "code": "KLC7D46V1",
          "title": "Syllaben – definitie",
          "cat": "Syllaben",
          "ref": "Zie: week 4, college 7, dia 46",
          "theory": "<p>Lastige gevallen: little [lɪɾɫ̩] en Gronings kopen [koːpm̩], met een syllabische medeklinker. Sprekers van het Slovaaks horen prst zelfs als 1 lettergreep.</p>",
          "question": "<p>Een lettergreep (syllabe) voelt intuïtief, maar een definitie is lastig. Een typische fonetische verklaring is \"mond open, mond dicht\". Waarom werkt die niet voor Engels little [lɪɾɫ̩]?</p>",
          "answers": [
            {
              "text": "De tweede lettergreep heeft geen klinker: de [ɫ̩] is syllabisch.",
              "correct": true
            },
            {
              "text": "Omdat little maar één lettergreep heeft.",
              "correct": false
            },
            {
              "text": "Omdat de mond bij [ɪ] dicht is.",
              "correct": false
            },
            {
              "text": "Omdat het Engels geen lettergrepen heeft.",
              "correct": false
            }
          ],
          "num": 25
        },
        {
          "type": "card",
          "code": "KLC7D48V1",
          "title": "Syllaben – sonoriteit",
          "cat": "Syllaben",
          "ref": "Zie: week 4, college 7, dia 48",
          "theory": "<p>Sonority hierarchy: obstruenten {p, z} < nasalen {n, m} < liquidae {l, r} < glijklanken {j, w} < klinkers {i, u}. Plosieven, fricatieven en affricaten vallen onder de obstruenten.</p>",
          "front": "<p>Welke klasse ontbreekt in de sonoriteitsschaal?</p><p>Van minst naar meest sonoor:<br><b>[…]</b> – nasalen – liquidae – glijklanken – klinkers</p>",
          "back": "<p><b>obstruenten</b> – nasalen – liquidae – glijklanken – klinkers</p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welke klasse ontbreekt in de sonoriteitsschaal?",
            "label": "Van minst naar meest sonoor",
            "parts": [
              "obstruenten",
              "nasalen",
              "liquidae",
              "glijklanken",
              "klinkers"
            ],
            "hide": 0,
            "opt": []
          },
          "num": 26
        },
        {
          "type": "card",
          "code": "KLC7D48V2",
          "title": "Syllaben – sonoriteit",
          "cat": "Syllaben",
          "ref": "Zie: week 4, college 7, dia 48",
          "theory": "<p>Sonority hierarchy: obstruenten {p, z} < nasalen {n, m} < liquidae {l, r} < glijklanken {j, w} < klinkers {i, u}. Plosieven, fricatieven en affricaten vallen onder de obstruenten.</p>",
          "front": "<p>Welke klasse ontbreekt in de sonoriteitsschaal?</p><p>Van minst naar meest sonoor:<br>obstruenten – <b>[…]</b> – liquidae – glijklanken – klinkers</p>",
          "back": "<p>obstruenten – <b>nasalen</b> – liquidae – glijklanken – klinkers</p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welke klasse ontbreekt in de sonoriteitsschaal?",
            "label": "Van minst naar meest sonoor",
            "parts": [
              "obstruenten",
              "nasalen",
              "liquidae",
              "glijklanken",
              "klinkers"
            ],
            "hide": 1,
            "opt": []
          },
          "num": 27
        },
        {
          "type": "card",
          "code": "KLC7D48V3",
          "title": "Syllaben – sonoriteit",
          "cat": "Syllaben",
          "ref": "Zie: week 4, college 7, dia 48",
          "theory": "<p>Sonority hierarchy: obstruenten {p, z} < nasalen {n, m} < liquidae {l, r} < glijklanken {j, w} < klinkers {i, u}. Plosieven, fricatieven en affricaten vallen onder de obstruenten.</p>",
          "front": "<p>Welke klasse ontbreekt in de sonoriteitsschaal?</p><p>Van minst naar meest sonoor:<br>obstruenten – nasalen – <b>[…]</b> – glijklanken – klinkers</p>",
          "back": "<p>obstruenten – nasalen – <b>liquidae</b> – glijklanken – klinkers</p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welke klasse ontbreekt in de sonoriteitsschaal?",
            "label": "Van minst naar meest sonoor",
            "parts": [
              "obstruenten",
              "nasalen",
              "liquidae",
              "glijklanken",
              "klinkers"
            ],
            "hide": 2,
            "opt": []
          },
          "num": 28
        },
        {
          "type": "card",
          "code": "KLC7D48V4",
          "title": "Syllaben – sonoriteit",
          "cat": "Syllaben",
          "ref": "Zie: week 4, college 7, dia 48",
          "theory": "<p>Sonority hierarchy: obstruenten {p, z} < nasalen {n, m} < liquidae {l, r} < glijklanken {j, w} < klinkers {i, u}. Plosieven, fricatieven en affricaten vallen onder de obstruenten.</p>",
          "front": "<p>Welke klasse ontbreekt in de sonoriteitsschaal?</p><p>Van minst naar meest sonoor:<br>obstruenten – nasalen – liquidae – <b>[…]</b> – klinkers</p>",
          "back": "<p>obstruenten – nasalen – liquidae – <b>glijklanken</b> – klinkers</p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welke klasse ontbreekt in de sonoriteitsschaal?",
            "label": "Van minst naar meest sonoor",
            "parts": [
              "obstruenten",
              "nasalen",
              "liquidae",
              "glijklanken",
              "klinkers"
            ],
            "hide": 3,
            "opt": []
          },
          "num": 29
        },
        {
          "type": "card",
          "code": "KLC7D48V5",
          "title": "Syllaben – sonoriteit",
          "cat": "Syllaben",
          "ref": "Zie: week 4, college 7, dia 48",
          "theory": "<p>Sonority hierarchy: obstruenten {p, z} < nasalen {n, m} < liquidae {l, r} < glijklanken {j, w} < klinkers {i, u}. Plosieven, fricatieven en affricaten vallen onder de obstruenten.</p>",
          "front": "<p>Welke klasse ontbreekt in de sonoriteitsschaal?</p><p>Van minst naar meest sonoor:<br>obstruenten – nasalen – liquidae – glijklanken – <b>[…]</b></p>",
          "back": "<p>obstruenten – nasalen – liquidae – glijklanken – <b>klinkers</b></p>",
          "image": null,
          "alt": "",
          "clz": {
            "q": "Welke klasse ontbreekt in de sonoriteitsschaal?",
            "label": "Van minst naar meest sonoor",
            "parts": [
              "obstruenten",
              "nasalen",
              "liquidae",
              "glijklanken",
              "klinkers"
            ],
            "hide": 4,
            "opt": []
          },
          "num": 30
        },
        {
          "type": "mc",
          "code": "KLC7D53V1",
          "title": "Syllaben – sonoriteitspiek",
          "cat": "Syllaben",
          "ref": "Zie: week 4, college 7, dia 53",
          "theory": "<p>Een syllabe is opgebouwd rond een sonoriteitspiek: naar de piek toe stijgt de sonoriteit, erna daalt hij. De piek is bijna altijd een klinker.</p>",
          "question": "<p>In [brɑnt] stijgt de sonoriteit van [b] naar [r] naar [ɑ] en daalt dan via [n] naar [t]. Welke klank is de piek, de kern van de lettergreep?</p>",
          "answers": [
            {
              "text": "<span class=\"ipa\">[ɑ]</span>",
              "correct": true
            },
            {
              "text": "<span class=\"ipa\">[b]</span>",
              "correct": false
            },
            {
              "text": "<span class=\"ipa\">[r]</span>",
              "correct": false
            },
            {
              "text": "<span class=\"ipa\">[n]</span>",
              "correct": false
            }
          ],
          "num": 31
        },
        {
          "type": "drag",
          "code": "KLC7D55V1",
          "title": "Syllaben – onderdelen",
          "cat": "Syllaben",
          "ref": "Zie: week 4, college 7, dia 55",
          "theory": "<p>Syllabe (σ) = onset + rijm; rijm = nucleus + coda. Alleen de nucleus is verplicht; onset en coda zijn optioneel. Welke klanken een onset of coda mogen vormen, verschilt per taal (fonotactiek).</p>",
          "question": "De piek heet de nucleus (kern). Sleep bij elk onderdeel van de syllabe [kɑt] wat het is.",
          "size": {
            "width": 900,
            "height": 459
          },
          "bg": "images/KLC7D55V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 18.89,
              "y": 40.31,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 18.89,
              "y": 54.68,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 18.89,
              "y": 69.06,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 18.89,
              "y": 83.44,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "de klanken vóór de nucleus: [k]",
              "x": 2.22,
              "y": 5.45,
              "w": 24,
              "h": 2.6
            },
            {
              "text": "de kern, de sonoriteitspiek: [ɑ]",
              "x": 46.56,
              "y": 5.45,
              "w": 24,
              "h": 2.6
            },
            {
              "text": "nucleus + coda: [ɑt]",
              "x": 2.22,
              "y": 18.52,
              "w": 24,
              "h": 2.6
            },
            {
              "text": "de klanken na de nucleus: [t]",
              "x": 46.56,
              "y": 18.52,
              "w": 24,
              "h": 2.6
            }
          ],
          "num": 32
        },
        {
          "type": "mc",
          "code": "KLC7D55V2",
          "title": "Syllaben – onderdelen",
          "cat": "Syllaben",
          "ref": "Zie: week 4, college 7, dia 55",
          "theory": "<p>Alleen de nucleus (meestal een klinker) is vereist. Een syllabe zonder onset is bijvoorbeeld [ɑu̯t] (oud).</p>",
          "question": "<p>Welk deel van de syllabe is verplicht?</p>",
          "answers": [
            {
              "text": "De nucleus",
              "correct": true
            },
            {
              "text": "De onset",
              "correct": false
            },
            {
              "text": "De coda",
              "correct": false
            },
            {
              "text": "Onset en coda samen",
              "correct": false
            }
          ],
          "num": 33
        },
        {
          "type": "drag",
          "code": "KLC7D57V1",
          "title": "Syllaben – soorten",
          "cat": "Syllaben",
          "ref": "Zie: week 4, college 7, dia 57",
          "theory": "<p>Open: eindigt op een klinker (geen coda). Gesloten: eindigt op een consonant. Onsetloos: begint met een klinker.</p>",
          "question": "Een syllabe zonder coda is open, met coda gesloten. Heeft hij geen onset, dan is hij onsetloos. Sleep bij elk woord de soort.",
          "size": {
            "width": 900,
            "height": 333
          },
          "bg": "images/KLC7D57V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 24.44,
              "y": 37.54,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 24.44,
              "y": 57.36,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 24.44,
              "y": 77.18,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "onsetloze syllabe",
              "x": 2.22,
              "y": 7.51,
              "w": 12,
              "h": 2.6
            },
            {
              "text": "gesloten syllabe",
              "x": 25.22,
              "y": 7.51,
              "w": 12,
              "h": 2.6
            },
            {
              "text": "open syllabe",
              "x": 48.22,
              "y": 7.51,
              "w": 12,
              "h": 2.6
            }
          ],
          "num": 34
        },
        {
          "type": "drag",
          "code": "KLC7D58V1",
          "title": "Syllaben – simpel en complex",
          "cat": "Syllaben",
          "ref": "Zie: week 4, college 7, dia 58",
          "theory": "<p>[r ɛ t]: simpel/simpel. [st ɛ m]: complexe onset. [r ɛ xt]: complexe coda.</p>",
          "question": "Een onset of coda met één klank is simpel, met twee of meer klanken complex. Sleep bij elk woord de goede beschrijving.",
          "size": {
            "width": 900,
            "height": 393
          },
          "bg": "images/KLC7D58V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 24.44,
              "y": 47.07,
              "w": 18.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 24.44,
              "y": 63.87,
              "w": 18.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 24.44,
              "y": 80.66,
              "w": 18.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "complexe onset, simpele coda",
              "x": 2.22,
              "y": 6.36,
              "w": 17,
              "h": 2.6
            },
            {
              "text": "simpele onset, complexe coda",
              "x": 34.11,
              "y": 6.36,
              "w": 17,
              "h": 2.6
            },
            {
              "text": "simpele onset, simpele coda",
              "x": 2.22,
              "y": 21.63,
              "w": 17,
              "h": 2.6
            }
          ],
          "num": 35
        },
        {
          "type": "mc",
          "code": "KLC7D56V1",
          "title": "Syllaben – maximum onset",
          "cat": "Syllaben",
          "ref": "Zie: week 4, college 7, dia 56",
          "theory": "<p>Maximum onset principle: in consonantclusters tussen klinkers maken we de onset zo groot mogelijk. approve [ə.pɹuv] ([pɹ] mag als onset). gently: [ntl] en [tl] mogen niet als onset, dus [dʒɛnt.li]. waszeep [ʋa.sep]: liever een onset dan een coda.</p>",
          "question": "<p>Waar leg je de grens in een woord met meer medeklinkers tussen twee klinkers? Het maximum onset principle zegt: maak de onset zo groot als de taal toestaat. Hoe deel je Engels approve in?</p>",
          "answers": [
            {
              "text": "<span class=\"ipa\">[ə.pɹuv]</span> want [pɹ] mag als onset",
              "correct": true
            },
            {
              "text": "<span class=\"ipa\">[əp.ɹuv]</span>",
              "correct": false
            },
            {
              "text": "<span class=\"ipa\">[əpɹ.uv]</span>",
              "correct": false
            },
            {
              "text": "<span class=\"ipa\">[ə.p.ɹuv]</span>",
              "correct": false
            }
          ],
          "num": 36
        },
        {
          "type": "mc",
          "code": "KLC7D62V1",
          "title": "Syllaben – optimale syllabe",
          "cat": "Syllaben",
          "ref": "Zie: week 4, college 7, dia 62",
          "theory": "<p>Minimale syllabe: alleen een piek (V). Optimale syllabe: CV, mogelijk in alle talen. CVC: een gesloten syllabe.</p>",
          "question": "<p>Een syllabe heeft minstens een piek (klinker) nodig. Welke opbouw is mogelijk in álle talen?</p>",
          "answers": [
            {
              "text": "CV (consonant + klinker)",
              "correct": true
            },
            {
              "text": "CVC",
              "correct": false
            },
            {
              "text": "VC",
              "correct": false
            },
            {
              "text": "CCVCC",
              "correct": false
            }
          ],
          "num": 37
        },
        {
          "type": "mc",
          "code": "KLC7D60V1",
          "title": "Syllaben – eerste taalverwerving",
          "cat": "Syllaben",
          "ref": "Zie: week 4, college 7, dia 60",
          "theory": "<p>In de onset blijkt de margin core het belangrijkst. De satellite (de meer sonore klank, zoals de [r] in <i>k<b>r</b>aag</i>) valt vaak weg. Bij /sx/ zijn meerdere analyses mogelijk, dus kinderen zeggen [xaːp] of [saːp].</p>",
          "question": "<p>Kinderen zeggen [xaːp] of [saːp] voor schaap /sxaːp/, [tɛp] voor step en [kaːx] voor kraag. Welk deel van de onset houden ze vooral?</p>",
          "answers": [
            {
              "text": "De margin core: de kern van de onset.",
              "correct": true
            },
            {
              "text": "De satellite: de meest sonore klank.",
              "correct": false
            },
            {
              "text": "De coda.",
              "correct": false
            },
            {
              "text": "Altijd de eerste letter.",
              "correct": false
            }
          ],
          "num": 38
        },
        {
          "type": "mc",
          "code": "KLC7D70V1",
          "title": "Gewicht – licht en zwaar",
          "cat": "Gewicht",
          "ref": "Zie: week 4, college 7, dia 70",
          "theory": "<p>V = licht, VV = zwaar. VC is zwaar in sommige talen (zoals het Nederlands), maar kan in andere talen licht zijn. Wat licht of zwaar is, is taalspecifiek.</p>",
          "question": "<p>Syllaben kunnen licht of zwaar zijn. Het gewicht hangt af van het rijm. Een rijm met alleen een korte klinker (V) is licht; met een lange klinker of tweeklank (VV) zwaar. Is [raː] licht of zwaar?</p>",
          "answers": [
            {
              "text": "Zwaar (VV)",
              "correct": true
            },
            {
              "text": "Licht (V)",
              "correct": false
            },
            {
              "text": "Superzwaar",
              "correct": false
            },
            {
              "text": "Dat kun je niet zeggen.",
              "correct": false
            }
          ],
          "num": 39
        },
        {
          "type": "mc",
          "code": "KLC7D72V1",
          "title": "Gewicht – rijmposities",
          "cat": "Gewicht",
          "ref": "Zie: week 4, college 7, dia 72",
          "theory": "<p>Monomorfemische, monosyllabische woorden hebben 2 of 3 posities (timing-slots) in het rijm. *[ra] (V, 1 positie) is te licht, *[raːmp] (VVCC, 4 posities) te zwaar.</p>",
          "question": "<p>Een Nederlands woord van één lettergreep heeft minstens twee en hoogstens drie posities in het rijm: [aː] = 2, [ɑm] = 2, [aːm] = 3, [ɑmp] = 3. Waarom bestaat *[raːmp] niet?</p>",
          "answers": [
            {
              "text": "Het rijm [aːmp] heeft vier posities: te zwaar.",
              "correct": true
            },
            {
              "text": "Het rijm is te licht.",
              "correct": false
            },
            {
              "text": "Er is geen onset.",
              "correct": false
            },
            {
              "text": "De [p] mag nooit aan het eind van een woord.",
              "correct": false
            }
          ],
          "num": 40
        },
        {
          "type": "drag",
          "code": "KLC7D72V2",
          "title": "Gewicht – rijmposities",
          "cat": "Gewicht",
          "ref": "Zie: week 4, college 7, dia 72",
          "theory": "<p>VV en VC = 2 posities (zwaar), VVC en VCC = 3 (superzwaar). V = 1 (te licht), VVCC en VCCC = 4 (te zwaar).</p>",
          "question": "Tel de posities in het rijm: een lange klinker telt voor twee, een korte voor één. Twee of drie is goed in een Nederlands woord van één lettergreep. Sleep elke vorm naar de goede groep.",
          "size": {
            "width": 900,
            "height": 450
          },
          "bg": "images/KLC7D72V2.webp",
          "hint": "Sleep de vormen naar de vakjes. Op een telefoon kun je ook eerst een vorm en dan een vakje aantikken. Met het toetsenbord: Tab naar een vorm en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.22,
              "y": 51.11,
              "w": 25.94,
              "h": 12.5,
              "single": false,
              "correct": [
                6,
                0,
                3,
                5
              ],
              "label": ""
            },
            {
              "x": 51.67,
              "y": 51.11,
              "w": 25.94,
              "h": 12.5,
              "single": false,
              "correct": [
                4,
                2,
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "[rɑm]",
              "x": 2.22,
              "y": 5.56,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "*[rɑɫmp]",
              "x": 18.11,
              "y": 5.56,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "*[raːmp]",
              "x": 34.0,
              "y": 5.56,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "[rɑmp]",
              "x": 49.89,
              "y": 5.56,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "*[rɑ]",
              "x": 65.78,
              "y": 5.56,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "[raːm]",
              "x": 81.67,
              "y": 5.56,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "[raː]",
              "x": 2.22,
              "y": 20.0,
              "w": 8,
              "h": 2.6
            }
          ],
          "num": 41
        },
        {
          "type": "card",
          "code": "KLC7D73V1",
          "title": "Gewicht – effecten",
          "cat": "Gewicht",
          "ref": "Zie: week 4, college 7, dia 73",
          "theory": "<p>Syllaben kunnen licht of zwaar zijn; dat bepaalt de rijm. Wat licht of zwaar is, verschilt per taal.</p>",
          "front": "<p>Waarop kan het gewicht van een syllabe effect hebben?</p>",
          "back": "<p>Op de klemtoon (of een syllabe klemtoon krijgt)</p><p>op welke rijmen mogelijk zijn</p><p>op het ritme van een taal.</p>",
          "image": null,
          "alt": "",
          "num": 42
        },
        {
          "type": "card",
          "code": "KLC7D69V1",
          "title": "Syllaben – samenvatting",
          "cat": "Syllaben",
          "ref": "Zie: week 4, college 7, dia 69",
          "theory": "<p>Simpele onsets en coda's bestaan uit één klank, complexe uit twee of meer.</p>",
          "front": "<p>Wat is een open, een gesloten en een onsetloze syllabe? En wat is een complexe onset?</p>",
          "back": "<p>Open: eindigt op een klinker. Gesloten: eindigt op een consonant. Onsetloos: begint met een klinker.</p><p>Complexe onset: twee of meer klanken vóór de nucleus.</p>",
          "image": null,
          "alt": "",
          "num": 43
        }
      ]
    },
    {
      "id": "c3",
      "title": "Werkcollege 1",
      "week": "Week 2 · college 3",
      "sub": "Transcriptiepracticum",
      "group": "werkcollege",
      "items": [
        {
          "type": "card",
          "code": "KLC3D14V1",
          "title": "Opdracht 1 – luchtstroom",
          "cat": "Opdracht 1",
          "ref": "Zie: week 2, college 3, dia 14",
          "theory": "<p>Bijna alle spraakklanken (ook alle Nederlandse) zijn egressief: de lucht gaat naar buiten.</p>",
          "front": "<p>Opdracht 1.1: Wat is het verschil tussen ingressieve en egressieve spraakklanken?</p>",
          "back": "<p>Bij ingressieve spraakklanken is de luchtstroom naar binnen gericht.</p><p>Bij egressieve spraakklanken is de luchtstroom naar buiten gericht.</p>",
          "image": null,
          "alt": "",
          "num": 1
        },
        {
          "type": "card",
          "code": "KLC3D15V1",
          "title": "Opdracht 1 – medeklinkers",
          "cat": "Opdracht 1",
          "ref": "Zie: week 2, college 3, dia 15",
          "theory": "<p>Bijvoorbeeld [m] = stemhebbende bilabiale nasaal: stem, plaats, wijze.</p>",
          "front": "<p>Opdracht 1.2: Wat zijn de drie belangrijkste dimensies waardoor medeklinkers kunnen worden beschreven?</p>",
          "back": "<p>Stemhebbendheid – plaats – wijze</p>",
          "image": null,
          "alt": "",
          "num": 2
        },
        {
          "type": "card",
          "code": "KLC3D16V1",
          "title": "Opdracht 1 – wijze",
          "cat": "Opdracht 1",
          "ref": "Zie: week 2, college 3, dia 16",
          "theory": "<p>Plosief: [p], [t], [k]. Fricatief: [f], [s], [x].</p>",
          "front": "<p>Opdracht 1.3: Wat is het verschil tussen een fricatief (wrijfklank) en een plosief (plofklank)?</p>",
          "back": "<p>Bij een plosief is de mondholte geheel afgesloten.</p><p>Bij een fricatief is maar een gedeelte van de mondholte afgesloten.</p>",
          "image": null,
          "alt": "",
          "num": 3
        },
        {
          "type": "ipa",
          "code": "KLC3D17V1",
          "title": "Opdracht 1 – IPA-symbool",
          "cat": "Opdracht 1",
          "ref": "Zie: week 2, college 3, dia 17",
          "theory": "<p>Stemhebbende bilabiale nasaal = [m].</p>",
          "question": "Opdracht 2: Geef het IPA-symbool van een <b>stemhebbende bilabiale nasaal</b>.",
          "answers": [
            "m"
          ],
          "show": "[m]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "num": 4
        },
        {
          "type": "ipa",
          "code": "KLC3D17V2",
          "title": "Opdracht 1 – IPA-symbool",
          "cat": "Opdracht 1",
          "ref": "Zie: week 2, college 3, dia 17",
          "theory": "<p>Stemloze uvulaire fricatief = [χ]. Uvula = huig.</p>",
          "question": "Opdracht 2: Geef het IPA-symbool van een <b>stemloze uvulaire fricatief</b>.",
          "answers": [
            "χ"
          ],
          "show": "[χ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "num": 5
        },
        {
          "type": "ipa",
          "code": "KLC3D17V3",
          "title": "Opdracht 1 – IPA-symbool",
          "cat": "Opdracht 1",
          "ref": "Zie: week 2, college 3, dia 17",
          "theory": "<p>Stemhebbende alveolaire lateraal = [l].</p>",
          "question": "Opdracht 2: Geef het IPA-symbool van een <b>stemhebbende alveolaire lateraal</b>.",
          "answers": [
            "l"
          ],
          "show": "[l]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "num": 6
        },
        {
          "type": "ipa",
          "code": "KLC3D17V4",
          "title": "Opdracht 1 – IPA-symbool",
          "cat": "Opdracht 1",
          "ref": "Zie: week 2, college 3, dia 17",
          "theory": "<p>Centrale vocaal = [ə].</p>",
          "question": "Opdracht 2: Geef het IPA-symbool van een <b>centrale vocaal</b>.",
          "answers": [
            "ə"
          ],
          "show": "[ə]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "num": 7
        },
        {
          "type": "drag",
          "code": "KLC3D18V1",
          "title": "Klankplaats – zelfde of verschillend",
          "cat": "Klankplaats",
          "ref": "Zie: week 2, college 3, dia 18",
          "theory": "<p>Hetzelfde: [s]:[l] alveolair; [k]:[ŋ] velair; [g]:[χ] velair (zo staat het op de dia; let op: in de IPA-tabel is [χ] uvulair, dus vraag dit eventueel na bij de docent). Verschillend: [b]:[f] bilabiaal & labiodentaal; [m]:[n] bilabiaal & alveolair; [v]:[ð] labiodentaal & dentaal; [p]:[g] bilabiaal & velair; [s]:[v] alveolair & labiodentaal.</p>",
          "question": "Opdracht 3: Hebben deze paren klanken dezelfde of verschillende plaats van articulatie? Sleep elk paar naar de goede groep.",
          "size": {
            "width": 900,
            "height": 460
          },
          "bg": "images/KLC3D18V1.webp",
          "hint": "Sleep de paren naar de vakjes. Op een telefoon kun je ook eerst een paar en dan een vakje aantikken. Met het toetsenbord: Tab naar een paar en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.22,
              "y": 50.0,
              "w": 25.94,
              "h": 13.12,
              "single": false,
              "correct": [
                6,
                7,
                3
              ],
              "label": ""
            },
            {
              "x": 51.67,
              "y": 50.0,
              "w": 25.94,
              "h": 13.12,
              "single": false,
              "correct": [
                0,
                2,
                1,
                5,
                4
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "[b] : [f]",
              "x": 2.22,
              "y": 5.43,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "[v] : [ð]",
              "x": 18.11,
              "y": 5.43,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "[m] : [n]",
              "x": 34.0,
              "y": 5.43,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "[g] : [χ]",
              "x": 49.89,
              "y": 5.43,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "[s] : [v]",
              "x": 65.78,
              "y": 5.43,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "[p] : [g]",
              "x": 81.67,
              "y": 5.43,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "[s] : [l]",
              "x": 2.22,
              "y": 19.57,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "[k] : [ŋ]",
              "x": 18.11,
              "y": 19.57,
              "w": 8,
              "h": 2.6
            }
          ],
          "num": 8
        },
        {
          "type": "ipa",
          "code": "KLC3D37V1",
          "title": "Verbeter de transcriptie – regel",
          "cat": "Verbeter de transcriptie",
          "ref": "Zie: week 2, college 3, dia 37",
          "theory": "<p>Onjuist: [reːɡəl]. Goed: [reːxəl]. De g in <i>re<b>g</b>el</i> is een [x] (of [ɣ]), geen [ɡ]. Spreek je de harde g uit bij de huig, dan is het [χ].</p>",
          "question": "Verbeter de transcriptie: <b>regel</b> is getranscribeerd als <span class=\"ipa\">[reːɡəl]</span>. Typ de goede transcriptie.",
          "answers": [
            "reːxəl"
          ],
          "show": "[reːxəl]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 9
        },
        {
          "type": "ipa",
          "code": "KLC3D37V2",
          "title": "Verbeter de transcriptie – hengst",
          "cat": "Verbeter de transcriptie",
          "ref": "Zie: week 2, college 3, dia 37",
          "theory": "<p>Onjuist: [hɛnɡst]. Goed: [hɛŋst]. De n vóór een velaire klank wordt [ŋ]; de g in -ngst hoor je niet als [ɡ].</p>",
          "question": "Verbeter de transcriptie: <b>hengst</b> is getranscribeerd als <span class=\"ipa\">[hɛnɡst]</span>. Typ de goede transcriptie.",
          "answers": [
            "hɛŋst"
          ],
          "show": "[hɛŋst]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 10
        },
        {
          "type": "ipa",
          "code": "KLC3D37V3",
          "title": "Verbeter de transcriptie – cent",
          "cat": "Verbeter de transcriptie",
          "ref": "Zie: week 2, college 3, dia 37",
          "theory": "<p>Onjuist: [cɛnt]. Goed: [sɛnt]. De c klinkt hier als [s]; [c] is een palatale plosief.</p>",
          "question": "Verbeter de transcriptie: <b>cent</b> is getranscribeerd als <span class=\"ipa\">[cɛnt]</span>. Typ de goede transcriptie.",
          "answers": [
            "sɛnt"
          ],
          "show": "[sɛnt]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 11
        },
        {
          "type": "ipa",
          "code": "KLC3D37V4",
          "title": "Verbeter de transcriptie – schipper",
          "cat": "Verbeter de transcriptie",
          "ref": "Zie: week 2, college 3, dia 37",
          "theory": "<p>Onjuist: [sxɪppər]. Goed: [sxɪpər]. Dubbele letters zijn maar één klank.</p>",
          "question": "Verbeter de transcriptie: <b>schipper</b> is getranscribeerd als <span class=\"ipa\">[sxɪppər]</span>. Typ de goede transcriptie.",
          "answers": [
            "sxɪpər"
          ],
          "show": "[sxɪpər]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 12
        },
        {
          "type": "ipa",
          "code": "KLC3D37V5",
          "title": "Verbeter de transcriptie – strand",
          "cat": "Verbeter de transcriptie",
          "ref": "Zie: week 2, college 3, dia 37",
          "theory": "<p>Onjuist: [strɑnd]. Goed: [strɑnt]. Aan het eind van een woord is de d stemloos: [t] (final devoicing).</p>",
          "question": "Verbeter de transcriptie: <b>strand</b> is getranscribeerd als <span class=\"ipa\">[strɑnd]</span>. Typ de goede transcriptie.",
          "answers": [
            "strɑnt"
          ],
          "show": "[strɑnt]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 13
        },
        {
          "type": "ipa",
          "code": "KLC3D37V6",
          "title": "Verbeter de transcriptie – examen",
          "cat": "Verbeter de transcriptie",
          "ref": "Zie: week 2, college 3, dia 37",
          "theory": "<p>Onjuist: [ʔɛxaːmən]. Goed: [ʔɛksaːmən]. De x is twee klanken: [ks].</p>",
          "question": "Verbeter de transcriptie: <b>examen</b> is getranscribeerd als <span class=\"ipa\">[ʔɛxaːmən]</span>. Typ de goede transcriptie.",
          "answers": [
            "ʔɛksaːmən"
          ],
          "show": "[ʔɛksaːmən]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 14
        },
        {
          "type": "ipa",
          "code": "KLC3D37V7",
          "title": "Verbeter de transcriptie – enkel",
          "cat": "Verbeter de transcriptie",
          "ref": "Zie: week 2, college 3, dia 37",
          "theory": "<p>Onjuist: [ʔɛnkəl]. Goed: [ʔɛŋkəl]. De n vóór [k] wordt [ŋ] (assimilatie van plaats).</p>",
          "question": "Verbeter de transcriptie: <b>enkel</b> is getranscribeerd als <span class=\"ipa\">[ʔɛnkəl]</span>. Typ de goede transcriptie.",
          "answers": [
            "ʔɛŋkəl"
          ],
          "show": "[ʔɛŋkəl]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 15
        },
        {
          "type": "ipa",
          "code": "KLC3D37V8",
          "title": "Verbeter de transcriptie – schacht",
          "cat": "Verbeter de transcriptie",
          "ref": "Zie: week 2, college 3, dia 37",
          "theory": "<p>Onjuist: [schɑxt]. Goed: [sxɑxt]. sch = [sx]; [c] en [h] zijn andere klanken.</p>",
          "question": "Verbeter de transcriptie: <b>schacht</b> is getranscribeerd als <span class=\"ipa\">[schɑxt]</span>. Typ de goede transcriptie.",
          "answers": [
            "sxɑxt"
          ],
          "show": "[sxɑxt]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 16
        },
        {
          "type": "ipa",
          "code": "KLC3D37V9",
          "title": "Verbeter de transcriptie – theebusje",
          "cat": "Verbeter de transcriptie",
          "ref": "Zie: week 2, college 3, dia 37",
          "theory": "<p>Onjuist: [theːbʏʃə]. Goed: [teːbʏʃə]. th = gewoon [t]; [tʰ] (aspiratie) heeft het Nederlands niet.</p>",
          "question": "Verbeter de transcriptie: <b>theebusje</b> is getranscribeerd als <span class=\"ipa\">[theːbʏʃə]</span>. Typ de goede transcriptie.",
          "answers": [
            "teːbʏʃə"
          ],
          "show": "[teːbʏʃə]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 17
        },
        {
          "type": "ipa",
          "code": "KLC3D39V1",
          "title": "Transcriberen – woorden",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 39",
          "theory": "<p>Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Transcribeer: <b>onweer</b>",
          "answers": [
            "ʔɔɱʋeʀ"
          ],
          "show": "[ʔɔɱʋeʀ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 18
        },
        {
          "type": "ipa",
          "code": "KLC3D39V2",
          "title": "Transcriberen – woorden",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 39",
          "theory": "<p>Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Transcribeer: <b>afval</b>",
          "answers": [
            "ʔɑfɑɫ"
          ],
          "show": "[ʔɑfɑɫ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 19
        },
        {
          "type": "ipa",
          "code": "KLC3D39V3",
          "title": "Transcriberen – woorden",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 39",
          "theory": "<p>Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Transcribeer: <b>ongein</b>",
          "answers": [
            "ʔɔŋɣɛin"
          ],
          "show": "[ʔɔŋɣɛin]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 20
        },
        {
          "type": "ipa",
          "code": "KLC3D39V4",
          "title": "Transcriberen – woorden",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 39",
          "theory": "<p>Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Transcribeer: <b>ijsbeer</b>",
          "answers": [
            "ʔɛizbeʀ"
          ],
          "show": "[ʔɛizbeʀ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 21
        },
        {
          "type": "ipa",
          "code": "KLC3D39V5",
          "title": "Transcriberen – woorden",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 39",
          "theory": "<p>Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Transcribeer: <b>opdat</b>",
          "answers": [
            "ʔɔbdɑt"
          ],
          "show": "[ʔɔbdɑt]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 22
        },
        {
          "type": "ipa",
          "code": "KLC3D39V6",
          "title": "Transcriberen – woorden",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 39",
          "theory": "<p>Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Transcribeer: <b>uitzet</b>",
          "answers": [
            "ʔœytsɛt"
          ],
          "show": "[ʔœytsɛt]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 23
        },
        {
          "type": "ipa",
          "code": "KLC3D39V7",
          "title": "Transcriberen – woorden",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 39",
          "theory": "<p>Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Transcribeer: <b>gasbel</b>",
          "answers": [
            "xɑzbɛɫ"
          ],
          "show": "[xɑzbɛɫ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 24
        },
        {
          "type": "ipa",
          "code": "KLC3D39V8",
          "title": "Transcriberen – woorden",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 39",
          "theory": "<p>Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Transcribeer: <b>opbellen</b>",
          "answers": [
            "ʔɔbɛlə"
          ],
          "show": "[ʔɔbɛlə]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 25
        },
        {
          "type": "ipa",
          "code": "KLC3D39V9",
          "title": "Transcriberen – woorden",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 39",
          "theory": "<p>Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Transcribeer: <b>afgrijselijk</b>",
          "answers": [
            "ʔɑfxʀɛisələk"
          ],
          "show": "[ʔɑfxʀɛisələk]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 26
        },
        {
          "type": "ipa",
          "code": "KLC3D39V10",
          "title": "Transcriberen – woorden",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 39",
          "theory": "<p>Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Transcribeer: <b>grafzerk</b>",
          "answers": [
            "ɣʀɑfsɛɾk"
          ],
          "show": "[ɣʀɑfsɛɾk]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 27
        },
        {
          "type": "ipa",
          "code": "KLC3D39V11",
          "title": "Transcriberen – woorden",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 39",
          "theory": "<p>Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Transcribeer: <b>wasdroger</b>",
          "answers": [
            "ʋɑzdɾoɣəɾ"
          ],
          "show": "[ʋɑzdɾoɣəɾ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 28
        },
        {
          "type": "ipa",
          "code": "KLC3D39V12",
          "title": "Transcriberen – woorden",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 39",
          "theory": "<p>Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Transcribeer: <b>waszeep</b>",
          "answers": [
            "ʋɑsep"
          ],
          "show": "[ʋɑsep]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 29
        },
        {
          "type": "ipa",
          "code": "KLC3D39V13",
          "title": "Transcriberen – woorden",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 39",
          "theory": "<p>Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Transcribeer: <b>tandpasta</b>",
          "answers": [
            "tɑmpɑsta"
          ],
          "show": "[tɑmpɑsta]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 30
        },
        {
          "type": "ipa",
          "code": "KLC3D39V14",
          "title": "Transcriberen – woorden",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 39",
          "theory": "<p>Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Transcribeer: <b>lopen</b>",
          "answers": [
            "lopə"
          ],
          "show": "[lopə]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 31
        },
        {
          "type": "card",
          "code": "KLC3D41V1",
          "title": "Transcriberen – zin",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 41",
          "theory": "<p>Let op: geen spaties, en assimilatie over woordgrenzen: faculteit van → [fɑkəɫtɛitfɑn], op de → [ɔbdə].</p>",
          "front": "<p>Opdracht 2: Transcribeer de zin. Schrijf hem op papier en vergelijk.</p><p><i>Het onderwijs aan de medische faculteit van de universiteit Maastricht moet op de schop.</i></p>",
          "back": "<p><span class=\"ipa\">[ʔətɔndəɾʋɛisandəmedisəfɑkəɫtɛitfɑndəʔynivɛɾsitɛitmastɾɪxtmutɔbdəsxɔp]</span></p>",
          "image": null,
          "alt": "",
          "num": 32
        },
        {
          "type": "ipa",
          "code": "KLC3D43V1",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 43",
          "theory": "<p>Uitwerking: [sxɔudəɾ] – [sxɛidəɾ]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>schouder – scheider</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "sxɔudəɾ–sxɛidəɾ"
          ],
          "show": "[sxɔudəɾ–sxɛidəɾ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 33
        },
        {
          "type": "ipa",
          "code": "KLC3D43V2",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 43",
          "theory": "<p>Uitwerking: [lok] – [lɔk]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>look – lok</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "lok–lɔk"
          ],
          "show": "[lok–lɔk]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 34
        },
        {
          "type": "ipa",
          "code": "KLC3D43V3",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 43",
          "theory": "<p>Uitwerking: [bɛk] – [bek]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>bek – beek</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "bɛk–bek"
          ],
          "show": "[bɛk–bek]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 35
        },
        {
          "type": "ipa",
          "code": "KLC3D43V4",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 43",
          "theory": "<p>Uitwerking: [tɑk] – [tak]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>tak – taak</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "tɑk–tak"
          ],
          "show": "[tɑk–tak]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 36
        },
        {
          "type": "ipa",
          "code": "KLC3D43V5",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 43",
          "theory": "<p>Uitwerking: [buːɾ] – [byːɾ]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>boer – buur</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "buːɾ–byːɾ"
          ],
          "show": "[buːɾ–byːɾ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 37
        },
        {
          "type": "ipa",
          "code": "KLC3D43V6",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 43",
          "theory": "<p>Uitwerking: [xəbɪt] – [xəbit]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>gebit – gebied</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "xəbɪt–xəbit"
          ],
          "show": "[xəbɪt–xəbit]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 38
        },
        {
          "type": "ipa",
          "code": "KLC3D43V7",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 43",
          "theory": "<p>Uitwerking: [kœykən] – [køkən]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>kuiken – keuken</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "kœykən–køkən"
          ],
          "show": "[kœykən–køkən]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 39
        },
        {
          "type": "ipa",
          "code": "KLC3D43V8",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 43",
          "theory": "<p>Uitwerking: [ɛn] – [ən] – [en]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>en – een – één</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "ɛn–ən–en"
          ],
          "show": "[ɛn–ən–en]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 40
        },
        {
          "type": "ipa",
          "code": "KLC3D43V9",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 43",
          "theory": "<p>Uitwerking: [pɛin] – [pœyn]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>pijn – puin</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "pɛin–pœyn"
          ],
          "show": "[pɛin–pœyn]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 41
        },
        {
          "type": "ipa",
          "code": "KLC3D43V10",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 43",
          "theory": "<p>Uitwerking: [nʏt] – [nøt]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>nut – neut</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "nʏt–nøt"
          ],
          "show": "[nʏt–nøt]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 42
        },
        {
          "type": "ipa",
          "code": "KLC3D44V11",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 44",
          "theory": "<p>Uitwerking: [bɑŋ] – [bɑŋk]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>bang – bank</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "bɑŋ–bɑŋk"
          ],
          "show": "[bɑŋ–bɑŋk]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 43
        },
        {
          "type": "ipa",
          "code": "KLC3D44V12",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 44",
          "theory": "<p>Uitwerking: [dɛkə] – [tʃɛkə]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>dekken – checken</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "dɛkə–tʃɛkə"
          ],
          "show": "[dɛkə–tʃɛkə]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 44
        },
        {
          "type": "ipa",
          "code": "KLC3D44V13",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 44",
          "theory": "<p>Uitwerking: [ve] – [fe]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>vee – fee</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "ve–fe"
          ],
          "show": "[ve–fe]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 45
        },
        {
          "type": "ipa",
          "code": "KLC3D44V14",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 44",
          "theory": "<p>Uitwerking: [duʃ] – [dus]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>douche – does</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "duʃ–dus"
          ],
          "show": "[duʃ–dus]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 46
        },
        {
          "type": "ipa",
          "code": "KLC3D44V15",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 44",
          "theory": "<p>Uitwerking: [feːɾ] – [ʋeːɾ]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>veer – weer</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "feːɾ–ʋeːɾ"
          ],
          "show": "[feːɾ–ʋeːɾ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 47
        },
        {
          "type": "ipa",
          "code": "KLC3D44V16",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 44",
          "theory": "<p>Uitwerking: [haːɾ] – [ʔaːɾ]. Let hier op de glottisslag [ʔ]: die maakt het verschil.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>haar – aar</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "haːɾ–ʔaːɾ"
          ],
          "show": "[haːɾ–ʔaːɾ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 48
        },
        {
          "type": "ipa",
          "code": "KLC3D44V17",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 44",
          "theory": "<p>Uitwerking: [stɑtʃɔn] – [stadijɔn]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>station – stadion</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "stɑtʃɔn–stadijɔn"
          ],
          "show": "[stɑtʃɔn–stadijɔn]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 49
        },
        {
          "type": "ipa",
          "code": "KLC3D44V18",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 44",
          "theory": "<p>Uitwerking: [vɑnɑxt] – [vɑnʔɑxt]. Let hier op de glottisslag [ʔ]: die maakt het verschil.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>vannacht – Van Agt</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "vɑnɑxt–vɑnʔɑxt"
          ],
          "show": "[vɑnɑxt–vɑnʔɑxt]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 50
        },
        {
          "type": "ipa",
          "code": "KLC3D44V19",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 44",
          "theory": "<p>Uitwerking: [lɑiv] – [dʒɑiv]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>live – jive</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "lɑiv–dʒɑiv"
          ],
          "show": "[lɑiv–dʒɑiv]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 51
        },
        {
          "type": "ipa",
          "code": "KLC3D44V20",
          "title": "Transcriberen – het verschil",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 44",
          "theory": "<p>Uitwerking: [koɫ] – [goɫ]. Transcripties: altijd tussen [ ], geen hoofdletters, geen spaties, let op assimilatie. Hier wordt ruim nagekeken: [r], [ʀ], [ɾ] en [ɹ] worden allemaal goed gerekend, en de harde g als [x] of [χ]. De glottisslag [ʔ], het lengteteken ː en de n na een sjwa mag je weglaten of niet.</p>",
          "question": "Opdracht 3: Transcribeer het verschil: <b>kool – goal</b>. Typ de woorden achter elkaar, met een streepje ertussen.",
          "answers": [
            "koɫ–goɫ"
          ],
          "show": "[koɫ–goɫ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "loose": true,
          "num": 52
        },
        {
          "type": "card",
          "code": "KLC3D46V1",
          "title": "Transcriberen – zin met assimilatie",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 46",
          "theory": "<p>Assimilatie: onlangs → [ɔnlɑŋs] (n vóór velair), Hermans de → [hɛɾmɑnzdə] (stem), was ik verbaasd → [fəɾbazdaɾ] (stem).</p>",
          "front": "<p>Opdracht 4: Transcribeer de zin en markeer de plekken waar assimilatie plaatsvindt.</p><p><i>Toen ik onlangs W.F. Hermans’ ‘De Tranen der Acacia’s’ herlas, was ik verbaasd daarin een schaakscène aan te treffen.</i></p>",
          "back": "<p><span class=\"ipa\">[tunɪkɔnlɑŋsʋeʔɛfhɛɾmɑnzdətɾanədɛɾɑkasijashɛɾlɑsʋɑsɪkfəɾbazdaɾɪnənsxaksɛːnəʔantətɾɛfə]</span></p>",
          "image": null,
          "alt": "",
          "num": 53
        },
        {
          "type": "card",
          "code": "KLC3D46V2",
          "title": "Transcriberen – zin met assimilatie",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 46",
          "theory": "<p>Assimilatie: ik die → [ɪgdi] (stem), dus vergeten → [dʏsfəɾxetə] (stem), was maar → [ʋɑzmar], van belangstelling → [fɑmbəlɑŋ] (plaats).</p>",
          "front": "<p>Opdracht 4: Transcribeer de zin en markeer de plekken waar assimilatie plaatsvindt.</p><p><i>Niet alleen omdat ik die dus vergeten was, maar ook omdat Hermans nooit van belangstelling voor schaken blijk heeft gegeven.</i></p>",
          "back": "<p><span class=\"ipa\">[nitɑlenɔmdɑtɪgdidʏsfəɾxetəʋɑzmarokɔmdathɛɾmɑnsnojtfɑmbəlɑŋstɛlɪŋvoːɾsxakəblɛikheftxəɣevə]</span></p>",
          "image": null,
          "alt": "",
          "num": 54
        },
        {
          "type": "card",
          "code": "KLC3D48V1",
          "title": "Transcriberen – terugschrijven",
          "cat": "Transcriberen",
          "ref": "Zie: week 2, college 3, dia 48",
          "theory": "<p>Let op assimilatie: van Karl → [vɑŋkɑɹl], verslond ik → [fəɾslɔntɪg].</p>",
          "front": "<p>Opdracht 5: Schrijf de tekst orthografisch.</p><p><span class=\"ipa\">[tunɪkjɔŋʋɑsfəɾslɔntɪgdəbukəvɑŋkɑɹlmeʔovəɾʋɪnətuʔɛnoldʃɛtəɹhɛndʔɪkhɑtxenidedɑtəsxɾɛivəɾəndœytsəɾʋɑsʔɛnɑlheləmalʋɪstɪknitɑthɛinojtɪndəvəɾenəɣdəstatəʋɑsxəʋest]</span></p>",
          "back": "<p>Toen ik jong was, verslond ik de boeken van Karl May over Winnetou en Old Shatterhand. Ik had geen idee dat de schrijver een Duitser was, en al helemaal wist ik niet dat hij nooit in de Verenigde Staten was geweest.</p>",
          "image": null,
          "alt": "",
          "num": 55
        },
        {
          "type": "ipa",
          "code": "KLC3D50V1",
          "title": "Opdracht 1 – IPA-symbool",
          "cat": "Opdracht 1",
          "ref": "Zie: week 2, college 3, dia 50",
          "theory": "<p>Alveolaire stemloze fricatief = [s]. De zes klanken van opdracht 6 samen: [stɔɾmə] = stormen.</p>",
          "question": "Opdracht 6: Geef het IPA-symbool van een <b>alveolaire stemloze fricatief</b>.",
          "answers": [
            "s"
          ],
          "show": "[s]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "num": 56
        },
        {
          "type": "ipa",
          "code": "KLC3D50V2",
          "title": "Opdracht 1 – IPA-symbool",
          "cat": "Opdracht 1",
          "ref": "Zie: week 2, college 3, dia 50",
          "theory": "<p>Alveolaire stemloze plosief = [t]. De zes klanken van opdracht 6 samen: [stɔɾmə] = stormen.</p>",
          "question": "Opdracht 6: Geef het IPA-symbool van een <b>alveolaire stemloze plosief</b>.",
          "answers": [
            "t"
          ],
          "show": "[t]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "num": 57
        },
        {
          "type": "ipa",
          "code": "KLC3D50V3",
          "title": "Opdracht 1 – IPA-symbool",
          "cat": "Opdracht 1",
          "ref": "Zie: week 2, college 3, dia 50",
          "theory": "<p>Geronde open-midden achtervocaal = [ɔ]. De zes klanken van opdracht 6 samen: [stɔɾmə] = stormen.</p>",
          "question": "Opdracht 6: Geef het IPA-symbool van een <b>geronde open-midden achtervocaal</b>.",
          "answers": [
            "ɔ"
          ],
          "show": "[ɔ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "num": 58
        },
        {
          "type": "ipa",
          "code": "KLC3D50V4",
          "title": "Opdracht 1 – IPA-symbool",
          "cat": "Opdracht 1",
          "ref": "Zie: week 2, college 3, dia 50",
          "theory": "<p>Alveolaire tap = [ɾ]. De zes klanken van opdracht 6 samen: [stɔɾmə] = stormen.</p>",
          "question": "Opdracht 6: Geef het IPA-symbool van een <b>alveolaire tap</b>.",
          "answers": [
            "ɾ"
          ],
          "show": "[ɾ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "num": 59
        },
        {
          "type": "ipa",
          "code": "KLC3D50V5",
          "title": "Opdracht 1 – IPA-symbool",
          "cat": "Opdracht 1",
          "ref": "Zie: week 2, college 3, dia 50",
          "theory": "<p>Bilabiale nasaal = [m]. De zes klanken van opdracht 6 samen: [stɔɾmə] = stormen.</p>",
          "question": "Opdracht 6: Geef het IPA-symbool van een <b>bilabiale nasaal</b>.",
          "answers": [
            "m"
          ],
          "show": "[m]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "num": 60
        },
        {
          "type": "ipa",
          "code": "KLC3D50V6",
          "title": "Opdracht 1 – IPA-symbool",
          "cat": "Opdracht 1",
          "ref": "Zie: week 2, college 3, dia 50",
          "theory": "<p>Centrale middenvocaal = [ə]. De zes klanken van opdracht 6 samen: [stɔɾmə] = stormen.</p>",
          "question": "Opdracht 6: Geef het IPA-symbool van een <b>centrale middenvocaal</b>.",
          "answers": [
            "ə"
          ],
          "show": "[ə]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "num": 61
        },
        {
          "type": "blanks",
          "code": "KLC3D50V7",
          "title": "Opdracht 1 – woord",
          "cat": "Opdracht 1",
          "ref": "Zie: week 2, college 3, dia 50",
          "theory": "<p>[stɔɾmə] = stormen (de n na een sjwa hoor je meestal niet).</p>",
          "question": "<p>Vul het ontbrekende woord in.</p>",
          "segs": [
            {
              "text": "Opdracht 6: de klanken [s] [t] [ɔ] [ɾ] [m] [ə] achter elkaar vormen het woord "
            },
            {
              "blank": [
                "stormen",
                "storme"
              ]
            },
            {
              "text": "."
            }
          ],
          "correct": "stormen",
          "image": null,
          "alt": "",
          "num": 62
        }
      ]
    },
    {
      "id": "c8",
      "title": "Werkcollege 2",
      "week": "Week 5 · college 8",
      "sub": "Fonologiepracticum",
      "group": "werkcollege",
      "items": [
        {
          "type": "card",
          "code": "KLC8D3V1",
          "title": "Opdracht 3 (huiswerk) – Italiaan",
          "cat": "Opdracht 3 (huiswerk)",
          "ref": "Zie: week 5, college 8, dia 3",
          "theory": "<p>Allofonische variatie tegenover fonemen: wat in de ene taal een foneem is, is in de andere een allofoon.</p>",
          "front": "<p>Opdracht 3.1: Stel dat een Italiaan die Nederlands leert het woord ik uitspreekt als iek [ik] in plaats van [ɪk]. Hoe verklaar je dat?</p>",
          "back": "<p>Het Italiaans onderscheidt minder klinkers dan het Nederlands, dus de [ɪ] wordt als [i] uitgesproken. De [ɪ] is in het Italiaans een allofoon van [i].</p>",
          "image": null,
          "alt": "",
          "num": 1
        },
        {
          "type": "mc",
          "code": "KLC8D4V1",
          "title": "Opdracht 3 (huiswerk) – inpakken",
          "cat": "Opdracht 3 (huiswerk)",
          "ref": "Zie: week 5, college 8, dia 4",
          "theory": "<p>Makkelijker voor de spreker: het verschil tussen [m] en [p] is kleiner dan tussen [n] en [p] (assimilatie). Voor de luisteraar kan het moeilijker zijn, omdat het contrast tussen de klanken kleiner wordt.</p>",
          "question": "<p>Opdracht 3.2: Is de uitspraak [ɪmpɑkə] in plaats van [ɪnpɑkə] voor inpakken makkelijker voor de luisteraar of voor de spreker?</p>",
          "answers": [
            {
              "text": "Voor de spreker",
              "correct": true
            },
            {
              "text": "Voor de luisteraar",
              "correct": false
            },
            {
              "text": "Voor allebei evenveel",
              "correct": false
            },
            {
              "text": "Voor geen van beiden",
              "correct": false
            }
          ],
          "num": 2
        },
        {
          "type": "card",
          "code": "KLC8D5V1",
          "title": "Opdracht 3 (huiswerk) – bongerd",
          "cat": "Opdracht 3 (huiswerk)",
          "ref": "Zie: week 5, college 8, dia 5",
          "theory": "<p>Er zitten dus twee processen in één woord.</p>",
          "front": "<p>Opdracht 3.3: Wat voor soort proces herken je in de vorm bongerd (oorspronkelijk boomgaard)?</p>",
          "back": "<p>Reductie: [oː] → [ɔ] en [aː] → [ə].</p><p>Fusie: [mx] → [ŋ].</p>",
          "image": null,
          "alt": "",
          "num": 3
        },
        {
          "type": "mc",
          "code": "KLC8D6V1",
          "title": "Opdracht 3 (huiswerk) – -al en -ar",
          "cat": "Opdracht 3 (huiswerk)",
          "ref": "Zie: week 5, college 8, dia 6",
          "theory": "<p>Dissimilatie: de klanken gaan minder op elkaar lijken (geen twee l'en vlak na elkaar). Dat maakt het makkelijker om de klanken te onderscheiden.</p>",
          "question": "<p>Opdracht 3.4: In het Engels maak je met -al nieuwe woorden (nation → national), maar soms wordt het -ar: single → singular, circle → circular. Om wat voor proces gaat het?</p>",
          "answers": [
            {
              "text": "Dissimilatie",
              "correct": true
            },
            {
              "text": "Assimilatie",
              "correct": false
            },
            {
              "text": "Epenthese",
              "correct": false
            },
            {
              "text": "Metathese",
              "correct": false
            }
          ],
          "num": 4
        },
        {
          "type": "card",
          "code": "KLC8D7V1",
          "title": "Opdracht 3 (huiswerk) – beknopte regels",
          "cat": "Opdracht 3 (huiswerk)",
          "ref": "Zie: week 5, college 8, dia 7",
          "theory": "<p>Dit is het principe van parsimonie uit college 7.</p>",
          "front": "<p>Opdracht 3.5: Noem een argument van generatief fonologen om een beknopte regel te verkiezen om fonologische processen te beschrijven.</p>",
          "back": "<p>Beknoptere regels zijn breder toepasbaar, waardoor meerdere klankveranderingen met één regel beschreven kunnen worden. Zo'n regel geeft daardoor meer (voorspellend) inzicht in de fonologische veranderingen.</p>",
          "image": null,
          "alt": "",
          "num": 5
        },
        {
          "type": "drag",
          "code": "KLC8D11V1",
          "title": "Regels – grenssymbolen",
          "cat": "Regels",
          "ref": "Zie: week 5, college 8, dia 11",
          "theory": "<p>A = onderliggende representatie (foneem, / /); B = gerealiseerde vorm (allofoon, [ ]); C = voorafgaande context; D = opvolgende context.</p>",
          "question": "In een regel A → B / C __ D gebruik je grenssymbolen. Sleep bij elk symbool de grens.",
          "size": {
            "width": 900,
            "height": 333
          },
          "bg": "images/KLC8D11V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 8.89,
              "y": 37.54,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 8.89,
              "y": 57.36,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 8.89,
              "y": 77.18,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "morfeemgrens",
              "x": 2.22,
              "y": 7.51,
              "w": 12,
              "h": 2.6
            },
            {
              "text": "woordgrens",
              "x": 25.22,
              "y": 7.51,
              "w": 12,
              "h": 2.6
            },
            {
              "text": "lettergreepgrens",
              "x": 48.22,
              "y": 7.51,
              "w": 12,
              "h": 2.6
            }
          ],
          "num": 6
        },
        {
          "type": "mc",
          "code": "KLC8D17V1",
          "title": "Regels – regel formuleren",
          "cat": "Regels",
          "ref": "Zie: week 5, college 8, dia 17",
          "theory": "<p>Het streepje staat vóór de $: de obstruent staat aan het eind van de lettergreep.</p>",
          "question": "<p>Formuleer de regel: \"Obstruenten worden stemloos aan het einde van een lettergreep.\"</p>",
          "answers": [
            {
              "text": "[+obstruent] → [−voice] / __ $",
              "correct": true
            },
            {
              "text": "[+obstruent] → [−voice] / $ __",
              "correct": false
            },
            {
              "text": "[−voice] → [+obstruent] / __ $",
              "correct": false
            },
            {
              "text": "[+obstruent] → [+voice] / __ #",
              "correct": false
            }
          ],
          "num": 7
        },
        {
          "type": "card",
          "code": "KLC8D27V1",
          "title": "Fonemen en features – minimale paren",
          "cat": "Fonemen en features",
          "ref": "Zie: week 5, college 8, dia 27",
          "theory": "<p>Per klank één paar: eerst de /k/ vervangen, dan de /ɑ/, dan de /t/. Elke keer verandert de betekenis.</p>",
          "front": "<p>Opdracht 1: Laat met drie minimale paren zien dat alle klanken in het woord /kɑt/ fonemen zijn.</p>",
          "back": "<p>/kɑt/ : /lɑt/</p><p>/kɑt/ : /kɪt/</p><p>/kɑt/ : /kɑm/</p>",
          "image": null,
          "alt": "",
          "num": 8
        },
        {
          "type": "drag",
          "code": "KLC8D28V1",
          "title": "Fonemen en features – natuurlijke klassen",
          "cat": "Fonemen en features",
          "ref": "Zie: week 5, college 8, dia 28",
          "theory": "<p>/p, t, k/ [−voice][−sonorant]; /r, θ, x/ [+continuant]; /i, y, ʏ/ [+high]; /o, u, y/ [+round]; /r, t, n/ [+anterior]; /s, n, l/ [+coronal].</p>",
          "question": "Opdracht 1: Vind een feature dat de klanken in elke groep met elkaar delen. Sleep bij elke groep het feature.",
          "size": {
            "width": 900,
            "height": 591
          },
          "bg": "images/KLC8D28V1.webp",
          "hint": "Sleep de antwoorden naar de vakjes. Op een telefoon kun je ook eerst een antwoord en dan een vakje aantikken. Met het toetsenbord: Tab naar een antwoord en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 20.0,
              "y": 31.3,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 20.0,
              "y": 42.47,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 20.0,
              "y": 53.64,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 20.0,
              "y": 64.81,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                5
              ],
              "label": ""
            },
            {
              "x": 20.0,
              "y": 75.97,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 20.0,
              "y": 87.14,
              "w": 13.25,
              "h": 3.25,
              "single": true,
              "correct": [
                3
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "[−voice] [−sonorant]",
              "x": 2.22,
              "y": 4.23,
              "w": 12,
              "h": 2.6
            },
            {
              "text": "[+anterior]",
              "x": 25.22,
              "y": 4.23,
              "w": 12,
              "h": 2.6
            },
            {
              "text": "[+continuant]",
              "x": 48.22,
              "y": 4.23,
              "w": 12,
              "h": 2.6
            },
            {
              "text": "[+coronal]",
              "x": 71.22,
              "y": 4.23,
              "w": 12,
              "h": 2.6
            },
            {
              "text": "[+high]",
              "x": 2.22,
              "y": 14.38,
              "w": 12,
              "h": 2.6
            },
            {
              "text": "[+round]",
              "x": 25.22,
              "y": 14.38,
              "w": 12,
              "h": 2.6
            }
          ],
          "num": 9
        },
        {
          "type": "mc",
          "code": "KLC8D30V1",
          "title": "Taaldata – Grieks",
          "cat": "Taaldata",
          "ref": "Zie: week 5, college 8, dia 30",
          "theory": "<p>[kano] \"do\" en [xano] \"lose\" verschillen alleen in [k]/[x]: twee fonemen.</p>",
          "question": "<p>Griekse data: [kano] \"do\" – [xano] \"lose\"; [kori] \"daughter\" – [xori] \"dances\"; [xjino] \"pour\" – [kjino] \"move\"; [krima] \"shame\" – [xrima] \"money\"; [xufta] \"handfull\" – [kufeta] \"bonbons\"; [kali] \"charms\" – [xali] \"plights\"; [xjeli] \"eel\" – [kjeri] \"candle\"; [xjeri] \"hand\" – [oxji] \"no\". Opdracht 2.1: Onderscheiden [x] en [k] betekenis?</p>",
          "answers": [
            {
              "text": "Ja: [kano] en [xano] zijn minimale paren.",
              "correct": true
            },
            {
              "text": "Nee: ze zijn allofonen.",
              "correct": false
            },
            {
              "text": "Nee: er zijn geen minimale paren.",
              "correct": false
            },
            {
              "text": "Alleen vóór [i].",
              "correct": false
            }
          ],
          "num": 10
        },
        {
          "type": "mc",
          "code": "KLC8D30V2",
          "title": "Taaldata – Grieks",
          "cat": "Taaldata",
          "ref": "Zie: week 5, college 8, dia 30",
          "theory": "<p>[xjino] \"pour\" en [kjino] \"move\": een minimaal paar.</p>",
          "question": "<p>Griekse data: [kano] \"do\" – [xano] \"lose\"; [kori] \"daughter\" – [xori] \"dances\"; [xjino] \"pour\" – [kjino] \"move\"; [krima] \"shame\" – [xrima] \"money\"; [xufta] \"handfull\" – [kufeta] \"bonbons\"; [kali] \"charms\" – [xali] \"plights\"; [xjeli] \"eel\" – [kjeri] \"candle\"; [xjeri] \"hand\" – [oxji] \"no\". Opdracht 2.2: Onderscheiden [xj] en [kj] betekenis?</p>",
          "answers": [
            {
              "text": "Ja: [xjino] en [kjino] zijn minimale paren.",
              "correct": true
            },
            {
              "text": "Nee: ze zijn allofonen.",
              "correct": false
            },
            {
              "text": "Nee: ze komen nooit voor.",
              "correct": false
            },
            {
              "text": "Alleen aan het eind van een woord.",
              "correct": false
            }
          ],
          "num": 11
        },
        {
          "type": "mc",
          "code": "KLC8D30V3",
          "title": "Taaldata – Grieks",
          "cat": "Taaldata",
          "ref": "Zie: week 5, college 8, dia 30",
          "theory": "<p>Geen minimaal paar voor [k] en [kj]: ze zijn in complementaire distributie (zie de volgende vraag).</p>",
          "question": "<p>Griekse data: [kano] \"do\" – [xano] \"lose\"; [kori] \"daughter\" – [xori] \"dances\"; [xjino] \"pour\" – [kjino] \"move\"; [krima] \"shame\" – [xrima] \"money\"; [xufta] \"handfull\" – [kufeta] \"bonbons\"; [kali] \"charms\" – [xali] \"plights\"; [xjeli] \"eel\" – [kjeri] \"candle\"; [xjeri] \"hand\" – [oxji] \"no\". Opdracht 2.3: Onderscheiden [k] en [kj] betekenis?</p>",
          "answers": [
            {
              "text": "Nee: er zijn geen minimale paren in deze data.",
              "correct": true
            },
            {
              "text": "Ja: [kano] en [kjino] zijn minimale paren.",
              "correct": false
            },
            {
              "text": "Ja: [kali] en [kjeri] zijn minimale paren.",
              "correct": false
            },
            {
              "text": "Ja, altijd.",
              "correct": false
            }
          ],
          "num": 12
        },
        {
          "type": "mc",
          "code": "KLC8D31V1",
          "title": "Taaldata – Grieks",
          "cat": "Taaldata",
          "ref": "Zie: week 5, college 8, dia 31",
          "theory": "<p>[kj] en [xj] staan vóór [e] en [i]: [−back] klinkers. [k] en [x] staan elders.</p>",
          "question": "<p>Griekse data: [kano] \"do\" – [xano] \"lose\"; [kori] \"daughter\" – [xori] \"dances\"; [xjino] \"pour\" – [kjino] \"move\"; [krima] \"shame\" – [xrima] \"money\"; [xufta] \"handfull\" – [kufeta] \"bonbons\"; [kali] \"charms\" – [xali] \"plights\"; [xjeli] \"eel\" – [kjeri] \"candle\"; [xjeri] \"hand\" – [oxji] \"no\". Opdracht 2.4 en 2.5: Waar komen [kj] en [xj] voor?</p>",
          "answers": [
            {
              "text": "Bij [−back] klinkers ([e], [i]).",
              "correct": true
            },
            {
              "text": "Bij [+back] klinkers ([a], [o], [u]).",
              "correct": false
            },
            {
              "text": "Alleen aan het eind van een woord.",
              "correct": false
            },
            {
              "text": "Alleen na een consonant.",
              "correct": false
            }
          ],
          "num": 13
        },
        {
          "type": "card",
          "code": "KLC8D34V1",
          "title": "Taaldata – Spaans",
          "cat": "Taaldata",
          "ref": "Zie: week 5, college 8, dia 34",
          "theory": "<p>Notatie: A → B / C __ D, met V = klinker. Vergelijk college 6: in het Spaans zijn [d] en [ð] allofonen, in het Engels fonemen.</p>",
          "front": "<p>Opdracht 3 (Spaans): [d] komt voor in de omgevingen #_r, #_o, #_i, n_a, l_u, $_o, l_a. [ð] komt voor in a_a, a_o, o_i, i_a.</p><p>Zijn [d] en [ð] verschillende fonemen, of allofonen van één foneem? Geef dan de regel.</p>",
          "back": "<p>Allofonen van /d/: er is geen minimaal paar.</p><p>/d/ → [ð] / V __ V (tussen klinkers wordt /d/ [ð]).</p>",
          "image": null,
          "alt": "",
          "num": 14
        },
        {
          "type": "card",
          "code": "KLC8D36V1",
          "title": "Taaldata – Duits",
          "cat": "Taaldata",
          "ref": "Zie: week 5, college 8, dia 36",
          "theory": "<p>Vóór een klinker [z] (So, Also, Sieben), vóór een consonant [ʃ] (Stark, Spiel), aan het eind [s] (Aus, Es, Haus).</p>",
          "front": "<p>Opdracht 4 (Duits): [s], [z] en [ʃ] zijn allofonen van /s/. Data: Aus [ɑus], Es [ɛs], Stark [ʃtaːk], Spiel [ʃpiːl], So [zo], Also [ɑlzo], Haus [hɑus], Sieben [zibm̩].</p><p>Noteer het patroon.</p>",
          "back": "<p>/s/ → [z] / __ V</p><p>/s/ → [ʃ] / __ C</p><p>(elders blijft het [s])</p>",
          "image": null,
          "alt": "",
          "num": 15
        },
        {
          "type": "mc",
          "code": "KLC8D38V1",
          "title": "Taaldata – Nederlands, [t]",
          "cat": "Taaldata",
          "ref": "Zie: week 5, college 8, dia 38",
          "theory": "<p>Regel: /t/ → ∅ / [−sonorant] __ [−sonorant]. Postkantoor: s_k; kerstboom: s_b; kaftpapier: f_p. Maar herfstjas (s_j) en kerstavond (s_a): de klank erna is geen obstruent.</p>",
          "question": "<p>Opdracht 5: Wel [t]: heftruck, hartzeer, landkaart, kerstavond, herfstjas. Geen [t]: postkantoor, kerstboom, kaftpapier. Wanneer wordt de [t] niet uitgesproken?</p>",
          "answers": [
            {
              "text": "Als de [t] tussen twee obstruenten staat.",
              "correct": true
            },
            {
              "text": "Als de [t] aan het eind van een woord staat.",
              "correct": false
            },
            {
              "text": "Als de [t] tussen twee klinkers staat.",
              "correct": false
            },
            {
              "text": "Als er een [r] vóór de [t] staat.",
              "correct": false
            }
          ],
          "num": 16
        },
        {
          "type": "mc",
          "code": "KLC8D40V1",
          "title": "Taaldata – Nederlands, sjwa",
          "cat": "Taaldata",
          "ref": "Zie: week 5, college 8, dia 40",
          "theory": "<p>Regel: ∅ → [ə] / [l] __ [−coronal] $. Half (l_f), melk (l_k), help (l_p), helm (l_m); maar vals, hals (l_s) en heelt, zilt (l_t) hebben een coronale klank; in België hoort de [ɣ] bij de volgende syllabe.</p>",
          "question": "<p>Opdracht 6: Wel [ə]: half, welk, melk, help, helm, Belg. Geen [ə]: vals, heelt, hals, zilt, België. Wanneer wordt er een sjwa ingevoegd?</p>",
          "answers": [
            {
              "text": "Als de [l] gevolgd wordt door een niet-coronale klank binnen dezelfde syllabe.",
              "correct": true
            },
            {
              "text": "Als de [l] gevolgd wordt door een coronale klank.",
              "correct": false
            },
            {
              "text": "Na elke [l] aan het eind van een woord.",
              "correct": false
            },
            {
              "text": "Alleen in woorden van één lettergreep.",
              "correct": false
            }
          ],
          "num": 17
        }
      ]
    },
    {
      "id": "v1",
      "title": "Verdieping werkcollege 1",
      "week": "Verdieping · werkcollege 1",
      "sub": "IPA-symbolen van alle Nederlandse medeklinkers",
      "group": "verdieping",
      "items": [
        {
          "type": "ipa",
          "code": "KLV1D47V1",
          "title": "Plosieven – IPA-symbool",
          "cat": "Plosieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[p] als in <i><b>p</b>iano</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemloze bilabiale plosief</b>.",
          "answers": [
            "p"
          ],
          "show": "[p]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 1
        },
        {
          "type": "ipa",
          "code": "KLV1D47V2",
          "title": "Plosieven – IPA-symbool",
          "cat": "Plosieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[b] als in <i><b>b</b>oek</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende bilabiale plosief</b>.",
          "answers": [
            "b"
          ],
          "show": "[b]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 2
        },
        {
          "type": "ipa",
          "code": "KLV1D47V3",
          "title": "Plosieven – IPA-symbool",
          "cat": "Plosieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[t] als in <i><b>t</b>ak</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemloze alveolaire plosief</b>.",
          "answers": [
            "t"
          ],
          "show": "[t]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 3
        },
        {
          "type": "ipa",
          "code": "KLV1D47V4",
          "title": "Plosieven – IPA-symbool",
          "cat": "Plosieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[d] als in <i><b>d</b>oek</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende alveolaire plosief</b>.",
          "answers": [
            "d"
          ],
          "show": "[d]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 4
        },
        {
          "type": "ipa",
          "code": "KLV1D47V5",
          "title": "Plosieven – IPA-symbool",
          "cat": "Plosieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[c] als in <i>po<b>tj</b>e</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemloze palatale plosief</b>.",
          "answers": [
            "c"
          ],
          "show": "[c]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 5
        },
        {
          "type": "ipa",
          "code": "KLV1D47V6",
          "title": "Plosieven – IPA-symbool",
          "cat": "Plosieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[ɟ] als in <i>a<b>di</b>eu</i> (d + j tussen klinkers).</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende palatale plosief</b>.",
          "answers": [
            "ɟ"
          ],
          "show": "[ɟ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 6
        },
        {
          "type": "ipa",
          "code": "KLV1D47V7",
          "title": "Plosieven – IPA-symbool",
          "cat": "Plosieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[k] als in <i><b>k</b>ool</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemloze velaire plosief</b>.",
          "answers": [
            "k"
          ],
          "show": "[k]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 7
        },
        {
          "type": "ipa",
          "code": "KLV1D47V8",
          "title": "Plosieven – IPA-symbool",
          "cat": "Plosieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[ɡ] als in <i><b>g</b>oal</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende velaire plosief</b>.",
          "answers": [
            "ɡ",
            "g"
          ],
          "show": "[ɡ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 8
        },
        {
          "type": "ipa",
          "code": "KLV1D47V9",
          "title": "Plosieven – IPA-symbool",
          "cat": "Plosieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>De glottisslag: het stootje tussen <i>be</i> en <i>amen</i> in <i>beamen</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>glottale plosief</b>.",
          "answers": [
            "ʔ"
          ],
          "show": "[ʔ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 9
        },
        {
          "type": "ipa",
          "code": "KLV1D47V10",
          "title": "Nasalen – IPA-symbool",
          "cat": "Nasalen",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[m] als in <i><b>m</b>aat</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende bilabiale nasaal</b>.",
          "answers": [
            "m"
          ],
          "show": "[m]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 10
        },
        {
          "type": "ipa",
          "code": "KLV1D47V11",
          "title": "Nasalen – IPA-symbool",
          "cat": "Nasalen",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[ɱ] als in <i>o<b>n</b>weer</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende labiodentale nasaal</b>.",
          "answers": [
            "ɱ"
          ],
          "show": "[ɱ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 11
        },
        {
          "type": "ipa",
          "code": "KLV1D47V12",
          "title": "Nasalen – IPA-symbool",
          "cat": "Nasalen",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[n] als in <i><b>n</b>u</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende alveolaire nasaal</b>.",
          "answers": [
            "n"
          ],
          "show": "[n]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 12
        },
        {
          "type": "ipa",
          "code": "KLV1D47V13",
          "title": "Nasalen – IPA-symbool",
          "cat": "Nasalen",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[ɲ] als in <i>ora<b>nj</b>e</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende palatale nasaal</b>.",
          "answers": [
            "ɲ"
          ],
          "show": "[ɲ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 13
        },
        {
          "type": "ipa",
          "code": "KLV1D47V14",
          "title": "Nasalen – IPA-symbool",
          "cat": "Nasalen",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[ŋ] als in <i>ba<b>ng</b></i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende velaire nasaal</b>.",
          "answers": [
            "ŋ"
          ],
          "show": "[ŋ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 14
        },
        {
          "type": "ipa",
          "code": "KLV1D47V15",
          "title": "Fricatieven – IPA-symbool",
          "cat": "Fricatieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[f] als in <i><b>f</b>ier</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemloze labiodentale fricatief</b>.",
          "answers": [
            "f"
          ],
          "show": "[f]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 15
        },
        {
          "type": "ipa",
          "code": "KLV1D47V16",
          "title": "Fricatieven – IPA-symbool",
          "cat": "Fricatieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[v] als in <i><b>v</b>ier</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende labiodentale fricatief</b>.",
          "answers": [
            "v"
          ],
          "show": "[v]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 16
        },
        {
          "type": "ipa",
          "code": "KLV1D47V17",
          "title": "Fricatieven – IPA-symbool",
          "cat": "Fricatieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[s] als in <i><b>s</b>torm</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemloze alveolaire fricatief</b>.",
          "answers": [
            "s"
          ],
          "show": "[s]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 17
        },
        {
          "type": "ipa",
          "code": "KLV1D47V18",
          "title": "Fricatieven – IPA-symbool",
          "cat": "Fricatieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[z] als in <i><b>z</b>ee</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende alveolaire fricatief</b>.",
          "answers": [
            "z"
          ],
          "show": "[z]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 18
        },
        {
          "type": "ipa",
          "code": "KLV1D47V19",
          "title": "Fricatieven – IPA-symbool",
          "cat": "Fricatieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[ʃ] als in <i>dou<b>ch</b>e</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemloze postalveolaire fricatief</b>.",
          "answers": [
            "ʃ"
          ],
          "show": "[ʃ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 19
        },
        {
          "type": "ipa",
          "code": "KLV1D47V20",
          "title": "Fricatieven – IPA-symbool",
          "cat": "Fricatieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[ʒ] als in <i>baga<b>g</b>e</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende postalveolaire fricatief</b>.",
          "answers": [
            "ʒ"
          ],
          "show": "[ʒ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 20
        },
        {
          "type": "ipa",
          "code": "KLV1D47V21",
          "title": "Fricatieven – IPA-symbool",
          "cat": "Fricatieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[x] als in <i><b>g</b>oud</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemloze velaire fricatief</b>.",
          "answers": [
            "x"
          ],
          "show": "[x]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 21
        },
        {
          "type": "ipa",
          "code": "KLV1D47V22",
          "title": "Fricatieven – IPA-symbool",
          "cat": "Fricatieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[ɣ] als in <i>derti<b>g</b> duizend</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende velaire fricatief</b>.",
          "answers": [
            "ɣ"
          ],
          "show": "[ɣ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 22
        },
        {
          "type": "ipa",
          "code": "KLV1D47V23",
          "title": "Fricatieven – IPA-symbool",
          "cat": "Fricatieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[χ] als in <i><b>g</b>ans</i> (harde g).</p>",
          "question": "Geef het IPA-symbool van een <b>stemloze uvulaire fricatief</b>.",
          "answers": [
            "χ"
          ],
          "show": "[χ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 23
        },
        {
          "type": "ipa",
          "code": "KLV1D47V24",
          "title": "Fricatieven – IPA-symbool",
          "cat": "Fricatieven",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[h] als in <i><b>h</b>ulp</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemloze glottale fricatief</b>.",
          "answers": [
            "h"
          ],
          "show": "[h]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 24
        },
        {
          "type": "ipa",
          "code": "KLV1D47V25",
          "title": "r-klanken – IPA-symbool",
          "cat": "r-klanken",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[r] als in <i><b>r</b>amp</i> (tongpunt-r).</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende alveolaire trilklank</b>.",
          "answers": [
            "r"
          ],
          "show": "[r]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 25
        },
        {
          "type": "ipa",
          "code": "KLV1D47V26",
          "title": "r-klanken – IPA-symbool",
          "cat": "r-klanken",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[ʀ] als in <i><b>r</b>amp</i> (huig-r).</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende uvulaire trilklank</b>.",
          "answers": [
            "ʀ"
          ],
          "show": "[ʀ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 26
        },
        {
          "type": "ipa",
          "code": "KLV1D47V27",
          "title": "r-klanken – IPA-symbool",
          "cat": "r-klanken",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[ɾ] als in <i>bu<b>r</b>eau</i> (tongpunt-r, één tikje).</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende alveolaire tap</b>.",
          "answers": [
            "ɾ"
          ],
          "show": "[ɾ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 27
        },
        {
          "type": "ipa",
          "code": "KLV1D47V28",
          "title": "Approximanten – IPA-symbool",
          "cat": "Approximanten",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[ʋ] als in <i><b>w</b>aar</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende labiodentale approximant</b>.",
          "answers": [
            "ʋ"
          ],
          "show": "[ʋ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 28
        },
        {
          "type": "ipa",
          "code": "KLV1D47V29",
          "title": "r-klanken – IPA-symbool",
          "cat": "r-klanken",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[ɹ] als in <i>maa<b>r</b></i> (Gooise r).</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende alveolaire approximant</b>.",
          "answers": [
            "ɹ"
          ],
          "show": "[ɹ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 29
        },
        {
          "type": "ipa",
          "code": "KLV1D47V30",
          "title": "Approximanten – IPA-symbool",
          "cat": "Approximanten",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[j] als in <i><b>j</b>aar</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende palatale approximant</b>.",
          "answers": [
            "j"
          ],
          "show": "[j]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 30
        },
        {
          "type": "ipa",
          "code": "KLV1D47V31",
          "title": "Approximanten – IPA-symbool",
          "cat": "Approximanten",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[w] als in <i>bou<b>w</b>en</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende bilabiale approximant</b>.",
          "answers": [
            "w"
          ],
          "show": "[w]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 31
        },
        {
          "type": "ipa",
          "code": "KLV1D47V32",
          "title": "Approximanten – IPA-symbool",
          "cat": "Approximanten",
          "ref": "Zie: week 1, college 1, dia 47",
          "theory": "<p>[l] als in <i><b>l</b>eren</i>.</p>",
          "question": "Geef het IPA-symbool van een <b>stemhebbende alveolaire lateraal</b>.",
          "answers": [
            "l"
          ],
          "show": "[l]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "c",
            "ɟ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w"
          ],
          "num": 32
        }
      ]
    },
    {
      "id": "v7",
      "title": "Verdieping syllabestructuur",
      "week": "Verdieping · college 7",
      "sub": "De hele syllabeboom: pre-margin, margin core, satellite, peak, coda en appendix",
      "group": "verdieping",
      "items": [
        {
          "type": "mc",
          "code": "KLV7D61V1",
          "title": "Boom – minimale syllabe",
          "cat": "Boom",
          "ref": "Zie: week 4, college 7, dia 61",
          "theory": "<p>Een syllabe heeft een piek nodig: meestal een klinker.</p><p>Voorbeeld: <i>u</i> <span class=\"ipa\">[y]</span> is alleen een peak.</p>",
          "question": "<p>Een syllabe kan heel klein zijn. Welke plek in de syllabeboom moet <b>altijd</b> gevuld zijn?</p>",
          "answers": [
            {
              "text": "peak",
              "correct": true
            },
            {
              "text": "margin core",
              "correct": false
            },
            {
              "text": "coda",
              "correct": false
            },
            {
              "text": "satellite",
              "correct": false
            }
          ],
          "num": 1
        },
        {
          "type": "mc",
          "code": "KLV7D62V1",
          "title": "Boom – optimale syllabe",
          "cat": "Boom",
          "ref": "Zie: week 4, college 7, dia 62",
          "theory": "<p>Voorbeeld: <i>zo</i>, <i>na</i>.</p><p>Er zijn talen zonder coda, maar geen talen zonder CV.</p>",
          "question": "<p>De <b>optimale syllabe</b> bestaat uit een margin core en een peak: een medeklinker en een klinker (CV). Wat is er bijzonder aan?</p>",
          "answers": [
            {
              "text": "Hij komt in alle talen voor.",
              "correct": true
            },
            {
              "text": "Hij komt alleen in het Nederlands voor.",
              "correct": false
            },
            {
              "text": "Hij heeft altijd een coda.",
              "correct": false
            },
            {
              "text": "Hij heeft geen onset.",
              "correct": false
            }
          ],
          "num": 2
        },
        {
          "type": "mc",
          "code": "KLV7D63V1",
          "title": "Boom – gesloten syllabe",
          "cat": "Boom",
          "ref": "Zie: week 4, college 7, dia 63",
          "theory": "<p>Gesloten: eindigt op een medeklinker (CVC).</p><p>Open: eindigt op de klinker, zoals <i>zo</i>.</p>",
          "question": "<p>De syllabe <b>kop</b> heeft na de peak nog een medeklinker, in de coda. Hoe heet zo’n syllabe?</p>",
          "answers": [
            {
              "text": "gesloten syllabe",
              "correct": true
            },
            {
              "text": "open syllabe",
              "correct": false
            },
            {
              "text": "onsetloze syllabe",
              "correct": false
            },
            {
              "text": "minimale syllabe",
              "correct": false
            }
          ],
          "num": 3
        },
        {
          "type": "drag",
          "code": "KLV7D59V1",
          "title": "Boom – onderste rij",
          "cat": "Boom",
          "ref": "Zie: week 4, college 7, dia 59",
          "theory": "<p>Onset: margin core + satellite.</p><p>Nucleus: peak + satellite.</p><p>Pre-margin vooraan en appendix achteraan hangen met een stippellijn aan de boom.</p>",
          "question": "Hieronder staat de uitgebreide syllabeboom. Sleep de namen naar de onderste rij plekken.",
          "size": {
            "width": 900,
            "height": 387
          },
          "bg": "images/KLV7D59V1.webp",
          "hint": "Sleep de namen naar de vakjes. Op een telefoon kun je ook eerst een naam en dan een vakje aantikken. Met het toetsenbord: Tab naar een naam en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.56,
              "y": 83.98,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 16.22,
              "y": 83.98,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 29.89,
              "y": 83.98,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                1,
                2
              ],
              "label": ""
            },
            {
              "x": 43.56,
              "y": 83.98,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                5
              ],
              "label": ""
            },
            {
              "x": 57.22,
              "y": 83.98,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                1,
                2
              ],
              "label": ""
            },
            {
              "x": 70.89,
              "y": 83.98,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                6
              ],
              "label": ""
            },
            {
              "x": 84.56,
              "y": 83.98,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                3
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "pre-margin",
              "x": 2.22,
              "y": 6.46,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "satellite",
              "x": 18.11,
              "y": 6.46,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "satellite",
              "x": 34.0,
              "y": 6.46,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "appendix",
              "x": 49.89,
              "y": 6.46,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "margin core",
              "x": 65.78,
              "y": 6.46,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "peak",
              "x": 81.67,
              "y": 6.46,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "coda",
              "x": 2.22,
              "y": 21.96,
              "w": 8,
              "h": 2.6
            }
          ],
          "num": 4
        },
        {
          "type": "drag",
          "code": "KLV7D65V1",
          "title": "Boom – binnen en buiten de syllabe",
          "cat": "Boom",
          "ref": "Zie: week 4, college 7, dia 65",
          "theory": "<p>Rhyme = nucleus (peak + satellite) + coda.</p><p>Buiten de syllabe: de gestippelde lijnen in de boom.</p>",
          "question": "Waar hoort elke plek bij: bij de onset, bij de rhyme, of buiten de syllabe?",
          "size": {
            "width": 900,
            "height": 520
          },
          "bg": "images/KLV7D65V1.webp",
          "hint": "Sleep de plekken naar de vakjes. Op een telefoon kun je ook eerst een plek en dan een vakje aantikken. Met het toetsenbord: Tab naar een plek en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.22,
              "y": 44.23,
              "w": 16.69,
              "h": 16.88,
              "single": false,
              "correct": [
                5,
                3
              ],
              "label": ""
            },
            {
              "x": 35.22,
              "y": 44.23,
              "w": 16.69,
              "h": 16.88,
              "single": false,
              "correct": [
                0,
                2,
                6
              ],
              "label": ""
            },
            {
              "x": 68.11,
              "y": 44.23,
              "w": 16.69,
              "h": 16.88,
              "single": false,
              "correct": [
                4,
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "peak",
              "x": 2.22,
              "y": 4.81,
              "w": 11,
              "h": 2.6
            },
            {
              "text": "appendix",
              "x": 23.44,
              "y": 4.81,
              "w": 11,
              "h": 2.6
            },
            {
              "text": "satellite (nucleus)",
              "x": 44.67,
              "y": 4.81,
              "w": 11,
              "h": 2.6
            },
            {
              "text": "satellite (onset)",
              "x": 65.89,
              "y": 4.81,
              "w": 11,
              "h": 2.6
            },
            {
              "text": "pre-margin",
              "x": 2.22,
              "y": 17.31,
              "w": 11,
              "h": 2.6
            },
            {
              "text": "margin core",
              "x": 23.44,
              "y": 17.31,
              "w": 11,
              "h": 2.6
            },
            {
              "text": "coda",
              "x": 44.67,
              "y": 17.31,
              "w": 11,
              "h": 2.6
            }
          ],
          "num": 5
        },
        {
          "type": "drag",
          "code": "KLV7D64V1",
          "title": "Boom – wat staat waar",
          "cat": "Boom",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>Sonoor = veel klank: l, r, m, n, ng en w zijn sonoor; plofklanken het minst.</p>",
          "question": "Welke omschrijving hoort bij welke plek?",
          "size": {
            "width": 900,
            "height": 777
          },
          "bg": "images/KLV7D64V1.webp",
          "hint": "Sleep de omschrijvingen naar de vakjes. Op een telefoon kun je ook eerst een omschrijving en dan een vakje aantikken. Met het toetsenbord: Tab naar een omschrijving en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 27.78,
              "y": 39.25,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                6
              ],
              "label": ""
            },
            {
              "x": 27.78,
              "y": 47.75,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 27.78,
              "y": 56.24,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 27.78,
              "y": 64.74,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 27.78,
              "y": 73.23,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 27.78,
              "y": 81.72,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                5
              ],
              "label": ""
            },
            {
              "x": 27.78,
              "y": 90.22,
              "w": 25.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "extra medeklinker na de coda",
              "x": 2.22,
              "y": 3.22,
              "w": 24,
              "h": 2.6
            },
            {
              "text": "de klinker",
              "x": 46.56,
              "y": 3.22,
              "w": 24,
              "h": 2.6
            },
            {
              "text": "kern van de onset, minst sonoor",
              "x": 2.22,
              "y": 10.94,
              "w": 24,
              "h": 2.6
            },
            {
              "text": "tweede klank van de onset, sonoor",
              "x": 46.56,
              "y": 10.94,
              "w": 24,
              "h": 2.6
            },
            {
              "text": "sonore klank direct na de klinker",
              "x": 2.22,
              "y": 18.66,
              "w": 24,
              "h": 2.6
            },
            {
              "text": "medeklinker na de nucleus",
              "x": 46.56,
              "y": 18.66,
              "w": 24,
              "h": 2.6
            },
            {
              "text": "vóór de margin core, vaak een s",
              "x": 2.22,
              "y": 26.38,
              "w": 24,
              "h": 2.6
            }
          ],
          "num": 6
        },
        {
          "type": "mc",
          "code": "KLV7D64V2",
          "title": "Boom – sonority hierarchy",
          "cat": "Boom",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>Voorbeelden: k<b>l</b>ap, t<b>r</b>ek, z<b>w</b>ak.</p><p>Plofklanken zijn het minst sonoor: die staan op de margin core.</p>",
          "question": "<p>Van de margin core naar de peak worden de klanken steeds <b>sonoorder</b> (meer klank). Welke klanken staan daarom vaak op de satellite-plek van de onset?</p>",
          "answers": [
            {
              "text": "l, r en w",
              "correct": true
            },
            {
              "text": "p, t en k",
              "correct": false
            },
            {
              "text": "s en f",
              "correct": false
            },
            {
              "text": "klinkers",
              "correct": false
            }
          ],
          "num": 7
        },
        {
          "type": "drag",
          "code": "KLV7D63V2",
          "title": "Simpel – kop",
          "cat": "Simpel",
          "ref": "Zie: week 4, college 7, dia 63",
          "theory": "<p>Eén medeklinker in de onset: die staat altijd op de margin core.</p>",
          "question": "Sleep elke klank van <b>kop</b> <span class=\"ipa\">[kɔp]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)<br><i>Tip: de klinker staat op de peak; een medeklinker ervóór op de margin core, een medeklinker erná in de coda.</i>",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D63V2.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "3. p",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. k",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ɔ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 8
        },
        {
          "type": "drag",
          "code": "KLV7D63V3",
          "title": "Simpel – vis",
          "cat": "Simpel",
          "ref": "Zie: week 4, college 7, dia 63",
          "theory": "<p>De andere vijf plekken blijven leeg.</p>",
          "question": "Sleep elke klank van <b>vis</b> <span class=\"ipa\">[vɪs]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D63V3.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "1. v",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. s",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ɪ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 9
        },
        {
          "type": "drag",
          "code": "KLV7D57V1",
          "title": "Simpel – ik",
          "cat": "Simpel",
          "ref": "Zie: week 4, college 7, dia 57",
          "theory": "<p>Geen onset: een onsetloze syllabe.</p><p>De margin core mag leeg blijven; de peak niet.</p>",
          "question": "Sleep elke klank van <b>ik</b> <span class=\"ipa\">[ɪk]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D57V1.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "2. k",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. ɪ",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 10
        },
        {
          "type": "drag",
          "code": "KLV7D63V4",
          "title": "Simpel – bus",
          "cat": "Simpel",
          "ref": "Zie: week 4, college 7, dia 63",
          "theory": "<p>Gesloten syllabe: eindigt op een medeklinker.</p>",
          "question": "Sleep elke klank van <b>bus</b> <span class=\"ipa\">[bʏs]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D63V4.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "3. s",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ʏ",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. b",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 11
        },
        {
          "type": "drag",
          "code": "KLV7D64V3",
          "title": "Onset – klap",
          "cat": "Onset",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>[l] is sonoorder dan [k]: dichter bij de peak.</p>",
          "question": "Sleep elke klank van <b>klap</b> <span class=\"ipa\">[klɑp]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)<br><i>Tip: staan er twee medeklinkers in de onset, dan staat de minst sonore (hier de plofklank) op de margin core en de sonoordere op de satellite.</i>",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V3.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "3. ɑ",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. k",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. l",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. p",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 12
        },
        {
          "type": "drag",
          "code": "KLV7D64V4",
          "title": "Onset – trek",
          "cat": "Onset",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>[r] is sonoorder dan [t].</p>",
          "question": "Sleep elke klank van <b>trek</b> <span class=\"ipa\">[trɛk]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V4.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "1. t",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ɛ",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. k",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. r",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 13
        },
        {
          "type": "drag",
          "code": "KLV7D64V5",
          "title": "Onset – vlek",
          "cat": "Onset",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>Ook een fricatief kan op de margin core staan: [v] is minder sonoor dan [l].</p>",
          "question": "Sleep elke klank van <b>vlek</b> <span class=\"ipa\">[vlɛk]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V5.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "2. l",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. k",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. v",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ɛ",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 14
        },
        {
          "type": "drag",
          "code": "KLV7D64V6",
          "title": "Onset – zwak",
          "cat": "Onset",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>[ʋ] = de w van <i><b>w</b>at</i>: een approximant, sonoorder dan [z].</p>",
          "question": "Sleep elke klank van <b>zwak</b> <span class=\"ipa\">[zʋɑk]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V6.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "3. ɑ",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. k",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ʋ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. z",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 15
        },
        {
          "type": "drag",
          "code": "KLV7D64V7",
          "title": "Onset – prik",
          "cat": "Onset",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>[r] staat dichter bij de peak dan [p].</p>",
          "question": "Sleep elke klank van <b>prik</b> <span class=\"ipa\">[prɪk]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V7.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "3. ɪ",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. p",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. k",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. r",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 16
        },
        {
          "type": "drag",
          "code": "KLV7D64V8",
          "title": "Onset – knip",
          "cat": "Onset",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>Een nasaal is sonoorder dan een plofklank: [n] op de satellite.</p>",
          "question": "Sleep elke klank van <b>knip</b> <span class=\"ipa\">[knɪp]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V8.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "2. n",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. k",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ɪ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. p",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 17
        },
        {
          "type": "drag",
          "code": "KLV7D64V9",
          "title": "Onset – fris",
          "cat": "Onset",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>[f] minder sonoor, [r] sonoorder.</p>",
          "question": "Sleep elke klank van <b>fris</b> <span class=\"ipa\">[frɪs]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V9.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "3. ɪ",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. s",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. r",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. f",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 18
        },
        {
          "type": "drag",
          "code": "KLV7D64V10",
          "title": "Onset – kwik",
          "cat": "Onset",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>Twee keer [k]: de eerste op de margin core, de laatste in de coda.</p>",
          "question": "Sleep elke klank van <b>kwik</b> <span class=\"ipa\">[kʋɪk]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V10.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "1. k",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. k",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ʋ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ɪ",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 19
        },
        {
          "type": "drag",
          "code": "KLV7D64V11",
          "title": "Rhyme – kalf",
          "cat": "Rhyme",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>[l] direct na de klinker: satellite van de nucleus.</p><p>[f] daarna: coda.</p>",
          "question": "Sleep elke klank van <b>kalf</b> <span class=\"ipa\">[kɑlf]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)<br><i>Tip: een sonore medeklinker (l, r, m, n, ng) direct na de klinker staat op de satellite van de nucleus; de medeklinker daarna staat in de coda.</i>",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V11.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "3. l",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. k",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ɑ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. f",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 20
        },
        {
          "type": "drag",
          "code": "KLV7D64V12",
          "title": "Rhyme – wolk",
          "cat": "Rhyme",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>De [ʋ] staat hier alleen in de onset: margin core.</p><p>[l] na de klinker: satellite.</p>",
          "question": "Sleep elke klank van <b>wolk</b> <span class=\"ipa\">[ʋɔlk]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V12.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "3. l",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ɔ",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. k",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. ʋ",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 21
        },
        {
          "type": "drag",
          "code": "KLV7D64V13",
          "title": "Rhyme – kamp",
          "cat": "Rhyme",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>Na de peak daalt de sonoriteit: eerst [m], dan [p].</p>",
          "question": "Sleep elke klank van <b>kamp</b> <span class=\"ipa\">[kɑmp]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V13.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "2. ɑ",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. p",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. m",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. k",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 22
        },
        {
          "type": "drag",
          "code": "KLV7D64V14",
          "title": "Rhyme – hard",
          "cat": "Rhyme",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>De d aan het eind klinkt als [t].</p><p>[r] na de klinker: satellite.</p>",
          "question": "Sleep elke klank van <b>hard</b> <span class=\"ipa\">[hɑrt]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V14.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "4. t",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. r",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. h",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ɑ",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 23
        },
        {
          "type": "drag",
          "code": "KLV7D64V15",
          "title": "Rhyme – bank",
          "cat": "Rhyme",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>[ŋ] = de ng van <i>za<b>ng</b></i>: een nasaal, dus satellite.</p>",
          "question": "Sleep elke klank van <b>bank</b> <span class=\"ipa\">[bɑŋk]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V15.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "1. b",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ŋ",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. k",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ɑ",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 24
        },
        {
          "type": "drag",
          "code": "KLV7D64V16",
          "title": "Rhyme – melk",
          "cat": "Rhyme",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>De [m] vooraan is de margin core: alleen in de onset.</p><p>Satellite van de nucleus = ná de klinker.</p>",
          "question": "Sleep elke klank van <b>melk</b> <span class=\"ipa\">[mɛlk]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V16.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "4. k",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. m",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. l",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ɛ",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 25
        },
        {
          "type": "drag",
          "code": "KLV7D64V17",
          "title": "Rhyme – hemd",
          "cat": "Rhyme",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>De d aan het eind klinkt als [t].</p>",
          "question": "Sleep elke klank van <b>hemd</b> <span class=\"ipa\">[hɛmt]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V17.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "1. h",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. t",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. m",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ɛ",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 26
        },
        {
          "type": "drag",
          "code": "KLV7D64V18",
          "title": "Rhyme – vork",
          "cat": "Rhyme",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>[r] na de klinker: satellite; [k]: coda.</p>",
          "question": "Sleep elke klank van <b>vork</b> <span class=\"ipa\">[vɔrk]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V18.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "3. r",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. k",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ɔ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. v",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 27
        },
        {
          "type": "drag",
          "code": "KLV7D64V19",
          "title": "Twee satellites – brand",
          "cat": "Twee satellites",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>Sonoriteit stijgt naar de peak ([b] → [r]) en daalt daarna ([n] → [t]).</p>",
          "question": "Sleep elke klank van <b>brand</b> <span class=\"ipa\">[brɑnt]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V19.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "3. ɑ",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. b",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. n",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. t",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. r",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 28
        },
        {
          "type": "drag",
          "code": "KLV7D64V20",
          "title": "Twee satellites – plank",
          "cat": "Twee satellites",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>Satellite in de onset: vóór de klinker.</p><p>Satellite in de nucleus: ná de klinker.</p>",
          "question": "Sleep elke klank van <b>plank</b> <span class=\"ipa\">[plɑŋk]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V20.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "5. k",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. p",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ɑ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. ŋ",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. l",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 29
        },
        {
          "type": "drag",
          "code": "KLV7D64V21",
          "title": "Twee satellites – kramp",
          "cat": "Twee satellites",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>Spiegelbeeld: plofklank – sonoor – klinker – sonoor – plofklank.</p>",
          "question": "Sleep elke klank van <b>kramp</b> <span class=\"ipa\">[krɑmp]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V21.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "5. p",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. r",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ɑ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. k",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. m",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 30
        },
        {
          "type": "drag",
          "code": "KLV7D64V22",
          "title": "Twee satellites – zwart",
          "cat": "Twee satellites",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>[ʋ] vóór de klinker, [r] erna: allebei sonoor.</p>",
          "question": "Sleep elke klank van <b>zwart</b> <span class=\"ipa\">[zʋɑrt]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V22.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "4. r",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ɑ",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ʋ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. z",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. t",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 31
        },
        {
          "type": "drag",
          "code": "KLV7D64V23",
          "title": "Twee satellites – blond",
          "cat": "Twee satellites",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>De d aan het eind klinkt als [t].</p>",
          "question": "Sleep elke klank van <b>blond</b> <span class=\"ipa\">[blɔnt]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V23.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "2. l",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ɔ",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. b",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. t",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. n",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 32
        },
        {
          "type": "drag",
          "code": "KLV7D64V24",
          "title": "Twee satellites – dwerg",
          "cat": "Twee satellites",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>De g aan het eind klinkt als [x].</p>",
          "question": "Sleep elke klank van <b>dwerg</b> <span class=\"ipa\">[dʋɛrx]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V24.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "4. r",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ʋ",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. d",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ɛ",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. x",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 33
        },
        {
          "type": "drag",
          "code": "KLV7D68V1",
          "title": "Pre-margin – step",
          "cat": "Pre-margin",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>[t] is niet sonoor genoeg voor de satellite.</p><p>Daarom: [t] = margin core, en de [s] ervoor krijgt een eigen plek buiten de onset.</p>",
          "question": "Sleep elke klank van <b>step</b> <span class=\"ipa\">[stɛp]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)<br><i>Tip: een plofklank is niet sonoor genoeg voor de satellite. Staat er een s vóór een plofklank, dan staat de plofklank op de margin core en de s op de pre-margin.</i>",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V1.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "3. ɛ",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. t",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. s",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. p",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 34
        },
        {
          "type": "drag",
          "code": "KLV7D68V2",
          "title": "Pre-margin – stok",
          "cat": "Pre-margin",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>[s] vóór een plofklank: pre-margin.</p>",
          "question": "Sleep elke klank van <b>stok</b> <span class=\"ipa\">[stɔk]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V2.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "2. t",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. s",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. k",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ɔ",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 35
        },
        {
          "type": "drag",
          "code": "KLV7D68V3",
          "title": "Pre-margin – spek",
          "cat": "Pre-margin",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>[p] is de margin core: de minst sonore klank.</p>",
          "question": "Sleep elke klank van <b>spek</b> <span class=\"ipa\">[spɛk]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V3.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "2. p",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ɛ",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. k",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. s",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 36
        },
        {
          "type": "drag",
          "code": "KLV7D68V4",
          "title": "Pre-margin – strand",
          "cat": "Pre-margin",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>Drie medeklinkers vooraan: pre-margin, margin core, satellite.</p>",
          "question": "Sleep elke klank van <b>strand</b> <span class=\"ipa\">[strɑnt]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V4.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                5
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "2. t",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. r",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. s",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. ɑ",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. n",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "6. t",
              "x": 47.78,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 37
        },
        {
          "type": "drag",
          "code": "KLV7D66V1",
          "title": "Pre-margin – psi",
          "cat": "Pre-margin",
          "ref": "Zie: week 4, college 7, dia 66",
          "theory": "<p>Hier staat de [s] op de margin core en de [p] op de pre-margin.</p><p>De [s] is niet sonoor genoeg voor de satellite.</p>",
          "question": "Sleep elke klank van <b>psi</b> <span class=\"ipa\">[psi]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D66V1.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "2. s",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. p",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. i",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 38
        },
        {
          "type": "drag",
          "code": "KLV7D68V5",
          "title": "Pre-margin – straf",
          "cat": "Pre-margin",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>[t] → [r] → [ɑ]: steeds sonoorder.</p><p>De [s] staat ervoor, buiten de onset.</p>",
          "question": "Sleep elke klank van <b>straf</b> <span class=\"ipa\">[strɑf]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V5.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "1. s",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. ɑ",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. r",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. f",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. t",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 39
        },
        {
          "type": "drag",
          "code": "KLV7D60V1",
          "title": "Pre-margin – schrik",
          "cat": "Pre-margin",
          "ref": "Zie: week 4, college 7, dia 60",
          "theory": "<p>Zoals bij <i>schaap</i>: [s] pre-margin, [x] margin core.</p><p>[x] = de ch van <i>la<b>ch</b>en</i>.</p>",
          "question": "Sleep elke klank van <b>schrik</b> <span class=\"ipa\">[sxrɪk]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D60V1.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "2. x",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. k",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. s",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. r",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. ɪ",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 40
        },
        {
          "type": "drag",
          "code": "KLV7D68V6",
          "title": "Pre-margin – sprint",
          "cat": "Pre-margin",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>Zelfde patroon als <i>strand</i>.</p>",
          "question": "Sleep elke klank van <b>sprint</b> <span class=\"ipa\">[sprɪnt]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V6.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                5
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "6. t",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. p",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. ɪ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. n",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. s",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. r",
              "x": 47.78,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 41
        },
        {
          "type": "drag",
          "code": "KLV7D68V7",
          "title": "Pre-margin – spurt",
          "cat": "Pre-margin",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>[r] staat hier ná de klinker: satellite van de nucleus.</p>",
          "question": "Sleep elke klank van <b>spurt</b> <span class=\"ipa\">[spʏrt]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V7.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "4. r",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. t",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ʏ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. s",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. p",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 42
        },
        {
          "type": "drag",
          "code": "KLV7D65V2",
          "title": "Appendix – bask",
          "cat": "Appendix",
          "ref": "Zie: week 4, college 7, dia 65",
          "theory": "<p>De coda heeft één plek: [s].</p><p>[k] past niet meer: appendix.</p>",
          "question": "Sleep elke klank van <b>bask</b> <span class=\"ipa\">[bɑsk]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)<br><i>Tip: de coda heeft maar één plek; een medeklinker die daarna nog komt, staat in de appendix.</i>",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D65V2.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "2. ɑ",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. s",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. k",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. b",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 43
        },
        {
          "type": "drag",
          "code": "KLV7D65V3",
          "title": "Appendix – wesp",
          "cat": "Appendix",
          "ref": "Zie: week 4, college 7, dia 65",
          "theory": "<p>[s] = coda, [p] = appendix.</p><p>Een s is geen satellite: die plek is voor sonore klanken.</p>",
          "question": "Sleep elke klank van <b>wesp</b> <span class=\"ipa\">[ʋɛsp]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D65V3.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "4. p",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ɛ",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. ʋ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. s",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 44
        },
        {
          "type": "drag",
          "code": "KLV7D65V4",
          "title": "Appendix – vast",
          "cat": "Appendix",
          "ref": "Zie: week 4, college 7, dia 65",
          "theory": "<p>Na [s] in de coda: [t] in de appendix.</p>",
          "question": "Sleep elke klank van <b>vast</b> <span class=\"ipa\">[vɑst]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D65V4.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "1. v",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. t",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ɑ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. s",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 45
        },
        {
          "type": "drag",
          "code": "KLV7D68V8",
          "title": "Appendix – herfst",
          "cat": "Appendix",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>De appendix kan twee klanken hebben: [st].</p>",
          "question": "Sleep elke klank van <b>herfst</b> <span class=\"ipa\">[hɛrfst]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V8.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                5
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1,
                4
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "1. h",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. s",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ɛ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. r",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "6. t",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. f",
              "x": 47.78,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 46
        },
        {
          "type": "drag",
          "code": "KLV7D68V9",
          "title": "Appendix – markt",
          "cat": "Appendix",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>[r] satellite, [k] coda: de [t] past niet meer in de rhyme.</p>",
          "question": "Sleep elke klank van <b>markt</b> <span class=\"ipa\">[mɑrkt]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V9.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "3. r",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. t",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ɑ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. k",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. m",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 47
        },
        {
          "type": "drag",
          "code": "KLV7D68V10",
          "title": "Appendix – dorst",
          "cat": "Appendix",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>Coda vol met [s]: [t] naar de appendix.</p>",
          "question": "Sleep elke klank van <b>dorst</b> <span class=\"ipa\">[dɔrst]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V10.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "4. s",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. r",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ɔ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. d",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. t",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 48
        },
        {
          "type": "drag",
          "code": "KLV7D68V11",
          "title": "Appendix – ergst",
          "cat": "Appendix",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>Geen onset: onsetloze syllabe.</p><p>Zoals <i>herfst</i>: twee klanken in de appendix.</p>",
          "question": "Sleep elke klank van <b>ergst</b> <span class=\"ipa\">[ɛrxst]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V11.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0,
                3
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "4. s",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. r",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. ɛ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. t",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. x",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 49
        },
        {
          "type": "drag",
          "code": "KLV7D68V12",
          "title": "Appendix – hengst",
          "cat": "Appendix",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>[ŋ] = de ng van <i>za<b>ng</b></i>: sonoor, dus satellite.</p>",
          "question": "Sleep elke klank van <b>hengst</b> <span class=\"ipa\">[hɛŋst]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V12.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "2. ɛ",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. t",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. h",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. s",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ŋ",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 50
        },
        {
          "type": "mc",
          "code": "KLV7D60V2",
          "title": "Taalverwerving – welke plek blijft",
          "cat": "Taalverwerving",
          "ref": "Zie: week 4, college 7, dia 60",
          "theory": "<p>Voorbeeld: <i>kraag</i> → <span class=\"ipa\">[kaːx]</span>.</p>",
          "question": "<p>Jonge kinderen laten vaak klanken weg uit een onset met meer medeklinkers. Welke plek van de onset <b>houden</b> ze?</p>",
          "answers": [
            {
              "text": "margin core",
              "correct": true
            },
            {
              "text": "satellite",
              "correct": false
            },
            {
              "text": "pre-margin",
              "correct": false
            },
            {
              "text": "appendix",
              "correct": false
            }
          ],
          "num": 51
        },
        {
          "type": "mc",
          "code": "KLV7D60V3",
          "title": "Taalverwerving – klap",
          "cat": "Taalverwerving",
          "ref": "Zie: week 4, college 7, dia 60",
          "theory": "<p>[l] = satellite; [k] = margin core, die blijft.</p>",
          "question": "<p>Een kind zegt <span class=\"ipa\">[kɑp]</span> voor <b>klap</b>. Op welke plek stond de klank die het weglaat?</p>",
          "answers": [
            {
              "text": "satellite",
              "correct": true
            },
            {
              "text": "margin core",
              "correct": false
            },
            {
              "text": "pre-margin",
              "correct": false
            },
            {
              "text": "coda",
              "correct": false
            }
          ],
          "num": 52
        },
        {
          "type": "mc",
          "code": "KLV7D60V4",
          "title": "Taalverwerving – stok",
          "cat": "Taalverwerving",
          "ref": "Zie: week 4, college 7, dia 60",
          "theory": "<p>[s] = pre-margin: valt weg.</p><p>[t] = margin core: blijft.</p><p>Op de dia: <i>step</i> → [tɛp].</p>",
          "question": "<p>Wat zegt een jong kind waarschijnlijk voor <b>stok</b>?</p>",
          "answers": [
            {
              "text": "<span class=\"ipa\">[tɔk]</span>",
              "correct": true
            },
            {
              "text": "<span class=\"ipa\">[sɔk]</span>",
              "correct": false
            },
            {
              "text": "<span class=\"ipa\">[ɔk]</span>",
              "correct": false
            },
            {
              "text": "<span class=\"ipa\">[stɔ]</span>",
              "correct": false
            }
          ],
          "num": 53
        },
        {
          "type": "mc",
          "code": "KLV7D60V5",
          "title": "Taalverwerving – trap",
          "cat": "Taalverwerving",
          "ref": "Zie: week 4, college 7, dia 60",
          "theory": "<p>[r] = satellite: valt weg.</p>",
          "question": "<p>Wat zegt een jong kind waarschijnlijk voor <b>trap</b>?</p>",
          "answers": [
            {
              "text": "<span class=\"ipa\">[tɑp]</span>",
              "correct": true
            },
            {
              "text": "<span class=\"ipa\">[rɑp]</span>",
              "correct": false
            },
            {
              "text": "<span class=\"ipa\">[ɑp]</span>",
              "correct": false
            },
            {
              "text": "<span class=\"ipa\">[trɑ]</span>",
              "correct": false
            }
          ],
          "num": 54
        },
        {
          "type": "mc",
          "code": "KLV7D60V6",
          "title": "Taalverwerving – schaap",
          "cat": "Taalverwerving",
          "ref": "Zie: week 4, college 7, dia 60",
          "theory": "<p>Het kind houdt de margin core: [x].</p>",
          "question": "<p>Een kind zegt <span class=\"ipa\">[xaːp]</span> voor <b>schaap</b>. Wat zegt dat over de [s]?</p>",
          "answers": [
            {
              "text": "De [s] staat op de pre-margin.",
              "correct": true
            },
            {
              "text": "De [s] staat op de margin core.",
              "correct": false
            },
            {
              "text": "De [s] staat op de satellite.",
              "correct": false
            },
            {
              "text": "De [s] staat in de appendix.",
              "correct": false
            }
          ],
          "num": 55
        },
        {
          "type": "mc",
          "code": "KLV7D67V1",
          "title": "Taalverwerving – snoep",
          "cat": "Taalverwerving",
          "ref": "Zie: week 4, college 7, dia 67",
          "theory": "<p>[s] pre-margin + [n] margin core → [nup].</p><p>[s] margin core + [n] satellite → [sup].</p>",
          "question": "<p>Bij <b>snoep</b> zegt het ene kind <span class=\"ipa\">[nup]</span> en het andere <span class=\"ipa\">[sup]</span>. Hoe kan dat?</p>",
          "answers": [
            {
              "text": "Er zijn twee analyses van de onset mogelijk.",
              "correct": true
            },
            {
              "text": "Het ene kind houdt de satellite.",
              "correct": false
            },
            {
              "text": "De [s] staat in de appendix.",
              "correct": false
            },
            {
              "text": "Snoep heeft geen margin core.",
              "correct": false
            }
          ],
          "num": 56
        },
        {
          "type": "mc",
          "code": "KLV7D64V25",
          "title": "Twee analyses – smurf",
          "cat": "Twee analyses",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>Net als bij <i>snoep</i> kan het ook anders: [s] pre-margin, [m] margin core.</p>",
          "question": "<p>In <b>smurf</b> <span class=\"ipa\">[smʏrf]</span> kun je de [m] op de satellite van de onset zetten. Waar staat de [s] dan?</p>",
          "answers": [
            {
              "text": "margin core",
              "correct": true
            },
            {
              "text": "pre-margin",
              "correct": false
            },
            {
              "text": "peak",
              "correct": false
            },
            {
              "text": "appendix",
              "correct": false
            }
          ],
          "num": 57
        },
        {
          "type": "drag",
          "code": "KLV7D68V13",
          "title": "Alles – sterk",
          "cat": "Alles",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>Pre-margin vooraan, satellite na de klinker.</p>",
          "question": "Sleep elke klank van <b>sterk</b> <span class=\"ipa\">[stɛrk]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V13.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "2. t",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. s",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. k",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. r",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ɛ",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 58
        },
        {
          "type": "drag",
          "code": "KLV7D68V14",
          "title": "Alles – sterkst",
          "cat": "Alles",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>Alleen de satellite van de onset blijft leeg.</p>",
          "question": "Sleep elke klank van <b>sterkst</b> <span class=\"ipa\">[stɛrkst]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V14.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                6
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3,
                5
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "3. ɛ",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. s",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. t",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "6. s",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. r",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "7. t",
              "x": 47.78,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. k",
              "x": 56.89,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 59
        },
        {
          "type": "drag",
          "code": "KLV7D68V15",
          "title": "Alles – strengst",
          "cat": "Alles",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>Alle zeven plekken zijn gevuld.</p>",
          "question": "Sleep elke klank van <b>strengst</b> <span class=\"ipa\">[strɛŋst]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V15.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                6
              ],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                5
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "6. s",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "7. t",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. r",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. t",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. ɛ",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. ŋ",
              "x": 47.78,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. s",
              "x": 56.89,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 60
        },
        {
          "type": "drag",
          "code": "KLV7D68V16",
          "title": "Alles – schrikt",
          "cat": "Alles",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>Alleen de satellite van de nucleus blijft leeg.</p>",
          "question": "Sleep elke klank van <b>schrikt</b> <span class=\"ipa\">[sxrɪkt]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V16.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                5
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "2. x",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. ɪ",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. r",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. s",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. k",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "6. t",
              "x": 47.78,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 61
        },
        {
          "type": "drag",
          "code": "KLV7D64V26",
          "title": "Alles – trend",
          "cat": "Alles",
          "ref": "Zie: week 4, college 7, dia 64",
          "theory": "<p>Zelfde patroon als <i>brand</i>.</p>",
          "question": "Sleep elke klank van <b>trend</b> <span class=\"ipa\">[trɛnt]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D64V26.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "4. n",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. t",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ɛ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. t",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. r",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 62
        },
        {
          "type": "drag",
          "code": "KLV7D65V5",
          "title": "Alles – kust",
          "cat": "Alles",
          "ref": "Zie: week 4, college 7, dia 65",
          "theory": "<p>Zelfde patroon als <i>vast</i>.</p>",
          "question": "Sleep elke klank van <b>kust</b> <span class=\"ipa\">[kʏst]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D65V5.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "4. t",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. k",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. s",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. ʏ",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 63
        },
        {
          "type": "drag",
          "code": "KLV7D68V17",
          "title": "Alles – stomp",
          "cat": "Alles",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>[s] vóór [t]: pre-margin; [m] na de klinker: satellite.</p>",
          "question": "Sleep elke klank van <b>stomp</b> <span class=\"ipa\">[stɔmp]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V17.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "2. t",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "4. m",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. p",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. s",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ɔ",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 64
        },
        {
          "type": "drag",
          "code": "KLV7D68V18",
          "title": "Alles – vlecht",
          "cat": "Alles",
          "ref": "Zie: week 4, college 7, dia 68",
          "theory": "<p>[x] is geen sonore klank: coda, niet satellite.</p><p>[t] daarna: appendix.</p>",
          "question": "Sleep elke klank van <b>vlecht</b> <span class=\"ipa\">[vlɛxt]</span> naar zijn plek in de syllabeboom. Niet elke plek wordt gebruikt. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 425
          },
          "bg": "images/KLV7D68V18.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 16.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 30.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 43.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 57.44,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 71.11,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 84.78,
              "y": 73.88,
              "w": 7.0,
              "h": 6.0,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "4. x",
              "x": 2.22,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "1. v",
              "x": 11.33,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "3. ɛ",
              "x": 20.44,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "2. l",
              "x": 29.56,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            },
            {
              "text": "5. t",
              "x": 38.67,
              "y": 5.88,
              "w": 4.3,
              "h": 2.6
            }
          ],
          "num": 65
        },
        {
          "type": "drag",
          "code": "KLV7D59V2",
          "title": "Boom – de hele boom",
          "cat": "Boom",
          "ref": "Zie: week 4, college 7, dia 59",
          "theory": "<p>syllable → onset + rhyme.</p><p>onset → margin (margin core + satellite).</p><p>rhyme → nucleus (peak + satellite) + coda.</p><p>Gestippeld: pre-margin en appendix.</p>",
          "question": "Sleep alle namen naar hun plek in de uitgebreide syllabeboom.",
          "size": {
            "width": 900,
            "height": 471
          },
          "bg": "images/KLV7D59V2.webp",
          "hint": "Sleep de namen naar de vakjes. Op een telefoon kun je ook eerst een naam en dan een vakje aantikken. Met het toetsenbord: Tab naar een naam en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 41.89,
              "y": 35.88,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                7
              ],
              "label": ""
            },
            {
              "x": 23.11,
              "y": 52.87,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 60.67,
              "y": 52.87,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                5
              ],
              "label": ""
            },
            {
              "x": 23.11,
              "y": 69.85,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                9
              ],
              "label": ""
            },
            {
              "x": 50.33,
              "y": 69.85,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                11
              ],
              "label": ""
            },
            {
              "x": 2.56,
              "y": 86.84,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 16.22,
              "y": 86.84,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 29.89,
              "y": 86.84,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                2,
                8
              ],
              "label": ""
            },
            {
              "x": 43.56,
              "y": 86.84,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                6
              ],
              "label": ""
            },
            {
              "x": 57.22,
              "y": 86.84,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                2,
                8
              ],
              "label": ""
            },
            {
              "x": 70.89,
              "y": 86.84,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                10
              ],
              "label": ""
            },
            {
              "x": 84.56,
              "y": 86.84,
              "w": 7.25,
              "h": 2.62,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "appendix",
              "x": 2.22,
              "y": 5.31,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "margin core",
              "x": 18.11,
              "y": 5.31,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "satellite",
              "x": 34.0,
              "y": 5.31,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "pre-margin",
              "x": 49.89,
              "y": 5.31,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "onset",
              "x": 65.78,
              "y": 5.31,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "rhyme",
              "x": 81.67,
              "y": 5.31,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "peak",
              "x": 2.22,
              "y": 18.05,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "syllable",
              "x": 18.11,
              "y": 18.05,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "satellite",
              "x": 34.0,
              "y": 18.05,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "margin",
              "x": 49.89,
              "y": 18.05,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "coda",
              "x": 65.78,
              "y": 18.05,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "nucleus",
              "x": 81.67,
              "y": 18.05,
              "w": 8,
              "h": 2.6
            }
          ],
          "num": 66
        }
      ]
    },
    {
      "id": "h1",
      "title": "Huiswerk opdracht 1",
      "week": "Huiswerk · opdracht 1",
      "sub": "Classificatie, IPA-symbolen en plaats van articulatie",
      "group": "huiswerk",
      "items": [
        {
          "type": "card",
          "code": "KLH1D14V1",
          "title": "Classificatie – luchtstroom",
          "cat": "Classificatie",
          "ref": "Zie: week 2, college 3, dia 14",
          "theory": "<p>Bijna alle spraakklanken (ook alle Nederlandse) zijn egressief: de lucht gaat naar buiten.</p>",
          "front": "<p>1.1 Wat is het verschil tussen ingressieve en egressieve spraakklanken?</p>",
          "back": "<p>Bij ingressieve spraakklanken is de luchtstroom naar binnen gericht.</p><p>Bij egressieve spraakklanken is de luchtstroom naar buiten gericht.</p>",
          "image": null,
          "alt": "",
          "num": 1
        },
        {
          "type": "card",
          "code": "KLH1D15V1",
          "title": "Classificatie – medeklinkers",
          "cat": "Classificatie",
          "ref": "Zie: week 2, college 3, dia 15",
          "theory": "<p>Bijvoorbeeld [m] = stemhebbende bilabiale nasaal: stem, plaats, wijze.</p>",
          "front": "<p>1.2 Wat zijn de drie belangrijkste dimensies waardoor medeklinkers kunnen worden beschreven?</p>",
          "back": "<p>Stemhebbendheid – plaats – wijze</p>",
          "image": null,
          "alt": "",
          "num": 2
        },
        {
          "type": "card",
          "code": "KLH1D16V1",
          "title": "Classificatie – wijze",
          "cat": "Classificatie",
          "ref": "Zie: week 2, college 3, dia 16",
          "theory": "<p>Plosief: [p], [t], [k]. Fricatief: [f], [s], [x].</p>",
          "front": "<p>1.3 Wat is het verschil tussen een fricatief (wrijfklank) en een plosief (plofklank)?</p>",
          "back": "<p>Bij een plosief is de mondholte geheel afgesloten.</p><p>Bij een fricatief is maar een gedeelte van de mondholte afgesloten.</p>",
          "image": null,
          "alt": "",
          "num": 3
        },
        {
          "type": "ipa",
          "code": "KLH1D17V1",
          "title": "IPA-symbolen – symbool",
          "cat": "IPA-symbolen",
          "ref": "Zie: week 2, college 3, dia 17",
          "theory": "<p>Stemhebbende bilabiale nasaal = [m].</p>",
          "question": "2.1 Geef het IPA-symbool van een <b>stemhebbende bilabiale nasaal</b>.",
          "answers": [
            "m"
          ],
          "show": "[m]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "num": 4
        },
        {
          "type": "ipa",
          "code": "KLH1D17V2",
          "title": "IPA-symbolen – symbool",
          "cat": "IPA-symbolen",
          "ref": "Zie: week 2, college 3, dia 17",
          "theory": "<p>Stemloze uvulaire fricatief = [χ]. Uvula = huig.</p>",
          "question": "2.2 Geef het IPA-symbool van een <b>stemloze uvulaire fricatief</b>.",
          "answers": [
            "χ"
          ],
          "show": "[χ]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "num": 5
        },
        {
          "type": "ipa",
          "code": "KLH1D17V3",
          "title": "IPA-symbolen – symbool",
          "cat": "IPA-symbolen",
          "ref": "Zie: week 2, college 3, dia 17",
          "theory": "<p>Stemhebbende alveolaire lateraal = [l].</p>",
          "question": "2.3 Geef het IPA-symbool van een <b>stemhebbende alveolaire lateraal</b>.",
          "answers": [
            "l"
          ],
          "show": "[l]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "num": 6
        },
        {
          "type": "ipa",
          "code": "KLH1D17V4",
          "title": "IPA-symbolen – symbool",
          "cat": "IPA-symbolen",
          "ref": "Zie: week 2, college 3, dia 17",
          "theory": "<p>Centrale vocaal = [ə].</p>",
          "question": "2.4 Geef het IPA-symbool van een <b>centrale vocaal</b>.",
          "answers": [
            "ə"
          ],
          "show": "[ə]",
          "keys": [
            "a",
            "e",
            "i",
            "o",
            "u",
            "y",
            "ɑ",
            "ɛ",
            "ə",
            "ɪ",
            "ɔ",
            "ʏ",
            "ø",
            "œ",
            "ː",
            "̯",
            "p",
            "b",
            "t",
            "d",
            "k",
            "ɡ",
            "ʔ",
            "m",
            "ɱ",
            "n",
            "ɲ",
            "ŋ",
            "f",
            "v",
            "s",
            "z",
            "ʃ",
            "ʒ",
            "x",
            "ɣ",
            "χ",
            "h",
            "ʋ",
            "j",
            "l",
            "ɫ",
            "r",
            "ʀ",
            "ɾ",
            "ɹ",
            "w",
            "c"
          ],
          "num": 7
        },
        {
          "type": "drag",
          "code": "KLH1D18V1",
          "title": "Plaats van articulatie – zelfde of verschillend",
          "cat": "Plaats van articulatie",
          "ref": "Zie: week 2, college 3, dia 18",
          "theory": "<p>Uitwerking: [s] : [l] dezelfde: alveolair; [b] : [f] verschillend: bilabiaal en labiodentaal; [m] : [n] verschillend: bilabiaal en alveolair; [k] : [ŋ] dezelfde: velair; [v] : [ð] verschillend: labiodentaal en dentaal; [p] : [ɡ] verschillend: bilabiaal en velair; [ɡ] : [x] dezelfde: velair; [s] : [v] verschillend: alveolair en labiodentaal.</p>",
          "question": "3. Hebben deze paren klanken dezelfde of verschillende plaats van articulatie? Sleep elk paar naar de goede groep.",
          "size": {
            "width": 900,
            "height": 460
          },
          "bg": "images/KLH1D18V1.webp",
          "hint": "Sleep de paren naar de vakjes. Op een telefoon kun je ook eerst een paar en dan een vakje aantikken. Met het toetsenbord: Tab naar een paar en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.22,
              "y": 50.0,
              "w": 25.94,
              "h": 13.12,
              "single": false,
              "correct": [
                1,
                3,
                6
              ],
              "label": ""
            },
            {
              "x": 51.67,
              "y": 50.0,
              "w": 25.94,
              "h": 13.12,
              "single": false,
              "correct": [
                0,
                2,
                4,
                5,
                7
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "[b] : [f]",
              "x": 2.22,
              "y": 5.43,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "[s] : [l]",
              "x": 18.11,
              "y": 5.43,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "[m] : [n]",
              "x": 34.0,
              "y": 5.43,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "[k] : [ŋ]",
              "x": 49.89,
              "y": 5.43,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "[v] : [ð]",
              "x": 65.78,
              "y": 5.43,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "[p] : [ɡ]",
              "x": 81.67,
              "y": 5.43,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "[ɡ] : [x]",
              "x": 2.22,
              "y": 19.57,
              "w": 8,
              "h": 2.6
            },
            {
              "text": "[s] : [v]",
              "x": 18.11,
              "y": 19.57,
              "w": 8,
              "h": 2.6
            }
          ],
          "num": 8
        },
        {
          "type": "card",
          "code": "KLH1D18V2",
          "title": "Plaats van articulatie – welke plaats",
          "cat": "Plaats van articulatie",
          "ref": "Zie: week 2, college 3, dia 18",
          "theory": "<p>In het werkcollege stond hier [g] : [χ] als velair; in de opdracht staat [ɡ] : [x]: allebei velair.</p>",
          "front": "<p>3. Geef bij elk paar aan wat de plaats(en) van articulatie is/zijn.</p><p>[s] : [l] · [b] : [f] · [m] : [n] · [k] : [ŋ] · [v] : [ð] · [p] : [ɡ] · [ɡ] : [x] · [s] : [v]</p>",
          "back": "<p>[s] : [l] dezelfde: alveolair</p><p>[b] : [f] verschillend: bilabiaal en labiodentaal</p><p>[m] : [n] verschillend: bilabiaal en alveolair</p><p>[k] : [ŋ] dezelfde: velair</p><p>[v] : [ð] verschillend: labiodentaal en dentaal</p><p>[p] : [ɡ] verschillend: bilabiaal en velair</p><p>[ɡ] : [x] dezelfde: velair</p><p>[s] : [v] verschillend: alveolair en labiodentaal</p>",
          "image": null,
          "alt": "",
          "num": 9
        }
      ]
    },
    {
      "id": "h2",
      "title": "Huiswerk opdracht 2",
      "week": "Huiswerk · opdracht 2",
      "sub": "Transcriberen, assimilatie en reductie",
      "group": "huiswerk",
      "items": [
        {
          "type": "card",
          "code": "KLH2D4V1",
          "title": "Transcriberen – naam en adres",
          "cat": "Transcriberen",
          "ref": "Zie: week 3, college 4, dia 4",
          "theory": "<p>Voor losse woorden kun je de uitspraak opzoeken op wiktionary.org.</p>",
          "front": "<p>1. Transcribeer je naam en adres. Schrijf het op papier en controleer het met de tips.</p>",
          "back": "<p>Dit moet je zelf controleren. Gebruik geen hoofdletters en spaties. Let op assimilatie en kijk nog eens goed naar de klanken die in het IPA anders zijn dan in de spelling.</p><p>Veelvoorkomende woorden in adressen: straat <span class=\"ipa\">[straːt]</span>, weg <span class=\"ipa\">[ʋɛx]</span>, laan <span class=\"ipa\">[laːn]</span>.</p>",
          "image": null,
          "alt": "",
          "num": 1
        },
        {
          "type": "card",
          "code": "KLH2D5V1",
          "title": "Transcriberen – zin",
          "cat": "Transcriberen",
          "ref": "Zie: week 3, college 4, dia 5",
          "theory": "<p>Geen hoofdletters en geen spaties, en let op assimilatie over woordgrenzen heen. Getallen schrijf je uit zoals je ze uitspreekt.</p>",
          "front": "<p>2.1 Transcribeer de zin. Schrijf hem op papier en vergelijk.</p><p><i>Het bestuur van de Rijksuniversiteit Groningen is dit jaar fors meer gaan verdienen.</i></p>",
          "back": "<p><span class=\"ipa\">[ədbəstyːrvɑndərɛi̯ksynivɛrsitɛi̯txronɪŋəʔɪzdɪcaːrfɔrsmeːrxaɱvərdinə]</span></p>",
          "image": null,
          "alt": "",
          "num": 2
        },
        {
          "type": "card",
          "code": "KLH2D6V2",
          "title": "Transcriberen – zin",
          "cat": "Transcriberen",
          "ref": "Zie: week 3, college 4, dia 6",
          "theory": "<p>Geen hoofdletters en geen spaties, en let op assimilatie over woordgrenzen heen. Getallen schrijf je uit zoals je ze uitspreekt.</p>",
          "front": "<p>2.2 Transcribeer de zin. Schrijf hem op papier en vergelijk.</p><p><i>Minister Ronald Plasterk noemt de verhogingen „ongelooflijk”.</i></p>",
          "back": "<p><span class=\"ipa\">[minɪstəronɑltplɑstɛrknumtəvərhoxɪŋəʔɔŋxəloflək]</span></p>",
          "image": null,
          "alt": "",
          "num": 3
        },
        {
          "type": "card",
          "code": "KLH2D6V3",
          "title": "Transcriberen – zin",
          "cat": "Transcriberen",
          "ref": "Zie: week 3, college 4, dia 6",
          "theory": "<p>Geen hoofdletters en geen spaties, en let op assimilatie over woordgrenzen heen. Getallen schrijf je uit zoals je ze uitspreekt.</p>",
          "front": "<p>2.3 Transcribeer de zin. Schrijf hem op papier en vergelijk.</p><p><i>Hij kan het zich nauwelijks voorstellen dat zij hierdoor minstens zo veel verdienen als de minister-president.</i></p>",
          "back": "<p><span class=\"ipa\">[hɛi̯kɑnətsɪxnɔu̯ləksfoːrstɛlədɑtsɛi̯hiːrdoːrmɪnstənsoveːlvərdinəʔɑlsdəminɪstərpresidɛnt]</span></p>",
          "image": null,
          "alt": "",
          "num": 4
        },
        {
          "type": "card",
          "code": "KLH2D6V4",
          "title": "Transcriberen – zin",
          "cat": "Transcriberen",
          "ref": "Zie: week 3, college 4, dia 6",
          "theory": "<p>Geen hoofdletters en geen spaties, en let op assimilatie over woordgrenzen heen. Getallen schrijf je uit zoals je ze uitspreekt.</p>",
          "front": "<p>2.4 Transcribeer de zin. Schrijf hem op papier en vergelijk.</p><p><i>De drie bestuursleden van de universiteit ontvingen tot begin dit jaar elk 128.000 euro per jaar.</i></p>",
          "back": "<p><span class=\"ipa\">[dedribəstuːrsledəvɑndəʔynivɛrsitɛi̯tʔɔntfɪŋətɔdbəxɪndɪcaːrʔɛlkhɔndərtʔɑxtəntʋɪntəɣdœy̯zəntʔøːropɛrjaːr]</span></p>",
          "image": null,
          "alt": "",
          "num": 5
        },
        {
          "type": "card",
          "code": "KLH2D7V5",
          "title": "Transcriberen – zin",
          "cat": "Transcriberen",
          "ref": "Zie: week 3, college 4, dia 7",
          "theory": "<p>Geen hoofdletters en geen spaties, en let op assimilatie over woordgrenzen heen. Getallen schrijf je uit zoals je ze uitspreekt. Op de dia staat in Magnificus een hoofdletter I; bedoeld is [ɪ].</p>",
          "front": "<p>2.5 Transcribeer de zin. Schrijf hem op papier en vergelijk.</p><p><i>De voorzitter heeft er sinds 1 januari 43.000 euro bijgekregen, de Rector Magnificus 35.000, en het andere lid is er 32.000 euro op vooruit gegaan.</i></p>",
          "back": "<p><span class=\"ipa\">[dəvoːrztərheftərsɪntseɲjɑnywaridrijəɱveːrtəɣdœy̯zəntʔøːrobɛi̯xəkrexədərɛktɔrmɑxnifɪkʏzvɛi̯vəndɛrtəɣdœy̯zəntʔɛnətɑndərəlɪtɪsərtʋeʔəndɛrtəɣdœy̯zəntøːroʔɔpfoːrœy̯txəxan]</span></p>",
          "image": null,
          "alt": "",
          "num": 6
        },
        {
          "type": "card",
          "code": "KLH2D7V6",
          "title": "Transcriberen – zin",
          "cat": "Transcriberen",
          "ref": "Zie: week 3, college 4, dia 7",
          "theory": "<p>Geen hoofdletters en geen spaties, en let op assimilatie over woordgrenzen heen. Getallen schrijf je uit zoals je ze uitspreekt.</p>",
          "front": "<p>2.6 Transcribeer de zin. Schrijf hem op papier en vergelijk.</p><p><i>De salarissen van de bestuurders liggen volgens de raad nog altijd lager dan elders.</i></p>",
          "back": "<p><span class=\"ipa\">[dəsalarəsəvɑndəbəstyːrdərslɪxəvɔlxənzdəratnɔxɑltɛi̯tlaxərdɑnɛldərs]</span></p>",
          "image": null,
          "alt": "",
          "num": 7
        },
        {
          "type": "card",
          "code": "KLH2D8V1",
          "title": "Assimilatie – soorten",
          "cat": "Assimilatie",
          "ref": "Zie: week 3, college 4, dia 8",
          "theory": "<p>Regressief = een klank past zich aan aan de klank erna; progressief = aan de klank ervoor. Volledig = de klank wordt gelijk aan de andere; partieel = alleen één kenmerk verandert. Intern = binnen een woord; extern = over een woordgrens heen.</p>",
          "front": "<p>3.1 Welke soorten (contact)assimilatie kunnen worden onderscheiden? Geef bij elke soort een voorbeeld.</p>",
          "back": "<p>Regressieve assimilatie van plaats: inpakken → <span class=\"ipa\">[ɪmpɑkə]</span></p><p>Regressieve assimilatie van stem: asbak → <span class=\"ipa\">[ɑzbɑk]</span></p><p>Progressieve assimilatie van plaats: Gronings lop’n → <span class=\"ipa\">[lopm̩]</span> (zeldzaam)</p><p>Progressieve assimilatie van stem: afzien → <span class=\"ipa\">[ɑfsin]</span></p><p>Volledige assimilatie: inmaken → <span class=\"ipa\">[ɪmakə]</span></p><p>Partiële assimilatie: ijsbeer → <span class=\"ipa\">[ɛi̯zber]</span></p><p>Interne assimilatie: ijsbeer → <span class=\"ipa\">[ɛi̯zber]</span></p><p>Externe assimilatie: in Parijs → <span class=\"ipa\">[ɪmparɛi̯s]</span></p>",
          "image": null,
          "alt": "",
          "num": 8
        },
        {
          "type": "drag",
          "code": "KLH2D8V2",
          "title": "Assimilatie – voorbeelden",
          "cat": "Assimilatie",
          "ref": "Zie: week 3, college 4, dia 8",
          "theory": "<p>Regressief: de klank past zich aan aan de klank erna (inpakken, asbak). Progressief: aan de klank ervoor (lop’n, afzien). Volledig: de [n] wordt helemaal [m] (inmaken). Extern: over de woordgrens heen (in Parijs).</p>",
          "question": "3.1 Sleep bij elke soort assimilatie het voorbeeld uit de uitwerking.",
          "size": {
            "width": 900,
            "height": 591
          },
          "bg": "images/KLH2D8V2.webp",
          "hint": "Sleep de voorbeelden naar de vakjes. Op een telefoon kun je ook eerst een voorbeeld en dan een vakje aantikken. Met het toetsenbord: Tab naar een voorbeeld en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 31.11,
              "y": 31.3,
              "w": 16.25,
              "h": 3.25,
              "single": true,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 31.11,
              "y": 42.47,
              "w": 16.25,
              "h": 3.25,
              "single": true,
              "correct": [
                5
              ],
              "label": ""
            },
            {
              "x": 31.11,
              "y": 53.64,
              "w": 16.25,
              "h": 3.25,
              "single": true,
              "correct": [
                3
              ],
              "label": ""
            },
            {
              "x": 31.11,
              "y": 64.81,
              "w": 16.25,
              "h": 3.25,
              "single": true,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 31.11,
              "y": 75.97,
              "w": 16.25,
              "h": 3.25,
              "single": true,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 31.11,
              "y": 87.14,
              "w": 16.25,
              "h": 3.25,
              "single": true,
              "correct": [
                4
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "inmaken → [ɪmakə]",
              "x": 2.22,
              "y": 4.23,
              "w": 15,
              "h": 2.6
            },
            {
              "text": "inpakken → [ɪmpɑkə]",
              "x": 30.56,
              "y": 4.23,
              "w": 15,
              "h": 2.6
            },
            {
              "text": "afzien → [ɑfsin]",
              "x": 58.89,
              "y": 4.23,
              "w": 15,
              "h": 2.6
            },
            {
              "text": "lop’n → [lopm̩]",
              "x": 2.22,
              "y": 14.38,
              "w": 15,
              "h": 2.6
            },
            {
              "text": "in Parijs → [ɪmparɛi̯s]",
              "x": 30.56,
              "y": 14.38,
              "w": 15,
              "h": 2.6
            },
            {
              "text": "asbak → [ɑzbɑk]",
              "x": 58.89,
              "y": 14.38,
              "w": 15,
              "h": 2.6
            }
          ],
          "num": 9
        },
        {
          "type": "card",
          "code": "KLH2D9V1",
          "title": "Assimilatie – in de zin",
          "cat": "Assimilatie",
          "ref": "Zie: week 3, college 4, dia 9",
          "theory": "<p>Dit zijn de plekken die in de uitwerking rood gemaakt zijn. Let vooral op stem ([t] → [d], [s] → [z], [v] → [f]) en plaats ([n] → [m], [ɱ], [ŋ] of [ɲ]). Twee klanken samen kunnen ook één nieuwe klank worden: [t] + [j] → [c].</p>",
          "front": "<p>3.2 Zoek in deze zin zoveel mogelijk voorbeelden van assimilatie.</p><p><i>Het bestuur van de Rijksuniversiteit Groningen is dit jaar fors meer gaan verdienen.</i></p><p><span class=\"ipa\">[ədbəstyːrvɑndərɛi̯ksynivɛrsitɛi̯txronɪŋəʔɪzdɪcaːrfɔrsmeːrxaɱvərdinə]</span></p>",
          "back": "<p>het bestuur: [db]</p><p>is dit: [zd]</p><p>dit jaar: [c]</p><p>gaan verdienen: [aɱv]</p>",
          "image": null,
          "alt": "",
          "num": 10
        },
        {
          "type": "card",
          "code": "KLH2D9V2",
          "title": "Assimilatie – in de zin",
          "cat": "Assimilatie",
          "ref": "Zie: week 3, college 4, dia 9",
          "theory": "<p>Dit zijn de plekken die in de uitwerking rood gemaakt zijn. Let vooral op stem ([t] → [d], [s] → [z], [v] → [f]) en plaats ([n] → [m], [ɱ], [ŋ] of [ɲ]). Twee klanken samen kunnen ook één nieuwe klank worden: [t] + [j] → [c].</p>",
          "front": "<p>3.2 Zoek in deze zin zoveel mogelijk voorbeelden van assimilatie.</p><p><i>Minister Ronald Plasterk noemt de verhogingen „ongelooflijk”.</i></p><p><span class=\"ipa\">[minɪstəronɑltplɑstɛrknumtəvərhoxɪŋəʔɔŋxəloflək]</span></p>",
          "back": "<p>noemt de: [t]</p><p>ongelooflijk: [ŋx]</p>",
          "image": null,
          "alt": "",
          "num": 11
        },
        {
          "type": "card",
          "code": "KLH2D10V3",
          "title": "Assimilatie – in de zin",
          "cat": "Assimilatie",
          "ref": "Zie: week 3, college 4, dia 10",
          "theory": "<p>Dit zijn de plekken die in de uitwerking rood gemaakt zijn. Let vooral op stem ([t] → [d], [s] → [z], [v] → [f]) en plaats ([n] → [m], [ɱ], [ŋ] of [ɲ]). Twee klanken samen kunnen ook één nieuwe klank worden: [t] + [j] → [c].</p>",
          "front": "<p>3.2 Zoek in deze zin zoveel mogelijk voorbeelden van assimilatie.</p><p><i>Hij kan het zich nauwelijks voorstellen dat zij hierdoor minstens zo veel verdienen als de minister-president.</i></p><p><span class=\"ipa\">[hɛi̯kɑnətsɪxnɔu̯ləksfoːrstɛlədɑtsɛi̯hiːrdoːrmɪnstənsoveːlvərdinəʔɑlsdəminɪstərpresidɛnt]</span></p>",
          "back": "<p>het zich: [ts]</p><p>nauwelijks voorstellen: [sf]</p><p>dat zij: [ts]</p><p>minstens zo: [s]</p>",
          "image": null,
          "alt": "",
          "num": 12
        },
        {
          "type": "card",
          "code": "KLH2D10V4",
          "title": "Assimilatie – in de zin",
          "cat": "Assimilatie",
          "ref": "Zie: week 3, college 4, dia 10",
          "theory": "<p>Dit zijn de plekken die in de uitwerking rood gemaakt zijn. Let vooral op stem ([t] → [d], [s] → [z], [v] → [f]) en plaats ([n] → [m], [ɱ], [ŋ] of [ɲ]). Twee klanken samen kunnen ook één nieuwe klank worden: [t] + [j] → [c].</p>",
          "front": "<p>3.2 Zoek in deze zin zoveel mogelijk voorbeelden van assimilatie.</p><p><i>De drie bestuursleden van de universiteit ontvingen tot begin dit jaar elk 128.000 euro per jaar.</i></p><p><span class=\"ipa\">[dedribəstuːrsledəvɑndəʔynivɛrsitɛi̯tʔɔntfɪŋətɔdbəxɪndɪcaːrʔɛlkhɔndərtʔɑxtəntʋɪntəɣdœy̯zəntʔøːropɛrjaːr]</span></p>",
          "back": "<p>ontvingen: [tf]</p><p>tot begin: [db]</p><p>dit jaar: [c]</p><p>achtentwintig duizend: [ɣd]</p>",
          "image": null,
          "alt": "",
          "num": 13
        },
        {
          "type": "card",
          "code": "KLH2D11V5",
          "title": "Assimilatie – in de zin",
          "cat": "Assimilatie",
          "ref": "Zie: week 3, college 4, dia 11",
          "theory": "<p>Dit zijn de plekken die in de uitwerking rood gemaakt zijn. Let vooral op stem ([t] → [d], [s] → [z], [v] → [f]) en plaats ([n] → [m], [ɱ], [ŋ] of [ɲ]). Twee klanken samen kunnen ook één nieuwe klank worden: [t] + [j] → [c].</p>",
          "front": "<p>3.2 Zoek in deze zin zoveel mogelijk voorbeelden van assimilatie.</p><p><i>De voorzitter heeft er sinds 1 januari 43.000 euro bijgekregen, de Rector Magnificus 35.000, en het andere lid is er 32.000 euro op vooruit gegaan.</i></p><p><span class=\"ipa\">[dəvoːrztərheftərsɪntseɲjɑnywaridrijəɱveːrtəɣdœy̯zəntʔøːrobɛi̯xəkrexədərɛktɔrmɑxnifɪkʏzvɛi̯vəndɛrtəɣdœy̯zəntʔɛnətɑndərəlɪtɪsərtʋeʔəndɛrtəɣdœy̯zəntøːroʔɔpfoːrœy̯txəxan]</span></p>",
          "back": "<p>sinds een januari: [ɲ]</p><p>drieënveertig: [ɱv]</p><p>veertig duizend: [ɣd] (drie keer)</p><p>Magnificus vijf: [zv]</p><p>op vooruit: [pf]</p>",
          "image": null,
          "alt": "",
          "num": 14
        },
        {
          "type": "card",
          "code": "KLH2D11V6",
          "title": "Assimilatie – in de zin",
          "cat": "Assimilatie",
          "ref": "Zie: week 3, college 4, dia 11",
          "theory": "<p>Dit zijn de plekken die in de uitwerking rood gemaakt zijn. Let vooral op stem ([t] → [d], [s] → [z], [v] → [f]) en plaats ([n] → [m], [ɱ], [ŋ] of [ɲ]). Twee klanken samen kunnen ook één nieuwe klank worden: [t] + [j] → [c].</p>",
          "front": "<p>3.2 Zoek in deze zin zoveel mogelijk voorbeelden van assimilatie.</p><p><i>De salarissen van de bestuurders liggen volgens de raad nog altijd lager dan elders.</i></p><p><span class=\"ipa\">[dəsalarəsəvɑndəbəstyːrdərslɪxəvɔlxənzdəratnɔxɑltɛi̯tlaxərdɑnɛldərs]</span></p>",
          "back": "<p>volgens de: [zd]</p>",
          "image": null,
          "alt": "",
          "num": 15
        },
        {
          "type": "card",
          "code": "KLH2D12V1",
          "title": "Assimilatie – kenmerken",
          "cat": "Assimilatie",
          "ref": "Zie: week 3, college 4, dia 12",
          "theory": "<p>Voorbeelden: <i>i<b>n</b>pakken</i> → [ɪmpɑkə] (plaats), <i>a<b>s</b>bak</i> → [ɑzbɑk] (stem).</p>",
          "front": "<p>3.3 Noem een aantal klankkenmerken die in veel talen vatbaar zijn voor assimilatie.</p>",
          "back": "<p>Plaats van articulatie</p><p>Stemhebbendheid</p>",
          "image": null,
          "alt": "",
          "num": 16
        },
        {
          "type": "card",
          "code": "KLH2D13V1",
          "title": "Reductie – begrip",
          "cat": "Reductie",
          "ref": "Zie: week 3, college 4, dia 13",
          "theory": "<p>Bijvoorbeeld: de ‘e’ in het wordt [ə], en de [h] valt vaak weg: [ət].</p>",
          "front": "<p>4.1 Wat verstaan we precies onder het begrip reductie?</p>",
          "back": "<p>Klanken worden korter, minder groot en minder krachtig gearticuleerd, en zijn dus minder duidelijk aanwezig. Vaak worden vocalen gereduceerd tot sjwa. Ze kunnen ook helemaal wegvallen.</p>",
          "image": null,
          "alt": "",
          "num": 17
        },
        {
          "type": "card",
          "code": "KLH2D13V2",
          "title": "Reductie – wanneer",
          "cat": "Reductie",
          "ref": "Zie: week 3, college 4, dia 13",
          "theory": "<p>Kortom: waar de spreker minder moeite doet en de luisteraar het toch wel begrijpt.</p>",
          "front": "<p>4.2 In welke contexten/onder welke condities verwacht je reductie vooral?</p>",
          "back": "<p>In onbeklemtoonde lettergrepen, in snelle spraak, in informele spraak, in functiewoorden, in woorden die door de context al bekend waren, etc.</p>",
          "image": null,
          "alt": "",
          "num": 18
        }
      ]
    },
    {
      "id": "h3",
      "title": "Huiswerk opdracht 3",
      "week": "Huiswerk · opdracht 3",
      "sub": "Vragen over fonologische processen",
      "group": "huiswerk",
      "items": [
        {
          "type": "card",
          "code": "KLH3D3V1",
          "title": "Fonologische processen – Italiaan",
          "cat": "Fonologische processen",
          "ref": "Zie: week 5, college 8, dia 3",
          "theory": "<p>Allofonische variatie tegenover fonemen: wat in de ene taal een foneem is, is in de andere een allofoon.</p>",
          "front": "<p>1. Stel dat een Italiaan die Nederlands leert het woord ik uitspreekt als iek [ik] in plaats van [ɪk]. Hoe verklaar je dat?</p>",
          "back": "<p>Het Italiaans onderscheidt minder klinkers dan het Nederlands, dus de [ɪ] wordt als [i] uitgesproken. De [ɪ] is in het Italiaans een allofoon van [i].</p>",
          "image": null,
          "alt": "",
          "num": 1
        },
        {
          "type": "mc",
          "code": "KLH3D4V1",
          "title": "Fonologische processen – inpakken",
          "cat": "Fonologische processen",
          "ref": "Zie: week 5, college 8, dia 4",
          "theory": "<p>Makkelijker voor de spreker: het verschil tussen [m] en [p] is kleiner dan tussen [n] en [p] (assimilatie). Voor de luisteraar kan het moeilijker zijn, omdat het contrast tussen de klanken kleiner wordt.</p>",
          "question": "<p>2. Is de uitspraak [ɪmpɑkə] in plaats van [ɪnpɑkə] voor inpakken makkelijker voor de luisteraar of voor de spreker? Leg uit.</p>",
          "answers": [
            {
              "text": "Voor de spreker",
              "correct": true
            },
            {
              "text": "Voor de luisteraar",
              "correct": false
            },
            {
              "text": "Voor allebei evenveel",
              "correct": false
            },
            {
              "text": "Voor geen van beiden",
              "correct": false
            }
          ],
          "num": 2
        },
        {
          "type": "card",
          "code": "KLH3D5V1",
          "title": "Fonologische processen – bongerd",
          "cat": "Fonologische processen",
          "ref": "Zie: week 5, college 8, dia 5",
          "theory": "<p>Er zitten dus twee processen in één woord.</p>",
          "front": "<p>3. Wat voor een soort proces herken je in de vorm bongerd (oorspronkelijk boomgaard)?</p>",
          "back": "<p>Reductie: [oː] → [ɔ] en [aː] → [ə].</p><p>Fusie: [mx] → [ŋ].</p>",
          "image": null,
          "alt": "",
          "num": 3
        },
        {
          "type": "mc",
          "code": "KLH3D6V1",
          "title": "Fonologische processen – -al en -ar",
          "cat": "Fonologische processen",
          "ref": "Zie: week 5, college 8, dia 6",
          "theory": "<p>Dissimilatie: de klanken gaan minder op elkaar lijken (geen twee l'en vlak na elkaar). Dat maakt het makkelijker om de klanken te onderscheiden.</p>",
          "question": "<p>4. In het Engels kun je door toevoeging van -al aan woorden als nation en electric nieuwe woorden maken: national, electrical. Soms wordt bij dit proces -al vervangen door -ar, bijvoorbeeld in single-singular, circle-circular. Om wat voor een soort proces gaat het hier?</p>",
          "answers": [
            {
              "text": "Dissimilatie",
              "correct": true
            },
            {
              "text": "Assimilatie",
              "correct": false
            },
            {
              "text": "Epenthese",
              "correct": false
            },
            {
              "text": "Metathese",
              "correct": false
            }
          ],
          "num": 4
        },
        {
          "type": "card",
          "code": "KLH3D7V1",
          "title": "Fonologische processen – beknopte regels",
          "cat": "Fonologische processen",
          "ref": "Zie: week 5, college 8, dia 7",
          "theory": "<p>Dit is het principe van parsimonie uit college 7.</p>",
          "front": "<p>5. Noem een argument van generatief fonologen om een voorkeur te hebben voor een beknopte regel om fonologische processen te beschrijven.</p>",
          "back": "<p>Beknoptere regels zijn breder toepasbaar, waardoor meerdere klankveranderingen met één regel beschreven kunnen worden. Zo'n regel geeft daardoor meer (voorspellend) inzicht in de fonologische veranderingen.</p>",
          "image": null,
          "alt": "",
          "num": 5
        }
      ]
    },
    {
      "id": "h4",
      "title": "Huiswerk opdracht 4",
      "week": "Huiswerk · opdracht 4",
      "sub": "Features en lettergrepen · modelantwoorden",
      "group": "huiswerk",
      "items": [
        {
          "type": "card",
          "code": "KLH4D26V1",
          "title": "Open vragen – features",
          "cat": "Open vragen",
          "ref": "Zie: week 4, college 7, dia 26",
          "theory": "<p>Fonemen zijn bundels van onderscheidende kenmerken (features). Vergelijk de regel voor eindklankverscherping: [+obstruent] → [−voice] / __ $ geldt voor alle obstruenten tegelijk.</p>",
          "front": "<p>1.1 Waarom gebruikt een fonoloog features om klanken te representeren?</p>",
          "back": "<p>Modelantwoord (zelf opgesteld, niet van de docent):</p><p>Met features kun je laten zien wat klanken gemeen hebben. Klanken die een feature delen vormen een natuurlijke klasse, bijvoorbeeld [+nasal] = [m, n, ŋ]. Fonologische regels gelden vaak voor zo’n hele klasse tegelijk, dus met features kun je een regel één keer en beknopt opschrijven in plaats van voor elke klank apart.</p>",
          "image": null,
          "alt": "",
          "num": 1
        },
        {
          "type": "card",
          "code": "KLH4D28V1",
          "title": "Open vragen – high, low en back",
          "cat": "Open vragen",
          "ref": "Zie: week 4, college 7, dia 28",
          "theory": "<p>Features zijn binair (+ of −). Twee features geven samen vier combinaties; [+high, +low] kan niet, dus blijven er precies drie hoogtes over.</p>",
          "front": "<p>1.2 Waarom is er zowel een feature [high] als een feature [low], terwijl er alleen een feature [back] is en geen feature [front]?</p>",
          "back": "<p>Modelantwoord (zelf opgesteld, niet van de docent):</p><p>Voor de hoogte van klinkers zijn er drie stappen: hoog, midden en laag. Met één binair feature kun je maar twee groepen maken, dus heb je er twee nodig: /i/ = [+high, −low], /e/ = [−high, −low], /a/ = [−high, +low]. Voor voor/achter is één feature genoeg: [−back] is voor, [+back] is achter. Een feature [front] zou niets toevoegen.</p>",
          "image": null,
          "alt": "",
          "num": 2
        },
        {
          "type": "card",
          "code": "KLH4D31V1",
          "title": "Open vragen – anterior en coronal",
          "cat": "Open vragen",
          "ref": "Zie: week 4, college 7, dia 31",
          "theory": "<p>[±anterior]: vóór of achter in de mond (/t/ tegenover /k/). [±coronal]: met of zonder heffing van de tongpunt/het tongblad (/s/ tegenover /f/).</p>",
          "front": "<p>1.3 De klank [p] is bilabiaal en de klank [f] is labiodentaal. Voor de fonoloog zijn ze echter allebei [+anterior] en [−coronal]. Waarom maakt de fonoloog deze abstractie?</p>",
          "back": "<p>Modelantwoord (zelf opgesteld, niet van de docent):</p><p>Het verschil tussen bilabiaal en labiodentaal is in het Nederlands niet betekenisonderscheidend: er is geen woordpaar dat alleen daarin verschilt. Voor de fonoloog telt alleen wat onderscheidt en wat klanken samen in regels doen. [p] en [f] gedragen zich als één groep (labialen: vóór in de mond, zonder de tongpunt), dus geef je ze dezelfde features. Zo blijft het systeem klein en kun je regels voor de hele groep tegelijk opschrijven.</p>",
          "image": null,
          "alt": "",
          "num": 3
        },
        {
          "type": "card",
          "code": "KLH4D60V1",
          "title": "Open vragen – kind en clusters",
          "cat": "Open vragen",
          "ref": "Zie: week 4, college 7, dia 60",
          "theory": "<p>Op de dia: step /stɛp/ → [tɛp], kraag /kraːx/ → [kaːx], schaap /sxaːp/ → [xaːp] of [saːp].</p>",
          "front": "<p>1.4 Een kind van twee jaar oud kan moeilijk clusters van medeklinkers realiseren. Hoe denk je dat zo’n kind de woorden broek en step zal realiseren? Licht toe.</p>",
          "back": "<p>Modelantwoord (zelf opgesteld, niet van de docent):</p><p>broek /bruk/ → <span class=\"ipa\">[buk]</span> en step /stɛp/ → <span class=\"ipa\">[tɛp]</span>. Het kind houdt van de onset alleen de ‘margin core’ over: de klank die het minst sonorant is (de plosief). De [r] in <i>b<b>r</b>oek</i> en de [s] in <i><b>s</b>tep</i> vallen weg.</p>",
          "image": null,
          "alt": "",
          "num": 4
        },
        {
          "type": "card",
          "code": "KLH4D60V2",
          "title": "Open vragen – schep",
          "cat": "Open vragen",
          "ref": "Zie: week 4, college 7, dia 60",
          "theory": "<p>Vergelijk schaap /sxaːp/ → [xaːp] of [saːp] (dia 60) en de optimale syllabe CV (dia 62).</p>",
          "front": "<p>1.5 Waarom verwachten we niet dat een kind het woord schep als [ɛp] zal realiseren?</p>",
          "back": "<p>Modelantwoord (zelf opgesteld, niet van de docent):</p><p>Het kind laat niet de hele onset weg: het houdt de margin core over, dus <span class=\"ipa\">[xɛp]</span> of <span class=\"ipa\">[sɛp]</span>. Een syllabe met een onset (CV) is de optimale syllabe; die komt in alle talen voor. Een kind maakt de syllabe dus eenvoudiger, maar haalt de onset niet helemaal weg.</p>",
          "image": null,
          "alt": "",
          "num": 5
        },
        {
          "type": "card",
          "code": "KLH4D56V1",
          "title": "Open vragen – opscheppen",
          "cat": "Open vragen",
          "ref": "Zie: week 4, college 7, dia 56",
          "theory": "<p>Maximum onset principle: in consonantclusters tussen klinkers maak je de onset zo groot mogelijk (waszeep [ʋa.sep]). Dit is een modelantwoord: vraag in het werkcollege na of de docent dit ook bedoelt.</p>",
          "front": "<p>1.6 Wat is er problematisch voor het lettergreepmodel aan de realisatie [ɛp] voor de tweede lettergreep in het woord opscheppen?</p>",
          "back": "<p>Modelantwoord (zelf opgesteld, niet van de docent):</p><p>Als het kind de [sx] weglaat, krijg je [ɔp] + [ɛp] + [ə]. Volgens het lettergreepmodel (het maximum onset principle: liever een onset dan een coda) zou de [p] van op dan de onset van de tweede lettergreep moeten worden: <span class=\"ipa\">[ɔ.pɛ.pə]</span>. Een onsetloze tweede lettergreep [ɛp] past daar niet bij, want het model kijkt alleen naar klanken en niet naar de woordgrens tussen op en scheppen.</p>",
          "image": null,
          "alt": "",
          "num": 6
        },
        {
          "type": "drag",
          "code": "KLH4D54V1",
          "title": "Lettergrepen – syllabestructuur",
          "cat": "Lettergrepen",
          "ref": "Zie: week 4, college 7, dia 54",
          "theory": "<p>Modelantwoord: boom = onset [b], nucleus [oː], coda [m]. In de driedelige boom hangen onset en rijm onder de syllabe (σ), en nucleus en coda onder het rijm. Alleen de nucleus is verplicht.</p>",
          "question": "2.1 De syllabestructuur van <b>boom</b> <span class=\"ipa\">[boːm]</span>: sleep elke klank naar onset, nucleus of coda. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 385
          },
          "bg": "images/KLH4D54V1.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.22,
              "y": 42.86,
              "w": 16.69,
              "h": 12.5,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 35.22,
              "y": 42.86,
              "w": 16.69,
              "h": 12.5,
              "single": false,
              "correct": [
                2
              ],
              "label": ""
            },
            {
              "x": 68.11,
              "y": 42.86,
              "w": 16.69,
              "h": 12.5,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "1. b",
              "x": 2.22,
              "y": 6.49,
              "w": 5,
              "h": 2.6
            },
            {
              "text": "3. m",
              "x": 12.78,
              "y": 6.49,
              "w": 5,
              "h": 2.6
            },
            {
              "text": "2. oː",
              "x": 23.33,
              "y": 6.49,
              "w": 5,
              "h": 2.6
            }
          ],
          "num": 7
        },
        {
          "type": "drag",
          "code": "KLH4D54V2",
          "title": "Lettergrepen – syllabestructuur",
          "cat": "Lettergrepen",
          "ref": "Zie: week 4, college 7, dia 54",
          "theory": "<p>Modelantwoord: wij = onset [ʋ], nucleus [ɛi̯], coda [–]. In de driedelige boom hangen onset en rijm onder de syllabe (σ), en nucleus en coda onder het rijm. Alleen de nucleus is verplicht. Een tweeklank zoals [ɛi̯] is samen de nucleus.</p>",
          "question": "2.2 De syllabestructuur van <b>wij</b> <span class=\"ipa\">[ʋɛi̯]</span>: sleep elke klank naar onset, nucleus of coda. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 385
          },
          "bg": "images/KLH4D54V2.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.22,
              "y": 42.86,
              "w": 16.69,
              "h": 12.5,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            },
            {
              "x": 35.22,
              "y": 42.86,
              "w": 16.69,
              "h": 12.5,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 68.11,
              "y": 42.86,
              "w": 16.69,
              "h": 12.5,
              "single": false,
              "correct": [],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "1. ʋ",
              "x": 2.22,
              "y": 6.49,
              "w": 5,
              "h": 2.6
            },
            {
              "text": "2. ɛi̯",
              "x": 12.78,
              "y": 6.49,
              "w": 5,
              "h": 2.6
            }
          ],
          "num": 8
        },
        {
          "type": "drag",
          "code": "KLH4D54V3",
          "title": "Lettergrepen – syllabestructuur",
          "cat": "Lettergrepen",
          "ref": "Zie: week 4, college 7, dia 54",
          "theory": "<p>Modelantwoord: oog = onset [–], nucleus [oː], coda [x]. In de driedelige boom hangen onset en rijm onder de syllabe (σ), en nucleus en coda onder het rijm. Alleen de nucleus is verplicht.</p>",
          "question": "2.3 De syllabestructuur van <b>oog</b> <span class=\"ipa\">[oːx]</span>: sleep elke klank naar onset, nucleus of coda. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 385
          },
          "bg": "images/KLH4D54V3.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.22,
              "y": 42.86,
              "w": 16.69,
              "h": 12.5,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 35.22,
              "y": 42.86,
              "w": 16.69,
              "h": 12.5,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 68.11,
              "y": 42.86,
              "w": 16.69,
              "h": 12.5,
              "single": false,
              "correct": [
                0
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "2. x",
              "x": 2.22,
              "y": 6.49,
              "w": 5,
              "h": 2.6
            },
            {
              "text": "1. oː",
              "x": 12.78,
              "y": 6.49,
              "w": 5,
              "h": 2.6
            }
          ],
          "num": 9
        },
        {
          "type": "drag",
          "code": "KLH4D54V4",
          "title": "Lettergrepen – syllabestructuur",
          "cat": "Lettergrepen",
          "ref": "Zie: week 4, college 7, dia 54",
          "theory": "<p>Modelantwoord: straat = onset [str], nucleus [aː], coda [t]. In de driedelige boom hangen onset en rijm onder de syllabe (σ), en nucleus en coda onder het rijm. Alleen de nucleus is verplicht. Vergelijk de dia met [st ɛ m]: een complexe onset.</p>",
          "question": "2.4 De syllabestructuur van <b>straat</b> <span class=\"ipa\">[straːt]</span>: sleep elke klank naar onset, nucleus of coda. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 455
          },
          "bg": "images/KLH4D54V4.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.22,
              "y": 36.26,
              "w": 16.69,
              "h": 16.88,
              "single": false,
              "correct": [
                4,
                2,
                0
              ],
              "label": ""
            },
            {
              "x": 35.22,
              "y": 36.26,
              "w": 16.69,
              "h": 16.88,
              "single": false,
              "correct": [
                1
              ],
              "label": ""
            },
            {
              "x": 68.11,
              "y": 36.26,
              "w": 16.69,
              "h": 16.88,
              "single": false,
              "correct": [
                3
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "3. r",
              "x": 2.22,
              "y": 5.49,
              "w": 5,
              "h": 2.6
            },
            {
              "text": "4. aː",
              "x": 12.78,
              "y": 5.49,
              "w": 5,
              "h": 2.6
            },
            {
              "text": "2. t",
              "x": 23.33,
              "y": 5.49,
              "w": 5,
              "h": 2.6
            },
            {
              "text": "5. t",
              "x": 33.89,
              "y": 5.49,
              "w": 5,
              "h": 2.6
            },
            {
              "text": "1. s",
              "x": 44.44,
              "y": 5.49,
              "w": 5,
              "h": 2.6
            }
          ],
          "num": 10
        },
        {
          "type": "drag",
          "code": "KLH4D54V5",
          "title": "Lettergrepen – syllabestructuur",
          "cat": "Lettergrepen",
          "ref": "Zie: week 4, college 7, dia 54",
          "theory": "<p>Modelantwoord: ergst = onset [–], nucleus [ɛ], coda [rxst]. In de driedelige boom hangen onset en rijm onder de syllabe (σ), en nucleus en coda onder het rijm. Alleen de nucleus is verplicht. Vier medeklinkers in de coda. In de uitgebreide boom (college 7, dia 59–68): [r] = satellite van de nucleus, [x] = coda, [s] en [t] = appendix.</p>",
          "question": "2.5 De syllabestructuur van <b>ergst</b> <span class=\"ipa\">[ɛrxst]</span>: sleep elke klank naar onset, nucleus of coda. (De klanken zijn genummerd in de volgorde van het woord.)",
          "size": {
            "width": 900,
            "height": 515
          },
          "bg": "images/KLH4D54V5.webp",
          "hint": "Sleep de klanken naar de vakjes. Op een telefoon kun je ook eerst een klank en dan een vakje aantikken. Met het toetsenbord: Tab naar een klank en Enter, daarna met Tab naar het juiste vakje en Enter.",
          "zones": [
            {
              "x": 2.22,
              "y": 32.04,
              "w": 16.69,
              "h": 20.62,
              "single": false,
              "correct": [],
              "label": ""
            },
            {
              "x": 35.22,
              "y": 32.04,
              "w": 16.69,
              "h": 20.62,
              "single": false,
              "correct": [
                4
              ],
              "label": ""
            },
            {
              "x": 68.11,
              "y": 32.04,
              "w": 16.69,
              "h": 20.62,
              "single": false,
              "correct": [
                0,
                3,
                1,
                2
              ],
              "label": ""
            }
          ],
          "els": [
            {
              "text": "2. r",
              "x": 2.22,
              "y": 4.85,
              "w": 5,
              "h": 2.6
            },
            {
              "text": "4. s",
              "x": 12.78,
              "y": 4.85,
              "w": 5,
              "h": 2.6
            },
            {
              "text": "5. t",
              "x": 23.33,
              "y": 4.85,
              "w": 5,
              "h": 2.6
            },
            {
              "text": "3. x",
              "x": 33.89,
              "y": 4.85,
              "w": 5,
              "h": 2.6
            },
            {
              "text": "1. ɛ",
              "x": 44.44,
              "y": 4.85,
              "w": 5,
              "h": 2.6
            }
          ],
          "num": 11
        }
      ]
    }
  ]
};
