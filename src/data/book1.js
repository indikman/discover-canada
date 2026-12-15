// Book 1: Becoming a Citizen
// Each topic is a "story" in the social-media sense: a stack of full-screen slides.
// Slide types: cover, text, big, list, image, quote, video, audio, remember, quiz
// `img` keys point to entries in media.js (Wikimedia Commons, openly licensed).

export default {
  id: 'citizenship',
  number: 1,
  title: 'Becoming a Citizen',
  subtitle: 'Rights, freedoms and the promise you make',
  source: 'rights-resonsibilities-citizenship',
  chapters: [
    {
      id: 'promise',
      title: 'The Promise',
      topics: [
        {
          id: 'oath-words',
          title: 'The words you will say',
          short: 'The Oath',
          cover: 'oath-ceremony',
          slides: [
            { type: 'cover', kicker: 'The Promise', title: 'The words you will say', img: 'oath-ceremony' },
            { type: 'text', text: 'One day soon, you will stand in a room with people from all over the world.' },
            { type: 'text', text: 'Together, you will say the Oath of Citizenship out loud.', tone: 'navy' },
            { type: 'quote', text: 'I swear (or affirm) that I will be faithful and bear true allegiance to His Majesty King Charles the Third, King of Canada, His Heirs and Successors…', by: 'The Oath, part 1' },
            { type: 'quote', text: '…that I will faithfully observe the laws of Canada, including the Constitution…', by: 'The Oath, part 2' },
            { type: 'quote', text: '…which recognizes and affirms the Aboriginal and treaty rights of First Nations, Inuit and Métis peoples, and fulfil my duties as a Canadian citizen.', by: 'The Oath, part 3' },
            { type: 'list', title: 'Three promises in one oath', items: [
              { k: '1', t: 'Be faithful to the King of Canada' },
              { k: '2', t: 'Observe the laws of Canada' },
              { k: '3', t: 'Fulfil your duties as a citizen' }
            ] },
            { type: 'text', text: 'You can choose to swear or to affirm. Both count the same.', tone: 'red' },
            { type: 'video', src: 'https://www.youtube-nocookie.com/embed/m-qy8T2MhYw', text: 'Practise along with the official video from IRCC.' },
            { type: 'remember', items: [
              'You swear or affirm the Oath of Citizenship.',
              'Loyalty is to King Charles III, King of Canada.',
              'The Oath recognizes the Aboriginal and treaty rights of First Nations, Inuit and Métis peoples.'
            ] },
            { type: 'quiz', q: 'oath-1' }
          ]
        },
        {
          id: 'oath-person',
          title: 'A person, not a flag',
          short: 'Why the King?',
          cover: 'oath-why-king',
          slides: [
            { type: 'cover', kicker: 'The Promise', title: 'A person, not a flag', img: 'oath-why-king' },
            { type: 'text', text: 'In some countries, new citizens pledge to a flag.' , img: 'flag-canada-place' },
            { type: 'text', text: 'In others, they pledge to a written constitution.' },
            { type: 'text', text: 'Canada is different. You promise loyalty to a person: the Sovereign.', tone: 'navy' },
            { type: 'big', big: 'King = Canada', text: 'In a constitutional monarchy, the King stands for the whole country: its people, its laws and its traditions.' },
            { type: 'quote', text: 'Canada is personified by the Sovereign just as the Sovereign is personified by Canada.', by: 'Discover Canada' },
            { type: 'text', text: 'So being faithful to the King means being faithful to Canada.', tone: 'red' },
            { type: 'remember', items: [
              'Canada is a constitutional monarchy.',
              'The Sovereign (today, King Charles III) represents all Canadians.',
              'Loyalty to the Sovereign means loyalty to Canada.'
            ] },
            { type: 'quiz', q: 'oath-2' }
          ]
        }
      ]
    },
    {
      id: 'freedoms',
      title: 'Freedoms 800 Years Old',
      topics: [
        {
          id: 'magna-carta',
          title: 'A meadow in 1215',
          short: 'Magna Carta',
          cover: 'magna-carta',
          slides: [
            { type: 'cover', kicker: 'Old freedoms', title: 'A meadow in 1215', img: 'runnymede' },
            { type: 'big', big: '1215', text: 'England. A meadow beside the River Thames.' },
            { type: 'text', text: 'Angry barons corner King John. They make him set his seal on a document.', img: 'runnymede' },
            { type: 'text', text: 'It says something new: even the King must follow the law.', tone: 'navy' },
            { type: 'image', img: 'magna-carta', text: 'That document is Magna Carta, the "Great Charter of Freedoms."' },
            { type: 'text', text: 'More than 800 years later, Canadians still live in the tradition it began: ordered liberty.' },
            { type: 'list', title: 'Where Canadian law comes from', items: [
              { k: '1', t: 'Laws passed by Parliament and the provincial legislatures' },
              { k: '2', t: 'English common law' },
              { k: '3', t: 'The civil code of France' },
              { k: '4', t: 'The unwritten constitution inherited from Great Britain' }
            ] },
            { type: 'remember', items: [
              'Magna Carta was signed in England in 1215.',
              'It is also called the Great Charter of Freedoms.',
              'Canadian law has four sources: Parliament and legislatures, English common law, French civil code, the unwritten British constitution.'
            ] },
            { type: 'quiz', q: 'magna-1' }
          ]
        },
        {
          id: 'four-freedoms',
          title: 'Four freedoms in your pocket',
          short: '4 freedoms',
          cover: 'four-freedoms',
          slides: [
            { type: 'cover', kicker: 'Old freedoms', title: 'Four freedoms in your pocket', img: 'four-freedoms' },
            { type: 'text', text: 'Picture a Saturday in Ottawa.', img: 'parliament-summer' },
            { type: 'text', text: 'Families walk to a church, a mosque and a temple.', tone: 'navy', tag: 'Freedom of conscience and religion' },
            { type: 'text', text: 'A newspaper criticizes the government. Nobody is arrested.', tone: 'light', tag: 'Freedom of thought, belief, opinion and expression' },
            { type: 'image', img: 'four-freedoms', text: 'On Parliament Hill, a crowd gathers to protest, peacefully.', tag: 'Freedom of peaceful assembly' },
            { type: 'text', text: 'Neighbours meet to start a new club.', tone: 'red', tag: 'Freedom of association' },
            { type: 'list', title: 'The four fundamental freedoms', items: [
              { k: '1', t: 'Conscience and religion' },
              { k: '2', t: 'Thought, belief, opinion and expression (including speech and the press)' },
              { k: '3', t: 'Peaceful assembly' },
              { k: '4', t: 'Association' }
            ] },
            { type: 'remember', items: [
              'Freedom of conscience and religion.',
              'Freedom of thought, belief, opinion and expression, including freedom of speech and of the press.',
              'Freedom of peaceful assembly.',
              'Freedom of association.'
            ] },
            { type: 'quiz', q: 'free-1' }
          ]
        },
        {
          id: 'habeas-corpus',
          title: '"You have the body"',
          short: 'Habeas corpus',
          cover: 'habeas-corpus',
          slides: [
            { type: 'cover', kicker: 'Old freedoms', title: '"You have the body"', img: 'habeas-corpus' },
            { type: 'text', text: 'A man is locked in a cell. Nobody will tell him why.', tone: 'navy' },
            { type: 'text', text: 'His family goes to a judge with two Latin words: habeas corpus.' },
            { type: 'big', big: 'Habeas corpus', text: 'Latin for "you have the body."' },
            { type: 'text', text: 'The judge orders the jailers: bring him to court, and show the law that lets you hold him.' },
            { type: 'text', text: 'If they can\'t, he goes free.', tone: 'red' },
            { type: 'remember', items: [
              'Habeas corpus is the right to challenge unlawful detention by the state.',
              'It comes from English common law.'
            ] },
            { type: 'quiz', q: 'habeas-1' }
          ]
        }
      ]
    },
    {
      id: 'charter',
      title: 'The Charter',
      topics: [
        {
          id: 'charter-1982',
          title: 'A rainy day in 1982',
          short: 'The Charter',
          cover: 'charter-1982',
          slides: [
            { type: 'cover', kicker: 'The Charter', title: 'A rainy day in 1982', img: 'charter-1982' },
            { type: 'big', big: '1982', text: 'Rain falls on Parliament Hill in Ottawa.' },
            { type: 'text', text: 'Queen Elizabeth II signs a proclamation. Canada\'s Constitution is changed.', tone: 'navy' },
            { type: 'image', img: 'charter-1982', text: 'The Canadian Charter of Rights and Freedoms is now part of the Constitution.' },
            { type: 'quote', text: 'Whereas Canada is founded upon principles that recognize the supremacy of God and the rule of law…', by: 'The first words of the Charter' },
            { type: 'text', text: 'Those words show the importance of religious traditions, and the dignity and worth of every person.' },
            { type: 'text', text: 'The Charter sums up the old freedoms, and adds new rights. Next story →', tone: 'red' },
            { type: 'remember', items: [
              'In 1982 the Constitution was amended to entrench the Canadian Charter of Rights and Freedoms.',
              'The Charter begins by recognizing "the supremacy of God and the rule of law."'
            ] },
            { type: 'quiz', q: 'charter-1' }
          ]
        },
        {
          id: 'charter-rights',
          title: 'M.A.O.M.: four Charter rights',
          short: 'M.A.O.M.',
          cover: 'charter-rights',
          slides: [
            { type: 'cover', kicker: 'The Charter', title: 'M.A.O.M.', subtitle: 'Four Charter rights to remember', img: 'charter-rights' },
            { type: 'text', text: 'Meet Amira. Let\'s follow her for a day.' },
            { type: 'image', img: 'highway', text: 'She moves from Halifax to Calgary for a new job. No permission needed.', tag: 'M · Mobility rights' },
            { type: 'text', text: 'She can live and work anywhere in Canada, leave and come back freely, and apply for a passport.', img: 'charter-rights' },
            { type: 'image', img: 'first-here', text: 'Her neighbour is Cree. The Charter cannot take away his treaty rights.', tag: 'A · Aboriginal peoples\' rights' },
            { type: 'image', img: 'two-languages', text: 'She calls a federal office. She can be served in English or French.', tag: 'O · Official language rights' },
            { type: 'image', img: 'land-of-immigrants', text: 'At her street party, food from six continents shares one table.', tag: 'M · Multiculturalism' },
            { type: 'list', title: 'M.A.O.M.', items: [
              { k: 'M', t: 'Mobility rights' },
              { k: 'A', t: 'Aboriginal peoples\' rights' },
              { k: 'O', t: 'Official language and minority language education rights' },
              { k: 'M', t: 'Multiculturalism' }
            ] },
            { type: 'remember', items: [
              'Mobility rights: live and work anywhere in Canada, enter and leave freely, apply for a passport.',
              'The Charter does not adversely affect the treaty or other rights of Aboriginal peoples.',
              'English and French have equal status in Parliament and throughout the government.',
              'Multiculturalism is a fundamental characteristic of Canadian heritage and identity.'
            ] },
            { type: 'quiz', q: 'charter-2' }
          ]
        },
        {
          id: 'equality',
          title: 'Equal under the law',
          short: 'Equality',
          cover: 'equality',
          slides: [
            { type: 'cover', kicker: 'The Charter', title: 'Equal under the law', img: 'equality' },
            { type: 'text', text: 'A woman and a man break the same law. They face the same court.' },
            { type: 'text', text: 'A woman and a man apply for the same job. They have the same rights.', tone: 'navy' },
            { type: 'big', big: '=', text: 'In Canada, men and women are equal under the law.' },
            { type: 'text', text: 'Canada\'s openness does not extend to "honour killings," spousal abuse, forced marriage, female genital mutilation or other gender-based violence.', tone: 'red' },
            { type: 'text', text: 'Those crimes are severely punished under Canada\'s criminal laws.' },
            { type: 'remember', items: [
              'Men and women are equal under the law.',
              'Gender-based violence is severely punished under Canada\'s criminal laws.'
            ] },
            { type: 'quiz', q: 'equal-1' }
          ]
        }
      ]
    },
    {
      id: 'duties',
      title: 'Your Responsibilities',
      topics: [
        {
          id: 'good-citizen-week',
          title: 'A week as a good citizen',
          short: '6 duties',
          cover: 'six-duties',
          slides: [
            { type: 'cover', kicker: 'Responsibilities', title: 'A week as a good citizen', subtitle: 'In Canada, rights come with responsibilities', img: 'six-duties' },
            { type: 'text', text: 'Meet Raj. Watch his week.' },
            { type: 'text', text: 'Monday. Raj drives the speed limit. Nobody is above the law, not even the government.', tone: 'navy', tag: '1 · Obeying the law' },
            { type: 'image', img: 'family-day', text: 'Tuesday. He works hard and takes care of his family.', tag: '2 · Taking responsibility for yourself and your family' },
            { type: 'image', img: 'courts', text: 'Wednesday. A letter arrives: jury duty. By law, he must serve.', tag: '3 · Serving on a jury' },
            { type: 'image', img: 'ballot', text: 'Thursday. Election day. He votes.', tag: '4 · Voting in elections' },
            { type: 'image', img: 'six-duties', text: 'Friday. He volunteers at the food bank.', tag: '5 · Helping others in the community' },
            { type: 'text', text: 'Saturday. He picks up litter in the park and avoids waste.', tone: 'red', tag: '6 · Protecting our heritage and environment' },
            { type: 'list', title: 'Six responsibilities', items: [
              { k: '1', t: 'Obey the law' },
              { k: '2', t: 'Take responsibility for yourself and your family' },
              { k: '3', t: 'Serve on a jury when called' },
              { k: '4', t: 'Vote in elections' },
              { k: '5', t: 'Help others in the community' },
              { k: '6', t: 'Protect our heritage and environment' }
            ] },
            { type: 'remember', items: [
              'Rule of law: individuals and governments are regulated by laws, not arbitrary actions.',
              'Serving on a jury is legally required when you are called.',
              'The right to vote comes with the responsibility to vote: federal, provincial or territorial, and local.'
            ] },
            { type: 'quiz', q: 'duty-1' },
            { type: 'quiz', q: 'duty-2' }
          ]
        },
        {
          id: 'defending-canada',
          title: 'Nobody is forced to serve',
          short: 'Serving',
          cover: 'defending-canada',
          slides: [
            { type: 'cover', kicker: 'Responsibilities', title: 'Nobody is forced to serve', img: 'navy-frigate' },
            { type: 'big', big: '0', text: 'Years of compulsory military service in Canada.' },
            { type: 'text', text: 'But many Canadians choose to serve.', tone: 'navy' },
            { type: 'image', img: 'navy-frigate', text: 'Some join the Canadian Forces: navy, army or air force.' },
            { type: 'image', img: 'defending-canada', text: 'Teenagers learn discipline and skills in the cadets.' },
            { type: 'image', img: 'coast-guard', text: 'Others serve in the Coast Guard.' },
            { type: 'image', img: 'fire-truck', text: 'Or protect their community as police officers and firefighters.' },
            { type: 'text', text: 'They follow in the footsteps of Canadians who made sacrifices for this country.', tone: 'red' },
            { type: 'remember', items: [
              'There is no compulsory military service in Canada.',
              'Ways to serve: Canadian Forces (regular or reserves), cadets, Coast Guard, police, fire departments.'
            ] },
            { type: 'quiz', q: 'serve-1' },
            { type: 'audio', file: '05-rights-and-responsibilities.mp3', text: 'Book complete! Want the whole chapter? Listen to the official audio (7 min).' }
          ]
        }
      ]
    }
  ]
}
