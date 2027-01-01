/* =========================================================
   CONTENT — edit these lists to add / remove work.
   Text fields have an English (en) and French (fr) version.
   ========================================================= */
var A = 'assets/';

var CLIENTS = ['Al Akhawayn University', 'Hina Sushi', 'Les Montagnes', 'AFC', 'NeoStreet', 'Zn9a Studio', 'Fast Go Delivery'];

/* ---------- Projects (each one gets its own page) ----------
   groups: sections inside the project page.
   imgs: list of [file, caption]   videos: keys of VIDEOS
*/
/* projects shown on the main page (the others stay reachable: logos, next-project links) */
var HOME = ['al-akhawayn', 'dar-albasira', 'sas', 'wasl', 'sawdaa', 'nutella', 'n3as', 'sarout', 'berbere', 'hina-sushi', 'afc', 'les-montagnes', 'fast-go'];
/* kind of work, shown as a label: client | concept | personal (leave out when not sure) */
var KIND = { 'al-akhawayn': 'client', 'hina-sushi': 'client', 'afc': 'client', 'les-montagnes': 'client', 'neostreet': 'personal', 'berbere': 'concept', 'gaming-school': 'concept', 'sawdaa': 'concept', 'dar-albasira': 'concept', 'n3as': 'concept', 'sarout': 'concept', 'nutella': 'concept', 'sas': 'concept', 'wasl': 'concept' };

