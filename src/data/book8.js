// Book 8: Economy and Regions
// Same story format as Book 1. See book1.js for the slide types.

export default {
  id: 'economy-regions',
  number: 8,
  title: 'Economy and Regions',
  subtitle: 'A trading nation across five regions',
  source: 'canadas-regions',
  chapters: [
    {
      id: 'economy',
      title: 'A Trading Nation',
      topics: [
        {
          id: 'trade',
          title: 'Trade keeps the lights on',
          short: 'Trade',
          cover: 'trade',
          slides: [
            { type: 'cover', kicker: 'Economy', title: 'Trade keeps the lights on', img: 'trade' },
            { type: 'text', text: 'Canada has always been a trading nation.' },
            { type: 'text', text: 'Without trade, Canadians could not keep their standard of living.', tone: 'navy' },
            { type: 'list', title: 'Free trade', items: [
              { k: '1988', t: 'Free trade with the United States' },
              { k: '1994', t: 'Mexico joins: NAFTA' }
            ] },
            { type: 'big', big: 'Top 10', text: 'Canada has one of the ten largest economies in the world.' },
            { type: 'text', text: 'The guide says Canada is in the G8. Today: NAFTA is now CUSMA (2020), and the G8 is the G7.', tone: 'red' },
            { type: 'remember', items: [
              'Free trade with the U.S.: 1988. NAFTA with Mexico: 1994.',
              'Canada has one of the ten largest economies in the world.'
            ] },
            { type: 'quiz', q: 'trade-1' }
          ]
        },
        {
          id: 'three-industries',
          title: 'Three kinds of jobs',
          short: 'Industries',
          cover: 'three-industries',
          slides: [
            { type: 'cover', kicker: 'Economy', title: 'Three kinds of jobs', img: 'three-industries' },
            { type: 'text', text: 'Meet three neighbours: a nurse, a car builder and a fisher.' },
            { type: 'text', text: 'The nurse works in a service industry: health, education, banking, retail, tourism, government.', tone: 'navy', tag: '1 · Service' },
            { type: 'big', big: '75%+', text: 'Of working Canadians have service jobs.' },
            { type: 'text', text: 'The car builder works in manufacturing: cars, aerospace, high tech, paper, food, clothing.', tone: 'navy', tag: '2 · Manufacturing' },
            { type: 'text', text: 'The fisher works in natural resources: forestry, fishing, farming, mining and energy.', tone: 'navy', tag: '3 · Natural resources' },
            { type: 'text', text: 'Natural resources built Canada\'s history and are still a big share of exports.', tone: 'red' },
            { type: 'remember', items: [
              'Three industries: service, manufacturing, natural resources.',
              'More than 75% of working Canadians are in service industries.'
            ] },
            { type: 'quiz', q: 'three-industries-1' }
          ]
        },
        {
          id: 'us-partner',
          title: 'Children of a common mother',
          short: 'U.S. partner',
          cover: 'us-partner',
          slides: [
            { type: 'cover', kicker: 'Economy', title: 'Children of a common mother', img: 'us-partner' },
            { type: 'text', text: 'On the border between Surrey, B.C. and Blaine, Washington, stands the white Peace Arch.' },
            { type: 'quote', text: 'Children of a common mother.', by: 'Words on the Peace Arch' },
            { type: 'text', text: 'Canada and the U.S. are each other\'s largest trading partner.', tone: 'navy' },
            { type: 'big', big: '3/4+', text: 'Of Canadian exports go to the United States.' },
            { type: 'text', text: 'Millions cross every year, safely, along "the world\'s longest undefended border."', tone: 'navy' },
            { type: 'remember', items: [
              'The United States is Canada\'s largest trading partner.',
              'Over three-quarters of Canadian exports go to the U.S.',
              'The Peace Arch symbolizes close Canada-U.S. ties.'
            ] },
            { type: 'quiz', q: 'us-partner-1' },
            { type: 'audio', file: '13-canadas-economy.mp3', text: 'Chapter done! Listen to the official audio on Canada\'s economy.' }
          ]
        }
      ]
    },
    {
      id: 'country',
      title: 'The Big Picture',
      topics: [
        {
          id: 'size',
          title: 'Three oceans, one country',
          short: 'Size',
          cover: 'size',
          slides: [
            { type: 'cover', kicker: 'Regions', title: 'Three oceans, one country', img: 'size' },
            { type: 'big', big: '2nd', text: 'Canada is the second-largest country on earth, about 10 million km².' },
            { type: 'list', title: 'Three oceans', items: [
              { k: 'West', t: 'Pacific' },
              { k: 'East', t: 'Atlantic' },
              { k: 'North', t: 'Arctic' }
            ] },
            { type: 'text', text: 'To the south lies the border with the United States.', tone: 'navy' },
            { type: 'big', big: '10 + 3', text: 'Ten provinces and three territories, each with its own capital.' },
            { type: 'list', title: 'Five regions', items: [
              { k: '1', t: 'Atlantic Provinces' },
              { k: '2', t: 'Central Canada' },
              { k: '3', t: 'Prairie Provinces' },
              { k: '4', t: 'West Coast' },
              { k: '5', t: 'Northern Territories' }
            ] },
            { type: 'text', text: 'Memory trick: "A Cool Prairie West North."', tone: 'red' },
            { type: 'text', text: 'The guide says about 34 million people. Today it is over 40 million.' },
            { type: 'remember', items: [
              'Canada is the second-largest country in the world.',
              'Three oceans: Pacific, Atlantic, Arctic.',
              'Five regions: Atlantic, Central, Prairie, West Coast, North.',
              '10 provinces and 3 territories.'
            ] },
            { type: 'quiz', q: 'size-1' },
            { type: 'quiz', q: 'size-2' }
          ]
        },
        {
          id: 'ottawa',
          title: 'A Queen picks a capital',
          short: 'Ottawa',
          cover: 'ottawa',
          slides: [
            { type: 'cover', kicker: 'Regions', title: 'A Queen picks a capital', img: 'ottawa' },
            { type: 'big', big: '1857', text: 'Queen Victoria chooses a lumber town on the Ottawa River as the capital.' },
            { type: 'text', text: 'Today Ottawa is Canada\'s fourth-largest metropolitan area.', tone: 'navy' },
            { type: 'text', text: 'The National Capital Region, 4,700 km², protects its heritage and nature.' },
            { type: 'text', text: 'In winter, the Rideau Canal becomes the world\'s longest skating rink.', tone: 'red' },
            { type: 'remember', items: [
              'Ottawa was chosen as the capital by Queen Victoria in 1857.',
              'Ottawa is on the Ottawa River.'
            ] },
            { type: 'quiz', q: 'ottawa-1' }
          ]
        }
      ]
    },
    {
      id: 'atlantic',
      title: 'The Atlantic Provinces',
      topics: [
        {
          id: 'nl',
          title: 'Newfoundland and Labrador',
          short: 'N.L.',
          cover: 'nl',
          slides: [
            { type: 'cover', kicker: 'Atlantic road trip', title: 'Newfoundland and Labrador', img: 'nl' },
            { type: 'text', text: 'Start at the most easterly point in North America.' },
            { type: 'text', text: 'Newfoundland and Labrador has its own time zone.', tone: 'navy' },
            { type: 'text', text: 'It was the oldest colony of the British Empire, known for fishing and coastal villages.' },
            { type: 'text', text: 'Today: offshore oil and gas, and huge hydro power in Labrador.', tone: 'navy' },
            { type: 'list', title: 'Quick facts', items: [
              { k: 'Capital', t: 'St. John\'s' },
              { k: 'Joined', t: '1949, the last province' }
            ] },
            { type: 'remember', items: [
              'Most easterly point in North America, with its own time zone.',
              'Capital: St. John\'s. Joined in 1949.'
            ] },
            { type: 'quiz', q: 'nl-1' },
            { type: 'quiz', q: 'nl-2' }
          ]
        },
        {
          id: 'pei',
          title: 'Prince Edward Island',
          short: 'P.E.I.',
          cover: 'pei',
          slides: [
            { type: 'cover', kicker: 'Atlantic road trip', title: 'Prince Edward Island', img: 'pei' },
            { type: 'text', text: 'Drive across the Confederation Bridge, one of the longest multispan bridges in the world.' },
            { type: 'text', text: 'You arrive in the smallest province.', tone: 'navy' },
            { type: 'text', text: 'Beaches, red soil and potatoes.' },
            { type: 'big', big: '1864', text: 'The first Confederation meeting is held in Charlottetown.' },
            { type: 'text', text: 'P.E.I. is the birthplace of Confederation.', tone: 'red' },
            { type: 'text', text: 'It is the setting of Anne of Green Gables, by Lucy Maud Montgomery.' },
            { type: 'list', title: 'Quick facts', items: [
              { k: 'Capital', t: 'Charlottetown' },
              { k: 'Known for', t: 'Potatoes, red soil, beaches' }
            ] },
            { type: 'remember', items: [
              'Smallest province and birthplace of Confederation.',
              'Known for potatoes, red soil and Anne of Green Gables.',
              'Capital: Charlottetown.'
            ] },
            { type: 'quiz', q: 'pei-1' },
            { type: 'quiz', q: 'pei-2' }
          ]
        },
        {
          id: 'ns',
          title: 'Nova Scotia',
          short: 'N.S.',
          cover: 'ns',
          slides: [
            { type: 'cover', kicker: 'Atlantic road trip', title: 'Nova Scotia', img: 'ns' },
            { type: 'text', text: 'The most populous Atlantic province, and the historic gateway to Canada.' },
            { type: 'big', big: 'Bay of Fundy', text: 'The highest tides in the world.' },
            { type: 'text', text: 'Halifax is the largest east coast port: deep-water and ice-free.', tone: 'navy' },
            { type: 'text', text: 'It is also home to Canada\'s largest naval base.' },
            { type: 'text', text: 'Shipbuilding, fishing, Celtic and Gaelic culture, and over 700 festivals a year.', tone: 'navy' },
            { type: 'list', title: 'Quick facts', items: [
              { k: 'Capital', t: 'Halifax' },
              { k: 'Known for', t: 'Highest tides, largest naval base' }
            ] },
            { type: 'remember', items: [
              'Most populous Atlantic province.',
              'Bay of Fundy: highest tides in the world.',
              'Capital: Halifax, with the largest naval base.'
            ] },
            { type: 'quiz', q: 'ns-1' },
            { type: 'quiz', q: 'ns-2' }
          ]
        },
        {
          id: 'nb',
          title: 'New Brunswick',
          short: 'N.B.',
          cover: 'nb',
          slides: [
            { type: 'cover', kicker: 'Atlantic road trip', title: 'New Brunswick', img: 'nb' },
            { type: 'text', text: 'New Brunswick was founded by United Empire Loyalists.' },
            { type: 'text', text: 'Its St. John River system is the second largest on North America\'s Atlantic coast.', tone: 'navy' },
            { type: 'big', big: '1', text: 'The only officially bilingual province.' },
            { type: 'text', text: 'About one-third of people live and work in French.' },
            { type: 'list', title: 'Quick facts', items: [
              { k: 'Capital', t: 'Fredericton' },
              { k: 'Largest city', t: 'Saint John' },
              { k: 'Acadian centre', t: 'Moncton' }
            ] },
            { type: 'remember', items: [
              'The only officially bilingual province.',
              'Founded by United Empire Loyalists.',
              'Capital: Fredericton.'
            ] },
            { type: 'quiz', q: 'nb-1' }
          ]
        }
      ]
    },
    {
      id: 'central',
      title: 'Central Canada',
      topics: [
        {
          id: 'central-overview',
          title: 'The heartland',
          short: 'Central',
          cover: 'central-overview',
          slides: [
            { type: 'cover', kicker: 'Central Canada', title: 'The heartland', img: 'central-overview' },
            { type: 'text', text: 'Central Canada is southern Quebec and Ontario, near the Great Lakes and the St. Lawrence River.' },
            { type: 'big', big: '50%+', text: 'Of all Canadians live here.' },
            { type: 'text', text: 'It is the industrial and manufacturing heartland.', tone: 'navy' },
            { type: 'big', big: '3/4+', text: 'Of Canada\'s manufactured goods come from Ontario and Quebec.' },
            { type: 'text', text: 'Winters are cold. Summers are warm and humid.' },
            { type: 'remember', items: [
              'Central Canada = Quebec and Ontario.',
              'More than half of Canadians live there.',
              'They produce over three-quarters of manufactured goods.'
            ] },
            { type: 'quiz', q: 'central-overview-1' }
          ]
        },
        {
          id: 'quebec-prov',
          title: 'Quebec',
          short: 'Quebec',
          cover: 'quebec-prov',
          slides: [
            { type: 'cover', kicker: 'Central Canada', title: 'Quebec', img: 'quebec-prov' },
            { type: 'text', text: 'Nearly eight million people live in Quebec, mostly along the St. Lawrence River.' },
            { type: 'text', text: 'More than three-quarters speak French first.', tone: 'navy' },
            { type: 'list', title: 'Quebec leads in', items: [
              { k: '1', t: 'Hydro-electricity (largest producer)' },
              { k: '2', t: 'Pulp and paper (main producer)' },
              { k: '3', t: 'Pharmaceuticals and aeronautics' }
            ] },
            { type: 'text', text: 'Montreal is Canada\'s second-largest city.' },
            { type: 'text', text: 'It is the second-largest mainly French-speaking city in the world, after Paris.', tone: 'red' },
            { type: 'list', title: 'Quick facts', items: [
              { k: 'Capital', t: 'Québec City' },
              { k: 'Largest city', t: 'Montreal' }
            ] },
            { type: 'remember', items: [
              'Largest producer of hydro-electricity. Main producer of pulp and paper.',
              'Montreal: second-largest French-speaking city in the world, after Paris.',
              'Capital: Québec City.'
            ] },
            { type: 'quiz', q: 'quebec-prov-1' }
          ]
        },
        {
          id: 'ontario',
          title: 'Ontario',
          short: 'Ontario',
          cover: 'ontario',
          slides: [
            { type: 'cover', kicker: 'Central Canada', title: 'Ontario', img: 'ontario' },
            { type: 'big', big: '1/3+', text: 'Of Canadians live in Ontario.' },
            { type: 'text', text: 'Toronto is Canada\'s largest city and main financial centre. It is also the capital.', tone: 'navy' },
            { type: 'text', text: 'The Niagara region is famous for vineyards, wine and fruit.' },
            { type: 'text', text: 'Ontario was founded by Loyalists and has the largest French-speaking population outside Quebec.', tone: 'navy' },
            { type: 'list', title: 'The Great Lakes: HOMES', items: [
              { k: 'H', t: 'Huron' },
              { k: 'O', t: 'Ontario' },
              { k: 'M', t: 'Michigan (in the U.S.)' },
              { k: 'E', t: 'Erie' },
              { k: 'S', t: 'Superior, the largest freshwater lake in the world' }
            ] },
            { type: 'remember', items: [
              'Over one-third of Canadians live in Ontario.',
              'Toronto: largest city, main financial centre and capital of Ontario.',
              'Great Lakes: HOMES. Superior is the largest freshwater lake in the world.'
            ] },
            { type: 'quiz', q: 'ontario-1' },
            { type: 'quiz', q: 'ontario-2' }
          ]
        }
      ]
    },
    {
      id: 'prairies',
      title: 'The Prairie Provinces',
      topics: [
        {
          id: 'manitoba',
          title: 'Manitoba',
          short: 'Manitoba',
          cover: 'manitoba',
          slides: [
            { type: 'cover', kicker: 'The Prairies', title: 'Manitoba', img: 'manitoba' },
            { type: 'text', text: 'The Prairies are Manitoba, Saskatchewan and Alberta.' },
            { type: 'text', text: 'Rich energy and some of the world\'s most fertile farmland.', tone: 'navy' },
            { type: 'text', text: 'Manitoba runs on agriculture, mining and hydro-electric power.' },
            { type: 'text', text: 'In Winnipeg, Portage and Main is the most famous intersection in Canada.', tone: 'navy' },
            { type: 'text', text: 'St. Boniface has Western Canada\'s largest French-speaking community.' },
            { type: 'big', big: '15%+', text: 'Aboriginal: the largest Aboriginal population of any province.' },
            { type: 'list', title: 'Quick facts', items: [
              { k: 'Capital', t: 'Winnipeg' },
              { k: 'Known for', t: 'Ukrainian culture, Portage and Main' }
            ] },
            { type: 'remember', items: [
              'Prairie Provinces: Manitoba, Saskatchewan, Alberta.',
              'Capital: Winnipeg (Portage and Main).',
              'Largest Aboriginal population of any province.'
            ] },
            { type: 'quiz', q: 'manitoba-1' },
            { type: 'quiz', q: 'manitoba-2' }
          ]
        },
        {
          id: 'saskatchewan',
          title: 'Saskatchewan',
          short: 'Sask.',
          cover: 'saskatchewan',
          slides: [
            { type: 'cover', kicker: 'The Prairies', title: 'Saskatchewan', img: 'saskatchewan' },
            { type: 'quote', text: 'The breadbasket of the world.', by: 'Saskatchewan\'s old nickname' },
            { type: 'big', big: '40%', text: 'Of Canada\'s farmland is in Saskatchewan.' },
            { type: 'text', text: 'It is the largest producer of grains and oilseeds.', tone: 'navy' },
            { type: 'text', text: 'It has the world\'s richest deposits of uranium and potash, used in fertilizer.' },
            { type: 'text', text: 'Regina, the capital, is home to the RCMP training academy.', tone: 'red' },
            { type: 'text', text: 'Saskatoon, the largest city, is the mining industry\'s headquarters.' },
            { type: 'remember', items: [
              '"Breadbasket of the world." Largest producer of grains and oilseeds.',
              'Uranium and potash.',
              'Capital: Regina (RCMP training academy).'
            ] },
            { type: 'quiz', q: 'saskatchewan-1' },
            { type: 'quiz', q: 'saskatchewan-2' }
          ]
        },
        {
          id: 'alberta',
          title: 'Alberta',
          short: 'Alberta',
          cover: 'alberta',
          slides: [
            { type: 'cover', kicker: 'The Prairies', title: 'Alberta', img: 'alberta' },
            { type: 'text', text: 'Alberta and Lake Louise are named after Princess Louise Caroline Alberta, Queen Victoria\'s daughter.' },
            { type: 'text', text: 'It is the most populous Prairie province.', tone: 'navy' },
            { type: 'big', big: '1885', text: 'Banff becomes Canada\'s first national park. Alberta has five.' },
            { type: 'text', text: 'The Badlands hold some of the world\'s richest dinosaur fossils.' },
            { type: 'text', text: 'Alberta is the largest producer of oil and gas, with the oil sands in the north.', tone: 'navy' },
            { type: 'text', text: 'Its cattle ranches make Canada a major beef producer.' },
            { type: 'list', title: 'Quick facts', items: [
              { k: 'Capital', t: 'Edmonton' },
              { k: 'Known for', t: 'Oil and gas, beef, Banff' }
            ] },
            { type: 'remember', items: [
              'Named after Princess Louise Caroline Alberta.',
              'Largest producer of oil and gas. Banff National Park (1885).',
              'Capital: Edmonton.'
            ] },
            { type: 'quiz', q: 'alberta-1' },
            { type: 'quiz', q: 'alberta-2' }
          ]
        }
      ]
    },
    {
      id: 'west-coast',
      title: 'The West Coast',
      topics: [
        {
          id: 'bc',
          title: 'British Columbia',
          short: 'B.C.',
          cover: 'bc',
          slides: [
            { type: 'cover', kicker: 'The West Coast', title: 'British Columbia', img: 'bc' },
            { type: 'text', text: 'Mountains, ocean and a mild climate. B.C. is Canada\'s Pacific gateway.' },
            { type: 'text', text: 'The Port of Vancouver is Canada\'s largest and busiest port, the gateway to Asia-Pacific.', tone: 'navy' },
            { type: 'big', big: '1/2', text: 'Of B.C.\'s goods are forestry products. It has Canada\'s most valuable forestry industry.' },
            { type: 'text', text: 'The Okanagan Valley is known for fruit and wine.' },
            { type: 'big', big: '600', text: 'Provincial parks: the most extensive park system in Canada.' },
            { type: 'text', text: 'After English, Chinese and Punjabi are the most spoken languages in its cities.', tone: 'navy' },
            { type: 'list', title: 'Quick facts', items: [
              { k: 'Capital', t: 'Victoria, home of the navy\'s Pacific fleet' },
              { k: 'Largest port', t: 'Vancouver' }
            ] },
            { type: 'remember', items: [
              'Port of Vancouver: Canada\'s largest and busiest port.',
              'Most valuable forestry industry and most extensive park system.',
              'Capital: Victoria (navy\'s Pacific fleet).'
            ] },
            { type: 'quiz', q: 'bc-1' },
            { type: 'quiz', q: 'bc-2' }
          ]
        }
      ]
    },
    {
      id: 'north',
      title: 'The Northern Territories',
      topics: [
        {
          id: 'north-overview',
          title: 'Land of the Midnight Sun',
          short: 'The North',
          cover: 'north-overview',
          slides: [
            { type: 'cover', kicker: 'The North', title: 'Land of the Midnight Sun', img: 'north-overview' },
            { type: 'text', text: 'Three territories: Yukon, the Northwest Territories and Nunavut.' },
            { type: 'list', title: 'The North', items: [
              { k: '1/3', t: 'Of Canada\'s land' },
              { k: '~100,000', t: 'People' }
            ] },
            { type: 'text', text: 'In summer, daylight can last 24 hours. In winter, the sun can disappear for three months.', tone: 'navy' },
            { type: 'big', big: 'Tundra', text: 'Rocky Arctic plain, no trees, and soil that is always frozen.' },
            { type: 'text', text: 'Gold, lead, copper, diamonds and zinc are mined here.' },
            { type: 'text', text: 'The Canadian Rangers patrol the Arctic by snowmobile and keep the flag flying.', tone: 'red' },
            { type: 'remember', items: [
              'The North is the "Land of the Midnight Sun."',
              'Tundra: no trees, permanently frozen soil.',
              'The Canadian Rangers protect Arctic sovereignty.'
            ] },
            { type: 'quiz', q: 'north-overview-1' }
          ]
        },
        {
          id: 'yukon',
          title: 'Yukon',
          short: 'Yukon',
          cover: 'yukon',
          slides: [
            { type: 'cover', kicker: 'The North', title: 'Yukon', img: 'yukon' },
            { type: 'big', big: '1890s', text: 'Thousands of miners rush north in the Klondike Gold Rush.' },
            { type: 'text', text: 'The poems of Robert W. Service celebrated it.', tone: 'navy' },
            { type: 'text', text: 'In 1900, a railway opened from Skagway, Alaska, to Whitehorse.' },
            { type: 'big', big: '-63°C', text: 'Canada\'s coldest temperature ever, recorded in Yukon.' },
            { type: 'text', text: 'Mount Logan, Canada\'s highest mountain, is in Yukon.', tone: 'red' },
            { type: 'list', title: 'Quick facts', items: [
              { k: 'Capital', t: 'Whitehorse' },
              { k: 'Known for', t: 'Gold Rush, Mount Logan' }
            ] },
            { type: 'remember', items: [
              'Klondike Gold Rush of the 1890s.',
              'Coldest temperature in Canada: -63°C.',
              'Mount Logan: highest mountain. Capital: Whitehorse.'
            ] },
            { type: 'quiz', q: 'yukon-1' },
            { type: 'quiz', q: 'yukon-2' }
          ]
        },
        {
          id: 'nwt',
          title: 'Northwest Territories',
          short: 'N.W.T.',
          cover: 'nwt',
          slides: [
            { type: 'cover', kicker: 'The North', title: 'Northwest Territories', img: 'nwt' },
            { type: 'big', big: '1870', text: 'The Northwest Territories are formed.' },
            { type: 'text', text: 'Yellowknife, the capital, is the "diamond capital of North America."', tone: 'navy' },
            { type: 'text', text: 'More than half the people are Aboriginal: Dene, Inuit and Métis.' },
            { type: 'big', big: '4,200 km', text: 'The Mackenzie River: second-longest river system in North America.' },
            { type: 'remember', items: [
              'Capital: Yellowknife, "diamond capital of North America."',
              'Mackenzie River: second-longest river system in North America.'
            ] },
            { type: 'quiz', q: 'nwt-1' }
          ]
        },
        {
          id: 'nunavut',
          title: 'Nunavut',
          short: 'Nunavut',
          cover: 'nunavut',
          slides: [
            { type: 'cover', kicker: 'The North', title: 'Nunavut', img: 'nunavut' },
            { type: 'big', big: 'Nunavut', text: 'Means "our land" in Inuktitut.' },
            { type: 'big', big: '1999', text: 'Nunavut is created from the eastern part of the Northwest Territories.' },
            { type: 'text', text: 'Its capital, Iqaluit, was once called Frobisher Bay, after an English explorer of 1576.', tone: 'navy' },
            { type: 'big', big: '85%', text: 'Of the people are Inuit.' },
            { type: 'text', text: 'Inuktitut is an official language and the first language in schools.' },
            { type: 'text', text: 'Its 19-member assembly chooses the premier and ministers by consensus.', tone: 'red' },
            { type: 'remember', items: [
              'Nunavut means "our land." Created in 1999.',
              'Capital: Iqaluit (formerly Frobisher Bay).',
              'About 85% Inuit. Government by consensus.'
            ] },
            { type: 'quiz', q: 'nunavut-1' },
            { type: 'quiz', q: 'nunavut-2' },
            { type: 'audio', file: '14-canadas-regions.mp3', text: 'You finished the whole guide! Listen to the official audio on Canada\'s regions.' }
          ]
        }
      ]
    }
  ]
}
