// Book 5: Modern Canada
// Same story format as Book 1. See book1.js for the slide types.

export default {
  id: 'modern-canada',
  number: 5,
  title: 'Modern Canada',
  subtitle: 'Prosperity, the world stage, culture and discovery',
  source: 'modern-canada',
  chapters: [
    {
      id: 'postwar',
      title: 'Postwar Canada',
      topics: [
        {
          id: 'prosperity',
          title: 'Oil, trade and a safety net',
          short: 'Prosperity',
          cover: 'prosperity',
          slides: [
            { type: 'cover', kicker: 'Modern Canada', title: 'Oil, trade and a safety net', img: 'prosperity' },
            { type: 'big', big: '1947', text: 'Oil gushes from the ground at Leduc, Alberta. Canada\'s modern energy industry is born.' },
            { type: 'text', text: 'Trade opened up through agreements like GATT, today\'s World Trade Organization.', tone: 'navy' },
            { type: 'big', big: '1951', text: 'For the first time, most Canadians can afford enough food, shelter and clothing.' },
            { type: 'text', text: 'Today Canada has one of the highest standards of living in the world, thanks to hard work and trade.' },
            { type: 'list', title: 'A growing safety net', items: [
              { k: '1927', t: 'Old Age Security first devised' },
              { k: '1940', t: 'Unemployment insurance (now employment insurance)' },
              { k: '1965', t: 'Canada and Quebec Pension Plans' },
              { k: '', t: 'Canada Health Act' }
            ] },
            { type: 'text', text: 'Provinces and territories provide publicly funded education.', tone: 'navy' },
            { type: 'remember', items: [
              'Oil was discovered in Alberta in 1947.',
              'Unemployment insurance was introduced in 1940 (now employment insurance).',
              'Canada and Quebec Pension Plans: 1965.'
            ] },
            { type: 'quiz', q: 'prosperity-1' }
          ]
        },
        {
          id: 'world-stage',
          title: 'A seat at the world\'s table',
          short: 'World stage',
          cover: 'world-stage',
          slides: [
            { type: 'cover', kicker: 'Modern Canada', title: 'A seat at the world\'s table', img: 'world-stage' },
            { type: 'text', text: 'When the Cold War began, Canada joined other Western democracies.' },
            { type: 'list', title: 'Alliances', items: [
              { k: 'NATO', t: 'North Atlantic Treaty Organization, a military alliance' },
              { k: 'NORAD', t: 'North American Aerospace Defence Command, with the U.S.' },
              { k: 'UN', t: 'The United Nations' }
            ] },
            { type: 'big', big: '1950–1953', text: 'The Korean War. Canada helps defend South Korea in a UN operation.' },
            { type: 'text', text: '500 Canadians died and 1,000 were wounded.', tone: 'red' },
            { type: 'text', text: 'Canadian peacekeepers have served in Egypt, Cyprus and Haiti.', tone: 'navy' },
            { type: 'text', text: 'And in security operations in the former Yugoslavia and Afghanistan.' },
            { type: 'remember', items: [
              'NATO: military alliance of Western democracies.',
              'NORAD: North American Aerospace Defence Command, with the United States.',
              'Korean War: 1950 to 1953.'
            ] },
            { type: 'quiz', q: 'world-stage-1' },
            { type: 'quiz', q: 'world-stage-2' }
          ]
        }
      ]
    },
    {
      id: 'quebec',
      title: 'Canada and Quebec',
      topics: [
        {
          id: 'quiet-revolution',
          title: 'The Quiet Revolution',
          short: 'Quiet Revolution',
          cover: 'quiet-revolution',
          slides: [
            { type: 'cover', kicker: 'Canada and Quebec', title: 'The Quiet Revolution', img: 'quiet-revolution' },
            { type: 'big', big: '1960s', text: 'Quebec changes fast. This is the Quiet Revolution.' },
            { type: 'text', text: 'Many Quebecers began to want to separate from Canada.', tone: 'navy' },
            { type: 'text', text: '1963: Parliament sets up the Royal Commission on Bilingualism and Biculturalism.' },
            { type: 'big', big: '1969', text: 'The Official Languages Act guarantees federal services in French and English across Canada.' },
            { type: 'text', text: '1970: Canada helps found La Francophonie, an association of French-speaking countries.', tone: 'navy' },
            { type: 'list', title: 'Referendums on sovereignty', items: [
              { k: '1980', t: 'Quebecers vote no' },
              { k: '1995', t: 'Quebecers vote no again' }
            ] },
            { type: 'text', text: 'In 1982, the Constitution was changed without Quebec\'s agreement. Quebec\'s place in Canada is still widely debated.', tone: 'red' },
            { type: 'remember', items: [
              'Quiet Revolution: 1960s Quebec.',
              'Official Languages Act: 1969.',
              'Sovereignty referendums were defeated in 1980 and 1995.'
            ] },
            { type: 'quiz', q: 'quiet-revolution-1' },
            { type: 'quiz', q: 'quiet-revolution-2' }
          ]
        }
      ]
    },
    {
      id: 'society',
      title: 'A Changing Society',
      topics: [
        {
          id: 'vote-for-all',
          title: 'Everyone over 18',
          short: 'Vote for all',
          cover: 'vote-for-all',
          slides: [
            { type: 'cover', kicker: 'A changing society', title: 'Everyone over 18', img: 'vote-for-all' },
            { type: 'text', text: 'For a long time, most Canadians of Asian descent could not vote.' },
            { type: 'big', big: '1948', text: 'Japanese Canadians, the last of these groups, gain the vote.' },
            { type: 'big', big: '1960', text: 'Aboriginal people gain the vote.' },
            { type: 'big', big: '18+', text: 'Today, every citizen aged 18 or older may vote.' },
            { type: 'text', text: 'More women entered professional jobs, and more people went to high school, college and university.', tone: 'navy' },
            { type: 'remember', items: [
              '1948: Japanese Canadians gained the vote.',
              '1960: Aboriginal people gained the vote.',
              'Today every citizen 18 or older may vote.'
            ] },
            { type: 'quiz', q: 'vote-for-all-1' }
          ]
        },
        {
          id: 'refugees',
          title: 'A safe place to land',
          short: 'Refugees',
          cover: 'refugees',
          slides: [
            { type: 'cover', kicker: 'A changing society', title: 'A safe place to land', img: 'refugees' },
            { type: 'big', big: '1956', text: 'About 37,000 Hungarians escape Soviet tyranny and find refuge in Canada.' },
            { type: 'big', big: '50,000+', text: 'Vietnamese came to Canada after the Communist victory in Vietnam in 1975.' },
            { type: 'text', text: 'By the 1960s, one-third of Canadians had origins that were neither British nor French.', tone: 'navy' },
            { type: 'text', text: 'Diversity enriches Canadian life, especially in cities.', tone: 'red' },
            { type: 'remember', items: [
              '1956: about 37,000 Hungarian refugees.',
              'After 1975: more than 50,000 Vietnamese refugees.'
            ] },
            { type: 'quiz', q: 'refugees-1' }
          ]
        }
      ]
    },
    {
      id: 'arts',
      title: 'Arts and Culture',
      topics: [
        {
          id: 'group-of-seven',
          title: 'Painting the wilderness',
          short: 'Group of Seven',
          cover: 'group-of-seven',
          slides: [
            { type: 'cover', kicker: 'Arts and culture', title: 'Painting the wilderness', img: 'group-of-seven' },
            { type: 'big', big: '1920', text: 'A group of painters sets out to capture Canada\'s rugged wilderness.' },
            { type: 'text', text: 'They are the Group of Seven. "The Jack Pine" is by their friend Tom Thomson.', tone: 'navy' },
            { type: 'list', title: 'More Canadian artists', items: [
              { k: 'Emily Carr', t: 'West Coast forests and Aboriginal artifacts' },
              { k: 'Jean-Paul Riopelle', t: 'Led Les Automatistes, abstract art in 1950s Quebec' },
              { k: 'Louis-Philippe Hébert', t: 'Sculpted historical figures' },
              { k: 'Kenojuak Ashevak', t: 'Pioneer of modern Inuit art' }
            ] },
            { type: 'remember', items: [
              'Group of Seven: founded 1920, painted wilderness landscapes.',
              'Emily Carr: West Coast forests and Aboriginal artifacts.',
              'Kenojuak Ashevak: modern Inuit art.'
            ] },
            { type: 'quiz', q: 'group-of-seven-1' },
            { type: 'quiz', q: 'group-of-seven-2' }
          ]
        },
        {
          id: 'writers',
          title: 'Words, music and film',
          short: 'Writers',
          cover: 'writers',
          slides: [
            { type: 'cover', kicker: 'Arts and culture', title: 'Words, music and film', img: 'writers' },
            { type: 'text', text: 'Canadian writers have shaped literature in English and French.' },
            { type: 'list', title: 'Writers', items: [
              { k: '', t: 'Stephen Leacock, Louis Hémon, Sir Charles G.D. Roberts' },
              { k: '', t: 'Pauline Johnson, Émile Nelligan, Robertson Davies' },
              { k: '', t: 'Margaret Laurence, Mordecai Richler' },
              { k: '', t: 'Later: Joy Kogawa, Michael Ondaatje, Rohinton Mistry' }
            ] },
            { type: 'text', text: 'Musicians Sir Ernest MacMillan and Healey Willan won fame at home and abroad.', tone: 'navy' },
            { type: 'text', text: 'Filmmakers Denys Arcand, Norman Jewison and Atom Egoyan won international attention.' },
            { type: 'remember', items: [
              'Writers: Leacock, Hémon, Roberts, Pauline Johnson, Nelligan, Davies, Laurence, Richler.',
              'Film: Denys Arcand, Norman Jewison, Atom Egoyan.'
            ] },
            { type: 'quiz', q: 'writers-1' }
          ]
        }
      ]
    },
    {
      id: 'sport',
      title: 'Sports Heroes',
      topics: [
        {
          id: 'terry-fox',
          title: 'The Marathon of Hope',
          short: 'Terry Fox',
          cover: 'terry-fox',
          slides: [
            { type: 'cover', kicker: 'Sports heroes', title: 'The Marathon of Hope', img: 'terry-fox' },
            { type: 'text', text: 'Terry Fox lost his right leg to cancer at 18.' },
            { type: 'big', big: '1980', text: 'He dips his artificial leg in the Atlantic and starts running across Canada.' },
            { type: 'text', text: 'He called it the Marathon of Hope, raising money for cancer research.', tone: 'navy' },
            { type: 'text', text: 'He ran about a marathon a day, until the cancer came back and he had to stop.' },
            { type: 'text', text: 'Every year, people still run in his name.', tone: 'red' },
            { type: 'big', big: '1985', text: 'Rick Hansen wheels around the world for spinal cord research.' },
            { type: 'remember', items: [
              'Terry Fox: Marathon of Hope (1980) for cancer research.',
              'Rick Hansen: wheeled around the globe (1985) for spinal cord research.'
            ] },
            { type: 'quiz', q: 'terry-fox-1' },
            { type: 'quiz', q: 'terry-fox-2' }
          ]
        },
        {
          id: 'champions',
          title: 'Gold, goals and a game invented here',
          short: 'Champions',
          cover: 'champions',
          slides: [
            { type: 'cover', kicker: 'Sports heroes', title: 'Gold, goals and a game invented here', img: 'champions' },
            { type: 'big', big: '1891', text: 'Canadian James Naismith invents basketball.' },
            { type: 'big', big: '1972', text: 'Paul Henderson scores the winning goal of the Canada-Soviet Summit Series.' },
            { type: 'quote', text: 'The goal heard around the world.', by: 'Henderson\'s 1972 goal' },
            { type: 'list', title: 'Champions', items: [
              { k: 'Wayne Gretzky', t: 'Hockey great, Edmonton Oilers 1979–1988' },
              { k: 'Donovan Bailey', t: 'World record and two golds, 1996 Olympics' },
              { k: 'Chantal Petitclerc', t: 'Wheelchair racing champion, Paralympic gold' }
            ] },
            { type: 'text', text: 'The Grey Cup, football\'s championship trophy, was donated by Governor General Lord Grey in 1909.', tone: 'navy' },
            { type: 'remember', items: [
              'James Naismith invented basketball (1891).',
              'Paul Henderson: winning goal, 1972 Summit Series.',
              'Grey Cup: Canadian football championship (Lord Grey, 1909).'
            ] },
            { type: 'quiz', q: 'champions-1' },
            { type: 'quiz', q: 'champions-2' }
          ]
        }
      ]
    },
    {
      id: 'science',
      title: 'Discoveries and Inventions',
      topics: [
        {
          id: 'insulin',
          title: 'A discovery that saved millions',
          short: 'Insulin',
          cover: 'insulin',
          slides: [
            { type: 'cover', kicker: 'Discoveries', title: 'A discovery that saved millions', img: 'insulin' },
            { type: 'text', text: 'In Toronto, Sir Frederick Banting and Charles Best discovered insulin.' },
            { type: 'text', text: 'Insulin treats diabetes. It has saved millions of lives.', tone: 'navy' },
            { type: 'text', text: 'Marshall McLuhan and Harold Innis were pioneer thinkers.' },
            { type: 'text', text: 'Nobel winners include Gerhard Herzberg, John Polanyi, Sidney Altman, Richard E. Taylor, Michael Smith and Bertram Brockhouse.', tone: 'navy' },
            { type: 'big', big: '1989', text: 'The Canadian Space Agency is founded. Canadian astronauts often use the Canadarm.' },
            { type: 'remember', items: [
              'Banting and Best discovered insulin.',
              'Canadian Space Agency: since 1989. The Canadarm is Canadian-built.'
            ] },
            { type: 'quiz', q: 'insulin-1' }
          ]
        },
        {
          id: 'inventors',
          title: 'The inventors\' dinner party',
          short: 'Inventors',
          cover: 'inventors',
          slides: [
            { type: 'cover', kicker: 'Inventions', title: 'The inventors\' dinner party', img: 'inventors' },
            { type: 'text', text: 'Imagine a dinner party of Canadian inventors.' },
            { type: 'text', text: 'Alexander Graham Bell talks about the telephone, an idea he had at his summer house in Canada.', tone: 'navy', tag: 'Telephone' },
            { type: 'text', text: 'Joseph-Armand Bombardier arrives on a snowmobile. He invented it.', tag: 'Snowmobile' },
            { type: 'text', text: 'Sir Sandford Fleming checks the time. He invented standard time zones.', tone: 'navy', tag: 'Time zones' },
            { type: 'text', text: 'Reginald Fessenden turns on the radio. He sent the first wireless voice message.', tag: 'Radio' },
            { type: 'text', text: 'Mathew Evans and Henry Woodward switch on the light bulb. They sold the patent to Thomas Edison.', tone: 'navy', tag: 'Light bulb' },
            { type: 'text', text: 'Dr. John A. Hopps checks his pacemaker. Dr. Wilder Penfield, a famous brain surgeon, chats nearby.', tag: 'Pacemaker' },
            { type: 'text', text: 'SPAR Aerospace and the National Research Council talk about the Canadarm they built.', tone: 'navy', tag: 'Canadarm' },
            { type: 'text', text: 'Mike Lazaridis and Jim Balsillie text everyone on a BlackBerry.', tone: 'red', tag: 'BlackBerry' },
            { type: 'remember', items: [
              'Bell: telephone. Bombardier: snowmobile. Fleming: time zones.',
              'Fessenden: radio voice message. Evans and Woodward: light bulb.',
              'Hopps: pacemaker. Canadarm: SPAR and NRC.',
              'BlackBerry: Lazaridis and Balsillie (Research in Motion).'
            ] },
            { type: 'quiz', q: 'inventors-1' },
            { type: 'quiz', q: 'inventors-2' },
            { type: 'audio', file: '08-modern-canada.mp3', text: 'Book complete! Listen to the official audio for Modern Canada.' }
          ]
        }
      ]
    }
  ]
}