/* a yellow word whose "i" has a small rising sun for a dot (N3as) */
function sunWord(a, b) {
  return '<span class="sun-w" role="img" aria-label="' + a + 'i' + b + '">' + a + 'ı<i class="sun-d"><svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="17"/><path d="M-32 0H-46M-22.6-22.6L-32.5-32.5M0-32V-46M22.6-22.6L32.5-32.5M32 0H46"/></svg></i>' + b + '</span>';
}
var PROJECTS = [
  {
    id: 'al-akhawayn', cover: 'covers/open-doors.jpg', title: 'Al Akhawayn University',
    tag: { en: 'Internship · Campaigns', fr: 'Stage · Campagnes' },
    short: { en: 'Campus campaigns in print, social media and motion.', fr: 'Campagnes du campus en print, réseaux sociaux et motion.' },
    intro: { en: 'During my internship at Al Akhawayn University (Ifrane) I designed the visual communication of the campus: Open Doors, national days, Youth Day and more. Every campaign was delivered as a poster, social posts, stories and After Effects animations.',
             fr: 'Pendant mon stage à l’Université Al Akhawayn (Ifrane), j’ai conçu la communication visuelle du campus : Open Doors, fêtes nationales, Youth Day et plus encore. Chaque campagne a été déclinée en affiche, posts, stories et animations After Effects.' },
    meta: { client: 'Al Akhawayn University', role: { en: 'Graphic designer & motion (intern)', fr: 'Graphiste & motion (stagiaire)' }, year: '2026', deliv: { en: 'Posters, social, stories, motion', fr: 'Affiches, social, stories, motion' } },
    featured: true,
    theme: 'nut aui',
    boards: [
    {"k": "aCover", "img": "work/auip-cover.jpg", "small": "work/auip-cover-m.jpg", "t": "Al Akhawayn University", "logo": "work/auip-ouafi.png", "c": [{"en": "Five campaigns, one roof", "fr": "Cinq campagnes, un toit"}, {"en": "Internship, 2026", "fr": "Stage, 2026"}]},
    {"k": "aIdea", "img": "work/auip-idea.jpg", "h": {"en": "The roof of<br>the campus became<br>the thread.", "fr": "Le toit du campus<br>est devenu<br>le fil."}, "facts": [[{"en": "Client", "fr": "Client"}, {"en": "Al Akhawayn University in Ifrane. Five campaigns made with the communication team during my internship.", "fr": "L’Université Al Akhawayn à Ifrane. Cinq campagnes réalisées avec l’équipe communication pendant mon stage."}], [{"en": "Idea", "fr": "L’idée"}, {"en": "The campus has steep, pointed roofs. They come back as thin lines from poster to poster.", "fr": "Le campus a des toits hauts et pointus. Ils reviennent en lignes fines d’une affiche à l’autre."}], [{"en": "Role", "fr": "Mon rôle"}, {"en": "From brief to final files: posters, Arabic and English layouts, stories, screens and After Effects.", "fr": "Du brief aux fichiers finaux : affiches, mises en page arabe et anglais, stories, écrans et After Effects."}]]},
    {"k": "nOne", "n": "1", "img": "work/aui-open-doors-portrait.jpg", "t": "Open Doors", "h": {"en": "Open Doors.", "fr": "Portes ouvertes."}, "p": {"en": "Two hands open the poster, and the campus is behind it.", "fr": "Deux mains ouvrent l’affiche, et le campus est derrière."}, "el": [["work/auip-keyhole.jpg", {"en": "A keyhole in the O", "fr": "Une serrure dans le O"}], ["work/auip-door.jpg", {"en": "A door in the D", "fr": "Une porte dans le D"}]]},
    {"k": "full", "img": "work/auip-screen.jpg", "t": "Open Doors · Screen 16:9"},
    {"k": "aRows", "cls": "lt", "h": {"en": "One idea,<br>every screen.", "fr": "Une idée,<br>tous les écrans."}, "p": {"en": "The doors move with the format. The campus stays in the middle.", "fr": "Les portes bougent avec le format. Le campus reste au milieu."}, "rows": [[["work/aui-open-doors-portrait.jpg", "Open Doors · 4:5", 0.7994], ["work/aui-open-doors-story.jpg", "Open Doors · Story 9:16", 0.5625], ["work/aui-open-doors-square.jpg", "Open Doors · 1:1", 1.0], ["work/aui-open-doors-landscape.jpg", "Open Doors · 16:9", 1.7778]]]},
    {"k": "nOne", "n": "2", "r": 1, "img": "work/aui-4th-july-portrait.jpg", "t": "Open Doors · 4th July", "h": {"en": "Same day,<br>second look.", "fr": "Même jour,<br>deuxième regard."}, "p": {"en": "A lighter version for the same event. The roof lines become mountains behind the real roofs.", "fr": "Une version plus claire du même événement. Les lignes du toit deviennent des montagnes derrière les vrais toits."}, "el": [["work/auip-lines.jpg", {"en": "Roof lines, repeated", "fr": "Les lignes du toit, répétées"}], ["work/auip-roofs.jpg", {"en": "The roofs they come from", "fr": "Les toits d’où elles viennent"}]]},
    {"k": "aAround", "h": {"en": "Getting there, staying for the match.", "fr": "Venir au campus, rester pour le match."}, "p": {"en": "Two stories for the same day: the free shuttle from the stations, and Morocco against Canada on campus.", "fr": "Deux stories pour le même jour : la navette gratuite depuis les gares, et Maroc-Canada sur le campus."}, "imgs": [["work/aui-shuttle.jpg", "Open Doors · Free shuttle"], ["work/aui-morocco-canada.jpg", "Open Doors · Morocco vs Canada"]]},
    {"k": "aRows", "cls": "dk c3", "h": {"en": "Throne Day.", "fr": "Fête du Trône."}, "p": {"en": "Three answers to one brief: green and gold, white and yellow, and full colour.", "fr": "Trois réponses au même brief : vert et or, blanc et jaune, et en couleurs."}, "rows": [[["work/aui-14.jpg", "Throne Day", 0.8], ["work/aui-15.jpg", "Throne Day", 0.8], ["work/aui-16.jpg", "Throne Day", 0.8]]]},
    {"k": "nOne", "n": "3", "img": "work/aui-revolution-portrait.jpg", "t": "Revolution of the King and the People", "h": {"en": "The Revolution of the King and the People.", "fr": "La Révolution du Roi et du Peuple."}, "p": {"en": "Aged paper and archive portraits for the 73rd anniversary, then a second version built around a carved green frame.", "fr": "Papier vieilli et portraits d’archives pour le 73e anniversaire, puis une deuxième version autour d’un cadre vert sculpté."}, "el": [["work/aui-revolution-frame.jpg", {"en": "Second version", "fr": "Deuxième version"}]]},
    {"k": "aRows", "cls": "gr", "h": {"en": "Youth Day.", "fr": "Fête de la Jeunesse."}, "p": {"en": "One collage, one stage. The title is set in English and in Arabic on both.", "fr": "Un collage, une scène. Le titre est en anglais et en arabe sur les deux."}, "rows": [[["work/aui-youth-day.jpg", "Youth Day", 1.0], ["work/aui-youth-day-2.jpg", "Youth Day", 1.0]]]},
    {"k": "aRows", "cls": "lt", "h": {"en": "1447 steps back,<br>1448 arrives.", "fr": "1447 s’efface,<br>1448 arrive."}, "p": {"en": "The minaret stands between the numbers. One version for each language.", "fr": "Le minaret se tient entre les chiffres. Une version par langue."}, "rows": [[["work/aui-12.jpg", "Islamic New Year 1448", 0.8], ["work/aui-13.jpg", "Islamic New Year 1448", 0.8]]]},
    {"k": "nGrid", "cls": "g2", "h": {"en": "Two languages,<br>one voice.", "fr": "Deux langues,<br>une voix."}, "p": {"en": "Each title is set for its own poster, in English, in Arabic or in both.", "fr": "Chaque titre est composé pour son affiche, en anglais, en arabe ou dans les deux."}, "imgs": ["work/auip-title-1.jpg", "work/auip-title-2.jpg", "work/auip-title-3.jpg", "work/auip-title-4.jpg", "work/auip-title-5.jpg", "work/auip-title-6.jpg"]},
    {"k": "motion", "v": "aui-open-doors-portrait", "dur": {"en": "30 s, After Effects", "fr": "30 s, After Effects"}, "h": {"en": "The doors open.", "fr": "Les portes s’ouvrent."}, "p": {"en": "The poster in motion: the hands pull, the campus appears, then the title.", "fr": "L’affiche en mouvement : les mains tirent, le campus apparaît, puis le titre."}},
    {"k": "aVids", "cls": "dk", "vids": [["aui-open-doors-landscape", 1.7777777777777777], ["aui-open-doors-story", 0.5625], ["aui-morocco-canada", 0.5625], ["aui-throne-day", 0.8], ["aui-throne-day-2", 0.8]]},
    {"k": "aRows", "cls": "lt wall", "h": {"en": "All of it,<br>on one wall.", "fr": "Tout,<br>sur un seul mur."}, "p": {"en": "Fourteen posters and stories. The university kept one face all along.", "fr": "Quatorze affiches et stories. L’université a gardé le même visage du début à la fin."}, "rows": [[["work/aui-open-doors-portrait.jpg", "Open Doors", 0.7994], ["work/aui-4th-july-portrait.jpg", "Open Doors · 4th July", 0.8], ["work/aui-revolution-portrait.jpg", "Revolution of the King and the People", 0.8], ["work/aui-14.jpg", "Throne Day", 0.8], ["work/aui-15.jpg", "Throne Day", 0.8]], [["work/aui-16.jpg", "Throne Day", 0.8], ["work/aui-12.jpg", "Islamic New Year 1448", 0.8], ["work/aui-13.jpg", "Islamic New Year 1448", 0.8], ["work/aui-youth-day.jpg", "Youth Day", 1.0]], [["work/aui-youth-day-2.jpg", "Youth Day", 1.0], ["work/aui-revolution-frame.jpg", "Revolution of the King and the People", 1.0], ["work/aui-shuttle.jpg", "Open Doors · Free shuttle", 0.5625], ["work/aui-morocco-canada.jpg", "Open Doors · Morocco vs Canada", 0.5625], ["work/aui-morocco-france.jpg", "Morocco vs France", 0.5625]]]},
    {"k": "nEnd", "logo": "work/auip-ouafi.png", "c": [{"en": "Al Akhawayn University, internship work, 2026", "fr": "Université Al Akhawayn, travail de stage, 2026"}, {"en": "", "fr": ""}]}],
    story: [
      { t: { en: 'The context', fr: 'Le contexte' },
        p: { en: 'Al Akhawayn is one of Morocco’s leading universities, with a strong and recognizable visual identity. Every visual had to respect that identity while still feeling fresh enough to stand out on campus walls and on social media.',
             fr: 'Al Akhawayn est l’une des universités de référence au Maroc, avec une identité visuelle forte et reconnaissable. Chaque visuel devait respecter cette identité tout en restant assez frais pour se démarquer sur les murs du campus et sur les réseaux sociaux.' } },
      { t: { en: 'My role', fr: 'Mon rôle' },
        p: { en: 'Working with the university’s communication team, I took each event from brief to final files: concept, poster, bilingual Arabic / English layouts, adaptations for posts, stories and screens, and short After Effects animations.',
             fr: 'En collaboration avec l’équipe communication de l’université, j’ai mené chaque événement du brief aux fichiers finaux : concept, affiche, mises en page bilingues arabe / anglais, déclinaisons en posts, stories et écrans, et courtes animations After Effects.' } },
      { t: { en: 'What I learned', fr: 'Ce que j’ai appris' },
        p: { en: 'Delivering fast on real event deadlines, keeping a whole series consistent across many formats, and designing for an institution with high standards — skills I now bring to every project.',
             fr: 'Livrer vite face à de vraies échéances d’événements, garder toute une série cohérente sur de nombreux formats, et concevoir pour une institution exigeante — des compétences que j’applique aujourd’hui à chaque projet.' } }
    ],
    groups: [
      { t: { en: 'Key posters', fr: 'Affiches principales' }, cols: 4, imgs: [
        ['work/aui-open-doors-portrait.jpg', 'Open Doors'], ['work/aui-4th-july-portrait.jpg', 'Open Doors · 4th July'], ['work/aui-shuttle.jpg', 'Open Doors · Free shuttle'], ['work/aui-morocco-canada.jpg', 'Open Doors · Morocco vs Canada'],
        ['work/aui-revolution-portrait.jpg', 'Revolution of the King and the People'], ['work/aui-revolution-frame.jpg', 'Revolution · 73rd anniversary'], ['work/aui-youth-day.jpg', 'Happy Youth Day'], ['work/aui-youth-day-2.jpg', 'Youth Day'],
        ['work/aui-14.jpg', 'Throne Day · Parade'], ['work/aui-15.jpg', 'Throne Day · Arabic & English'], ['work/aui-16.jpg', 'Throne Day · Gold'],
        ['work/aui-12.jpg', 'Happy Islamic New Year 1448'], ['work/aui-13.jpg', 'Islamic New Year · Arabic'], ['work/aui-morocco-france.jpg', 'Morocco vs France']
      ] },
      { t: { en: 'One design, every format', fr: 'Un design, tous les formats' }, note: { en: 'Each campaign adapted for stories, posts, screens and print.', fr: 'Chaque campagne adaptée aux stories, posts, écrans et à l’impression.' }, cols: 4, imgs: [
        ['work/aui-open-doors-story.jpg', 'Open Doors · Story 9:16'], ['work/aui-4th-july-story.jpg', '4th July · Story 9:16'], ['work/aui-revolution-story.jpg', 'Revolution · Story 9:16'], ['work/aui-open-doors-square.jpg', 'Open Doors · Post 1:1'],
        ['work/aui-4th-july-square.jpg', '4th July · Post 1:1'], ['work/aui-open-doors-landscape.jpg', 'Open Doors · Screen 16:9'], ['work/aui-revolution-landscape.jpg', 'Revolution · Landscape']
      ] },
      { t: { en: 'Motion', fr: 'Motion' }, videos: [['aui-open-doors-landscape', 'f'], ['aui-open-doors-story', 't'], ['aui-morocco-canada', 't'], ['aui-open-doors-portrait', 't'], ['aui-throne-day', 'w'], ['aui-throne-day-2', 'w']] }
    ]
  },
  {
    id: 'dar-albasira', cover: 'covers/dar-albasira.jpg', title: 'Dar Al Basira',
    tag: { en: 'Poster campaign · Art direction', fr: 'Campagne d’affiches · Direction artistique' },
    short: { en: 'Four posters for an eye clinic, in Darija.', fr: 'Quatre affiches pour une clinique des yeux, en darija.' },
    intro: { en: 'Dar Al Basira (دار البصيرة) is a poster campaign for a fictional eye clinic. Each poster gives the message to one object: glasses that sharpen a blurred headline, a thread that becomes part of the word, a pair of glasses standing up as an hourglass, and a sun that turns calm behind the lenses.',
             fr: 'Dar Al Basira (دار البصيرة) est une campagne d’affiches pour une clinique des yeux fictive. Chaque affiche confie le message à un objet : des lunettes qui rendent net un titre flou, un fil qui devient une partie du mot, une paire de lunettes debout comme un sablier, et un soleil qui s’adoucit derrière les verres.' },
    meta: { client: { en: 'Concept, not commissioned', fr: 'Concept, non commandé' }, role: { en: 'Art direction and design', fr: 'Direction artistique et design' }, year: '2026', deliv: { en: 'Four posters, bus shelter format, motion', fr: 'Quatre affiches, format abribus, motion' } },
    count: { en: '4 posters · 2 mockups', fr: '4 affiches · 2 mockups' },
    /* page laid out as one continuous presentation (see boardsHTML) */
    boards: [
      { k: 'cover', img: 'work/dar-albasira-cover-wide.jpg', small: 'covers/dar-albasira.jpg', t: 'Dar Al Basira' },
      { k: 'full', img: 'work/dar-albasira-wall.jpg', t: 'Street wall' },
      { k: 'idea', h: { en: 'Say it with the object.<br>Then with the words.', fr: 'Le dire avec l’objet.<br>Puis avec les mots.' }, facts: [
        [{ en: 'The brief', fr: 'Le brief' }, { en: 'A concept project for a fictional eye clinic: get people who keep postponing their eye test to book it.', fr: 'Un projet concept pour une clinique des yeux fictive : convaincre ceux qui repoussent toujours leur examen de prendre rendez-vous.' }],
        [{ en: 'The idea', fr: 'L’idée' }, { en: 'One everyday object per poster. Glasses, a needle, an hourglass, the sun. Each one shows the message.', fr: 'Un objet du quotidien par affiche. Des lunettes, une aiguille, un sablier, le soleil. Chacun montre le message.' }],
        [{ en: 'The voice', fr: 'Le ton' }, { en: 'Darija, the way people actually speak. Short enough to read while walking past.', fr: 'La darija, comme les gens la parlent. Assez courte pour être lue en passant.' }]] },
      { k: 'poster', img: 'work/dar-albasira-mdebbeba.jpg', n: '1 / 4', tag: { en: 'Eye test', fr: 'Examen de la vue' }, h: { en: 'World looking blurry?', fr: 'Le monde est flou ?' }, p: { en: 'The headline is out of focus. Look through the glasses and the answer turns sharp: “now it’s clear”.', fr: 'Le titre est flou. À travers les lunettes, la réponse devient nette : « maintenant, c’est clair ».' } },
      { k: 'motion', v: 'dar-albasira-motion', h: { en: 'The video starts out of focus.', fr: 'La vidéo commence floue.' }, p: { en: 'The camera cannot focus. Only the glasses make the headline sharp, and the sound clears with it.', fr: 'La caméra n’arrive pas à faire le point. Seules les lunettes rendent le titre net, et le son s’éclaircit avec lui.' } },
      { k: 'poster', dark: true, img: 'work/dar-albasira-khit.jpg', n: '2 / 4', tag: { en: 'Reading glasses', fr: 'Lunettes de lecture' }, h: { en: 'In on the first try.', fr: 'Du premier coup.' }, p: { en: 'Threading a needle is where many people first notice their close-up vision slipping. The thread also stretches the word.', fr: 'C’est en enfilant une aiguille que beaucoup remarquent que leur vue de près baisse. Le fil étire aussi le mot.' } },
      { k: 'poster', img: 'work/dar-albasira-10-minutes.jpg', n: '3 / 4', tag: { en: 'Eye test', fr: 'Examen de la vue' }, h: { en: '10 minutes.', fr: '10 minutes.' }, p: { en: 'A pair of glasses standing up becomes an hourglass. That is all the time an eye test takes.', fr: 'Une paire de lunettes debout devient un sablier. C’est tout le temps que prend l’examen.' } },
      { k: 'poster', dark: true, img: 'work/dar-albasira-chems.jpg', n: '4 / 4', tag: { en: 'Sunglasses', fr: 'Lunettes de soleil' }, h: { en: 'The sun, on your terms.', fr: 'Le soleil, à vos conditions.' }, p: { en: 'Bright outside the frame, calm behind the lenses. The product benefit is visible without a word.', fr: 'Éblouissant hors du cadre, doux derrière les verres. Le bénéfice se voit sans un mot.' } },
      { k: 'full', img: 'work/dar-albasira-details.jpg', t: 'Details' },
      { k: 'system', colors: [['#7A1E02', { en: 'Ember', fr: 'Braise' }, 1], ['#E2590F', { en: 'Clinic orange', fr: 'Orange clinique' }, 1], ['#FFB43C', { en: 'Sun', fr: 'Soleil' }], ['#FFF1DC', { en: 'Cream', fr: 'Crème' }]],
        type: [['work/dar-albasira-type-1.png', { en: 'Headline: Qahwa Arabic Black', fr: 'Titre : Qahwa Arabic Black' }, 'دخل'], ['work/dar-albasira-type-2.png', { en: 'Second line: Alexandria Light', fr: 'Deuxième ligne : Alexandria Light' }, 'من المرة اللولة']],
        logo: ['work/dar-albasira-logo.png', { en: 'Logo and details:<br>PP Neue Montreal Arabic', fr: 'Logo et détails :<br>PP Neue Montreal Arabic' }, 'دار البصيرة'] },
      { k: 'full', img: 'work/dar-albasira-bus.jpg', t: 'Bus shelter' }
    ],
    groups: [
      { t: { en: 'The four posters', fr: 'Les quatre affiches' }, cols: 2, imgs: [['work/dar-albasira-mdebbeba.jpg', 'World looking blurry? Now it’s clear'], ['work/dar-albasira-khit.jpg', 'In on the first try'], ['work/dar-albasira-10-minutes.jpg', '10 minutes for an eye test'], ['work/dar-albasira-chems.jpg', 'The sun, on your terms']] },
      { t: { en: 'In the street', fr: 'Dans la rue' }, cols: 1, noCount: true, imgs: [['work/dar-albasira-wall.jpg', 'Street wall'], ['work/dar-albasira-bus.jpg', 'Bus shelter']] },
      { t: { en: 'Details and system', fr: 'Détails et système' }, cols: 1, noCount: true, imgs: [['work/dar-albasira-details.jpg', 'Details'], ['work/dar-albasira-system.jpg', 'Colours, type and logo']] }
    ]
  },
  {"id": "sas", "cover": "covers/sas-v2.jpg", "title": "SAS", "tag": {"en": "Poster series", "fr": "Série d’affiches"}, "short": {"en": "Five posters for a construction company, from the foundation to the key.", "fr": "Cinq affiches pour une entreprise de construction, de la fondation à la clé."}, "intro": {"en": "A personal project for an invented construction company: five posters and a film, from the foundation to the key.", "fr": "Un projet personnel pour une entreprise de construction inventée : cinq affiches et un film, de la fondation à la clé."}, "meta": {"client": {"en": "Personal project, invented brand", "fr": "Projet personnel, marque inventée"}, "role": {"en": "Art direction, copy and design", "fr": "Direction artistique, rédaction et design"}, "year": "2026", "deliv": {"en": "Five posters, motion", "fr": "Cinq affiches, motion"}}, "count": {"en": "5 posters + video", "fr": "5 affiches + vidéo"}, "theme": "nut sas",
    "boards": [
    {"k": "sCover", "img": "work/sas-cover.jpg", "logo": "work/sas-ouafi.png", "c": [{"en": "Five posters and a film", "fr": "Cinq affiches et un film"}, {"en": "Art direction and design", "fr": "Direction artistique et design"}, {"en": "Personal project, invented brand", "fr": "Projet personnel, marque inventée"}]},
    {"k": "idea", "h": {"en": "From the foundation<br>to the key.", "fr": "De la fondation<br>à la clé."}, "facts": [[{"en": "Brief", "fr": "Le brief"}, {"en": "A personal project for an invented construction company, from the first stone to the day of the key.", "fr": "Un projet personnel pour une entreprise de construction inventée, de la première pierre au jour des clés."}], [{"en": "Idea", "fr": "L’idée"}, {"en": "Five stages of a house, five orange objects. Each object carries its own title.", "fr": "Cinq étapes d’une maison, cinq objets orange. Chaque objet porte son titre."}], [{"en": "Look", "fr": "Le style"}, {"en": "One orange, an open sky, concrete, and one small person who gives the scale.", "fr": "Un orange, un ciel ouvert, du béton, et une petite personne qui donne l’échelle."}]]},
    {"k": "full", "img": "work/sas-wall.jpg", "t": "SAS"},
    {"k": "nOne", "r": 0, "n": 1, "img": "work/sas-1.jpg", "t": "الساس هو كلشي", "h": {"en": "The foundation<br>is everything.", "fr": "La fondation,<br>c’est tout."}, "p": {"en": "Sas means foundation in Darija. The stroke that joins the letters carries the house.", "fr": "Sas veut dire fondation en darija. Le trait qui relie les lettres porte la maison."}, "el": [["work/sas-1-a.jpg", {"en": "He checks it first", "fr": "Il vérifie d’abord"}], ["work/sas-1-b.jpg", {"en": "The lights are already on", "fr": "Les lumières sont déjà allumées"}]]},
    {"k": "full", "img": "work/sas-1-full.jpg", "t": "الساس هو كلشي"},
    {"k": "nOne", "r": 1, "n": 2, "img": "work/sas-2.jpg", "t": "قيس مرتين، بني مرة", "h": {"en": "Measure twice,<br>build once.", "fr": "Mesurer deux fois,<br>bâtir une fois."}, "p": {"en": "A mistake is easy on paper and expensive in a wall. So the ruler became the wall.", "fr": "Une erreur est facile sur le papier et chère dans un mur. Alors la règle est devenue le mur."}, "el": [["work/sas-2-a.jpg", {"en": "One man holds the frame", "fr": "Un homme tient le cadre"}], ["work/sas-2-b.jpg", {"en": "The title is part of the scale", "fr": "Le titre fait partie de la règle"}]]},
    {"k": "full", "img": "work/sas-2-full.jpg", "t": "قيس مرتين، بني مرة"},
    {"k": "nOne", "r": 0, "n": 3, "img": "work/sas-3.jpg", "t": "كل حاجة فبلاصتها", "h": {"en": "Everything<br>in its place.", "fr": "Chaque chose<br>à sa place."}, "p": {"en": "The beam comes down with the promise written on it. One rope is enough to guide it.", "fr": "La poutre descend avec la promesse écrite dessus. Une corde suffit pour la guider."}, "el": [["work/sas-3-a.jpg", {"en": "Hung on two cables", "fr": "Suspendue à deux câbles"}], ["work/sas-3-b.jpg", {"en": "A steady hand on the ground", "fr": "Une main sûre au sol"}]]},
    {"k": "full", "img": "work/sas-3-full.jpg", "t": "كل حاجة فبلاصتها"},
    {"k": "nOne", "r": 1, "n": 4, "img": "work/sas-4.jpg", "t": "درجة بدرجة", "h": {"en": "Step by step.", "fr": "Étape par étape."}, "p": {"en": "You see every stage with your own eyes before the next one starts. The house waits at the top.", "fr": "Vous voyez chaque étape de vos yeux avant la suivante. La maison attend en haut."}, "el": [["work/sas-4-a.jpg", {"en": "The house, last step", "fr": "La maison, dernière marche"}], ["work/sas-4-b.jpg", {"en": "No stage is skipped", "fr": "Aucune étape n’est sautée"}]]},
    {"k": "full", "img": "work/sas-4-full.jpg", "t": "درجة بدرجة"},
    {"k": "nOne", "r": 0, "n": 5, "img": "work/sas-5.jpg", "t": "ها دارك", "h": {"en": "Here is<br>your home.", "fr": "Voici<br>votre maison."}, "p": {"en": "The day we agreed on is the day you get the key. The keyhole is already in the word.", "fr": "Le jour convenu est le jour des clés. La serrure est déjà dans le mot."}, "el": [["work/sas-5-a.jpg", {"en": "The first letter is the lock", "fr": "La première lettre est la serrure"}], ["work/sas-5-b.jpg", {"en": "Somebody left the lights on", "fr": "Quelqu’un a laissé la lumière"}]]},
    {"k": "full", "img": "work/sas-5-full.jpg", "t": "ها دارك"},
    {"k": "nGrid", "cls": "g2 first", "h": {"en": "Every title<br>has a job.", "fr": "Chaque titre<br>a un rôle."}, "p": {"en": "It is a foundation, a scale, a beam, a step and a lock. The words and the object are built as one thing.", "fr": "Une fondation, une règle, une poutre, une marche et une serrure. Les mots et l’objet ne font qu’un."}, "imgs": ["work/sas-title-1.jpg", "work/sas-title-2.jpg", "work/sas-title-3.jpg", "work/sas-title-4.jpg", "work/sas-title-5.jpg"]},
    {"k": "nSteps", "h": {"en": "An empty beam,<br>then the promise.", "fr": "Une poutre vide,<br>puis la promesse."}, "p": {"en": "The scene is prepared with a clean face for the words. The letters are then raised on it, in the same light and perspective.", "fr": "La scène est préparée avec une face libre pour les mots. Les lettres y sont ensuite posées en relief, dans la même lumière et la même perspective."}, "imgs": ["work/sas-3-empty.jpg", "work/sas-3.jpg"]},
    {"k": "motion", "v": "sas-motion", "dur": {"en": "12 s, with sound", "fr": "12 s, avec le son"}, "h": {"en": "Without the foundation, the house leans.", "fr": "Sans fondation, la maison penche."}, "p": {"en": "The orange stroke comes in, the house lands straight, and everything gathers into the signature.", "fr": "Le trait orange arrive, la maison se pose droite, et tout se rassemble dans la signature."}},
    {"k": "sDay", "h": {"en": "One day,<br>five posters.", "fr": "Un jour,<br>cinq affiches."}, "p": {"en": "The light starts at dawn with the foundation and ends at sunset, when the family gets home.", "fr": "La lumière commence à l’aube avec la fondation et finit au coucher du soleil, quand la famille rentre."}, "items": [["work/sas-1.jpg", {"en": "Foundation", "fr": "Fondation"}], ["work/sas-2.jpg", {"en": "Measure", "fr": "Mesure"}], ["work/sas-3.jpg", {"en": "Build", "fr": "Construction"}], ["work/sas-4.jpg", {"en": "Stages", "fr": "Étapes"}], ["work/sas-5.jpg", {"en": "Key", "fr": "Clé"}]]},
    {"k": "full", "img": "work/sas-panel.jpg", "t": "ها دارك"},
    {"k": "nEnd", "logo": "work/sas-ouafi-w.png", "c": [{"en": "SAS, five posters and a film", "fr": "SAS, cinq affiches et un film"}, {"en": "Personal project, invented brand. Scenes made with AI, composed in Photoshop.", "fr": "Projet personnel, marque inventée. Scènes créées avec l’IA, composées dans Photoshop."}]}],
    "groups": [{"t": {"en": "The five posters", "fr": "Les cinq affiches"}, "cols": 5, "imgs": [["work/sas-1.jpg", "الساس هو كلشي"], ["work/sas-2.jpg", "قيس مرتين، بني مرة"], ["work/sas-3.jpg", "كل حاجة فبلاصتها"], ["work/sas-4.jpg", "درجة بدرجة"], ["work/sas-5.jpg", "ها دارك"]]}]},
  {"id": "wasl", "cover": "covers/wasl-v2.jpg", "title": "Wasl", "tag": {"en": "Posters and motion", "fr": "Affiches et motion"}, "short": {"en": "Four posters and four films for a delivery company, told through Moroccan gestures.", "fr": "Quatre affiches et quatre films pour une entreprise de livraison, racontés par des gestes marocains."}, "intro": {"en": "A personal project for an invented delivery company: four posters and four short films.", "fr": "Un projet personnel pour une entreprise de livraison inventée : quatre affiches et quatre films courts."}, "meta": {"client": {"en": "Personal project, invented brand", "fr": "Projet personnel, marque inventée"}, "role": {"en": "Art direction, copy, design and motion", "fr": "Direction artistique, rédaction, design et motion"}, "year": "2027", "deliv": {"en": "Four posters, four films", "fr": "Quatre affiches, quatre films"}}, "count": {"en": "4 posters + 4 videos", "fr": "4 affiches + 4 vidéos"}, "theme": "nut wasl",
    "boards": [
    {"k": "sCover", "img": "work/wasl-cover.jpg", "t": "WASL", "logo": "work/sas-ouafi-w.png", "c": [{"en": "Four posters and four films", "fr": "Quatre affiches et quatre films"}, {"en": "Art direction, design and motion", "fr": "Direction artistique, design et motion"}, {"en": "Personal project, invented brand", "fr": "Projet personnel, marque inventée"}]},
    {"k": "idea", "h": {"en": "One word, stretched<br>from door to door.", "fr": "Un mot, étiré<br>de porte en porte."}, "facts": [[{"en": "Brief", "fr": "Le brief"}, {"en": "A personal project for an invented delivery company, Wasl. In Darija the word is what you say when something has arrived.", "fr": "Un projet personnel pour une entreprise de livraison inventée, Wasl. En darija, c’est le mot que l’on dit quand quelque chose est arrivé."}], [{"en": "Idea", "fr": "L’idée"}, {"en": "Delivery is told through four gestures Moroccans know: carry, lower, hand over, welcome.", "fr": "La livraison se raconte en quatre gestes que les Marocains connaissent : porter, descendre, tendre, accueillir."}], [{"en": "Look", "fr": "Le style"}, {"en": "One orange for everything, one yellow word per poster, and people who do half of the delivery themselves.", "fr": "Un seul orange, un mot jaune par affiche, et des gens qui font eux-mêmes la moitié de la livraison."}]]},
    {"k": "full", "img": "work/wasl-wall.jpg", "t": "WASL"},
    {"k": "nOne", "r": 0, "n": 1, "img": "work/wasl-1.jpg", "t": "بحال ولدنا", "h": {"en": "Like our<br>own child.", "fr": "Comme notre<br>propre enfant."}, "p": {"en": "A Moroccan mother carries her child on her back, tied in a striped cloth. The courier carries the parcel the same way, and the shadow on the wall is hers.", "fr": "Une mère marocaine porte son enfant sur le dos, noué dans un tissu rayé. Le livreur porte le colis de la même façon, et l’ombre sur le mur est la sienne."}, "el": [["work/wasl-1-a.jpg", {"en": "Tied the way she ties it", "fr": "Noué comme elle le noue"}], ["work/wasl-1-b.jpg", {"en": "Her shadow crosses the word", "fr": "Son ombre traverse le mot"}]]},
    {"k": "full", "img": "work/wasl-1-full.jpg", "t": "بحال ولدنا"},
    {"k": "nOne", "r": 1, "n": 2, "img": "work/wasl-2.jpg", "t": "دلي القفة", "h": {"en": "Lower<br>the basket.", "fr": "Descends<br>le panier."}, "p": {"en": "From the balcony, a basket on a rope saves a trip down the stairs. The courier puts the parcel in it, and nobody has to leave home.", "fr": "Depuis le balcon, un panier au bout d’une corde évite de descendre. Le livreur y pose le colis, et personne n’a besoin de sortir."}, "el": [["work/wasl-2-a.jpg", {"en": "Straight into the basket", "fr": "Directement dans le panier"}], ["work/wasl-2-b.jpg", {"en": "She stays upstairs", "fr": "Elle reste chez elle"}]]},
    {"k": "full", "img": "work/wasl-2-full.jpg", "t": "دلي القفة"},
    {"k": "nOne", "r": 0, "n": 3, "img": "work/wasl-3.jpg", "t": "قربنا البعيد", "h": {"en": "We brought<br>far closer.", "fr": "Nous avons<br>rapproché le loin."}, "p": {"en": "A blue town from the north and a clay village from the south, on two cliffs of the same road. The distance is now one arm long.", "fr": "Une ville bleue du nord et un village de terre du sud, sur deux falaises de la même route. La distance ne fait plus qu’un bras."}, "el": [["work/wasl-3-a.jpg", {"en": "From hand to hand", "fr": "De main en main"}], ["work/wasl-3-b.jpg", {"en": "One road holds both sides", "fr": "Une seule route relie les deux côtés"}]]},
    {"k": "full", "img": "work/wasl-3-full.jpg", "t": "قربنا البعيد"},
    {"k": "nOne", "r": 1, "n": 4, "img": "work/wasl-4.jpg", "t": "وصل الضيف", "h": {"en": "The guest<br>is here.", "fr": "L’invité<br>est arrivé."}, "p": {"en": "The parcel gets what every guest gets in a Moroccan home: the best cushion, a full glass and the whole family around it.", "fr": "Le colis reçoit ce que reçoit tout invité dans une maison marocaine : le meilleur coussin, un verre plein et toute la famille autour."}, "el": [["work/wasl-4-a.jpg", {"en": "Poured in front of the word", "fr": "Versé devant le mot"}], ["work/wasl-4-b.jpg", {"en": "Served first", "fr": "Servi en premier"}]]},
    {"k": "full", "img": "work/wasl-4-full.jpg", "t": "وصل الضيف"},
    {"k": "wFilms", "h": {"en": "In the films,<br>the word does the work.", "fr": "Dans les films,<br>c’est le mot qui travaille."}, "p": {"en": "Four short films, one per poster, made from the same pictures. Press play, with sound.", "fr": "Quatre films courts, un par affiche, faits avec les mêmes images. Lancez-les, avec le son."}, "vids": [["wasl-motion-1", {"en": "The word grows up with the shadow.", "fr": "Le mot grandit avec l’ombre."}], ["wasl-motion-2", {"en": "It comes down on the rope.", "fr": "Il descend au bout de la corde."}], ["wasl-motion-3", {"en": "It is as long as the distance.", "fr": "Il est aussi long que la distance."}], ["wasl-motion-4", {"en": "It fills with the glass.", "fr": "Il se remplit avec le verre."}]]},
    {"k": "nEnd", "logo": "work/sas-ouafi-w.png", "c": [{"en": "Wasl, four posters and four films", "fr": "Wasl, quatre affiches et quatre films"}, {"en": "Personal project, invented brand. Scenes made with AI, composed in Photoshop.", "fr": "Projet personnel, marque inventée. Scènes créées avec l’IA, composées dans Photoshop."}]}],
    "groups": [{"t": {"en": "The four posters", "fr": "Les quatre affiches"}, "cols": 4, "imgs": [["work/wasl-1.jpg", "بحال ولدنا"], ["work/wasl-2.jpg", "دلي القفة"], ["work/wasl-3.jpg", "قربنا البعيد"], ["work/wasl-4.jpg", "وصل الضيف"]]}]},
  {
    id: 'sawdaa', cover: 'covers/sawdaa.jpg', title: 'Sawdaa',
    tag: { en: 'Branding · Packaging', fr: 'Branding · Packaging' },
    short: { en: 'Specialty coffee, served black.', fr: 'Café de spécialité, servi noir.' },
    intro: { en: 'Sawdaa (سوداء) means “black”: an identity for a specialty coffee house that serves its coffee without sugar. The wordmark keeps its harakat, and the sukun and the fatha become the brand pattern, while a giant waw carries the posters. Bordeaux, cream, coffee black and sand. The guidelines cover the logo, clear space, versions, colours, type, the pattern and its colourways, then a three-roast packaging range and applications.',
             fr: 'Sawdaa (سوداء) veut dire « noire » : une identité pour un café de spécialité qui sert son café sans sucre. Le logo garde ses harakat ; le soukoun et la fatha deviennent le motif de la marque, et un waw géant porte les affiches. Bordeaux, crème, noir café et sable. La charte couvre le logo, la zone de protection, les versions, les couleurs, la typographie, le motif et ses déclinaisons, puis une gamme de trois torréfactions et les applications.' },
    meta: { client: { en: 'Concept, not commissioned', fr: 'Concept, non commandé' }, role: { en: 'Brand designer', fr: 'Designer de marque' }, year: '2026', deliv: { en: 'Guidelines, pattern, packaging, applications', fr: 'Charte, motif, packaging, applications' } },
    count: { en: '13-page guidelines · 9 mockups', fr: 'Charte 13 pages · 9 mockups' },
    groups: [
      { t: { en: 'Brand guidelines', fr: 'Charte graphique' }, cols: 3, pages: true, noCount: true, imgs: [['guides/sawdaa/p01.jpg', 'Cover'],['guides/sawdaa/p02.jpg', 'Brand'],['guides/sawdaa/p03.jpg', 'Logo'],['guides/sawdaa/p04.jpg', 'Manifesto'],['guides/sawdaa/p05.jpg', 'Clear space'],['guides/sawdaa/p06.jpg', 'Versions'],['guides/sawdaa/p07.jpg', 'Colours'],['guides/sawdaa/p08.jpg', 'Typography'],['guides/sawdaa/p09.jpg', 'Harakat pattern'],['guides/sawdaa/p10.jpg', 'Pattern colourways'],['guides/sawdaa/p11.jpg', 'Poster'],['guides/sawdaa/p12.jpg', 'Misuse'],['guides/sawdaa/p13.jpg', 'End']] },
      { t: { en: 'Applications', fr: 'Applications' }, cols: 3, noCount: true, imgs: [['work/sawdaa-gamme.jpg', 'Three-roast range'], ['work/sawdaa-detail.jpg', 'Pouch detail'], ['work/sawdaa-packaging.jpg', 'Coffee pouch'], ['work/sawdaa-poster.jpg', 'Poster'], ['work/sawdaa-boite.jpg', 'Gift box'], ['work/sawdaa-cartes.jpg', 'Business cards'], ['work/sawdaa-tente.jpg', 'Awning'], ['work/sawdaa-enseigne.jpg', 'Shop sign'], ['work/sawdaa-tote.jpg', 'Tote bag']] }
    ]
  },
  {"id": "nutella", "cover": "covers/nutella-hand3.jpg", "title": "Nutella", "tag": {"en": "Poster series", "fr": "Série d’affiches"}, "short": {"en": "Eight posters where breakfast becomes a small world.", "fr": "Huit affiches où le petit-déjeuner devient un petit monde."}, "intro": {"en": "A personal concept, not made for or by the brand: eight posters where breakfast becomes a small world.", "fr": "Un concept personnel, ni pour la marque ni par elle : huit affiches où le petit-déjeuner devient un petit monde."}, "meta": {"client": {"en": "Personal concept, not official", "fr": "Concept personnel, non officiel"}, "role": {"en": "Art direction, copy and design", "fr": "Direction artistique, rédaction et design"}, "year": "2026", "deliv": {"en": "Eight posters, motion", "fr": "Huit affiches, motion"}}, "count": {"en": "8 posters", "fr": "8 affiches"}, "theme": "nut", 
    "boards": [
    {"k": "nCover", "word": "work/nutella-word.png", "logo": "work/nutella-ouafi.png", "c": [{"en": "Eight posters", "fr": "Huit affiches"}, {"en": "Breakfast is a small world", "fr": "Le petit-déjeuner est un petit monde"}, {"en": "Art direction and design", "fr": "Direction artistique et design"}, {"en": "Personal concept, not official", "fr": "Concept personnel, non officiel"}]}, 
    {"k": "idea", "h": {"en": "Breakfast<br>is a small world.", "fr": "Le petit-déjeuner<br>est un petit monde."}, "facts": [[{"en": "Brief", "fr": "Le brief"}, {"en": "A personal concept for a spread everybody knows. Not made for or by the brand.", "fr": "Un concept personnel pour une pâte à tartiner que tout le monde connaît. Ni pour la marque, ni par elle."}], [{"en": "Idea", "fr": "L’idée"}, {"en": "Breakfast becomes a small world. Four of the eight are Moroccan: baghrir, sfenj, harcha and msemen.", "fr": "Le petit-déjeuner devient un petit monde. Quatre des huit sont marocains : baghrir, sfenj, harcha et msemen."}], [{"en": "Look", "fr": "Le style"}, {"en": "One red, one light, food seen up close, and a title that has its own place in each scene.", "fr": "Un rouge, une lumière, la nourriture vue de près, et un titre qui a sa place dans chaque scène."}]]}, 
    {"k": "nThree", "imgs": ["work/nutella-2.jpg", "work/nutella-1.jpg", "work/nutella-5.jpg"]}, 
    {"k": "nBecome", "h": {"en": "Four come from<br>a Moroccan table.", "fr": "Quatre viennent<br>d’une table marocaine."}, "p": {"en": "Each one already had the shape of something else. The poster only had to show it.", "fr": "Chacun avait déjà la forme d’autre chose. L’affiche n’avait qu’à le montrer."}, "items": [["work/nutella-baghrir.webp", "Baghrir", {"en": "becomes a full moon", "fr": "devient une pleine lune"}], ["work/nutella-sfenj.webp", "Sfenj", {"en": "becomes a swing", "fr": "devient une balançoire"}], ["work/nutella-harcha.webp", "Harcha", {"en": "becomes a desert", "fr": "devient un désert"}], ["work/nutella-msemen.webp", "Msemen", {"en": "becomes a letter", "fr": "devient une lettre"}]]}, 
    {"k": "nOne", "r": 0, "img": "work/nutella-1.jpg", "t": "Good morning", "p": {"en": "Toast goes back to bed under a chocolate blanket.", "fr": "Le toast retourne au lit sous une couverture de chocolat."}, "el": [["work/nutella-1-a.jpg", {"en": "The pillow is a marshmallow", "fr": "L’oreiller est une guimauve"}], ["work/nutella-1-b.jpg", {"en": "Hazelnuts by the bed", "fr": "Des noisettes au pied du lit"}]]}, 
    {"k": "shot", "cls": "nfull", "img": "work/nutella-1-full.jpg", "t": "Good morning", "cap": [{"en": "Good morning", "fr": "Good morning"}, {"en": "Breakfast in bed", "fr": "Petit-déjeuner au lit"}, {"en": "Poster 1 of 8", "fr": "Affiche 1 sur 8"}]}, 
    {"k": "motion", "v": "nutella-motion", "h": {"en": "The toast wakes up.", "fr": "Le toast se réveille."}, "p": {"en": "First the pillow, then the chocolate blanket. When the sun comes in, the title lights up.", "fr": "D’abord l’oreiller, puis la couverture de chocolat. Quand le soleil entre, le titre s’éclaire."}}, 
    {"k": "nOne", "r": 1, "img": "work/nutella-2.jpg", "t": "Over the moon", "p": {"en": "A baghrir is a full moon. The spread is its night side.", "fr": "Un baghrir est une pleine lune. Le chocolat est sa face cachée."}, "el": [["work/nutella-2-a.jpg", {"en": "Chocolate on the night side", "fr": "Du chocolat sur la face cachée"}], ["work/nutella-2-b.jpg", {"en": "Red clouds, low tonight", "fr": "Nuages rouges, bas ce soir"}]]}, 
    {"k": "shot", "cls": "nfull", "img": "work/nutella-2-full.jpg", "t": "Over the moon", "cap": [{"en": "Over the moon", "fr": "Over the moon"}, {"en": "Baghrir, full moon", "fr": "Baghrir, pleine lune"}, {"en": "Poster 2 of 8", "fr": "Affiche 2 sur 8"}]}, 
    {"k": "nOne", "r": 0, "img": "work/nutella-3.jpg", "t": "Smooth ride", "p": {"en": "A slice of bread becomes a ski slope.", "fr": "Une tranche de pain devient une piste de ski."}, "el": [["work/nutella-3-a.jpg", {"en": "A flag marks the run", "fr": "Un drapeau marque la piste"}], ["work/nutella-3-b.jpg", {"en": "The crust at the bottom", "fr": "La croûte, tout en bas"}]]}, 
    {"k": "shot", "cls": "nfull", "img": "work/nutella-3-full.jpg", "t": "Smooth ride", "cap": [{"en": "Smooth ride", "fr": "Smooth ride"}, {"en": "First tracks before eight", "fr": "Premières traces avant huit heures"}, {"en": "Poster 3 of 8", "fr": "Affiche 3 sur 8"}]}, 
    {"k": "nOne", "r": 1, "img": "work/nutella-4.jpg", "t": "Dive in", "p": {"en": "The jar is the pool. Bring a spoon.", "fr": "Le pot est la piscine. Prenez une cuillère."}, "el": [["work/nutella-4-a.jpg", {"en": "A ladder and a clean towel", "fr": "Une échelle et une serviette propre"}], ["work/nutella-4-b.jpg", {"en": "One chair, already taken", "fr": "Un transat, déjà pris"}]]}, 
    {"k": "shot", "cls": "nfull", "img": "work/nutella-4-full.jpg", "t": "Dive in", "cap": [{"en": "Dive in", "fr": "Dive in"}, {"en": "Pool opens at breakfast", "fr": "La piscine ouvre au petit-déjeuner"}, {"en": "Poster 4 of 8", "fr": "Affiche 4 sur 8"}]}, 
    {"k": "nSteps", "h": {"en": "First the place,<br>then the words.", "fr": "D’abord le lieu,<br>ensuite les mots."}, "p": {"en": "The scene is built empty, with room for the title. Then the letters go in the water.", "fr": "La scène est construite vide, avec la place du titre. Puis les lettres entrent dans l’eau."}, "imgs": ["work/nutella-4-empty.jpg", "work/nutella-4.jpg"]}, 
    {"k": "nOne", "r": 0, "img": "work/nutella-5.jpg", "t": "Hang in there", "p": {"en": "A sfenj becomes a swing.", "fr": "Un sfenj devient une balançoire."}, "el": [["work/nutella-5-a.jpg", {"en": "One good knot", "fr": "Un bon nœud"}], ["work/nutella-5-b.jpg", {"en": "Chocolate, still running", "fr": "Le chocolat coule encore"}]]}, 
    {"k": "shot", "cls": "nfull", "img": "work/nutella-5-full.jpg", "t": "Hang in there", "cap": [{"en": "Hang in there", "fr": "Hang in there"}, {"en": "Sfenj, still warm", "fr": "Sfenj, encore chaud"}, {"en": "Poster 5 of 8", "fr": "Affiche 5 sur 8"}]}, 
    {"k": "nOne", "r": 1, "img": "work/nutella-6.jpg", "t": "Road trip", "p": {"en": "A harcha is a desert, and chocolate is the road.", "fr": "Une harcha est un désert, et le chocolat est la route."}, "el": [["work/nutella-6-a.jpg", {"en": "One car, no traffic", "fr": "Une voiture, aucun trafic"}], ["work/nutella-6-b.jpg", {"en": "Hazelnuts for rocks", "fr": "Des noisettes en guise de rochers"}]]}, 
    {"k": "shot", "cls": "nfull", "img": "work/nutella-6-full.jpg", "t": "Road trip", "cap": [{"en": "Road trip", "fr": "Road trip"}, {"en": "Follow the chocolate", "fr": "Suivez le chocolat"}, {"en": "Poster 6 of 8", "fr": "Affiche 6 sur 8"}]}, 
    {"k": "nOne", "r": 0, "img": "work/nutella-7.jpg", "t": "Late show", "p": {"en": "The toast is the screen. The hazelnuts took their seats.", "fr": "Le toast est l’écran. Les noisettes ont pris place."}, "el": [["work/nutella-7-a.jpg", {"en": "The curtain is chocolate", "fr": "Le rideau est en chocolat"}], ["work/nutella-7-b.jpg", {"en": "Good seats, front row", "fr": "Bonnes places, premier rang"}]]}, 
    {"k": "shot", "cls": "nfull", "img": "work/nutella-7-full.jpg", "t": "Late show", "cap": [{"en": "Late show", "fr": "Late show"}, {"en": "Toast, every night", "fr": "Toast, tous les soirs"}, {"en": "Poster 7 of 8", "fr": "Affiche 7 sur 8"}]}, 
    {"k": "nOne", "r": 1, "img": "work/nutella-8.jpg", "t": "Special delivery", "p": {"en": "A msemen, folded and sealed like a letter.", "fr": "Un msemen, plié et cacheté comme une lettre."}, "el": [["work/nutella-8-a.jpg", {"en": "Sealed with a hazelnut", "fr": "Cacheté d’une noisette"}], ["work/nutella-8-b.jpg", {"en": "Straight from the letterbox", "fr": "Tout droit de la boîte aux lettres"}]]}, 
    {"k": "shot", "cls": "nfull", "img": "work/nutella-8-full.jpg", "t": "Special delivery", "cap": [{"en": "Special delivery", "fr": "Special delivery"}, {"en": "Msemen, to your door", "fr": "Msemen, à votre porte"}, {"en": "Poster 8 of 8", "fr": "Affiche 8 sur 8"}]}, 
    {"k": "nSteps", "h": {"en": "The wall<br>keeps the space.", "fr": "Le mur<br>garde la place."}, "p": {"en": "A quiet red wall above the letterbox, so the title can be large without touching the food.", "fr": "Un mur rouge et calme au-dessus de la boîte aux lettres : le titre peut être grand sans toucher la nourriture."}, "imgs": ["work/nutella-8-empty.jpg", "work/nutella-8.jpg"]}, 
    {"k": "nGrid", "cls": "g2", "h": {"en": "Every title has<br>a place to live.", "fr": "Chaque titre<br>a son endroit."}, "p": {"en": "On the bedroom wall, around the moon, behind the dunes, in the pool, on the cinema sign, above the letterbox.", "fr": "Sur le mur de la chambre, autour de la lune, derrière les dunes, dans la piscine, sur l’enseigne du cinéma, au-dessus de la boîte aux lettres."}, "imgs": ["work/nutella-title-1.jpg", "work/nutella-title-2.jpg", "work/nutella-title-3.jpg", "work/nutella-title-4.jpg", "work/nutella-title-5.jpg", "work/nutella-title-6.jpg", "work/nutella-title-7.jpg", "work/nutella-title-8.jpg"]}, 
    {"k": "nGrid", "cls": "g3", "h": {"en": "Up close.", "fr": "De tout près."}, "p": {"en": "Chocolate, baghrir, harcha, msemen, toast and a red bed sheet.", "fr": "Chocolat, baghrir, harcha, msemen, toast et un drap rouge."}, "imgs": ["work/nutella-close-1.jpg", "work/nutella-close-2.jpg", "work/nutella-close-3.jpg", "work/nutella-close-4.jpg", "work/nutella-close-5.jpg", "work/nutella-close-6.jpg"]}, 
    {"k": "nAll", "imgs": ["work/nutella-1.jpg", "work/nutella-2.jpg", "work/nutella-3.jpg", "work/nutella-4.jpg", "work/nutella-5.jpg", "work/nutella-6.jpg", "work/nutella-7.jpg", "work/nutella-8.jpg"], "cap": [{"en": "Nutella posters", "fr": "Affiches Nutella"}, {"en": "Eight small worlds", "fr": "Huit petits mondes"}, {"en": "Personal concept, not official", "fr": "Concept personnel, non officiel"}]}, 
    {"k": "nEnd", "logo": "work/nutella-ouafi.png", "c": [{"en": "Nutella posters", "fr": "Affiches Nutella"}, {"en": "Personal concept, not official", "fr": "Concept personnel, non officiel"}]}], 
    "groups": [{"t": {"en": "The eight posters", "fr": "Les huit affiches"}, "cols": 4, "imgs": [["work/nutella-1.jpg", "Good morning"], ["work/nutella-2.jpg", "Over the moon"], ["work/nutella-3.jpg", "Smooth ride"], ["work/nutella-4.jpg", "Dive in"], ["work/nutella-5.jpg", "Hang in there"], ["work/nutella-6.jpg", "Road trip"], ["work/nutella-7.jpg", "Late show"], ["work/nutella-8.jpg", "Special delivery"]]}]},
  {
    id: 'n3as', cover: 'covers/n3as-bed7.jpg', title: 'N3as',
    tag: { en: 'Poster campaign · Lettering', fr: 'Campagne d’affiches · Lettering' },
    short: { en: 'Four posters for a mattress brand, in Darija.', fr: 'Quatre affiches pour une marque de matelas, en darija.' },
    intro: { en: 'N3as (نعاس, “sleep”) is a poster campaign for a fictional mattress and pillow brand. In each poster an object takes the sleeper’s place: a bent nail, a pillow on charge, an alarm clock that overslept and an egg having a nap.',
             fr: 'N3as (نعاس, « sommeil ») est une campagne d’affiches pour une marque fictive de matelas et d’oreillers. Sur chaque affiche, un objet prend la place du dormeur : un clou tordu, un oreiller en charge, un réveil qui ne s’est pas réveillé et un œuf qui fait la sieste.' },
    meta: { client: { en: 'Concept, not commissioned', fr: 'Concept, non commandé' }, role: { en: 'Art direction, copy and design', fr: 'Direction artistique, rédaction et design' }, year: '2026', deliv: { en: 'Four posters, shop window, motion', fr: 'Quatre affiches, vitrine, motion' } },
    count: { en: '4 posters · 1 mockup', fr: '4 affiches · 1 mockup' },
    theme: 'night',
    boards: [
      { k: 'cover', img: 'work/n3as-vitrine.jpg', small: 'work/n3as-vitrine.jpg', t: 'N3as, shop window' },
      { k: 'idea', sign: 'work/n3as-ouafi.png', h: { en: 'It’s not you.<br>It’s the mattress.', fr: 'Ce n’est pas vous.<br>C’est le matelas.' }, facts: [
        [{ en: 'The brief', fr: 'Le brief' }, { en: 'A concept project for a fictional mattress brand. People wake up tired and blame their age or their job. The posters blame the bed.', fr: 'Un projet concept pour une marque de matelas fictive. On se réveille fatigué et on accuse l’âge ou le travail. Les affiches accusent le lit.' }],
        [{ en: 'The idea', fr: 'L’idée' }, { en: 'No sleeping models. An object takes the sleeper’s place and has the same problem, or the same luck.', fr: 'Pas de mannequin endormi. Un objet prend la place du dormeur, avec le même problème ou la même chance.' }],
        [{ en: 'The voice', fr: 'Le ton' }, { en: 'Darija, dry and a little cheeky, like a friend who has already changed their mattress.', fr: 'La darija, sèche et un peu moqueuse, comme un ami qui a déjà changé de matelas.' }]] },
      { k: 'scene', sign: 'work/n3as-ouafi.png', img: 'work/n3as-nail.jpg', t: 'Bent nail', h: { en: 'This is your back<br>in the ' + sunWord('morn', 'ng') + '.', fr: 'Voilà votre dos<br>le ' + sunWord('mat', 'n') + '.' } },
      { k: 'pair', items: [
        ['work/n3as-dahrek.jpg', { en: 'Crooked back?', fr: 'Le dos tordu ?' }, { en: '“It’s not you, it’s the mattress.” The line inside the word bends where the nail does.', fr: '« Ce n’est pas toi, c’est le matelas. » Le trait du mot se plie comme le clou.' }],
        ['work/n3as-charji.jpg', { en: 'Charge yourself.', fr: 'Recharge-toi.' }, { en: '“One night is enough.” The pillow is on charge, and so is the headline.', fr: '« Une nuit suffit. » L’oreiller est en charge, et le titre aussi.' }]] },
      { k: 'scene', low: true, img: 'work/n3as-alarm.jpg', t: 'Alarm clock in bed', h: { en: 'Even the alarm overslept.', fr: 'Même le réveil dort encore.' } },
      { k: 'pair', items: [
        ['work/n3as-5-minutes.jpg', { en: 'Five more minutes.', fr: 'Encore cinq minutes.' }, { en: '“The alarm is asleep anyway.” The plus sign adds them inside the word.', fr: '« De toute façon, le réveil dort. » Le signe plus les ajoute dans le mot.' }],
        ['work/n3as-mertah.jpg', { en: 'Comfortable.', fr: 'Bien installé.' }, { en: '“Even the egg didn’t break.” The two dots of the letter are small eggs.', fr: '« Même l’œuf ne s’est pas cassé. » Les deux points de la lettre sont de petits œufs.' }]] },
      { k: 'motion', v: 'n3as-motion', h: { en: 'The alarm falls asleep.', fr: 'Le réveil s’endort.' }, p: { en: 'The ringing is a yellow line. It calms down until it becomes the stretch inside the headline.', fr: 'La sonnerie est une ligne jaune. Elle se calme jusqu’à devenir le trait étiré du titre.' } },
      { k: 'letters', img: 'work/n3as-letters.jpg', t: 'Lettering details', h: { en: 'The stretch does the talking.', fr: 'C’est l’étirement qui parle.' }, p: { en: 'Arabic can lengthen the line between two letters. Here that line bends, charges and buys five more minutes.', fr: 'L’arabe peut allonger le trait entre deux lettres. Ici, ce trait se plie, se recharge et gagne cinq minutes.' } },
      { k: 'night', colors: [['#170A2E', { en: 'Midnight', fr: 'Minuit' }, 1], ['#47228A', { en: 'Deep sleep', fr: 'Sommeil profond' }, 1], ['#8A55DE', { en: 'Pillow', fr: 'Oreiller' }, 1], ['#FFC533', { en: 'Lamp', fr: 'Lampe' }], ['#FBF3E4', { en: 'Sheet', fr: 'Drap' }]],
        logo: ['work/n3as-logo.svg', 'نعاس', { en: 'Logo: a head on a pillow', fr: 'Logo : une tête posée sur un oreiller' }],
        type: [['مرتاح', { en: 'Headline: Alexandria SemiBold', fr: 'Titre : Alexandria SemiBold' }], ['حتى البيضة ما تهرساتش', { en: 'Second line: Alexandria Light', fr: 'Deuxième ligne : Alexandria Light' }]] },
      { k: 'end', img: 'work/n3as-night.jpg', t: 'Sleeping egg', h: { en: 'Good night.', fr: 'Bonne nuit.' }, logo: 'work/n3as-ouafi.png' }
    ],
    groups: [
      { t: { en: 'The four posters', fr: 'Les quatre affiches' }, cols: 2, imgs: [['work/n3as-dahrek.jpg', 'Crooked back? It’s the mattress'], ['work/n3as-charji.jpg', 'Charge yourself'], ['work/n3as-5-minutes.jpg', 'Five more minutes'], ['work/n3as-mertah.jpg', 'Comfortable']] },
      { t: { en: 'In the shop', fr: 'En magasin' }, cols: 1, noCount: true, imgs: [['work/n3as-vitrine.jpg', 'Shop window']] }
    ]
  },
  {
    id: 'sarout', cover: 'covers/sarout-car2.jpg', title: 'Sarout',
    tag: { en: 'Poster campaign · 3D lettering', fr: 'Campagne d’affiches · Lettering 3D' },
    short: { en: 'Four posters for a driving school, in Darija.', fr: 'Quatre affiches pour une auto-école, en darija.' },
    intro: { en: 'Sarout (ساروت, “key”) is a poster campaign for a fictional driving school. Each poster takes the fear out of driving with one familiar object: an ice cream, a pack of pills, a lifebuoy and a key.',
             fr: 'Sarout (ساروت, « clé ») est une campagne d’affiches pour une auto-école fictive. Chaque affiche enlève la peur de conduire avec un objet familier : une glace, une plaquette de comprimés, une bouée et une clé.' },
    meta: { client: { en: 'Concept, not commissioned', fr: 'Concept, non commandé' }, role: { en: 'Art direction, copy and design', fr: 'Direction artistique, rédaction et design' }, year: '2026', deliv: { en: 'Four posters, outdoor mockups, motion', fr: 'Quatre affiches, mockups extérieurs, motion' } },
    count: { en: '4 posters · 5 mockups', fr: '4 affiches · 5 mockups' },
    theme: 'night road',
    boards: [
      { k: 'shot', cls: 'road', img: 'work/sarout-road.jpg', t: 'Road billboard', sign: 'work/sarout-ouafi.png', cap: [{ en: 'Driving school posters', fr: 'Affiches pour une auto-école' }, { en: 'Don’t be afraid', fr: 'N’aie pas peur' }, { en: 'Concept project', fr: 'Projet concept' }] },
      { k: 'idea', h: { en: 'Learn to drive.<br>Leave the fear at home.', fr: 'Apprenez à conduire.<br>Laissez la peur à la maison.' }, facts: [
        [{ en: 'Brief', fr: 'Le brief' }, { en: 'A concept project for a fictional driving school. Many beginners put it off: they are afraid of the road, or of the code exam.', fr: 'Un projet concept pour une auto-école fictive. Beaucoup de débutants repoussent : ils ont peur de la route, ou de l’examen du code.' }],
        [{ en: 'Idea', fr: 'L’idée' }, { en: 'One familiar object per poster takes the fear away: an ice cream, a pack of pills, a lifebuoy, a key.', fr: 'Un objet familier par affiche enlève la peur : une glace, une plaquette de comprimés, une bouée, une clé.' }],
        [{ en: 'Voice', fr: 'Le ton' }, { en: 'Darija, short and friendly, like an instructor who is never in a hurry.', fr: 'La darija, courte et amicale, comme un moniteur qui n’est jamais pressé.' }]] },
      { k: 'pair', items: [
        ['work/sarout-7lowa.jpg', { en: 'Driving is sweet.', fr: 'Conduire, c’est doux.' }, { en: '“Just start.” The road is the ice cream and the traffic cone holds it.', fr: '« Commence, c’est tout. » La route est la glace, et le cône de chantier la tient.' }],
        ['work/sarout-dwa.jpg', { en: 'The cure for the code.', fr: 'Le remède pour le code.' }, { en: '“Take before the exam.” The traffic light is a strip of pills.', fr: '« À prendre avant l’examen. » Le feu est une plaquette de comprimés.' }]] },
      { k: 'shot', cls: 'sea', img: 'work/sarout-sea.jpg', t: 'Seaside promenade', sign: 'work/sarout-ouafi.png', cap: [{ en: 'Driving is sweet', fr: 'Conduire, c’est doux' }, { en: 'Beside the ice cream cart', fr: 'À côté du marchand de glaces' }, { en: 'Poster 1 of 4', fr: 'Affiche 1 sur 4' }] },
      { k: 'shot', cls: 'pharmacy', img: 'work/sarout-pharmacy.jpg', t: 'Beside a pharmacy', sign: 'work/sarout-ouafi.png', cap: [{ en: 'The cure for the code', fr: 'Le remède pour le code' }, { en: 'Beside the pharmacy', fr: 'À côté de la pharmacie' }, { en: 'Poster 2 of 4', fr: 'Affiche 2 sur 4' }] },
      { k: 'shot', cls: 'key', img: 'work/sarout-key.jpg', t: 'The key is the road', sign: 'work/sarout-ouafi.png', cap: [{ en: 'Get your licence', fr: 'Décroche ton permis' }, { en: 'The key is the road', fr: 'La clé, c’est la route' }, { en: 'Detail, poster 4', fr: 'Détail, affiche 4' }] },
      { k: 'pair', items: [
        ['work/sarout-matkhafch.jpg', { en: 'Don’t be afraid.', fr: 'N’aie pas peur.' }, { en: '“The instructor is beside you.” It is written on the lifebuoy that keeps the car up.', fr: '« Le moniteur est à côté de toi. » C’est écrit sur la bouée qui porte la voiture.' }],
        ['work/sarout-permis.jpg', { en: 'Get your licence.', fr: 'Décroche ton permis.' }, { en: '“And drive up to the Atlas.” The key becomes the mountain road.', fr: '« Et monte dans l’Atlas. » La clé devient la route de montagne.' }]] },
      { k: 'motion', v: 'sarout-motion', h: { en: 'The lifebuoy comes up first.', fr: 'La bouée remonte d’abord.' }, p: { en: 'It lifts the car out of the water. Then “Don’t be afraid” falls from the sky.', fr: 'Elle sort la voiture de l’eau. Puis « N’aie pas peur » tombe du ciel.' } },
      { k: 'shot', cls: 'atlas', img: 'work/sarout-atlas.jpg', t: 'Atlas road', sign: 'work/sarout-ouafi.png', cap: [{ en: 'Get your licence', fr: 'Décroche ton permis' }, { en: 'On the Atlas road', fr: 'Sur la route de l’Atlas' }, { en: 'Poster 4 of 4', fr: 'Affiche 4 sur 4' }] },
      { k: 'letters', img: 'work/sarout-letters.jpg', t: 'Lettering details', h: { en: 'The letters live in the scene.', fr: 'Les lettres vivent dans la scène.' }, p: { en: 'They stand in melted vanilla, take the green of the light, sit on the lifebuoy and catch the snow.', fr: 'Elles baignent dans la vanille fondue, prennent le vert du feu, se posent sur la bouée et accrochent la neige.' } },
      { k: 'shot', cls: 'parking', img: 'work/sarout-parking.jpg', t: 'Four posters in a car park', sign: 'work/sarout-ouafi.png', cap: [{ en: 'Driving school posters', fr: 'Affiches pour une auto-école' }, { en: 'Your turn to drive', fr: 'À vous de conduire' }, { en: 'Four posters', fr: 'Quatre affiches' }] }
    ],
    groups: [
      { t: { en: 'The four posters', fr: 'Les quatre affiches' }, cols: 2, imgs: [['work/sarout-7lowa.jpg', 'Driving is sweet'], ['work/sarout-dwa.jpg', 'The cure for the code'], ['work/sarout-matkhafch.jpg', 'Don’t be afraid'], ['work/sarout-permis.jpg', 'Get your licence']] },
      { t: { en: 'In the street', fr: 'Dans la rue' }, cols: 2, noCount: true, imgs: [['work/sarout-sea.jpg', 'Seaside promenade'], ['work/sarout-pharmacy.jpg', 'Beside a pharmacy'], ['work/sarout-road.jpg', 'Road billboard'], ['work/sarout-atlas.jpg', 'Atlas road'], ['work/sarout-parking.jpg', 'Car park']] }
    ]
  },
  {
    id: 'berbere', cover: 'covers/berbere-v3.jpg', title: 'Berbère',
    tag: { en: 'Branding · Packaging', fr: 'Branding · Packaging' },
    short: { en: 'Amazigh food brand, from the logo to the table.', fr: 'Marque de cuisine amazighe, du logo à la table.' },
    intro: { en: 'An identity for Amazigh cuisine. She wears the Yaz on her forehead and holds the tajine in both hands. The palette comes from the table: mint, olive, oil, date and semolina. The guidelines cover the logo, colours, Latin and Arabic type, 12 line icons, 6 line patterns and packaging.',
             fr: 'Une identité pour la cuisine amazighe. Elle porte le Yaz sur le front et tient le tajine à deux mains. La palette vient de la table : menthe, olive, huile, datte et semoule. La charte couvre le logo, les couleurs, la typographie latine et arabe, 12 icônes au trait, 6 motifs au trait et le packaging.' },
    meta: { client: { en: 'Concept, not commissioned', fr: 'Concept, non commandé' }, role: { en: 'Brand designer', fr: 'Designer de marque' }, year: '2026', deliv: { en: 'Logo, guidelines, icons, patterns, packaging', fr: 'Logo, charte, icônes, motifs, packaging' } },
    count: { en: '27-page guidelines · 6 mockups', fr: 'Charte 27 pages · 6 mockups' },
    groups: [
      { t: { en: 'Brand guidelines', fr: 'Charte graphique' }, cols: 3, pages: true, noCount: true, imgs: [['guides/berbere/p01.jpg', 'Cover'], ['guides/berbere/p02.jpg', 'Overview'], ['guides/berbere/p03.jpg', 'Brand essence'], ['guides/berbere/p04.jpg', 'Personality'], ['guides/berbere/p06.jpg', 'Reading the logo'], ['guides/berbere/p07.jpg', 'Clear space'], ['guides/berbere/p08.jpg', 'Logo sizes'], ['guides/berbere/p09.jpg', 'Versions'], ['guides/berbere/p10.jpg', 'Logo on backgrounds'], ['guides/berbere/p12.jpg', 'Palette'], ['guides/berbere/p13.jpg', 'Yaz'], ['guides/berbere/p14.jpg', 'Amazigh signs'], ['guides/berbere/p15.jpg', 'Poppins'], ['guides/berbere/p16.jpg', 'Cairo'], ['guides/berbere/p17.jpg', 'Icons'], ['guides/berbere/p18.jpg', 'Main patterns'], ['guides/berbere/p19.jpg', 'Secondary patterns'], ['guides/berbere/p27.jpg', 'End']] },
      { t: { en: 'Applications', fr: 'Applications' }, cols: 2, noCount: true, imgs: [['work/berbere-enseigne.jpg', 'Shop sign'], ['work/berbere-menu.jpg', 'Menu'], ['work/berbere-huile.jpg', 'Olive oil label'], ['work/berbere-tablier.jpg', 'Apron'], ['work/berbere-the.jpg', 'Mint tea pouch'], ['work/berbere-banniere.jpg', 'Banner']] }
    ]
  },
  {
    id: 'hina-sushi', cover: 'covers/hina-sushi-v4.jpg', title: 'Hina Sushi',
    tag: { en: 'Branding · Social media', fr: 'Branding · Réseaux sociaux' },
    short: { en: 'Full brand for a sushi restaurant in Azrou.', fr: 'Identité complète d’un restaurant de sushi à Azrou.' },
    intro: { en: 'A complete identity for a sushi spot in Azrou. Her hair bun is a maki, her hairpins are chopsticks, and the whole palette comes from the roll: salmon, nori, rice and avocado. The guidelines cover the logo, colours, type, 16 icons, patterns, packaging, shopfront and social posts.',
             fr: 'Une identité complète pour un restaurant de sushi à Azrou. Son chignon est un maki, ses épingles sont des baguettes, et toute la palette vient du rouleau : saumon, nori, riz et avocat. La charte couvre le logo, les couleurs, la typographie, 16 icônes, les motifs, le packaging, la façade et les réseaux sociaux.' },
    meta: { client: 'Hina Sushi, Azrou', role: { en: 'Brand designer', fr: 'Designer de marque' }, year: '2026', deliv: { en: 'Logo, guidelines, icons, packaging, social posts', fr: 'Logo, charte, icônes, packaging, posts' } },
    count: { en: '25-page guidelines · 6 mockups', fr: 'Charte 25 pages · 6 mockups' },
    link: ['Instagram ↗', 'https://instagram.com/hina.sushi_azrou'],
    groups: [
      { t: { en: 'Brand guidelines', fr: 'Charte graphique' }, cols: 3, pages: true, noCount: true, imgs: [['guides/hina/p00.jpg', 'Cover'], ['guides/hina/p02.jpg', 'Brand'], ['guides/hina/p03.jpg', 'Reading the logo'], ['guides/hina/p04.jpg', 'Palette from the maki'], ['guides/hina/p05.jpg', 'Structure'], ['guides/hina/p06.jpg', 'Main logo'], ['guides/hina/p07.jpg', 'Versions'], ['guides/hina/p08.jpg', 'Clear space'], ['guides/hina/p09.jpg', 'Logo on backgrounds'], ['guides/hina/p10.jpg', 'Misuse'], ['guides/hina/p11.jpg', 'Palette'], ['guides/hina/p12.jpg', 'Combinations'], ['guides/hina/p13.jpg', 'Gang of Three'], ['guides/hina/p14.jpg', 'Poppins and Cairo'], ['guides/hina/p15.jpg', 'Icons'], ['guides/hina/p16.jpg', 'Patterns'], ['guides/hina/p17.jpg', 'Photo style'], ['guides/hina/p24.jpg', 'End']] },
      { t: { en: 'Applications', fr: 'Applications' }, cols: 2, noCount: true, imgs: [['work/hina-rl-sac.jpg', 'Delivery bag'], ['work/hina-rl-boites.jpg', 'Boxes and team T-shirt'], ['work/hina-rl-gobelet.jpg', 'Cup'], ['work/hina-rl-facade.jpg', 'Shopfront awning'], ['work/hina-rl-tote.jpg', 'Tote bag'], ['work/hina-rl-instagram.jpg', 'Instagram posts']] }
    ]
  },
  {
    id: 'afc', cover: 'covers/afc.jpg', title: 'AFC',
    tag: { en: 'Fashion · Social campaigns', fr: 'Mode · Campagnes social media' },
    short: { en: '54 posters in 18 campaigns for a fashion label.', fr: '54 affiches en 18 campagnes pour une marque de mode.' },
    intro: { en: 'Social content for AFC, a modern clothing label. 18 campaigns of three posters each — every set is built as a swipeable carousel with its own idea, palette and typography (“Craft is currency”, “Precision in every fiber”, “Less noise, more you”…) while the AFC voice stays the same: bold type, editorial photography and a quiet, confident tone. The series is completed by short AI-assisted fashion films.',
             fr: 'Contenu social pour AFC, une marque de vêtements moderne. 18 campagnes de trois affiches — chaque série est pensée comme un carrousel avec sa propre idée, sa palette et sa typographie (« Craft is currency », « Precision in every fiber », « Less noise, more you »…) tout en gardant la voix AFC : typographie forte, photo éditoriale et ton calme et assuré. La série est complétée par de courts films de mode réalisés avec l’IA.' },
    meta: { client: 'AFC Clothing', role: { en: 'Art direction & design', fr: 'Direction artistique & design' }, year: '2026', deliv: { en: '54 posters, 3 short films', fr: '54 affiches, 3 courts films' } },
    groups: [
      { t: { en: '18 campaigns · 3 posters each', fr: '18 campagnes · 3 affiches chacune' }, note: { en: 'Each row is one carousel.', fr: 'Chaque ligne est un carrousel.' }, cols: 3, even: true, imgs: (function () { var a = []; for (var i = 1; i <= 54; i++) a.push(['work/afc-' + (i < 10 ? '0' : '') + i + '.jpg', 'AFC · ' + Math.ceil(i / 3) + '/18']); return a; })() },
      { t: { en: 'Fashion films', fr: 'Films de mode' }, videos: [['afc-film-1', 't'], ['afc-film-2', 't'], ['afc-film-3', 't']] }
    ]
  },
  {
    id: 'les-montagnes', cover: 'covers/les-montagnes.jpg', title: 'Les Montagnes',
    tag: { en: 'Social media · Video', fr: 'Réseaux sociaux · Vidéo' },
    short: { en: 'Monthly content for a restaurant & café.', fr: 'Contenu mensuel pour un restaurant & café.' },
    intro: { en: 'Monthly content for a restaurant and café with a kids’ play area on the Azrou–Meknès road. Beige, gold and olive green with a mountain mark: welcome posters, menu posts and short videos of the kitchen and the cocktails.',
             fr: 'Contenu mensuel pour un restaurant-café avec espace enfants sur la route Azrou–Meknès. Beige, or et vert olive avec une montagne en signature : affiches d’accueil, posts menu et courtes vidéos de la cuisine et des cocktails.' },
    meta: { client: 'Les Montagnes', role: { en: 'Social media designer & editor', fr: 'Designer social media & monteur' }, year: '2026', deliv: { en: 'Posters, posts, videos', fr: 'Affiches, posts, vidéos' } },
    groups: [
      { t: { en: 'Posters', fr: 'Affiches' }, cols: 2, imgs: [['work/montagnes-chez-nous.jpg', 'Bienvenue chez nous'], ['work/montagnes-pizza.jpg', 'Fraîchement sorti du four']] },
      { t: { en: 'Videos', fr: 'Vidéos' }, videos: [['montagnes-01', 'f'], ['montagnes-02', 't'], ['montagnes-03', 'e']] }
    ]
  },
  {
    id: 'neostreet', cover: 'covers/neostreet.jpg', title: 'NeoStreet',
    tag: { en: 'Own brand · Streetwear', fr: 'Ma marque · Streetwear' },
    short: { en: 'My own streetwear label.', fr: 'Ma propre marque de streetwear.' },
    intro: { en: 'NeoStreet is my own streetwear label. I created the identity — designed to stand out, built to be different — and I run the Instagram grid and the product posts, each one designed to drive orders.',
             fr: 'NeoStreet est ma propre marque de streetwear. J’ai créé l’identité — conçue pour se démarquer, pensée pour être différente — et je gère le feed Instagram et les posts produits, chacun pensé pour générer des commandes.' },
    /* no project page: the card opens Instagram directly */
    external: 'https://instagram.com/neostreet__',
    groups: []
  },
  {
    id: 'zn9a', cover: 'covers/zn9a.jpg', title: 'Zn9a Studio',
    tag: { en: 'Clothing brand · Logo & branding', fr: 'Marque de vêtements · Logo & branding' },
    short: { en: 'Logo and identity for a clothing brand.', fr: 'Logo et identité d’une marque de vêtements.' },
    intro: { en: 'Logo design and branding for Zn9a, a clothing brand with a raw urban attitude. A bold wordmark, a stacked version for labels and a monochrome system that works on fabric, tags and social media.',
             fr: 'Logo et branding pour Zn9a, une marque de vêtements à l’attitude urbaine et brute. Un logotype fort, une version empilée pour les étiquettes et un système monochrome qui fonctionne sur le textile, les étiquettes et les réseaux.' },
    meta: { client: 'Zn9a Studio', role: { en: 'Brand designer', fr: 'Designer de marque' }, year: '2026', deliv: { en: 'Logo, variations, mockups', fr: 'Logo, déclinaisons, mockups' } },
    groups: []
  },
  {
    id: 'fast-go', cover: 'covers/fast-go.jpg', title: 'Fast Go Delivery',
    tag: { en: 'Branding · Delivery', fr: 'Branding · Livraison' },
    short: { en: 'A fast, friendly identity for a delivery service.', fr: 'Une identité rapide et sympathique pour un service de livraison.' },
    intro: { en: 'Brand identity for Fast Go Delivery — “On time, every time”. A rider and a clock merged into one dynamic mark, a warm orange and purple palette, and a full guideline covering typography, colors, packaging, uniforms and social media.',
             fr: 'Identité visuelle de Fast Go Delivery — « On time, every time ». Un livreur et une horloge réunis dans un logo dynamique, une palette orange et violet, et une charte complète : typographie, couleurs, packaging, tenues et réseaux sociaux.' },
    meta: { client: 'Fast Go Delivery', role: { en: 'Brand designer', fr: 'Designer de marque' }, year: '2026', deliv: { en: 'Logo, guidelines, mockups, posts', fr: 'Logo, charte, mockups, posts' } },
    groups: [
      { t: { en: 'Logo', fr: 'Logo' }, cols: 3, logos: true, imgs: [['logos/fast-go.png', 'Fast Go Delivery']] },
      { t: { en: 'Brand guidelines', fr: 'Charte graphique' }, cols: 1, narrow: true, imgs: [['guides/guidelines-fast-go.jpg', 'Fast Go Delivery · Guidelines']] }
    ]
  },
  {
    id: 'gaming-school', cover: 'covers/gaming-school.jpg', title: 'Gaming School',
    tag: { en: 'Branding · Education', fr: 'Branding · Éducation' },
    short: { en: 'Identity for a platform mixing gaming and learning.', fr: 'Identité d’une plateforme entre gaming et apprentissage.' },
    intro: { en: 'Brand identity for an educational platform that bridges gaming and academic excellence. The logo joins a classical building, a game controller and a graduation cap; the system runs from guidelines to stationery, signage and merchandise.',
             fr: 'Identité d’une plateforme éducative qui relie le gaming et l’excellence académique. Le logo réunit un bâtiment classique, une manette et une toque de diplômé ; le système va de la charte à la papeterie, la signalétique et le merchandising.' },
    meta: { client: { en: 'Concept, not commissioned', fr: 'Concept, non commandé' }, role: { en: 'Brand designer', fr: 'Designer de marque' }, year: '2026', deliv: { en: 'Logo, guidelines, mockups', fr: 'Logo, charte, mockups' } },
    groups: [
      { t: { en: 'Logo', fr: 'Logo' }, cols: 3, logos: true, imgs: [['logos/afc.png', 'Gaming School']] },
      { t: { en: 'Brand guidelines', fr: 'Charte graphique' }, cols: 1, narrow: true, imgs: [['guides/guidelines-gaming-school.jpg', 'Gaming School · Guidelines']] }
    ]
  }
];

