// Book 6: How Canada Governs
// Same story format as Book 1. See book1.js for the slide types.

export default {
  id: 'government',
  number: 6,
  title: 'How Canada Governs',
  subtitle: 'Parliament, elections and the justice system',
  source: 'how-canadians-govern-themselves',
  chapters: [
    {
      id: 'three-facts',
      title: 'Three Key Facts',
      topics: [
        {
          id: 'federal-state',
          title: 'Who fixes what?',
          short: 'Federal state',
          cover: 'federal-state',
          slides: [
            { type: 'cover', kicker: 'How Canada governs', title: 'Who fixes what?', img: 'federal-state' },
            { type: 'list', title: 'Three key facts about Canada\'s government', items: [
              { k: '1', t: 'A federal state' },
              { k: '2', t: 'A parliamentary democracy' },
              { k: '3', t: 'A constitutional monarchy' }
            ] },
            { type: 'text', text: 'Federal state means there are several levels of government, each with its own jobs.', tone: 'navy' },
            { type: 'text', text: 'Those jobs were set out in 1867, in the British North America Act. Today it is called the Constitution Act, 1867.' },
            { type: 'text', text: 'A soldier is posted abroad. A passport is issued. A coin is minted. That is the federal government.', tone: 'navy', tag: 'Federal' },
            { type: 'list', title: 'Federal jobs', items: [
              { k: '', t: 'National defence and foreign policy' },
              { k: '', t: 'Citizenship and currency' },
              { k: '', t: 'Criminal law, navigation and shipping' },
              { k: '', t: 'Trade between provinces' }
            ] },
            { type: 'text', text: 'Your child goes to school. You visit a hospital. You drive on a highway. That is the province.', tone: 'navy', tag: 'Provincial' },
            { type: 'list', title: 'Provincial jobs', items: [
              { k: '', t: 'Education and health care' },
              { k: '', t: 'Natural resources and highways' },
              { k: '', t: 'Property and civil rights' },
              { k: '', t: 'Municipal government' }
            ] },
            { type: 'text', text: 'Farming and immigration? Both levels share them.', tone: 'red', tag: 'Shared' },
            { type: 'remember', items: [
              'Three key facts: federal state, parliamentary democracy, constitutional monarchy.',
              'Federal: defence, foreign policy, citizenship, currency, criminal law, trade between provinces.',
              'Provincial: education, health, natural resources, highways, property and civil rights, municipal government.',
              'Shared: agriculture and immigration.'
            ] },
            { type: 'quiz', q: 'federal-state-1' },
            { type: 'quiz', q: 'federal-state-2' }
          ]
        },
        {
          id: 'parliament',
          title: 'Parliament has three parts',
          short: 'Parliament',
          cover: 'parliament',
          slides: [
            { type: 'cover', kicker: 'How Canada governs', title: 'Parliament has three parts', img: 'parliament' },
            { type: 'text', text: 'Think of Parliament as a stool with three legs. Take one away and it falls.' },
            { type: 'list', title: 'Parliament', items: [
              { k: '1', t: 'The Sovereign' },
              { k: '2', t: 'The Senate' },
              { k: '3', t: 'The House of Commons' }
            ] },
            { type: 'text', text: 'Members of the House of Commons are elected by the people.', tone: 'navy' },
            { type: 'big', big: '75', text: 'Senators are appointed and serve until this age.' },
            { type: 'text', text: 'The Governor General appoints senators, on the Prime Minister\'s advice.' },
            { type: 'text', text: 'Ministers must keep the "confidence of the House". If they lose a non-confidence vote, they must resign.', tone: 'red' },
            { type: 'text', text: 'In each province, the legislature is the Lieutenant Governor plus the elected Assembly.', tone: 'navy' },
            { type: 'remember', items: [
              'Parliament = the Sovereign + the Senate + the House of Commons.',
              'MPs are elected. Senators are appointed and serve until 75.',
              'Provincial legislatures = Lieutenant Governor + elected Assembly.'
            ] },
            { type: 'quiz', q: 'parliament-1' },
            { type: 'quiz', q: 'parliament-2' }
          ]
        },
        {
          id: 'bill-to-law',
          title: 'A bill\'s seven-step journey',
          short: 'Bill to law',
          cover: 'bill-to-law',
          slides: [
            { type: 'cover', kicker: 'How Canada governs', title: 'A bill\'s seven-step journey', img: 'bill-to-law' },
            { type: 'text', text: 'Meet Bill. He is an idea for a new law, with a long journey ahead.' },
            { type: 'text', text: 'Bill is printed.', tone: 'navy', tag: '1 · First reading' },
            { type: 'text', text: 'Members debate the idea behind Bill.', tag: '2 · Second reading' },
            { type: 'text', text: 'A committee studies Bill line by line.', tone: 'navy', tag: '3 · Committee stage' },
            { type: 'text', text: 'Members can make more changes.', tag: '4 · Report stage' },
            { type: 'text', text: 'Final debate and vote in the House.', tone: 'navy', tag: '5 · Third reading' },
            { type: 'text', text: 'Bill goes through the same steps in the Senate.', tag: '6 · Senate' },
            { type: 'text', text: 'The Governor General grants royal assent for the Sovereign. Bill is now law!', tone: 'red', tag: '7 · Royal assent' },
            { type: 'remember', items: [
              'Steps: first reading, second reading, committee, report, third reading, Senate, royal assent.',
              'A bill must pass both the House and the Senate, then get royal assent.'
            ] },
            { type: 'quiz', q: 'bill-to-law-1' },
            { type: 'quiz', q: 'bill-to-law-2' }
          ]
        },
        {
          id: 'monarchy',
          title: 'Head of State, Head of Government',
          short: 'Monarchy',
          cover: 'monarchy',
          slides: [
            { type: 'cover', kicker: 'How Canada governs', title: 'Head of State, Head of Government', img: 'monarchy' },
            { type: 'text', text: 'Two people. Two very different jobs.' },
            { type: 'text', text: 'Head of State: the Sovereign, King Charles III. A hereditary King who reigns under the Constitution.', tone: 'navy', tag: 'Head of State' },
            { type: 'text', text: 'The Sovereign is non-partisan and a symbol of Canadian sovereignty and freedoms.' },
            { type: 'text', text: 'Head of Government: the Prime Minister, who runs the country and chooses the Cabinet.', tone: 'navy', tag: 'Head of Government' },
            { type: 'text', text: 'As Head of the Commonwealth, the Sovereign links Canada to more than 50 other nations.' },
            { type: 'list', title: 'Who represents whom', items: [
              { k: 'Governor General', t: 'The Sovereign in Canada, usually for 5 years' },
              { k: 'Lieutenant Governor', t: 'The Sovereign in each province' },
              { k: 'Commissioner', t: 'The federal government in each territory' }
            ] },
            { type: 'text', text: 'A Premier leads a province, the way the Prime Minister leads the country.', tone: 'red' },
            { type: 'remember', items: [
              'Head of State: the Sovereign (King Charles III). Head of Government: the Prime Minister.',
              'The Governor General represents the Sovereign in Canada (usually 5 years).',
              'Lieutenant Governor in each province. Commissioner in each territory.',
              'A Premier leads a province.'
            ] },
            { type: 'quiz', q: 'monarchy-1' },
            { type: 'quiz', q: 'monarchy-2' }
          ]
        },
        {
          id: 'three-branches',
          title: 'Three branches',
          short: 'Branches',
          cover: 'three-branches',
          slides: [
            { type: 'cover', kicker: 'How Canada governs', title: 'Three branches', img: 'three-branches' },
            { type: 'list', title: 'The branches of government', items: [
              { k: 'Executive', t: 'The Cabinet governs' },
              { k: 'Legislative', t: 'Parliament makes laws' },
              { k: 'Judicial', t: 'Courts interpret laws' }
            ] },
            { type: 'text', text: 'They work together, sometimes in creative tension.', tone: 'navy' },
            { type: 'text', text: 'That balance helps protect the rights and freedoms of Canadians.' },
            { type: 'list', title: 'Provincial members', items: [
              { k: 'MLA', t: 'Member of the Legislative Assembly' },
              { k: 'MNA', t: 'Member of the National Assembly (Quebec)' },
              { k: 'MPP', t: 'Member of Provincial Parliament (Ontario)' },
              { k: 'MHA', t: 'Member of the House of Assembly (Newfoundland and Labrador)' }
            ] },
            { type: 'remember', items: [
              'Three branches: Executive, Legislative, Judicial.',
              'Provincial members: MLA, MNA (Quebec), MPP (Ontario), MHA (Newfoundland and Labrador).'
            ] },
            { type: 'quiz', q: 'three-branches-1' },
            { type: 'quiz', q: 'three-branches-2' },
            { type: 'audio', file: '09-how-canadians-govern-themselves.mp3', text: 'Chapter done! Listen to the official audio on how Canadians govern themselves.' }
          ]
        }
      ]
    },
    {
      id: 'elections',
      title: 'Federal Elections',
      topics: [
        {
          id: 'ridings',
          title: 'Your riding, your MP',
          short: 'Ridings',
          cover: 'ridings',
          slides: [
            { type: 'cover', kicker: 'Elections', title: 'Your riding, your MP', img: 'ridings' },
            { type: 'text', text: 'Canada is divided into electoral districts.' },
            { type: 'text', text: 'They are also called ridings or constituencies.', tone: 'navy' },
            { type: 'big', big: '308', text: 'Ridings, according to the study guide. Today there are 343, but the test uses the guide\'s number.' },
            { type: 'text', text: 'Each riding elects one Member of Parliament (MP).', tone: 'navy' },
            { type: 'text', text: 'Any citizen 18 or older can run. The candidate with the most votes wins the seat.' },
            { type: 'big', big: '3rd Monday', text: 'Of October, every four years. That is the fixed federal election date.' },
            { type: 'text', text: 'The Prime Minister may ask the Governor General to call an earlier election.', tone: 'red' },
            { type: 'remember', items: [
              'An electoral district is also called a riding or constituency.',
              'Each riding elects one MP. The candidate with the most votes wins.',
              'Fixed election date: third Monday in October, every four years.'
            ] },
            { type: 'quiz', q: 'ridings-1' },
            { type: 'quiz', q: 'ridings-3' }
          ]
        },
        {
          id: 'can-i-vote',
          title: 'Three keys to the ballot box',
          short: 'Can I vote?',
          cover: 'can-i-vote',
          slides: [
            { type: 'cover', kicker: 'Elections', title: 'Three keys to the ballot box', img: 'can-i-vote' },
            { type: 'list', title: 'To vote, you must', items: [
              { k: '1', t: 'Be a Canadian citizen' },
              { k: '2', t: 'Be at least 18 on voting day' },
              { k: '3', t: 'Be on the voters\' list' }
            ] },
            { type: 'text', text: 'Elections Canada is a neutral agency of Parliament.', tone: 'navy' },
            { type: 'text', text: 'It keeps the National Register of Electors, the list of voters.' },
            { type: 'text', text: 'It mails you a voter information card: when and where to vote.', tone: 'navy' },
            { type: 'text', text: 'No card? You can be added to the list any time, even on election day.', tone: 'red' },
            { type: 'text', text: 'You can also vote at advance polls or by special ballot.' },
            { type: 'remember', items: [
              'To vote: Canadian citizen, 18+ on voting day, on the voters\' list.',
              'Elections Canada keeps the National Register of Electors.',
              'You can register even on election day.'
            ] },
            { type: 'quiz', q: 'can-i-vote-1' },
            { type: 'quiz', q: 'can-i-vote-2' }
          ]
        },
        {
          id: 'secret-ballot',
          title: 'Behind the screen',
          short: 'Secret ballot',
          cover: 'secret-ballot',
          slides: [
            { type: 'cover', kicker: 'Elections', title: 'Behind the screen', img: 'secret-ballot' },
            { type: 'text', text: 'Election day. Maria brings her voter card and proof of identity and address.' },
            { type: 'text', text: 'Behind a screen, she marks an X next to her candidate.', tone: 'navy' },
            { type: 'big', big: '✕', text: 'One mark, in the circle beside one name.' },
            { type: 'text', text: 'She folds the ballot and drops it in the box.' },
            { type: 'text', text: 'At dinner, her uncle asks who she voted for. She smiles.', tone: 'navy' },
            { type: 'text', text: 'The law protects the secret ballot. Nobody can make her tell: not family, employer or union.', tone: 'red' },
            { type: 'text', text: 'When the polls close, every ballot is counted and results are announced.' },
            { type: 'remember', items: [
              'Mark an X next to your candidate.',
              'The ballot is secret. You never have to tell anyone how you voted.'
            ] },
            { type: 'quiz', q: 'secret-ballot-1' },
            { type: 'quiz', q: 'secret-ballot-2' }
          ]
        },
        {
          id: 'after-election',
          title: 'Majority, minority, opposition',
          short: 'After the vote',
          cover: 'after-election',
          slides: [
            { type: 'cover', kicker: 'Elections', title: 'Majority, minority, opposition', img: 'after-election' },
            { type: 'text', text: 'After an election, the party with the most seats is usually invited to form the government.' },
            { type: 'text', text: 'Its leader becomes Prime Minister.', tone: 'navy' },
            { type: 'list', title: 'Two kinds of government', items: [
              { k: 'Majority', t: 'Half the seats or more' },
              { k: 'Minority', t: 'Fewer than half the seats' }
            ] },
            { type: 'text', text: 'The government stays only while it has the confidence of the House.' },
            { type: 'text', text: 'A big vote like the budget is a confidence vote. Lose it, and an election usually follows.', tone: 'red' },
            { type: 'text', text: 'The Prime Minister and Cabinet prepare the budget and propose most new laws.' },
            { type: 'text', text: 'The largest other party is the Official Opposition, or His Majesty\'s Loyal Opposition.', tone: 'navy' },
            { type: 'text', text: 'Its job: peacefully oppose or improve what the government proposes.' },
            { type: 'remember', items: [
              'The party with the most seats usually forms the government.',
              'Half the seats or more = majority. Less than half = minority.',
              'The largest other party is the Official Opposition (the Loyal Opposition).'
            ] },
            { type: 'quiz', q: 'after-election-1' },
            { type: 'quiz', q: 'after-election-2' }
          ]
        },
        {
          id: 'other-levels',
          title: 'Snow on your street',
          short: 'Local gov.',
          cover: 'other-levels',
          slides: [
            { type: 'cover', kicker: 'Elections', title: 'Snow on your street', img: 'other-levels' },
            { type: 'text', text: 'When the snowplough clears your street, thank your municipal government.' },
            { type: 'text', text: 'It is led by a mayor or reeve, with councillors or aldermen.', tone: 'navy' },
            { type: 'big', big: 'By-laws', text: 'What local laws are called.' },
            { type: 'text', text: 'Cities handle streets, garbage, snow, firefighting, ambulances, transit, recreation and some local health services.' },
            { type: 'text', text: 'On First Nations reserves, band chiefs and councillors run housing, schools and other services.', tone: 'navy' },
            { type: 'list', title: 'Three levels of government', items: [
              { k: '1', t: 'Federal' },
              { k: '2', t: 'Provincial or territorial' },
              { k: '3', t: 'Municipal (local)' }
            ] },
            { type: 'remember', items: [
              'Three levels of government: federal, provincial or territorial, municipal.',
              'Municipal laws are called by-laws. A mayor or reeve leads.',
              'Band chiefs and councillors govern on reserves.'
            ] },
            { type: 'quiz', q: 'other-levels-1' },
            { type: 'quiz', q: 'other-levels-2' },
            { type: 'audio', file: '10-federal-elections.mp3', text: 'Chapter done! Listen to the official audio on federal elections.' }
          ]
        }
      ]
    },
    {
      id: 'justice',
      title: 'The Justice System',
      topics: [
        {
          id: 'innocent',
          title: 'Innocent until proven guilty',
          short: 'Justice',
          cover: 'innocent',
          slides: [
            { type: 'cover', kicker: 'Justice', title: 'Innocent until proven guilty', img: 'innocent' },
            { type: 'text', text: 'Lady Justice wears a blindfold and holds scales.' },
            { type: 'text', text: 'The blindfold means the law looks only at the facts.', tone: 'navy' },
            { type: 'text', text: 'Due process: the government must respect every legal right a person has.' },
            { type: 'text', text: 'In criminal cases, everyone is presumed innocent until proven guilty.', tone: 'red' },
            { type: 'list', title: 'Who does what', items: [
              { k: 'Elected members', t: 'Make the laws' },
              { k: 'Courts', t: 'Settle disputes' },
              { k: 'Police', t: 'Enforce the laws' }
            ] },
            { type: 'text', text: 'The law applies to everyone, including judges, politicians and the police.', tone: 'navy' },
            { type: 'remember', items: [
              'Presumption of innocence: innocent until proven guilty.',
              'Due process: the government must respect a person\'s legal rights.',
              'The law applies to everyone, including police and politicians.'
            ] },
            { type: 'quiz', q: 'innocent-1' },
            { type: 'quiz', q: 'innocent-2' }
          ]
        },
        {
          id: 'courts',
          title: 'Climbing the court ladder',
          short: 'Courts',
          cover: 'courts',
          slides: [
            { type: 'cover', kicker: 'Justice', title: 'Climbing the court ladder', img: 'courts' },
            { type: 'text', text: 'Small claims court settles disputes over small sums of money.' },
            { type: 'text', text: 'There are also family courts, traffic courts and provincial courts.', tone: 'navy' },
            { type: 'text', text: 'Most provinces have a trial court and an appeal court above them.' },
            { type: 'text', text: 'The Federal Court handles matters about the federal government.', tone: 'navy' },
            { type: 'big', big: 'Supreme Court', text: 'At the very top: the Supreme Court of Canada, the highest court.' },
            { type: 'remember', items: [
              'The Supreme Court of Canada is the highest court.',
              'The Federal Court handles matters involving the federal government.',
              'Small claims courts handle cases with small sums of money.'
            ] },
            { type: 'quiz', q: 'courts-1' }
          ]
        },
        {
          id: 'police',
          title: 'Who answers your call?',
          short: 'Police',
          cover: 'police',
          slides: [
            { type: 'cover', kicker: 'Justice', title: 'Who answers your call?', img: 'police' },
            { type: 'text', text: 'Your bike is stolen in Toronto. City police respond.' },
            { type: 'text', text: 'An accident on a highway in Ontario or Quebec? Their provincial police help.', tone: 'navy' },
            { type: 'list', title: 'Provincial police', items: [
              { k: 'OPP', t: 'Ontario Provincial Police' },
              { k: 'SQ', t: 'Sûreté du Québec' },
              { k: 'RCMP', t: 'Everywhere else, plus federal laws across Canada' }
            ] },
            { type: 'text', text: 'You can question the police about their service or conduct. Almost every force has a complaint process.', tone: 'red' },
            { type: 'text', text: 'Can\'t afford a lawyer? Legal aid is free or low-cost in most communities.', tone: 'navy' },
            { type: 'remember', items: [
              'Ontario and Quebec have their own provincial police.',
              'The RCMP enforces federal laws and is the provincial police elsewhere.',
              'You can question the police about their conduct.',
              'Legal aid helps people who cannot pay for a lawyer.'
            ] },
            { type: 'quiz', q: 'police-1' },
            { type: 'quiz', q: 'police-2' },
            { type: 'audio', file: '11-the-justice-system.mp3', text: 'Book complete! Listen to the official audio on the justice system.' }
          ]
        }
      ]
    }
  ]
}
