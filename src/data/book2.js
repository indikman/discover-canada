// Book 2: Who We Are
// Same story format as Book 1. See book1.js for the slide types.

export default {
  id: 'who-we-are',
  number: 2,
  title: 'Who We Are',
  subtitle: 'Founding peoples and a diverse country',
  source: 'who-are-canadians',
  chapters: [
    {
      id: 'identity',
      title: 'A Strong and Free Country',
      topics: [
        {
          id: 'peace-order',
          title: 'Three plain words',
          short: 'Peace, order',
          cover: 'peace-order',
          slides: [
            { type: 'cover', kicker: 'Who we are', title: 'Three plain words', subtitle: 'What Canada was built to stand for', img: 'peace-order' },
            { type: 'big', big: '1867', text: 'Canada\'s first constitution is written: the British North America Act.' },
            { type: 'text', text: 'Its writers chose three plain ideas for the new country.', tone: 'navy' },
            { type: 'list', title: 'Peace, Order, and Good Government', items: [
              { k: '1', t: 'Peace' },
              { k: '2', t: 'Order' },
              { k: '3', t: 'Good Government' }
            ] },
            { type: 'text', text: 'Canadians inherited the oldest continuous constitutional tradition in the world.' },
            { type: 'text', text: 'Canada is the only constitutional monarchy in North America.', tone: 'red' },
            { type: 'text', text: 'From the Atlantic to the Pacific to the Arctic, people built a prosperous country in a rugged land.' },
            { type: 'quote', text: 'The Great Dominion.', by: 'What poets called Canada' },
            { type: 'list', title: 'Three founding peoples', items: [
              { k: '1', t: 'Aboriginal' },
              { k: '2', t: 'French' },
              { k: '3', t: 'British' }
            ] },
            { type: 'remember', items: [
              '"Peace, Order, and Good Government" comes from the British North America Act, 1867.',
              'Canada is the only constitutional monarchy in North America.',
              'The three founding peoples are Aboriginal, French and British.'
            ] },
            { type: 'quiz', q: 'peace-order-1' },
            { type: 'quiz', q: 'peace-order-2' }
          ]
        }
      ]
    },
    {
      id: 'aboriginal',
      title: 'Aboriginal Peoples',
      topics: [
        {
          id: 'first-here',
          title: 'Here long before the ships',
          short: 'First here',
          cover: 'first-here',
          slides: [
            { type: 'cover', kicker: 'Aboriginal peoples', title: 'Here long before the ships', img: 'first-here' },
            { type: 'text', text: 'Thousands of years ago, the ancestors of Aboriginal peoples are believed to have come from Asia.' },
            { type: 'text', text: 'When European ships arrived, they had long been living across North America.', tone: 'navy' },
            { type: 'text', text: 'Their cultures were rooted in their bond with the Creator, the land and each other.' },
            { type: 'big', big: '1763', text: 'King George III issues the Royal Proclamation.' },
            { type: 'text', text: 'It first guaranteed Aboriginal territorial rights, and became the basis for treaties.', tone: 'navy' },
            { type: 'text', text: 'Those treaties were not always fully respected.', tone: 'red' },
            { type: 'text', text: 'Today, Aboriginal and treaty rights are written into the Constitution.' },
            { type: 'remember', items: [
              'The ancestors of Aboriginal peoples are believed to have migrated from Asia.',
              'The Royal Proclamation of 1763 (King George III) first guaranteed territorial rights.',
              'Aboriginal and treaty rights are in the Constitution.'
            ] },
            { type: 'quiz', q: 'first-here-1' }
          ]
        },
        {
          id: 'residential-schools',
          title: 'The schools and the apology',
          short: 'Residential schools',
          cover: 'residential-schools',
          slides: [
            { type: 'cover', kicker: 'Aboriginal peoples', title: 'The schools and the apology', img: 'residential-schools' },
            { type: 'text', text: 'From the 1800s until the 1980s, many Aboriginal children were sent to residential schools.' },
            { type: 'text', text: 'They were taken far from their families. The goal was to assimilate them.', tone: 'navy' },
            { type: 'text', text: 'The schools were poorly funded. Some students were physically abused.' },
            { type: 'text', text: 'Aboriginal languages and cultural practices were mostly forbidden.', tone: 'red' },
            { type: 'big', big: '2008', text: 'Ottawa formally apologizes to the former students.' },
            { type: 'text', text: 'Today, Aboriginal peoples have renewed pride and confidence, with major achievements in farming, the environment, business and the arts.', tone: 'navy' },
            { type: 'remember', items: [
              'Residential schools ran from the 1800s until the 1980s.',
              'They tried to educate and assimilate Aboriginal children.',
              'Ottawa formally apologized in 2008.'
            ] },
            { type: 'quiz', q: 'residential-schools-1' }
          ]
        },
        {
          id: 'three-groups',
          title: 'Three peoples, three names',
          short: 'Three groups',
          cover: 'three-groups',
          slides: [
            { type: 'cover', kicker: 'Aboriginal peoples', title: 'Three peoples, three names', img: 'three-groups' },
            { type: 'text', text: 'Imagine three friends at a gathering in Winnipeg.' },
            { type: 'text', text: 'The first is First Nations. That term came into use in the 1970s.', tone: 'navy', tag: '1 · First Nations' },
            { type: 'text', text: 'About half of First Nations people live on reserves, in about 600 communities. Half live off-reserve, mostly in cities.' },
            { type: 'text', text: 'The second is Inuit. It means "the people" in Inuktitut.', tone: 'navy', tag: '2 · Inuit' },
            { type: 'text', text: 'Her family\'s knowledge of land, sea and wildlife let them thrive in one of the harshest climates on earth.' },
            { type: 'text', text: 'The third is Métis: mixed Aboriginal and European ancestry.', tone: 'navy', tag: '3 · Métis' },
            { type: 'text', text: 'Most Métis live in the Prairie provinces. His grandmother speaks Michif, the Métis language.' },
            { type: 'list', title: 'Aboriginal peoples today', items: [
              { k: '65%', t: 'First Nations' },
              { k: '30%', t: 'Métis' },
              { k: '4%', t: 'Inuit' }
            ] },
            { type: 'remember', items: [
              'Three distinct groups: First Nations, Inuit and Métis.',
              'Inuit means "the people" in Inuktitut.',
              'Métis have mixed Aboriginal and European ancestry. Their language is Michif.'
            ] },
            { type: 'quiz', q: 'three-groups-1' },
            { type: 'quiz', q: 'three-groups-2' }
          ]
        }
      ]
    },
    {
      id: 'english-french',
      title: 'English and French',
      topics: [
        {
          id: 'two-languages',
          title: 'Bonjour, hello',
          short: 'Two languages',
          cover: 'two-languages',
          slides: [
            { type: 'cover', kicker: 'English and French', title: 'Bonjour, hello', img: 'two-languages' },
            { type: 'text', text: 'Walk into any federal government office. You can be served in English or French.' },
            { type: 'text', text: 'The law requires it. They are Canada\'s two official languages.', tone: 'navy' },
            { type: 'list', title: 'First languages', items: [
              { k: '18M', t: 'Anglophones speak English first' },
              { k: '7M', t: 'Francophones speak French first' }
            ] },
            { type: 'text', text: 'Most Francophones live in Quebec. About one million live in Ontario, New Brunswick and Manitoba.' },
            { type: 'big', big: '1', text: 'Only one province is officially bilingual: New Brunswick.' },
            { type: 'remember', items: [
              'English and French are Canada\'s official languages.',
              'Anglophones speak English first. Francophones speak French first.',
              'New Brunswick is the only officially bilingual province.'
            ] },
            { type: 'quiz', q: 'two-languages-1' }
          ]
        },
        {
          id: 'acadians',
          title: 'The Great Upheaval',
          short: 'Acadians',
          cover: 'acadians',
          slides: [
            { type: 'cover', kicker: 'English and French', title: 'The Great Upheaval', img: 'acadians' },
            { type: 'big', big: '1604', text: 'French colonists begin settling what are now the Maritime provinces.' },
            { type: 'text', text: 'Their descendants are the Acadians.', tone: 'navy' },
            { type: 'text', text: 'Then Britain and France went to war.' },
            { type: 'big', big: '1755–1763', text: 'More than two-thirds of Acadians are deported from their homeland.' },
            { type: 'quote', text: 'The Great Upheaval.', by: 'What Acadians call the deportation' },
            { type: 'text', text: 'Yet the Acadians survived and kept their identity.', tone: 'red' },
            { type: 'text', text: 'Today Acadian culture is flourishing, a lively part of French-speaking Canada.' },
            { type: 'remember', items: [
              'Acadians descend from French colonists who settled the Maritimes from 1604.',
              'The deportation of 1755 to 1763 is called the "Great Upheaval."'
            ] },
            { type: 'quiz', q: 'acadians-1' },
            { type: 'quiz', q: 'acadians-2' }
          ]
        },
        {
          id: 'quebecers',
          title: 'A nation within a united Canada',
          short: 'Quebecers',
          cover: 'quebecers',
          slides: [
            { type: 'cover', kicker: 'English and French', title: 'A nation within a united Canada', img: 'quebecers' },
            { type: 'big', big: '8,500', text: 'French settlers came in the 1600s and 1700s. Most Quebecers descend from them.' },
            { type: 'text', text: 'They have kept a unique identity, culture and language.', tone: 'navy' },
            { type: 'big', big: '2006', text: 'The House of Commons recognizes that the Quebecois form a nation within a united Canada.' },
            { type: 'text', text: 'About one million Anglo-Quebecers, with a 250-year heritage, are also part of Quebec.' },
            { type: 'text', text: 'Across Canada, English, Welsh, Scottish and Irish settlers laid the foundations of daily life.', tone: 'navy' },
            { type: 'text', text: 'That is why English speakers are often called English Canadians.' },
            { type: 'remember', items: [
              'Most Quebecers descend from 8,500 French settlers of the 1600s and 1700s.',
              'In 2006 the House of Commons recognized the Quebecois as a nation within a united Canada.'
            ] },
            { type: 'quiz', q: 'quebecers-1' }
          ]
        }
      ]
    },
    {
      id: 'diversity',
      title: 'A Land of Newcomers',
      topics: [
        {
          id: 'unity-diversity',
          title: 'The Governor General\'s advice',
          short: 'Unity',
          cover: 'unity-diversity',
          slides: [
            { type: 'cover', kicker: 'Newcomers', title: 'The Governor General\'s advice', img: 'unity-diversity' },
            { type: 'big', big: '1937', text: 'Halifax. Governor General John Buchan, Lord Tweedsmuir, gives a speech.' },
            { type: 'text', text: 'Immigrant groups, he said, should keep their individuality.' },
            { type: 'text', text: 'Each group should add its own part to the national character.', tone: 'navy' },
            { type: 'text', text: 'Cherish your own traditions, and the new loyalty of being united.' },
            { type: 'text', text: 'One condition: past conflicts are no excuse to bring violent, extreme or hateful prejudices to Canada.', tone: 'red' },
            { type: 'text', text: 'New citizens are expected to embrace democratic principles, like the rule of law.', tone: 'navy' },
            { type: 'remember', items: [
              'John Buchan (Lord Tweedsmuir) was a popular Governor General (1935 to 1940).',
              'Newcomers are expected to embrace democratic principles such as the rule of law.'
            ] },
            { type: 'quiz', q: 'unity-diversity-1' }
          ]
        },
        {
          id: 'land-of-immigrants',
          title: 'Many languages at the dinner table',
          short: 'Immigrants',
          cover: 'land-of-immigrants',
          slides: [
            { type: 'cover', kicker: 'Newcomers', title: 'Many languages at the dinner table', img: 'land-of-immigrants' },
            { type: 'text', text: 'Most Canadians were born in Canada. That has been true since the 1800s.' },
            { type: 'text', text: 'Still, Canada is a land of immigrants. Millions of newcomers helped build and defend it.', tone: 'navy' },
            { type: 'text', text: 'Largest groups include English, French, Scottish, Irish, German, Italian, Chinese, Aboriginal, Ukrainian, Dutch, South Asian and Scandinavian.' },
            { type: 'big', big: '1970s', text: 'Since then, most immigrants have come from Asia.' },
            { type: 'list', title: 'Chinese languages at home', items: [
              { k: '13%', t: 'Vancouver' },
              { k: '7%', t: 'Toronto' }
            ] },
            { type: 'text', text: 'In both cities, they are the second most spoken at home, after English.', tone: 'red' },
            { type: 'remember', items: [
              'Most Canadians were born in Canada.',
              'Since the 1970s, most immigrants have come from Asian countries.',
              'Chinese languages are the second most spoken at home in Vancouver and Toronto.'
            ] },
            { type: 'quiz', q: 'land-of-immigrants-1' },
            { type: 'quiz', q: 'land-of-immigrants-2' }
          ]
        },
        {
          id: 'faith-and-freedom',
          title: 'Faith, freedom and equal treatment',
          short: 'Faith',
          cover: 'faith-and-freedom',
          slides: [
            { type: 'cover', kicker: 'Newcomers', title: 'Faith, freedom and equal treatment', img: 'faith-and-freedom' },
            { type: 'text', text: 'Most Canadians identify as Christian.' },
            { type: 'text', text: 'The largest religious group is Catholic, followed by Protestant churches.', tone: 'navy' },
            { type: 'text', text: 'The number of Muslims, Jews, Hindus, Sikhs and people with no religion is growing.' },
            { type: 'text', text: 'Faith communities have long worked with the state: schools, health care, and helping refugees.', tone: 'navy' },
            { type: 'text', text: 'Gay and lesbian Canadians have full protection and equal treatment under the law, including civil marriage.', tone: 'red' },
            { type: 'remember', items: [
              'The largest religious affiliation is Catholic.',
              'Gay and lesbian Canadians have equal protection under the law, including civil marriage.'
            ] },
            { type: 'quiz', q: 'faith-and-freedom-1' }
          ]
        },
        {
          id: 'black-loyalists',
          title: 'An Olympian\'s family story',
          short: 'Black Loyalists',
          cover: 'black-loyalists',
          slides: [
            { type: 'cover', kicker: 'Newcomers', title: 'An Olympian\'s family story', img: 'black-loyalists' },
            { type: 'text', text: 'Marjorie Turner-Bailey is an Olympic sprinter from Nova Scotia.' },
            { type: 'big', big: '1780s', text: 'Her family roots in Canada go back this far.' },
            { type: 'text', text: 'Her ancestors were Black Loyalists: escaped slaves and free Black people who fled America.', tone: 'navy' },
            { type: 'text', text: 'In the United States, slavery stayed legal until 1863.', tone: 'red' },
            { type: 'text', text: 'Her family story is part of Canada\'s story.' },
            { type: 'remember', items: [
              'Black Loyalists and freed slaves came to Canada in the 1780s.',
              'Slavery remained legal in the United States until 1863.'
            ] },
            { type: 'quiz', q: 'black-loyalists-1' },
            { type: 'audio', file: '06-who-we-are.mp3', text: 'Book complete! Listen to the official audio for this chapter.' }
          ]
        }
      ]
    }
  ]
}