/* ---------- "More posters" section (main page) ----------
   c: editorial | concept     wide: true for landscape posters */
var POSTERS = [
  { f: 'youcan-1.jpg', t: 'YouCan · E-commerce (concept)', c: 'concept' },
  { f: 'atelier-post.jpg', t: 'L’art commence ici · Creative workshop', c: 'concept' },
  { f: 'afl-beyond-the-rhythm.jpg', t: 'Beyond the Rhythm · Roots of Morocco', c: 'editorial' },
  { f: 'youcan-2.jpg', t: 'YouCan · E-commerce (concept)', c: 'concept' },
  { f: 'atelier-story.jpg', t: 'The art starts here · Creative workshop', c: 'concept' },
  { f: 'youcan-3.jpg', t: 'YouCan · E-commerce (concept)', c: 'concept' },
  { f: 'afl-fez.jpg', t: 'FEZ · Rooted in History', c: 'editorial' },
  { f: 'afl-language-of-structure.jpg', t: 'The Language of Structure · Mostakbal', c: 'editorial' },
  { f: 'afl-dostoevsky.jpg', t: 'Fyodor Dostoevsky', c: 'editorial' },
  { f: 'simple-bank-landscape.jpg', t: 'Simple · Neobank (concept)', c: 'concept', wide: true },
  { f: 'afl-roots-of-identity.jpg', t: 'جذور الهوية · Roots of identity', c: 'editorial' },
  { f: 'afl-yamal.jpg', t: 'Lamine Yamal', c: 'editorial' },
  { f: 'afl-august.jpg', t: 'Welcome to August', c: 'editorial' },
  { f: 'afl-tajine.jpg', t: 'Tajine · شحال من نكهة', c: 'editorial' },
  { f: 'simple-bank.jpg', t: 'Simple · Neobank (concept)', c: 'concept' },
  { f: 'school-of-the-future.jpg', t: 'School of the Future', c: 'concept' },
  { f: 'afl-darwish.jpg', t: 'Mahmoud Darwish', c: 'editorial', wide: true },
  { f: 'afl-every-child.jpg', t: 'كل طفل عندو فكرة', c: 'editorial' },
  { f: 'afl-change.jpg', t: 'كيف تبدأ التغيير؟', c: 'editorial' },
  { f: 'afl-discovery.jpg', t: 'An Endless Journey of Discovery', c: 'editorial' },
  { f: 'afl-germany-history.jpg', t: 'طريق ألمانيا إلى الهاوية · History', c: 'editorial' },
  { f: 'vision-landscape.jpg', t: 'صحة عينيك · Eye care (concept)', c: 'concept', wide: true }
];

