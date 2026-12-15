// Book 3: Early Canada
// Same story format as Book 1. See book1.js for the slide types.

export default {
  id: 'early-canada',
  number: 3,
  title: 'Early Canada',
  subtitle: 'From first peoples to responsible government',
  source: 'canadas-history',
  chapters: [
    {
      id: 'first-contact',
      title: 'First Peoples, First Europeans',
      topics: [
        {
          id: 'native-peoples',
          title: 'A continent already home',
          short: 'First peoples',
          cover: 'native-peoples',
          slides: [
            { type: 'cover', kicker: 'Early Canada', title: 'A continent already home', img: 'native-peoples' },
            { type: 'text', text: 'When the first explorers arrived, every region was already home to someone.' },
            { type: 'text', text: 'Europeans called them "Indians". They thought they had reached the East Indies.', tone: 'navy' },
            { type: 'list', title: 'Ways of life', items: [
              { k: 'Huron-Wendat, Iroquois', t: 'Farmers and hunters near the Great Lakes' },
              { k: 'Cree, Dene', t: 'Hunter-gatherers of the Northwest' },
              { k: 'Sioux', t: 'Nomads who followed the bison' },
              { k: 'Inuit', t: 'Lived off Arctic wildlife' },
              { k: 'West Coast', t: 'Dried and smoked fish' }
            ] },
            { type: 'text', text: 'European diseases killed many Aboriginal people. They had no immunity.', tone: 'red' },
            { type: 'text', text: 'Still, over 200 years, both sides built strong trade, faith and military bonds.' },
            { type: 'text', text: 'Those bonds laid the foundations of Canada.', tone: 'navy' },
            { type: 'remember', items: [
              'Huron-Wendat and Iroquois were farmers and hunters.',
              'Cree and Dene were hunter-gatherers. The Sioux followed the bison.',
              'Many Aboriginal people died of European diseases.'
            ] },
            { type: 'quiz', q: 'native-peoples-1' }
          ]
        },
        {
          id: 'vikings-cabot',
          title: 'Vikings first, then Cabot',
          short: 'Vikings',
          cover: 'vikings-cabot',
          slides: [
            { type: 'cover', kicker: 'Early Canada', title: 'Vikings first, then Cabot', img: 'vikings-cabot' },
            { type: 'big', big: '1,000 years', text: 'That long ago, Vikings sailed from Greenland to Labrador and Newfoundland.' },
            { type: 'text', text: 'Their settlement, L\'Anse aux Meadows, is now a World Heritage Site.', tone: 'navy' },
            { type: 'big', big: '1497', text: 'John Cabot reaches Newfoundland or Cape Breton Island.' },
            { type: 'text', text: 'Cabot was an Italian sailing for England. He was the first to map Canada\'s Atlantic shore.' },
            { type: 'text', text: 'He claimed the "New Founde Land" for England.', tone: 'navy' },
            { type: 'text', text: 'English settlement did not begin until 1610.', tone: 'red' },
            { type: 'remember', items: [
              'Vikings reached Newfoundland about 1,000 years ago (L\'Anse aux Meadows).',
              'John Cabot, 1497: first to map Canada\'s East Coast.',
              'English settlement began in 1610.'
            ] },
            { type: 'quiz', q: 'vikings-cabot-1' },
            { type: 'quiz', q: 'vikings-cabot-2' }
          ]
        },
        {
          id: 'kanata',
          title: 'How Canada got its name',
          short: 'Kanata',
          cover: 'kanata',
          slides: [
            { type: 'cover', kicker: 'Early Canada', title: 'How Canada got its name', img: 'kanata' },
            { type: 'big', big: '1534–1542', text: 'Jacques Cartier crosses the Atlantic three times for King Francis I of France.' },
            { type: 'text', text: 'He is the first European to explore the St. Lawrence River.', tone: 'navy' },
            { type: 'text', text: 'He sees the places that will become Québec City and Montreal.' },
            { type: 'text', text: 'His two Iroquoian guides keep saying one word.' },
            { type: 'big', big: 'kanata', text: 'It means "village". Cartier writes it down.' },
            { type: 'text', text: 'By the 1550s, "Canada" appears on maps. A whole country named after a village.', tone: 'red' },
            { type: 'remember', items: [
              'Jacques Cartier made three voyages, 1534 to 1542, for France.',
              '"Canada" comes from the Iroquoian word kanata, meaning "village."'
            ] },
            { type: 'quiz', q: 'kanata-1' },
            { type: 'quiz', q: 'kanata-2' }
          ]
        }
      ]
    },
    {
      id: 'new-france',
      title: 'New France',
      topics: [
        {
          id: 'champlain',
          title: 'Champlain builds Quebec',
          short: 'Champlain',
          cover: 'champlain',
          slides: [
            { type: 'cover', kicker: 'New France', title: 'Champlain builds Quebec', img: 'champlain' },
            { type: 'big', big: '1604', text: 'Pierre de Monts and Samuel de Champlain start the first European settlement north of Florida.' },
            { type: 'text', text: 'First on St. Croix Island, then at Port-Royal in Acadia, today\'s Nova Scotia.', tone: 'navy' },
            { type: 'big', big: '1608', text: 'Champlain builds a fortress at what is now Québec City.' },
            { type: 'text', text: 'The winters were brutal.' },
            { type: 'text', text: 'Champlain allied with the Algonquin, Montagnais and Huron.', tone: 'navy' },
            { type: 'text', text: 'Their enemies, the Iroquois confederacy, fought the French for a century.' },
            { type: 'big', big: '1701', text: 'The French and the Iroquois finally make peace.' },
            { type: 'remember', items: [
              '1604: first European settlement north of Florida (St. Croix Island, then Port-Royal).',
              '1608: Champlain founded Québec City.',
              'The French and Iroquois made peace in 1701.'
            ] },
            { type: 'quiz', q: 'champlain-1' },
            { type: 'quiz', q: 'champlain-2' }
          ]
        },
        {
          id: 'fur-trade',
          title: 'Beaver hats and a vast empire',
          short: 'Fur trade',
          cover: 'fur-trade',
          slides: [
            { type: 'cover', kicker: 'New France', title: 'Beaver hats and a vast empire', img: 'fur-trade' },
            { type: 'text', text: 'In Europe, beaver-fur hats were the height of fashion.' },
            { type: 'text', text: 'In North America, that built a huge fur trade, run by the French and Aboriginal peoples together.', tone: 'navy' },
            { type: 'text', text: 'Jean Talon, Bishop Laval and Count Frontenac built a French empire from Hudson Bay to the Gulf of Mexico.' },
            { type: 'quote', text: 'My only reply will be from the mouths of my cannons!', by: 'Frontenac, refusing to surrender Quebec, 1690' },
            { type: 'big', big: '1670', text: 'King Charles II gives the Hudson\'s Bay Company trading rights over the lands draining into Hudson Bay.' },
            { type: 'text', text: 'Canoe men called voyageurs and coureurs des bois formed strong alliances with First Nations.', tone: 'navy' },
            { type: 'remember', items: [
              'The fur trade was driven by demand for beaver pelts in Europe.',
              'The Hudson\'s Bay Company was founded in 1670 (King Charles II).',
              'Voyageurs and coureurs des bois travelled by canoe.'
            ] },
            { type: 'quiz', q: 'fur-trade-1' },
            { type: 'quiz', q: 'fur-trade-2' }
          ]
        },
        {
          id: 'plains-of-abraham',
          title: 'The battle that changed a continent',
          short: 'Plains of Abraham',
          cover: 'plains-of-abraham',
          slides: [
            { type: 'cover', kicker: 'New France', title: 'The battle that changed a continent', img: 'plains-of-abraham' },
            { type: 'text', text: 'By the 1700s, Britain\'s Atlantic colonies were richer and bigger than New France.' },
            { type: 'text', text: 'The two empires fought for control of North America.', tone: 'navy' },
            { type: 'big', big: '1759', text: 'Outside Québec City, on the Plains of Abraham.' },
            { type: 'text', text: 'Both commanders, Wolfe for Britain and Montcalm for France, were killed leading their troops.', tone: 'red' },
            { type: 'text', text: 'The British won.' },
            { type: 'text', text: 'It was the end of France\'s empire in America.', tone: 'navy' },
            { type: 'remember', items: [
              '1759: Battle of the Plains of Abraham at Québec City.',
              'Wolfe (British) and Montcalm (French) were both killed.',
              'It ended France\'s empire in America.'
            ] },
            { type: 'quiz', q: 'plains-of-abraham-1' },
            { type: 'quiz', q: 'plains-of-abraham-2' }
          ]
        }
      ]
    },
    {
      id: 'british-north-america',
      title: 'British North America',
      topics: [
        {
          id: 'quebec-act',
          title: 'A tradition of accommodation',
          short: 'Quebec Act',
          cover: 'quebec-act',
          slides: [
            { type: 'cover', kicker: 'British North America', title: 'A tradition of accommodation', img: 'quebec-act' },
            { type: 'text', text: 'After the war, Britain named the colony the "Province of Quebec".' },
            { type: 'text', text: 'Its French-speaking Catholics, the habitants or Canadiens, wanted to keep their way of life.', tone: 'navy' },
            { type: 'big', big: '1774', text: 'The British Parliament passes the Quebec Act.' },
            { type: 'list', title: 'What the Quebec Act did', items: [
              { k: '1', t: 'Religious freedom for Catholics' },
              { k: '2', t: 'Catholics could hold public office' },
              { k: '3', t: 'French civil law restored' },
              { k: '4', t: 'British criminal law kept' }
            ] },
            { type: 'text', text: 'Catholics could not even hold office in Britain at the time.', tone: 'red' },
            { type: 'text', text: 'The Quebec Act is one of the constitutional foundations of Canada.', tone: 'navy' },
            { type: 'remember', items: [
              'Quebec Act, 1774: religious freedom for Catholics and the right to hold public office.',
              'It restored French civil law and kept British criminal law.'
            ] },
            { type: 'quiz', q: 'quebec-act-1' }
          ]
        },
        {
          id: 'loyalists',
          title: 'The Loyalists head north',
          short: 'Loyalists',
          cover: 'loyalists',
          slides: [
            { type: 'cover', kicker: 'British North America', title: 'The Loyalists head north', img: 'loyalists' },
            { type: 'big', big: '1776', text: 'Thirteen colonies to the south declare independence. They become the United States.' },
            { type: 'big', big: '40,000+', text: 'People loyal to the Crown flee north to Nova Scotia and Quebec.' },
            { type: 'text', text: 'They are called the Loyalists. They came from many backgrounds and faiths.', tone: 'navy' },
            { type: 'text', text: 'Joseph Brant led thousands of Loyalist Mohawks into Canada.' },
            { type: 'text', text: 'About 3,000 Black Loyalists came seeking a better life.', tone: 'navy' },
            { type: 'text', text: 'In 1792, some Black Nova Scotians who had been given poor land moved on to found Freetown in Sierra Leone.' },
            { type: 'remember', items: [
              'More than 40,000 Loyalists came north after the American Revolution.',
              'Joseph Brant led Loyalist Mohawks into Canada.',
              'About 3,000 Black Loyalists came north.'
            ] },
            { type: 'quiz', q: 'loyalists-1' },
            { type: 'quiz', q: 'loyalists-2' }
          ]
        },
        {
          id: 'democracy-begins',
          title: 'Upper and Lower Canada',
          short: 'Democracy',
          cover: 'democracy-begins',
          slides: [
            { type: 'cover', kicker: 'British North America', title: 'Upper and Lower Canada', subtitle: 'Democracy arrives slowly and peacefully', img: 'democracy-begins' },
            { type: 'list', title: 'First elected assemblies', items: [
              { k: '1758', t: 'Halifax, Nova Scotia' },
              { k: '1773', t: 'Prince Edward Island' },
              { k: '1785', t: 'New Brunswick' }
            ] },
            { type: 'big', big: '1791', text: 'The Constitutional Act splits the Province of Quebec in two.' },
            { type: 'text', text: 'Upper Canada, later Ontario: mainly Loyalist, Protestant and English-speaking.', tone: 'navy' },
            { type: 'text', text: 'Lower Canada, later Quebec: mainly Catholic and French-speaking.', tone: 'navy' },
            { type: 'text', text: 'Both got assemblies elected by the people.' },
            { type: 'text', text: 'The name Canada became official, and has been used ever since.', tone: 'red' },
            { type: 'text', text: 'Memory trick: "Upper" means up the St. Lawrence River, upstream. That is why Ontario is Upper Canada.' },
            { type: 'remember', items: [
              'First elected assembly: Halifax, 1758.',
              'Constitutional Act of 1791: Upper Canada (Ontario) and Lower Canada (Quebec).',
              'The name Canada became official in 1791.',
              'The Atlantic colonies and the two Canadas were called British North America.'
            ] },
            { type: 'quiz', q: 'democracy-begins-1' },
            { type: 'quiz', q: 'democracy-begins-2' }
          ]
        },
        {
          id: 'abolition',
          title: 'Following the North Star',
          short: 'Abolition',
          cover: 'abolition',
          slides: [
            { type: 'cover', kicker: 'British North America', title: 'Following the North Star', img: 'abolition' },
            { type: 'big', big: '1793', text: 'Upper Canada becomes the first province in the British Empire to move toward abolishing slavery.' },
            { type: 'text', text: 'It happened under John Graves Simcoe, the first Lieutenant Governor. He also founded York, now Toronto.', tone: 'navy' },
            { type: 'list', title: 'Ending slavery', items: [
              { k: '1793', t: 'Upper Canada moves to abolish slavery' },
              { k: '1807', t: 'Britain bans buying and selling slaves' },
              { k: '1833', t: 'Slavery abolished across the British Empire' }
            ] },
            { type: 'text', text: 'Thousands escaped slavery in the United States by following the North Star.' },
            { type: 'text', text: 'They travelled the Underground Railroad, a Christian anti-slavery network.', tone: 'navy' },
            { type: 'text', text: 'In 1853, Mary Ann Shadd Cary became Canada\'s first woman publisher, with The Provincial Freeman.', tone: 'red' },
            { type: 'remember', items: [
              '1793: Upper Canada, under Simcoe, was first in the Empire to move toward abolition.',
              '1833: slavery abolished throughout the British Empire.',
              'The Underground Railroad brought escaped slaves to Canada.'
            ] },
            { type: 'quiz', q: 'abolition-1' },
            { type: 'quiz', q: 'abolition-2' }
          ]
        },
        {
          id: 'early-economy',
          title: 'Forts that became cities',
          short: 'Early economy',
          cover: 'early-economy',
          slides: [
            { type: 'cover', kicker: 'British North America', title: 'Forts that became cities', img: 'early-economy' },
            { type: 'text', text: 'Canada\'s first companies competed for the fur trade.' },
            { type: 'text', text: 'The Hudson\'s Bay Company came to dominate the northwest with its trading posts.', tone: 'navy' },
            { type: 'list', title: 'Forts that grew into cities', items: [
              { k: 'Fort Garry', t: 'Winnipeg' },
              { k: 'Fort Edmonton', t: 'Edmonton' },
              { k: 'Fort Langley', t: 'Near Vancouver' },
              { k: 'Fort Victoria', t: 'Victoria' }
            ] },
            { type: 'big', big: '1832', text: 'The Montreal Stock Exchange opens.' },
            { type: 'text', text: 'For centuries, the economy ran on farming and exporting fur, fish and timber.', tone: 'navy' },
            { type: 'remember', items: [
              'The Montreal Stock Exchange opened in 1832.',
              'The early economy relied on farming and exporting fur, fish and timber.'
            ] },
            { type: 'quiz', q: 'early-economy-1' }
          ]
        }
      ]
    },
    {
      id: 'war-of-1812',
      title: 'The War of 1812',
      topics: [
        {
          id: 'war-1812-invasion',
          title: 'The invasion that failed',
          short: 'War of 1812',
          cover: 'war-1812-invasion',
          slides: [
            { type: 'cover', kicker: 'The War of 1812', title: 'The invasion that failed', img: 'war-1812-invasion' },
            { type: 'big', big: '1812', text: 'The United States invades Canada. They expect an easy win.' },
            { type: 'text', text: 'They were wrong.', tone: 'red' },
            { type: 'text', text: 'British soldiers, Canadian volunteers and First Nations fought back together.', tone: 'navy' },
            { type: 'text', text: 'Chief Tecumseh led the Shawnee in the defence of Canada.' },
            { type: 'text', text: 'Major-General Sir Isaac Brock captured Detroit.', tone: 'navy' },
            { type: 'text', text: 'Brock was killed defending Queenston Heights, near Niagara Falls. The Americans lost the battle.' },
            { type: 'big', big: '460 vs 4,000', text: 'At Châteauguay in 1813, de Salaberry\'s mostly French-Canadian soldiers turned back the Americans.' },
            { type: 'remember', items: [
              'The United States invaded Canada in 1812.',
              'Sir Isaac Brock captured Detroit and died at Queenston Heights.',
              'Chief Tecumseh led the Shawnee. De Salaberry won at Châteauguay.'
            ] },
            { type: 'quiz', q: 'war-1812-invasion-1' },
            { type: 'quiz', q: 'war-1812-invasion-2' }
          ]
        },
        {
          id: 'laura-secord',
          title: 'Laura Secord\'s long walk',
          short: 'Laura Secord',
          cover: 'laura-secord',
          slides: [
            { type: 'cover', kicker: 'The War of 1812', title: 'Laura Secord\'s long walk', img: 'laura-secord' },
            { type: 'text', text: 'One night in 1813, Laura Secord hears of an American plan to attack.' },
            { type: 'text', text: 'She is a pioneer wife and a mother of five.', tone: 'navy' },
            { type: 'big', big: '30 km', text: 'She walks through the woods at night to warn Lieutenant James FitzGibbon.' },
            { type: 'text', text: 'Thanks to her warning, the British win the Battle of Beaver Dams.', tone: 'navy' },
            { type: 'text', text: 'She is remembered as a heroine to this day.', tone: 'red' },
            { type: 'remember', items: [
              'Laura Secord walked 30 km in 1813 to warn of an American attack.',
              'Her bravery helped win the Battle of Beaver Dams.'
            ] },
            { type: 'quiz', q: 'laura-secord-1' }
          ]
        },
        {
          id: 'white-house-burns',
          title: 'Fire in York, fire in Washington',
          short: 'White House',
          cover: 'white-house-burns',
          slides: [
            { type: 'cover', kicker: 'The War of 1812', title: 'Fire in York, fire in Washington', img: 'white-house-burns' },
            { type: 'big', big: '1813', text: 'The Americans burn the Parliament Buildings in York, now Toronto.' },
            { type: 'big', big: '1814', text: 'A British force from Nova Scotia burns the White House in Washington.' },
            { type: 'text', text: 'By 1814, the American attempt to conquer Canada had failed.', tone: 'navy' },
            { type: 'text', text: 'The war helped shape today\'s border.' },
            { type: 'text', text: 'It made sure Canada stayed independent of the United States.', tone: 'red' },
            { type: 'text', text: 'Britain built defences: the Citadels at Halifax and Québec City, and Fort Henry at Kingston.' },
            { type: 'remember', items: [
              'Americans burned York (Toronto) in 1813.',
              'The British burned the White House in 1814.',
              'The War of 1812 ensured Canada stayed independent of the United States.'
            ] },
            { type: 'quiz', q: 'white-house-burns-1' }
          ]
        }
      ]
    },
    {
      id: 'responsible-government',
      title: 'The Road to Self-Government',
      topics: [
        {
          id: 'rebellions',
          title: 'Rebellions of 1837 and 1838',
          short: 'Rebellions',
          cover: 'rebellions',
          slides: [
            { type: 'cover', kicker: 'Self-government', title: 'Rebellions of 1837 and 1838', img: 'rebellions' },
            { type: 'text', text: 'In the 1830s, reformers felt democracy was moving too slowly.' },
            { type: 'text', text: 'Armed rebellions broke out near Montreal and in Toronto.', tone: 'navy' },
            { type: 'text', text: 'The rebels lacked public support. British troops and Canadian volunteers defeated them.' },
            { type: 'text', text: 'Britain sent Lord Durham to investigate.', tone: 'navy' },
            { type: 'list', title: 'Lord Durham recommended', items: [
              { k: '1', t: 'Merge Upper and Lower Canada' },
              { k: '2', t: 'Give them responsible government' }
            ] },
            { type: 'text', text: 'He also said French Canadians should assimilate. That showed no understanding of French Canada.', tone: 'red' },
            { type: 'remember', items: [
              'Rebellions took place in 1837 and 1838.',
              'Lord Durham recommended uniting the Canadas and responsible government.'
            ] },
            { type: 'quiz', q: 'rebellions-1' }
          ]
        },
        {
          id: 'responsible-gov',
          title: 'Lose the vote, lose the job',
          short: 'Responsible gov.',
          cover: 'responsible-gov',
          slides: [
            { type: 'cover', kicker: 'Self-government', title: 'Lose the vote, lose the job', img: 'responsible-gov' },
            { type: 'big', big: '1840', text: 'Upper and Lower Canada unite as the Province of Canada.' },
            { type: 'text', text: 'Reformers La Fontaine, Baldwin and Joseph Howe pushed for a new idea.', tone: 'navy' },
            { type: 'big', big: 'Responsible government', text: 'Ministers must have the support of most elected representatives.' },
            { type: 'text', text: 'If the government loses a confidence vote, it must resign.', tone: 'red' },
            { type: 'list', title: 'Who got it first', items: [
              { k: '1847–48', t: 'Nova Scotia, the first colony' },
              { k: '1848–49', t: 'Province of Canada, under Lord Elgin' }
            ] },
            { type: 'text', text: 'Louis-Hippolyte La Fontaine became the first leader of a responsible government in the Canadas.', tone: 'navy' },
            { type: 'remember', items: [
              'Responsible government: the government must keep the confidence of the elected assembly.',
              'Nova Scotia was first (1847 to 1848).',
              'La Fontaine was the first head of a responsible government in Canada (1849).'
            ] },
            { type: 'quiz', q: 'responsible-gov-1' },
            { type: 'quiz', q: 'responsible-gov-2' },
            { type: 'audio', file: '07-canada-history.mp3', text: 'Book complete! Listen to the official audio for Canada\'s history.' }
          ]
        }
      ]
    }
  ]
}