/* ---------- Videos ----------  r = ratio, s = size on the main page */
var VIDEOS = {
  'dar-albasira-motion': { k: 'concept', t: 'Dar Al Basira · Now it’s clear', d: 'Poster in motion · 8 s · 4:5', r: '4/5', s: 't' },
  'sas-motion': { k: 'concept', t: 'SAS · The foundation is everything', d: 'Poster in motion · 12 s · 4:5', r: '4/5', s: 't' },
  'wasl-motion-1': { k: 'concept', t: 'Wasl · Like our own child', d: 'Poster in motion · 8 s · 4:5', r: '4/5', s: 't' },
  'wasl-motion-2': { k: 'concept', t: 'Wasl · Lower the basket', d: 'Poster in motion · 8 s · 4:5', r: '4/5', s: 't' },
  'wasl-motion-3': { k: 'concept', t: 'Wasl · We brought far closer', d: 'Poster in motion · 8 s · 4:5', r: '4/5', s: 't' },
  'wasl-motion-4': { k: 'concept', t: 'Wasl · The guest is here', d: 'Poster in motion · 8 s · 4:5', r: '4/5', s: 't' },
  'n3as-motion': { k: 'concept', t: 'N3as · Five more minutes', d: 'Poster in motion · 8 s · 4:5', r: '4/5', s: 't' },
  'nutella-motion': { k: 'concept', t: 'Nutella · Good morning', d: 'Not official · 8 s · 4:5', r: '4/5', s: 't' },
  'sarout-motion': { k: 'concept', t: 'Sarout · Don’t be afraid', d: 'Poster in motion · 8 s · 4:5', r: '4/5', s: 't' },
  'botola-pro': { k: 'concept', t: 'Botola Pro 2026–27 · Season film', d: 'Concept · unofficial · 16:9', r: '16/9', s: 'f' },
  'reel-stormy': { k: 'personal', t: 'Stormy · “It’s true”', d: 'Kelma Podcast · reel 9:16', r: '9/16', s: 's' },
  'reel-business-talk': { k: 'personal', t: 'Business+ Talk #60', d: 'Podcast reel · 9:16', r: '9/16', s: 't' },
  'inkonnu-music': { k: 'personal', t: 'Inkonnu · “Ana howa ana”', d: 'Farouk Life · reel 9:16', r: '9/16', s: 's' },
  'reel-dizzy-doc': { k: 'personal', t: 'Dizzy Dros · Documentary cut', d: 'Kelma Podcast · 3 angles · 9:16', r: '9/16', s: 't' },
  'reel-pauseflow': { k: 'personal', t: 'Pause Flow · Philosophy', d: 'Farouk Life · reel 9:16', r: '9/16', s: 's' },
  'youcan-ad': { k: 'concept', t: 'YouCan · Motion ad', d: 'Concept ad · unofficial · 9:16', r: '9/16', s: 't' },
  'inwi-5g': { k: 'concept', t: 'inwi · 5G motion ad', d: 'Concept ad · unofficial · 9:16', r: '9/16', s: 't' },
  'aicha-collage-ad': { k: 'concept', t: 'Aicha · Collage ad', d: 'Concept ad · unofficial · 9:16', r: '9/16', s: 's' },
  'aui-open-doors-landscape': { k: 'client', t: 'Open Doors · Main film', d: 'Al Akhawayn · 16:9', r: '16/9', s: 'f' },
  'aui-open-doors-story': { k: 'client', t: 'Open Doors · Story', d: 'Al Akhawayn · 9:16', r: '9/16', s: 't' },
  'aui-morocco-canada': { k: 'client', t: 'Morocco vs Canada', d: 'Al Akhawayn · 9:16', r: '9/16', s: 't' },
  'montagnes-02': { k: 'client', t: 'Pizza in the making', d: 'Les Montagnes · 9:16', r: '9/16', s: 't' },
  'aui-open-doors-portrait': { k: 'client', t: 'Open Doors · Post', d: 'Al Akhawayn · 4:5', r: '4/5', s: 's' },
  'aui-throne-day': { k: 'client', t: 'Throne Day', d: 'Al Akhawayn · 4:5', r: '4/5', s: 's' },
  'aui-throne-day-2': { k: 'client', t: 'Throne Day · Gold', d: 'Al Akhawayn · 4:5', r: '4/5', s: 's' },
  'montagnes-01': { k: 'client', t: 'Cocktails & kitchen', d: 'Les Montagnes · 16:9', r: '16/9', s: 'w' },
  'montagnes-03': { k: 'client', t: 'Cocktails', d: 'Les Montagnes · 16:9', r: '16/9', s: 'w' },
  'afc-film-1': { k: 'client', t: 'AFC · Film 01', d: 'AI fashion film · 1:1', r: '1/1', s: 't' },
  'afc-film-2': { k: 'client', t: 'AFC · Film 02', d: 'AI fashion film · 1:1', r: '1/1', s: 't' },
  'afc-film-3': { k: 'client', t: 'AFC · Film 03', d: 'AI fashion film · 1:1', r: '1/1', s: 't' }
};
/* BEFORE / AFTER — template: add an entry, put <id>-before.mp4 / <id>-after.mp4 (+ .jpg posters) in assets/video.
   cuts = the pieces of the raw clip kept in the edit, in frames [start, end) at fps — lets the raw follow the edit. */
var BEFORE_AFTER = [
  {
    id: 'twins', title: 'Twins', r: '9/16', fps: 25, v: '-v2',
    tag: { en: 'Talking-head reel · After Effects', fr: 'Reel face caméra · After Effects' },
    intro: { en: 'A raw phone clip turned into a reel that holds attention: tighter pacing, animated Arabic captions, depth and a branded finish.',
             fr: 'Un clip brut filmé au téléphone transformé en reel qui retient l’attention : rythme resserré, sous-titres arabes animés, profondeur et une fin signée.' },
    cuts: [[0, 81], [90, 159], [170, 288], [298, 400], [411, 492], [501, 523], [537, 668], [682, 702]],
    steps: [
      { en: 'Pause cut — 7 silences removed', fr: 'Montage des pauses — 7 silences supprimés' },
      { en: 'Clean-up — old logo removed, banding fixed', fr: 'Nettoyage — ancien logo retiré, banding corrigé' },
      { en: 'Arabic captions revealed word by word', fr: 'Sous-titres arabes révélés mot par mot' },
      { en: 'Numbers placed behind the speaker (person matte)', fr: 'Chiffres placés derrière l’orateur (masque de détourage)' },
      { en: 'Camera moves — wide / close on key words', fr: 'Mouvements de caméra — large / serré sur les mots clés' },
      { en: 'Colour grade — darker, cooler background', fr: 'Étalonnage — fond plus sombre et plus froid' },
      { en: 'Sound design — SFX on key moments', fr: 'Sound design — SFX sur les moments clés' },
      { en: 'End card — animated OUAFI logo', fr: 'Carton de fin — logo OUAFI animé' }
    ]
  },
  {
    id: 'nike-lmarka', title: 'Nike · Lmarka EP01', r: '9/16', fps: 30,
    tag: { en: 'YouTube series hook · After Effects', fr: 'Hook de série YouTube · After Effects' },
    labels: { before: { en: 'voice only', fr: 'voix seule' }, after: { en: 'motion design', fr: 'motion design' } },
    intro: { en: 'The hook of “Lmarka”, a YouTube series in Moroccan Darija about how big brands really work. I started with nothing but a voice-over and built every frame on top of it: each word, cut and sound timed to the voice.',
             fr: 'Le hook de « Lmarka », une série YouTube en darija marocaine sur le fonctionnement des grandes marques. Je suis parti d’une simple voix off et j’ai construit chaque image dessus : chaque mot, chaque coupe et chaque son calés sur la voix.' },
    link: { url: 'https://youtu.be/P8TF1Im0Ywg', en: 'Watch the full episode on YouTube', fr: 'Voir l’épisode complet sur YouTube' },
    steps: [
      { en: 'Script and research written in Darija', fr: 'Script et recherche écrits en darija' },
      { en: 'AI voice-over, directed line by line', fr: 'Voix off IA, dirigée phrase par phrase' },
      { en: 'Art direction — archive collage: aged paper, cut-out photos, tape', fr: 'Direction artistique — collage d’archives : papier vieilli, photos découpées, scotch' },
      { en: 'Kinetic Arabic typography synced to every word', fr: 'Typographie arabe animée, calée sur chaque mot' },
      { en: 'Camera moves and transitions on the beats', fr: 'Mouvements de caméra et transitions sur le rythme' },
      { en: 'Sound design and music mix under the voice', fr: 'Sound design et mixage de la musique sous la voix' },
      { en: '16:9 for YouTube and 9:16 for Reels from one timeline', fr: '16:9 pour YouTube et 9:16 pour les Reels depuis une seule timeline' }
    ]
  }
];
/* Motion section: groups shown as scrollable rows */
var MOTION_GROUPS = [
  { t: { en: 'Posters in motion', fr: 'Affiches animées' }, s: { en: 'My own posters, moving, with sound made for each one.', fr: 'Mes propres affiches, animées, avec un son créé pour chacune.' },
    items: ['dar-albasira-motion', 'wasl-motion-3', 'sas-motion', 'wasl-motion-4', 'sarout-motion', 'nutella-motion', 'n3as-motion'] },
  { t: { en: 'Podcast reels', fr: 'Reels podcast' }, s: { en: 'Interviews cut into short reels: motion on every word.', fr: 'Des interviews montées en reels courts : du motion sur chaque mot.' },
    items: ['reel-business-talk', 'reel-dizzy-doc', 'reel-stormy', 'inkonnu-music', 'reel-pauseflow'] },
  { t: { en: 'Ads & concepts', fr: 'Pubs & concepts' }, s: { en: 'Brand films and ads, made as concepts.', fr: 'Films de marque et pubs, réalisés en concept.' },
    items: ['botola-pro', 'youcan-ad', 'inwi-5g', 'aicha-collage-ad'] },
  { t: { en: 'Client work', fr: 'Travail client' }, s: { en: 'Campaign motion and social videos delivered to clients.', fr: 'Motion de campagne et vidéos social livrées aux clients.' },
    items: ['aui-open-doors-landscape', 'aui-open-doors-story', 'aui-morocco-canada', 'aui-open-doors-portrait', 'aui-throne-day', 'aui-throne-day-2', 'montagnes-02', 'montagnes-01', 'montagnes-03'] }
];
var MAIN_REEL = ['dar-albasira-motion', 'wasl-motion-3', 'sas-motion', 'wasl-motion-4', 'sarout-motion', 'nutella-motion', 'n3as-motion', 'botola-pro', 'reel-business-talk', 'youcan-ad', 'inwi-5g', 'reel-dizzy-doc', 'aicha-collage-ad', 'reel-stormy', 'inkonnu-music', 'reel-pauseflow', 'aui-open-doors-landscape', 'aui-open-doors-story', 'aui-morocco-canada', 'montagnes-02', 'aui-open-doors-portrait', 'aui-throne-day', 'aui-throne-day-2', 'montagnes-01', 'montagnes-03'];

var LOGOS = [
  { f: 'hina-sushi.png', go: 'hina-sushi', t: 'Hina Sushi', k: { en: 'Restaurant', fr: 'Restaurant' }, c: '#000000' },
  { f: 'neostreet.png', url: 'https://instagram.com/neostreet__', t: 'NeoStreet', k: { en: 'Streetwear', fr: 'Streetwear' }, c: '#FFFFFF' },
  { f: 'afc.png', go: 'gaming-school', t: 'Gaming School', k: { en: 'Education', fr: 'Éducation' }, c: '#FFFFFF' },
  { f: 'fast-go.png', go: 'fast-go', t: 'Fast Go Delivery', k: { en: 'Delivery', fr: 'Livraison' }, c: '#FCEEDB' },
  { f: 'sawdaa.png', go: 'sawdaa', t: 'Sawdaa', k: { en: 'Coffee house', fr: 'Café' }, c: '#490B0C' },
  { f: 'berbere.png', go: 'berbere', t: 'Berbère', k: { en: 'Restaurant', fr: 'Restaurant' }, c: '#FFFFFF' },
  { f: 'mini-puzzle.png', guide: 'guidelines-mini-puzzle.jpg', t: 'Mini Puzzle', k: { en: 'Kids brand', fr: 'Marque enfants' }, c: '#E6E7E8' }
];
var ZN9A_LOGO = { t: 'Zn9a Studio', k: { en: 'Clothing', fr: 'Vêtements' } };

var GUIDES = [
  { f: 'hina-sushi-board-v3.jpg', t: 'Hina Sushi' },
  { f: 'guidelines-berbere-2026.jpg', t: 'Berbère' },
  { f: 'guidelines-gaming-school.jpg', t: 'Gaming School' },
  { f: 'guidelines-mini-puzzle.jpg', t: 'Mini Puzzle' },
  { f: 'guidelines-fast-go.jpg', t: 'Fast Go Delivery' }
];

/* ---------- Interface text (EN / FR) ---------- */
var I18N = {
  en: {},
  fr: {
    'nav.work': 'Projets', 'nav.posters': 'Affiches', 'nav.motion': 'Motion', 'nav.identity': 'Identité', 'nav.about': 'À propos', 'nav.contact': 'Contact',
    'hero.available': 'Disponible en freelance &amp; CDI', 'hero.role': 'Graphiste &amp; Monteur vidéo',
    'hero.lead': 'Designer créatif spécialisé en identité visuelle, branding, contenu digital et motion design — je transforme les idées en visuels qui arrêtent le regard.',
    'hero.intern': 'Stagiaire designer @ <b>Al Akhawayn University</b>', 'hero.cta1': 'Voir mon travail', 'hero.cta2': 'Discutons', 'hero.badge': 'Designer · Monteur',
    'f.based': 'Basé à', 'f.intern': 'Stage', 'f.langs': 'Langues', 'f.langsv': 'Arabe, anglais, français, allemand', 'f.tools': 'Outils',
    'clients.title': 'Marques &amp; institutions pour lesquelles j’ai travaillé',
    'st.projects': 'Projets présentés', 'st.posters': 'Affiches réalisées', 'st.videos': 'Vidéos &amp; motion', 'st.logos': 'Identités de marque',
    'work.title': 'Projets sélectionnés', 'work.sub': 'Chaque projet s’ouvre sur sa propre page avec tous les détails.',
    'posters.title': 'Autres affiches', 'posters.sub': 'Séries éditoriales et pubs concept. Cliquez sur une affiche pour l’agrandir.',
    'motion.title': 'Motion &amp; vidéo', 'motion.sub': 'After Effects &amp; Premiere Pro. Cliquez sur une vidéo pour la lancer.',
    'id.title': 'Logos &amp; identité', 'id.sub': 'Les logos que j’ai créés et les chartes graphiques qui les accompagnent.', 'id.guides': 'Chartes graphiques',
    'pr.title': 'Ma méthode', 'pr.sub': 'Un process clair, de votre brief aux fichiers finaux.',
    'pr.1t': 'Brief', 'pr.1': 'On parle de votre marque, de votre public et de votre objectif.',
    'pr.2t': 'Concept', 'pr.2': 'Recherche, moodboard et une direction créative claire.',
    'pr.3t': 'Design', 'pr.3': 'Visuels, animation et retours jusqu’au bon résultat.',
    'pr.4t': 'Livraison', 'pr.4': 'Fichiers finaux prêts pour l’impression, les réseaux et le web.',
    'ab.title': 'À propos &amp; services', 'ab.big': 'Graphiste et monteur vidéo attentif à chaque détail.',
    'ab.p1': 'Je suis passionné par la transformation d’idées en expériences visuelles fortes, avec créativité, précision et souci du détail. Pendant mon stage à l’<strong>Université Al Akhawayn</strong>, j’ai conçu les campagnes du campus — Open Doors, fêtes nationales, événements et forums — en print, réseaux sociaux et motion.',
    'ab.p2': 'Je travaille aussi avec des restaurants, des cafés et des marques de mode, et je gère ma propre marque de streetwear, <strong>NeoStreet</strong>.',
    'ab.tools': 'Outils', 'ab.langs': 'Langues', 'l.ar': 'Arabe', 'l.en': 'Anglais', 'l.fr': 'Français', 'l.de': 'Allemand',
    'sv.1': 'Identité de marque', 'sv.1d': 'Logos, chartes, papeterie', 'sv.2': 'Digital &amp; réseaux sociaux', 'sv.2d': 'Feeds, posts, stories, campagnes',
    'sv.3': 'Print &amp; édition', 'sv.3d': 'Affiches, menus, invitations', 'sv.4': 'Vidéo &amp; motion design', 'sv.4d': 'Affiches animées, reels, pubs',
    'sv.5': 'Direction artistique', 'sv.5d': 'Du concept à la livraison', 'sv.6': 'Retouche photo', 'sv.6d': 'Retouche &amp; photomontage',
    'ct.open': 'Ouvert aux nouveaux projets &amp; postes', 'ct.title': 'Une marque<br>à <em>construire ?</em>',
    'ct.phone': 'Téléphone', 'ct.copy': 'Copier', 'ct.mail': 'M’envoyer un email',
    'foot.role': 'Graphiste &amp; Monteur vidéo · Azrou, Maroc', 'foot.top': 'Haut de page ↑',
    'cs.back': 'Tous les projets', 'id.title2': 'Logos &amp; marques', 'm.ba': 'Avant / après', 'm.bas': 'Du clip brut au montage final, coupe par coupe.'
  }
};
var UI = {
  en: { view: 'View project', all: 'All', editorial: 'Editorial series', concept: 'Concept ads', client: 'Client', role: 'Role', year: 'Year', deliv: 'Deliverables', next: 'Next project', video: 'Video', copied: 'Copied ✓', fail: 'Copy failed', of: 'of', feat: 'Featured experience · Internship', case: 'View the case study', ba: 'Before / After', before: 'Before', after: 'After', raw: 'raw footage', edit: 'final edit', play: 'Play both', pause: 'Pause', sound: 'Sound', did: 'What I did', kclient: 'Client', kconcept: 'Concept', kpersonal: 'Personal', showAll: 'Show all posters', showLess: 'Show less', swipe: 'Scroll' },
  fr: { view: 'Voir le projet', all: 'Tout', editorial: 'Séries éditoriales', concept: 'Pubs concept', client: 'Client', role: 'Rôle', year: 'Année', deliv: 'Livrables', next: 'Projet suivant', video: 'Vidéo', copied: 'Copié ✓', fail: 'Échec', of: 'sur', feat: 'Expérience phare · Stage', case: 'Voir l’étude de cas', ba: 'Avant / Après', before: 'Avant', after: 'Après', raw: 'vidéo brute', edit: 'montage final', play: 'Lire les deux', pause: 'Pause', sound: 'Son', did: 'Ce que j’ai fait', kclient: 'Client', kconcept: 'Concept', kpersonal: 'Perso', showAll: 'Voir toutes les affiches', showLess: 'Voir moins', swipe: 'Défiler' }
};

/* =========================================================
   HELPERS
   ========================================================= */
var root = document.documentElement;
var lang = root.lang === 'fr' ? 'fr' : 'en';
function tr(v) { return v == null ? '' : (typeof v === 'string' ? v : (v[lang] || v.en)); }
function u(k) { return UI[lang][k]; }
function pad(n) { return (n < 10 ? '0' : '') + n; }
function kindHTML(k) { return k ? '<em class="kind ' + k + '">' + u('k' + k) + '</em>' : ''; }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function $(id) { return document.getElementById(id); }

/* =========================================================
   RENDER — main page
   ========================================================= */
function renderClients() {
  var html = CLIENTS.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('');
  $('clients').innerHTML = html + html;
}

function pages() { return PROJECTS.filter(function (p) { return !p.external; }); }

function renderFeatured() {
  if (!$('featured')) return;
  var p = PROJECTS.filter(function (x) { return x.featured; })[0]; if (!p) return;
  $('featured').innerHTML =
    '<div class="ft-text">' +
      '<p class="ft-kicker"><img src="' + A + 'logos/al-akhawayn.png" alt="" class="ft-logo">' + u('feat') + '</p>' +
      '<h2 class="ft-title">' + esc(p.title) + '</h2>' +
      '<p class="ft-role">' + esc(tr(p.meta.role)) + ' · Ifrane</p>' +
      '<p class="ft-intro">' + esc(tr(p.intro)) + '</p>' +
      '<dl class="ft-nums">' + p.numbers.map(function (n) { return '<div><dt>' + esc(n[0]) + '</dt><dd>' + esc(tr(n[1])) + '</dd></div>'; }).join('') + '</dl>' +
      '<ul class="ft-camps">' + p.campaigns.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
      '<a class="btn ft-btn" href="#project/' + p.id + '">' + u('case') + ' →</a>' +
    '</div>' +
    '<a class="ft-img" href="#project/' + p.id + '" aria-label="' + esc(p.title) + '"><img src="' + A + p.cover + '" alt="' + esc(p.title) + '" loading="lazy" width="1410" height="1057"></a>';
}

/* every poster of a project (from its groups), for the card strip + lightbox */
function projectWork(p) {
  var seen = {}, imgs = [], vids = 0;
  (p.groups || []).forEach(function (g) {
    if (g.videos) vids += g.videos.length;
    if (g.logos || !g.imgs) return;
    g.imgs.forEach(function (im) {
      if (im[0].indexOf('work/') !== 0 || seen[im[0]]) return;
      seen[im[0]] = 1; imgs.push({ f: im[0].slice(5), t: im[1] });
    });
  });
  return { imgs: imgs, vids: vids, p: p };
}
function countLabel(w) {
  if (w.p && w.p.count) return tr(w.p.count);
  var fr = lang === 'fr', out = [];
  if (w.imgs.length) out.push(w.imgs.length + ' ' + (fr ? 'affiche' : 'poster') + (w.imgs.length > 1 ? 's' : ''));
  if (w.vids) out.push(w.vids + ' ' + (fr ? 'vidéo' : 'video') + (w.vids > 1 ? 's' : ''));
  if (!out.length && w.p) {
    (w.p.groups || []).forEach(function (g) {
      if (g.logos) out.push('Logo');
      else if (g.narrow) out.push(fr ? 'Charte graphique' : 'Brand guidelines');
    });
  }
  return out.join(' · ');
}
var SHOW = 5;
function renderProjects() {
  $('projects').innerHTML = PROJECTS.map(function (p, i) {
    if (HOME.indexOf(p.id) < 0) return '';
    var href = p.external ? p.external + '" target="_blank" rel="noopener' : '#project/' + p.id;
    var w = projectWork(p), cnt = countLabel(w);
    var strip = '';
    if (w.imgs.length) {
      var show = w.imgs.slice(0, SHOW), more = w.imgs.length - show.length;
      strip = '<div class="p-strip" role="list">' + show.map(function (im, k) {
        var last = more > 0 && k === show.length - 1;
        return last
          ? '<a class="p-th more" role="listitem" href="#project/' + p.id + '"><img src="' + A + 'thumbs/' + im.f + '" alt="" loading="lazy"><span>+' + (more + 1) + '</span></a>'
          : '<button type="button" class="p-th" role="listitem" data-p="' + i + '" data-k="' + k + '" aria-label="' + esc(im.t) + '"><img src="' + A + 'thumbs/' + im.f + '" alt="' + esc(im.t) + '" loading="lazy"></button>';
      }).join('') + '</div>';
    }
    return '<article class="project-wrap" data-rv><a class="project" href="' + href + '">' +
      '<div class="p-img"><img src="' + A + p.cover + '" alt="' + esc(p.title) + '" loading="lazy" width="1410" height="1057">' +
      (cnt ? '<span class="p-count">' + cnt + '</span>' : '') +
      '<span class="p-open">' + (p.external ? 'Instagram ↗' : u('view') + ' →') + '</span></div>' +
      '<div class="p-meta"><span class="p-num">' + pad(HOME.indexOf(p.id) + 1) + '</span><span class="p-tag">' + esc(tr(p.tag)) + kindHTML(KIND[p.id]) + '</span>' +
      '<h3>' + esc(p.title) + '</h3><p>' + esc(tr(p.short)) + '</p></div></a>' + strip + '</article>';
  }).join('');
}
$('projects').addEventListener('click', function (e) {
  var t = e.target.closest('button.p-th'); if (!t) return;
  var p = PROJECTS[+t.dataset.p];
  openLB(projectWork(p).imgs.map(function (im) { return { src: A + 'work/' + im.f, t: im.t.indexOf(p.title) === 0 ? im.t : p.title + ' — ' + im.t }; }), +t.dataset.k);
});

var curFilter = 'all';
function renderPosters() {
  var cats = ['all', 'editorial', 'concept'];
  $('filters').innerHTML = cats.map(function (c) {
    var n = c === 'all' ? POSTERS.length : POSTERS.filter(function (p) { return p.c === c; }).length;
    return '<button type="button" data-f="' + c + '" aria-pressed="' + (c === curFilter) + '">' + u(c) + '<sup>' + n + '</sup></button>';
  }).join('');
  $('wall').innerHTML = POSTERS.map(function (p, i) {
    var hide = curFilter !== 'all' && p.c !== curFilter;
    return '<figure class="tile' + (p.wide ? ' wide' : '') + (hide ? ' hide' : '') + '" data-i="' + i + '" data-cat="' + p.c + '" tabindex="0" role="button" aria-label="' + esc(p.t) + '">' +
      '<img src="' + A + 'work/' + p.f + '" alt="' + esc(p.t) + '" loading="lazy" decoding="async"><figcaption>' + esc(p.t) + '</figcaption></figure>';
  }).join('');
  wallState();
}
var wallOpen = false;
function wallState() {
  var many = curFilter === 'all' && POSTERS.length > 7;
  $('wall').classList.toggle('clamped', many && !wallOpen);
  $('wallMore').hidden = !many;
  $('wallMore').textContent = wallOpen ? u('showLess') : u('showAll') + ' (' + POSTERS.length + ')';
}
$('wallMore').addEventListener('click', function () {
  wallOpen = !wallOpen; wallState();
  if (!wallOpen) $('posters').scrollIntoView({ behavior: 'smooth' });
});
function setFilter(id) {
  curFilter = id; wallState();
  $('filters').querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.f === id ? 'true' : 'false'); });
  $('wall').querySelectorAll('.tile').forEach(function (t) {
    var show = id === 'all' || t.dataset.cat === id;
    t.classList.toggle('hide', !show);
    if (show) { t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop'); }
  });
}

function clipHTML(key, size) {
  var v = VIDEOS[key];
  return '<figure class="clip ' + size + '" data-rv><div class="screen" style="aspect-ratio:' + v.r + '" tabindex="0" role="button" aria-label="Play ' + esc(v.t) + '" data-src="' + A + 'video/' + key + '.mp4">' +
    '<img src="' + A + 'video/' + key + '.jpg" alt="" loading="lazy"><span class="lbl">' + u('video') + '</span><span class="play"></span></div>' +
    '<figcaption><b>' + esc(v.t) + '</b><span>' + kindHTML(v.k) + esc(v.d) + '</span></figcaption></figure>';
}
function ratio(r) { var a = r.split('/'); return (+a[0] / +a[1]).toFixed(4); }
function renderReel() {
  $('mgroups').innerHTML = MOTION_GROUPS.map(function (g, gi) {
    return '<div class="m-group" data-rv><div class="m-head"><h3>' + esc(tr(g.t)) + '</h3><p>' + esc(tr(g.s)) + '</p>' +
      '<div class="m-nav"><button type="button" class="m-arrow" data-g="' + gi + '" data-d="-1" aria-label="Previous">←</button><button type="button" class="m-arrow" data-g="' + gi + '" data-d="1" aria-label="Next">→</button></div></div>' +
      '<div class="m-row" id="mrow' + gi + '">' + g.items.map(function (k) {
        return clipHTML(k, 'row').replace('class="clip row"', 'class="clip row" style="--ar:' + ratio(VIDEOS[k].r) + '"');
      }).join('') + '</div></div>';
  }).join('');
}
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('.m-arrow'); if (!b) return;
  var row = $('mrow' + b.dataset.g); row.scrollBy({ left: +b.dataset.d * row.clientWidth * 0.8, behavior: 'smooth' });
});

function renderIdentity() {
  var tiles = LOGOS.map(function (l, i) {
    var href = l.go ? '#project/' + l.go : (l.url || '');
    var open = href ? '<a class="mark" href="' + href + '"' + (l.url ? ' target="_blank" rel="noopener"' : '') + ' style="--c:' + l.c + '">' : '<button type="button" class="mark" data-guide="' + i + '" style="--c:' + l.c + '">';
    var close = href ? '</a>' : '</button>';
    return '<figure class="logo-tile" data-rv>' + open + '<img src="' + A + 'logos/' + l.f + '" alt="' + esc(l.t) + ' logo" loading="lazy">' + close + '<figcaption><b>' + esc(l.t) + '</b><span>' + esc(tr(l.k)) + '</span></figcaption></figure>';
  });
  tiles.push('<figure class="logo-tile" data-rv><a class="mark" href="#project/zn9a" style="--c:#0B0B0C;color:#fff;text-decoration:none"><span style="font:800 clamp(18px,2vw,28px)/1 var(--display);letter-spacing:.02em">ZN9A<sup style="font-size:.4em">®</sup></span></a><figcaption><b>' + ZN9A_LOGO.t + '</b><span>' + esc(tr(ZN9A_LOGO.k)) + '</span></figcaption></figure>');
  $('logoGrid').innerHTML = tiles.join('');
}
$('logoGrid').addEventListener('click', function (e) {
  var g = e.target.closest('[data-guide]'); if (!g) return;
  var l = LOGOS[+g.dataset.guide]; openLB([{ src: A + 'guides/' + l.guide, t: l.t + ' · Guidelines', tall: true }], 0);
});

function renderStats() {
  var posters = POSTERS.length;
  PROJECTS.forEach(function (p) { p.groups.forEach(function (g) { if (g.imgs && !g.logos && !g.narrow && !g.noCount) posters += g.imgs.length; }); });
  $('stProjects').textContent = PROJECTS.length;
  $('stPosters').textContent = posters + '+';
  $('stVideos').textContent = Object.keys(VIDEOS).length;
  $('stLogos').textContent = LOGOS.length + 2;
}

function applyI18n() {
  root.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    if (!el.dataset.en) el.dataset.en = el.innerHTML;
    var v = lang === 'fr' ? I18N.fr[el.dataset.i18n] : null;
    el.innerHTML = v || el.dataset.en;
  });
  $('lang').textContent = lang === 'fr' ? 'EN' : 'FR';
}

function renderAll() {
  applyI18n(); renderClients(); renderFeatured(); renderProjects(); renderPosters(); renderReel(); renderBA(); renderIdentity(); renderStats();
  observeReveal();
  if (caseOpen) openCase(caseOpen, true);
}

/* =========================================================
   PROJECT PAGE
   ========================================================= */
var caseView = $('caseView'), caseBody = $('caseBody'), caseOpen = null, caseImgs = [];
/* a project page as one continuous presentation: boards stacked edge to edge, real text so it stays readable on a phone */
function boardsHTML(p) {
  function pic(src, t, cls, first) {
    var k = caseImgs.length; caseImgs.push({ src: A + src, t: t });
    return '<img class="' + (cls || '') + '" data-ci="' + k + '" tabindex="0" role="button" src="' + A + src + '" alt="' + esc(t) + '"' + (first ? '' : ' loading="lazy"') + '>';
  }
  function sign(b) { return b.sign ? '<img class="bd-sign" src="' + A + b.sign + '" alt="Ouafi. Beyond the visible">' : ''; }   /* small designer logo, top left */
  return '<h1 class="bd-h1">' + esc(p.title) + '</h1><div class="bds' + (p.theme ? ' ' + p.theme : '') + '">' + p.boards.map(function (b) {
    if (b.k === 'cover') return '<section class="bd bd-cover"><picture><source media="(max-width:820px)" srcset="' + A + b.small + '">' + pic(b.img, b.t, '', true) + '</picture></section>';
    if (b.k === 'full') return '<section class="bd bd-full">' + pic(b.img, b.t) + '</section>';
    if (b.k === 'idea') return '<section class="bd bd-idea">' + sign(b) + '<h2>' + tr(b.h) + '</h2><div class="bd-facts">' + b.facts.map(function (f) { return '<div><h3>' + esc(tr(f[0])) + '</h3><p>' + esc(tr(f[1])) + '</p></div>'; }).join('') + '</div></section>';
    if (b.k === 'poster') return '<section class="bd bd-poster' + (b.dark ? ' dark' : '') + '">' + pic(b.img, tr(b.h)) + '<div class="bd-txt"><div class="bd-top"><span>' + b.n + '</span><span>' + esc(tr(b.tag)) + '</span></div><div><h2>' + esc(tr(b.h)) + '</h2><p>' + esc(tr(b.p)) + '</p></div></div></section>';
    if (b.k === 'system') return '<section class="bd bd-system"><div class="bd-colors">' + b.colors.map(function (c) { return '<div style="background:' + c[0] + '"' + (c[2] ? ' class="lt"' : '') + '><span>' + esc(tr(c[1])) + '</span><span>' + c[0] + '</span></div>'; }).join('') + '</div><div class="bd-type">' +
      b.type.map(function (t, i) { return '<div><img class="bd-t' + (i + 1) + '" src="' + A + t[0] + '" alt="' + t[2] + '" loading="lazy"><span>' + esc(tr(t[1])) + '</span></div>'; }).join('') +
      '<div class="bd-logo"><span>' + tr(b.logo[1]) + '</span><img src="' + A + b.logo[0] + '" alt="' + b.logo[2] + '" loading="lazy"></div></div></section>';
    if (b.k === 'motion') return '<section class="bd bd-poster bd-motion"><div class="screen" tabindex="0" role="button" aria-label="Play ' + esc(VIDEOS[b.v].t) + '" data-src="' + A + 'video/' + b.v + '.mp4"><img src="' + A + 'video/' + b.v + '.jpg" alt="' + esc(VIDEOS[b.v].t) + '" loading="lazy"><span class="play"></span></div>' +
      '<div class="bd-txt"><div class="bd-top"><span>Motion</span><span>' + esc(tr(b.dur || { en: '8 s, with sound', fr: '8 s, avec le son' })) + '</span></div><div><h2>' + esc(tr(b.h)) + '</h2><p>' + esc(tr(b.p)) + '</p></div></div></section>';
    if (b.k === 'scene') return '<section class="bd bd-scene' + (b.low ? ' low' : '') + '">' + pic(b.img, b.t) + sign(b) + '<h2>' + tr(b.h) + '</h2></section>';
    if (b.k === 'shot') return '<section class="bd bd-shot ' + b.cls + '">' + pic(b.img, b.t, '', b === p.boards[0]) + sign(b) + '<div class="bd-cap">' + b.cap.map(function (c) { return '<span>' + esc(tr(c)) + '</span>'; }).join('') + '</div></section>';
    if (b.k === 'pair') return '<section class="bd bd-pair">' + b.items.map(function (x) { return '<div>' + pic(x[0], tr(x[1])) + '<h2>' + esc(tr(x[1])) + '</h2><p>' + esc(tr(x[2])) + '</p></div>'; }).join('') + '</section>';
    if (b.k === 'letters') return '<section class="bd bd-letters"><div><h2>' + esc(tr(b.h)) + '</h2><p>' + esc(tr(b.p)) + '</p></div>' + pic(b.img, b.t) + '</section>';
    if (b.k === 'night') return '<section class="bd bd-night"><div class="bn-colors">' + b.colors.map(function (c) { return '<div style="background:' + c[0] + '"' + (c[2] ? ' class="lt"' : '') + '><span>' + esc(tr(c[1])) + '</span><span>' + c[0] + '</span></div>'; }).join('') + '</div><div class="bn-type"><div><div class="bn-logo" dir="rtl"><img src="' + A + b.logo[0] + '" alt=""><b lang="ar">' + b.logo[1] + '</b></div><span>' + esc(tr(b.logo[2])) + '</span></div>' +
      b.type.map(function (t, i) { return '<div><div class="bn-t' + (i + 1) + '" dir="rtl" lang="ar">' + t[0] + '</div><span>' + esc(tr(t[1])) + '</span></div>'; }).join('') + '</div></section>';
    /* Nutella boards */
    function hd() { return '<div class="n-h"><h2>' + tr(b.h) + '</h2><p>' + esc(tr(b.p)) + '</p></div>'; }
    function cap(c) { return '<div class="bd-cap">' + c.map(function (x) { return '<span>' + esc(tr(x)) + '</span>'; }).join('') + '</div>'; }
    if (b.k === 'nCover') return '<section class="bd n-cover"><img class="n-ou" src="' + A + b.logo + '" alt="Ouafi. Beyond the visible"><img class="n-w" src="' + A + b.word + '" alt="nutella">' + b.c.map(function (x, i) { return '<span class="c' + i + '">' + esc(tr(x)) + '</span>'; }).join('') + '</section>';
    if (b.k === 'sCover') return '<section class="bd s-cover">' + pic(b.img, b.t || 'SAS', '', true) + '<img class="s-ou" src="' + A + b.logo + '" alt="Ouafi. Beyond the visible"><div class="s-c">' + b.c.map(function (x, i) { return '<span class="c' + i + '">' + esc(tr(x)) + '</span>'; }).join('') + '</div></section>';
    if (b.k === 'sDay') return '<section class="bd s-day">' + hd() + '<div class="s-d">' + b.items.map(function (x) { return '<div>' + pic(x[0], tr(x[1])) + '<p>' + esc(tr(x[1])) + '</p></div>'; }).join('') + '</div></section>';
    /* Al Akhawayn boards */
    function rows(l) { return l.map(function (r) { return '<div class="a-r">' + r.map(function (x) { return '<div style="--r:' + x[2] + '">' + pic(x[0], x[1]) + '</div>'; }).join('') + '</div>'; }).join(''); }
    if (b.k === 'aCover') return '<section class="bd a-cover"><picture><source media="(max-width:820px)" srcset="' + A + b.small + '">' + pic(b.img, b.t, '', true) + '</picture><img class="a-ou" src="' + A + b.logo + '" alt="Ouafi. Beyond the visible"><p>' + b.c.map(function (x) { return '<span>' + esc(tr(x)) + '</span>'; }).join('') + '</p></section>';
    if (b.k === 'aIdea') return '<section class="bd a-idea"><div><h2>' + tr(b.h) + '</h2><div class="a-f">' + b.facts.map(function (f) { return '<div><h3>' + esc(tr(f[0])) + '</h3><p>' + esc(tr(f[1])) + '</p></div>'; }).join('') + '</div></div>' + pic(b.img, 'Open Doors · 4th July') + '</section>';
    if (b.k === 'aRows') return '<section class="bd a-rows ' + b.cls + '">' + hd() + rows(b.rows) + '</section>';
    if (b.k === 'aAround') return '<section class="bd a-around"><div><h2>' + tr(b.h) + '</h2><p>' + esc(tr(b.p)) + '</p></div>' + b.imgs.map(function (x) { return pic(x[0], x[1]); }).join('') + '</section>';
    if (b.k === 'aVids') return '<section class="bd a-rows a-vids ' + b.cls + '"><div class="a-r">' + b.vids.map(function (v) { return '<div style="--r:' + v[1].toFixed(4) + '"><div class="screen" tabindex="0" role="button" aria-label="Play ' + esc(VIDEOS[v[0]].t) + '" data-src="' + A + 'video/' + v[0] + '.mp4"><img src="' + A + 'video/' + v[0] + '.jpg" alt="' + esc(VIDEOS[v[0]].t) + '" loading="lazy"><span class="play"></span></div></div>'; }).join('') + '</div></section>';
    if (b.k === 'wFilms') return '<section class="bd w-films">' + hd() + '<div class="w-v">' + b.vids.map(function (v) { return '<div><div class="screen" tabindex="0" role="button" aria-label="Play ' + esc(VIDEOS[v[0]].t) + '" data-src="' + A + 'video/' + v[0] + '.mp4"><img src="' + A + 'video/' + v[0] + '.jpg" alt="' + esc(VIDEOS[v[0]].t) + '" loading="lazy"><span class="play"></span></div><p>' + esc(tr(v[1])) + '</p></div>'; }).join('') + '</div></section>';
    if (b.k === 'nThree') return '<section class="bd n-three">' + b.imgs.map(function (x) { return pic(x, 'Poster', '', true); }).join('') + '</section>';
    if (b.k === 'nBecome') return '<section class="bd n-become">' + hd() + '<div class="n-row">' + b.items.map(function (x) { return '<div><div class="n-im"><img src="' + A + x[0] + '" alt="' + x[1] + '" loading="lazy"></div><h3>' + x[1] + '</h3><p>' + esc(tr(x[2])) + '</p></div>'; }).join('') + '</div></section>';
    if (b.k === 'nOne') return '<section class="bd n-one' + (b.r ? ' r' : '') + (b.n ? ' s' + b.n : '') + '">' + pic(b.img, b.t, 'n-p') + '<div class="n-tx"><div><h2>' + (b.h ? tr(b.h) : esc(b.t)) + '</h2><p>' + esc(tr(b.p)) + '</p></div><div class="n-el">' + b.el.map(function (x) { return '<div>' + pic(x[0], tr(x[1])) + '<p>' + esc(tr(x[1])) + '</p></div>'; }).join('') + '</div></div></section>';
    if (b.k === 'nSteps') return '<section class="bd n-red n-steps">' + hd() + '<div class="n-pp">' + b.imgs.map(function (x) { return pic(x, tr(b.h).replace('<br>', ' ')); }).join('') + '</div></section>';
    if (b.k === 'nGrid') return '<section class="bd n-red n-grid ' + b.cls + '">' + hd() + '<div class="n-g">' + b.imgs.map(function (x) { return pic(x, tr(b.h).replace('<br>', ' ')); }).join('') + '</div></section>';
    if (b.k === 'nAll') return '<section class="bd n-all"><div class="n-a">' + b.imgs.map(function (x) { return pic(x, 'Poster'); }).join('') + '</div>' + cap(b.cap) + '</section>';
    if (b.k === 'nEnd') return '<section class="bd n-cover n-end"><img class="n-ou" src="' + A + b.logo + '" alt="Ouafi. Beyond the visible" loading="lazy"><span class="c2">' + esc(tr(b.c[0])) + '</span><span class="c3">' + esc(tr(b.c[1])) + '</span></section>';
    if (b.k === 'end') return '<section class="bd bd-last">' + pic(b.img, b.t) + '<div><h2>' + esc(tr(b.h)) + '</h2><img src="' + A + b.logo + '" alt="Ouafi. Beyond the visible" loading="lazy"></div></section>';
    return '';
  }).join('') + '</div>';
}
function openCase(id, keepScroll) {
  var list = pages();
  var i = list.findIndex(function (p) { return p.id === id; });
  if (i < 0) return;
  var p = list[i], next = list[(i + 1) % list.length], m = p.meta;
  caseImgs = [{ src: A + p.cover, t: p.title }];
  var meta = '<dl class="cs-meta"><div><dt>' + u('client') + '</dt><dd>' + esc(tr(m.client)) + '</dd></div><div><dt>' + u('role') + '</dt><dd>' + esc(tr(m.role)) + '</dd></div>' +
    '<div><dt>' + u('year') + '</dt><dd>' + esc(m.year) + '</dd></div><div><dt>' + u('deliv') + '</dt><dd>' + esc(tr(m.deliv)) + '</dd></div></dl>';
  if (p.boards) caseImgs = [];
  caseBody.classList.toggle('has-boards', !!p.boards);
  var h = p.boards ? boardsHTML(p) + '<div class="bd-end">' + meta : '<p class="cs-tag">' + esc(tr(p.tag)) + '</p><h1 class="cs-title">' + esc(p.title) + '</h1><p class="cs-intro">' + esc(tr(p.intro)) + '</p>' +
    (p.link ? '<div class="cs-links"><a class="btn" href="' + p.link[1] + '" target="_blank" rel="noopener">' + esc(p.link[0]) + '</a></div>' : '') +
    meta +
    '<figure class="cs-cover" data-ci="0"><img src="' + A + p.cover + '" alt="' + esc(p.title) + '"></figure>';
  if (p.numbers) h += '<dl class="cs-nums">' + p.numbers.map(function (n) { return '<div><dt>' + esc(n[0]) + '</dt><dd>' + esc(tr(n[1])) + '</dd></div>'; }).join('') + '</dl>';
  if (p.story) h += '<div class="cs-story">' + p.story.map(function (s) { return '<div><h3>' + esc(tr(s.t)) + '</h3><p>' + esc(tr(s.p)) + '</p></div>'; }).join('') + '</div>';
  if (!p.boards) p.groups.forEach(function (g) {
    h += '<section class="cs-group"><h3>' + esc(tr(g.t)) + '</h3>' + (g.note ? '<p class="cs-note">' + esc(tr(g.note)) + '</p>' : '<p class="cs-note"></p>');
    if (g.imgs) {
      h += '<div class="cs-grid' + (g.logos ? ' logos-v' : '') + (g.even ? ' even' : '') + (g.pages ? ' pages' : '') + '" style="--cols:' + (g.cols || 3) + (g.narrow ? ';max-width:760px' : '') + '">';
      g.imgs.forEach(function (im) {
        var k = caseImgs.length; caseImgs.push({ src: A + im[0], t: im[1], tall: !!g.narrow });
        h += '<figure data-ci="' + k + '"' + (g.fill ? ' class="fill"' : '') + '><img src="' + A + im[0] + '" alt="' + esc(im[1]) + '" loading="lazy"></figure>';
      });
      h += '</div>';
    }
    if (g.videos) {
      h += '<div class="cs-reel">' + g.videos.map(function (v) { return clipHTML(v[0], v[1]); }).join('') + '</div>';
    }
    h += '</section>';
  });
  h += '<button class="cs-next" type="button" data-next="' + next.id + '"><span>' + u('next') + ' →</span><b>' + esc(next.title) + '</b></button>' + (p.boards ? '</div>' : '');
  caseBody.innerHTML = h;
  caseBody.querySelectorAll('[data-rv]').forEach(function (e) { e.removeAttribute('data-rv'); });
  $('caseCount').textContent = (i + 1) + ' ' + u('of') + ' ' + list.length;
  if (!keepScroll) caseView.scrollTop = 0;
  caseOpen = id;
  caseView.classList.add('open'); caseView.setAttribute('aria-hidden', 'false'); document.body.classList.add('locked');
  document.title = p.title + ' — Imad El Ouafi';
  if (!keepScroll) $('caseClose').focus({ preventScroll: true });
}
function closeCase() {
  caseOpen = null;
  caseView.classList.remove('open'); caseView.setAttribute('aria-hidden', 'true'); document.body.classList.remove('locked');
  caseView.querySelectorAll('video').forEach(function (v) { v.pause(); });
  document.title = 'Imad El Ouafi — Graphic Designer & Video Editor';
}
function route() {
  var m = location.hash.match(/^#project\/([\w-]+)/);
  if (m) openCase(m[1]); else if (caseOpen) closeCase();
}
window.addEventListener('hashchange', route);
$('caseClose').addEventListener('click', function () {
  history.pushState('', document.title, location.pathname + location.search + '#work');
  closeCase();
  $('work').scrollIntoView({ behavior: 'instant' });
});
caseBody.addEventListener('click', function (e) {
  var n = e.target.closest('.cs-next'); if (n) { location.hash = 'project/' + n.dataset.next; return; }
  var f = e.target.closest('[data-ci]'); if (f) openLB(caseImgs, +f.dataset.ci);
});

/* =========================================================
   VIDEO
   ========================================================= */
function playClip(s) {
  if (s.classList.contains('playing')) return;
  var vid = document.createElement('video');
  vid.src = s.dataset.src; vid.controls = true; vid.playsInline = true; vid.preload = 'auto';
  s.appendChild(vid); s.classList.add('playing');
  vid.play().catch(function () {});
  vid.addEventListener('play', function () { document.querySelectorAll('.screen video').forEach(function (o) { if (o !== vid) o.pause(); }); });
}
document.addEventListener('click', function (e) { var s = e.target.closest && e.target.closest('.screen'); if (s) playClip(s); });

/* =========================================================
   BEFORE / AFTER (raw clip follows the edit, cut by cut)
   ========================================================= */
function renderBA() {
  $('ba').innerHTML = BEFORE_AFTER.map(function (b, i) {
    var v = A + 'video/' + b.id;
    return '<article class="ba" data-ba="' + i + '" data-rv>' +
      '<header class="ba-head"><span class="ba-kick">' + u('ba') + '</span><h3>' + esc(b.title) + '</h3><p>' + esc(tr(b.tag)) + '</p></header>' +
      '<div class="ba-stage">' +
        '<figure class="ba-side"><span class="ba-tag">' + u('before') + ' · ' + (b.labels ? tr(b.labels.before) : u('raw')) + '</span><div class="ba-screen" style="aspect-ratio:' + b.r + '"><video class="ba-b" muted playsinline preload="metadata" poster="' + v + '-before.jpg" src="' + v + '-before.mp4"></video></div></figure>' +
        '<div class="ba-arrow" aria-hidden="true">→</div>' +
        '<figure class="ba-side"><span class="ba-tag hot">' + u('after') + ' · ' + (b.labels ? tr(b.labels.after) : u('edit')) + '</span><div class="ba-screen" style="aspect-ratio:' + b.r + '"><video class="ba-a" playsinline preload="metadata" poster="' + v + '-after.jpg" src="' + v + '-after' + (b.v || '') + '.mp4"></video><span class="ba-big" aria-hidden="true"></span></div></figure>' +
      '</div>' +
      '<div class="ba-bar"><button type="button" class="ba-play"><i></i><span>' + u('play') + '</span></button>' +
        '<div class="ba-prog" role="slider" aria-label="Seek" tabindex="0"><b></b></div><span class="ba-time">0:00</span>' +
        '<button type="button" class="ba-mute" aria-pressed="false">' + u('sound') + ' <em>on</em></button></div>' +
      '<p class="ba-sub">' + esc(tr(b.intro)) + '</p>' +
      (b.link ? '<p class="ba-link"><a href="' + b.link.url + '" target="_blank" rel="noopener">▶ ' + esc(tr(b.link)) + ' ↗</a></p>' : '') +
      '<div class="ba-did"><span class="ba-kick">' + u('did') + '</span><ol>' + b.steps.map(function (st) { return '<li>' + esc(tr(st)) + '</li>'; }).join('') + '</ol></div>' +
    '</article>';
  }).join('');
  [].forEach.call($('ba').querySelectorAll('.ba'), setupBA);
  $('baTabs').innerHTML = BEFORE_AFTER.map(function (b, i) { return '<button type="button" role="tab" data-t="' + i + '" aria-selected="' + (i === baCur) + '">' + esc(b.title) + '</button>'; }).join('');
  baShow(baCur);
}
var baCur = 0;
function baShow(i) {
  baCur = i;
  $('ba').querySelectorAll('.ba').forEach(function (el, k) { el.hidden = k !== i; if (k !== i) el.querySelectorAll('video').forEach(function (v) { v.pause(); }); });
  $('baTabs').querySelectorAll('button').forEach(function (b, k) { b.setAttribute('aria-selected', k === i); });
}
$('baTabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) baShow(+b.dataset.t); });
function fmt(t) { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ':' + (t % 60 < 10 ? '0' : '') + (t % 60); }
function setupBA(el) {
  var b = BEFORE_AFTER[+el.dataset.ba], va = el.querySelector('.ba-a'), vb = el.querySelector('.ba-b');
  var btn = el.querySelector('.ba-play'), prog = el.querySelector('.ba-prog'), bar = prog.querySelector('b'), time = el.querySelector('.ba-time'), mute = el.querySelector('.ba-mute');
  var raf = 0;
  function rawTime(t) {                      // edit time -> raw time (null = end card, raw has nothing there)
    if (!b.cuts) return t;
    var f = t * b.fps, acc = 0;
    for (var i = 0; i < b.cuts.length; i++) {
      var len = b.cuts[i][1] - b.cuts[i][0];
      if (f < acc + len) return (b.cuts[i][0] + f - acc) / b.fps;
      acc += len;
    }
    return null;
  }
  function sync() {
    var target = rawTime(va.currentTime);
    if (target === null) { if (!vb.paused) vb.pause(); }
    else {
      if (Math.abs(vb.currentTime - target) > 0.09) vb.currentTime = target;
      if (!va.paused && vb.paused) vb.play().catch(function () {});
    }
    if (va.duration) bar.style.width = (va.currentTime / va.duration * 100) + '%';
    time.textContent = fmt(va.currentTime) + ' / ' + fmt(va.duration);
  }
  function loop() { sync(); if (!va.paused) raf = requestAnimationFrame(loop); }
  function state() { var p = !va.paused; el.classList.toggle('on', p); btn.querySelector('span').textContent = p ? u('pause') : u('play'); }
  function toggle() { if (va.paused) va.play().catch(function () {}); else va.pause(); }
  va.addEventListener('play', function () {
    document.querySelectorAll('video').forEach(function (o) { if (o !== va && o !== vb) o.pause(); });
    state(); cancelAnimationFrame(raf); loop();
  });
  va.addEventListener('pause', function () { vb.pause(); state(); sync(); });
  va.addEventListener('ended', function () { vb.pause(); state(); });
  va.addEventListener('seeked', sync);
  va.addEventListener('loadedmetadata', sync);
  btn.addEventListener('click', toggle);
  el.querySelectorAll('.ba-screen').forEach(function (s) { s.addEventListener('click', toggle); });
  mute.addEventListener('click', function () { va.muted = !va.muted; mute.setAttribute('aria-pressed', va.muted); mute.querySelector('em').textContent = va.muted ? 'off' : 'on'; });
  function seekTo(x) { var r = prog.getBoundingClientRect(); if (va.duration) { va.currentTime = Math.min(Math.max((x - r.left) / r.width, 0), 1) * va.duration; sync(); } }
  prog.addEventListener('click', function (e) { seekTo(e.clientX); });
  prog.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { va.currentTime += 2; e.preventDefault(); } if (e.key === 'ArrowLeft') { va.currentTime -= 2; e.preventDefault(); } });
}
/* any other video that starts pauses the before/after players */
document.addEventListener('play', function (e) {
  if (e.target.classList && (e.target.classList.contains('ba-a') || e.target.classList.contains('ba-b'))) return;
  document.querySelectorAll('.ba-a').forEach(function (v) { v.pause(); });
}, true);

/* =========================================================
   LIGHTBOX
   ========================================================= */
var lb = $('lb'), lbImg = lb.querySelector('img'), lbCap = lb.querySelector('figcaption');
var list = [], cur = 0, lastFocus = null;
function show(k) {
  cur = (k + list.length) % list.length;
  var it = list[cur];
  lbImg.src = it.src; lbImg.alt = it.t;
  lbCap.textContent = it.t + (list.length > 1 ? '  ·  ' + (cur + 1) + ' / ' + list.length : '');
  lb.classList.toggle('tall', !!it.tall); lb.scrollTop = 0;
  var multi = list.length > 1;
  lb.querySelector('.lb-p').hidden = !multi; lb.querySelector('.lb-n').hidden = !multi;
}
function openLB(items, k) {
  lastFocus = document.activeElement; list = items; show(k);
  lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.classList.add('locked');
  lb.querySelector('.lb-x').focus();
}
function closeLB() {
  lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true');
  if (!caseOpen) document.body.classList.remove('locked');
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}
$('wall').addEventListener('click', function (e) {
  var t = e.target.closest('.tile'); if (!t) return;
  var vis = [].slice.call($('wall').querySelectorAll('.tile:not(.hide)'));
  openLB(vis.map(function (x) { var p = POSTERS[x.dataset.i]; return { src: A + 'work/' + p.f, t: p.t }; }), vis.indexOf(t));
});
$('filters').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setFilter(b.dataset.f); });
lb.querySelector('.lb-x').addEventListener('click', closeLB);
lb.querySelector('.lb-p').addEventListener('click', function () { show(cur - 1); });
lb.querySelector('.lb-n').addEventListener('click', function () { show(cur + 1); });
lb.addEventListener('click', function (e) { if (e.target === lb || e.target.tagName === 'FIGURE') closeLB(); });
var sx = 0;
lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50 && list.length > 1) show(cur + (dx < 0 ? 1 : -1)); });

document.addEventListener('keydown', function (e) {
  if (lb.classList.contains('open')) {
    if (e.key === 'Escape') closeLB();
    else if (e.key === 'ArrowRight') show(cur + 1);
    else if (e.key === 'ArrowLeft') show(cur - 1);
    return;
  }
  if (caseOpen && e.key === 'Escape') { $('caseClose').click(); return; }
  if (e.key !== 'Enter' && e.key !== ' ') return;
  var t = e.target.closest && e.target.closest('.tile, .guide, .screen, [data-ci]');
  if (!t) return;
  e.preventDefault(); t.click();
});

/* =========================================================
   HERO — mouse animation
   ========================================================= */
(function () {
  var hero = $('hero');
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var raf = 0, tx = 0, ty = 0;
  hero.addEventListener('mousemove', function (e) {
    var r = hero.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - .5) * 2;
    ty = ((e.clientY - r.top) / r.height - .5) * 2;
    if (!raf) raf = requestAnimationFrame(function () { hero.style.setProperty('--mx', tx.toFixed(3)); hero.style.setProperty('--my', ty.toFixed(3)); raf = 0; });
  });
  hero.addEventListener('mouseleave', function () { hero.style.setProperty('--mx', 0); hero.style.setProperty('--my', 0); });
})();

/* =========================================================
   UI: theme, language, menu, copy, progress, reveal, nav
   ========================================================= */
$('theme').addEventListener('click', function () {
  var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next; localStorage.setItem('theme', next);
});
$('lang').addEventListener('click', function () {
  lang = lang === 'fr' ? 'en' : 'fr'; localStorage.setItem('lang', lang); renderAll();
});
var burger = $('burger'), nav = $('nav');
burger.addEventListener('click', function () { var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } });

document.querySelectorAll('.copy').forEach(function (b) {
  b.addEventListener('click', function () {
    var old = b.innerHTML;
    function done(t) { b.textContent = t; setTimeout(function () { b.innerHTML = old; }, 1400); }
    if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.t).then(function () { done(u('copied')); }, function () { done(u('fail')); });
    else done(u('fail'));
  });
});
$('year').textContent = new Date().getFullYear();

var bar = $('progress');
function tick() { var h = root.scrollHeight - innerHeight; bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')'; }
addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); tick();

var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
  es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
}, { threshold: .06, rootMargin: '0px 0px -5% 0px' }) : null;
function observeReveal() {
  var els = document.querySelectorAll('main .sec-head, main [data-rv], .process li, .services li, .about-text, .reach > div, .stats > div, .huge');
  els.forEach(function (e) {
    if (e.classList.contains('in')) return;
    e.setAttribute('data-rv', '');
    if (!io) { e.classList.add('in'); return; }
    var i = e.parentNode ? [].indexOf.call(e.parentNode.children, e) : 0;
    e.style.setProperty('--d', (i % 4) * 80 + 'ms');
    io.observe(e);
  });
}

if ('IntersectionObserver' in window) {
  var links = {};
  nav.querySelectorAll('a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var so = new IntersectionObserver(function (es) {
    es.forEach(function (x) {
      if (!x.isIntersecting) return;
      for (var k in links) links[k].classList.remove('active');
      if (links[x.target.id]) links[x.target.id].classList.add('active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(function (s) { so.observe(s); });
}

renderAll();
route();
