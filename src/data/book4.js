// Book 4: Building a Nation
// Same story format as Book 1. See book1.js for the slide types.

export default {
  id: 'building-a-nation',
  number: 4,
  title: 'Building a Nation',
  subtitle: 'Confederation to the Second World War',
  source: 'canadas-history',
  chapters: [
    {
      id: 'confederation',
      title: 'Confederation',
      topics: [
        {
          id: 'fathers',
          title: 'The Fathers of Confederation',
          short: 'Confederation',
          cover: 'fathers',
          slides: [
            { type: 'cover', kicker: 'Confederation', title: 'The Fathers of Confederation', img: 'fathers' },
            { type: 'big', big: '1864–1867', text: 'Leaders from Nova Scotia, New Brunswick and the Province of Canada meet to create a new country.' },
            { type: 'text', text: 'We call them the Fathers of Confederation.', tone: 'navy' },
            { type: 'list', title: 'Two levels of government', items: [
              { k: '1', t: 'Federal' },
              { k: '2', t: 'Provincial' }
            ] },
            { type: 'text', text: 'The Province of Canada was split into Ontario and Quebec.' },
            { type: 'list', title: 'The first four provinces', items: [
              { k: 'ON', t: 'Ontario' },
              { k: 'QC', t: 'Quebec' },
              { k: 'NS', t: 'Nova Scotia' },
              { k: 'NB', t: 'New Brunswick' }
            ] },
            { type: 'big', big: 'July 1, 1867', text: 'The British North America Act creates the Dominion of Canada.' },
            { type: 'text', text: 'July 1 was called Dominion Day until 1982. Today it is Canada Day.', tone: 'red' },
            { type: 'remember', items: [
              'Confederation: July 1, 1867 (British North America Act).',
              'Four founding provinces: Ontario, Quebec, Nova Scotia, New Brunswick.',
              'Two levels of government were created: federal and provincial.',
              'Dominion Day was renamed Canada Day (1982).'
            ] },
            { type: 'quiz', q: 'fathers-1' },
            { type: 'quiz', q: 'fathers-2' }
          ]
        },
        {
          id: 'dominion',
          title: 'From sea to sea',
          short: 'Dominion',
          cover: 'dominion',
          slides: [
            { type: 'cover', kicker: 'Confederation', title: 'From sea to sea', img: 'dominion' },
            { type: 'text', text: '1864. Sir Leonard Tilley of New Brunswick needs a name for the new country.' },
            { type: 'text', text: 'He finds it in Psalm 72 of the Bible.', tone: 'navy' },
            { type: 'quote', text: 'He shall have dominion also from sea to sea, and from the river unto the ends of the earth.', by: 'Psalm 72' },
            { type: 'text', text: 'It captured the dream of a strong, united, wealthy and free country across a continent.' },
            { type: 'text', text: '"Dominion of Canada" was used officially for about 100 years.', tone: 'navy' },
            { type: 'big', big: 'A Mari Usque Ad Mare', text: 'Canada\'s motto: "from sea to sea."' },
            { type: 'remember', items: [
              'Sir Leonard Tilley suggested "Dominion of Canada" in 1864.',
              'The idea came from Psalm 72.',
              'Canada\'s motto, A Mari Usque Ad Mare, means "from sea to sea."'
            ] },
            { type: 'quiz', q: 'dominion-1' }
          ]
        },
        {
          id: 'expansion',
          title: 'The country grows, one by one',
          short: 'Expansion',
          cover: 'expansion',
          slides: [
            { type: 'cover', kicker: 'Confederation', title: 'The country grows, one by one', img: 'expansion' },
            { type: 'text', text: 'Think of Canada as a table that kept getting new chairs.' },
            { type: 'big', big: '1867', text: 'Ontario, Quebec, Nova Scotia and New Brunswick sit down first.' },
            { type: 'list', title: 'Who joined next', items: [
              { k: '1870', t: 'Manitoba and the Northwest Territories' },
              { k: '1871', t: 'British Columbia' },
              { k: '1873', t: 'Prince Edward Island' },
              { k: '1880', t: 'Arctic Islands added to the N.W.T.' }
            ] },
            { type: 'list', title: 'And then', items: [
              { k: '1898', t: 'Yukon Territory' },
              { k: '1905', t: 'Alberta and Saskatchewan' },
              { k: '1949', t: 'Newfoundland and Labrador' },
              { k: '1999', t: 'Nunavut' }
            ] },
            { type: 'text', text: 'Newfoundland and Labrador was the last province to join.', tone: 'navy' },
            { type: 'text', text: 'Nunavut is the newest territory.', tone: 'red' },
            { type: 'remember', items: [
              '1870 Manitoba and N.W.T.; 1871 B.C.; 1873 P.E.I.',
              '1898 Yukon; 1905 Alberta and Saskatchewan.',
              '1949 Newfoundland and Labrador (last province); 1999 Nunavut (newest territory).'
            ] },
            { type: 'quiz', q: 'expansion-1' },
            { type: 'quiz', q: 'expansion-2' }
          ]
        },
        {
          id: 'macdonald',
          title: 'The first Prime Minister',
          short: 'Macdonald',
          cover: 'macdonald',
          slides: [
            { type: 'cover', kicker: 'Confederation', title: 'The first Prime Minister', img: 'macdonald' },
            { type: 'text', text: 'John Alexander Macdonald was born in Scotland and came to Upper Canada as a child.' },
            { type: 'text', text: 'He became a lawyer in Kingston, a gifted politician and a colourful character.', tone: 'navy' },
            { type: 'big', big: '1867', text: 'Macdonald becomes Canada\'s first Prime Minister.' },
            { type: 'text', text: 'January 11 is Sir John A. Macdonald Day.' },
            { type: 'text', text: 'The guide says his portrait is on the $10 bill. Today\'s $10 shows Viola Desmond, but the guide\'s answer is what the test uses.', tone: 'red' },
            { type: 'text', text: 'His close partner was Sir George-Étienne Cartier, the key architect of Confederation from Quebec.', tone: 'navy' },
            { type: 'remember', items: [
              'Sir John A. Macdonald: first Prime Minister (1867), on the $10 bill in the guide.',
              'Sir John A. Macdonald Day: January 11.',
              'Sir George-Étienne Cartier: key architect of Confederation from Quebec.'
            ] },
            { type: 'quiz', q: 'macdonald-1' },
            { type: 'quiz', q: 'macdonald-2' }
          ]
        }
      ]
    },
    {
      id: 'west',
      title: 'Into the West',
      topics: [
        {
          id: 'riel',
          title: 'Louis Riel and the Red River',
          short: 'Louis Riel',
          cover: 'riel',
          slides: [
            { type: 'cover', kicker: 'Into the West', title: 'Louis Riel and the Red River', img: 'riel' },
            { type: 'big', big: '1869', text: 'Canada takes over the huge northwest from the Hudson\'s Bay Company.' },
            { type: 'text', text: 'Nobody asked the 12,000 Métis living at Red River.', tone: 'red' },
            { type: 'text', text: 'Louis Riel led an armed uprising and seized Fort Garry.', tone: 'navy' },
            { type: 'big', big: '1870', text: 'Ottawa sends soldiers. Riel flees. Canada creates a new province: Manitoba.' },
            { type: 'big', big: '1885', text: 'A second rebellion breaks out, in present-day Saskatchewan.' },
            { type: 'text', text: 'Gabriel Dumont was the Métis\' greatest military leader.' },
            { type: 'text', text: 'Riel was executed for high treason. Quebec strongly opposed it.', tone: 'navy' },
            { type: 'text', text: 'Today many see Riel as a hero, a defender of Métis rights and the father of Manitoba.' },
            { type: 'remember', items: [
              'Louis Riel led the Métis uprising at Red River (1869 to 1870).',
              'Manitoba was created in 1870.',
              'Second rebellion: 1885 in Saskatchewan. Riel was executed for high treason.'
            ] },
            { type: 'quiz', q: 'riel-1' },
            { type: 'quiz', q: 'riel-2' }
          ]
        },
        {
          id: 'mounties',
          title: 'Enter the Mounties',
          short: 'Mounties',
          cover: 'mounties',
          slides: [
            { type: 'cover', kicker: 'Into the West', title: 'Enter the Mounties', img: 'mounties' },
            { type: 'big', big: '1873', text: 'Macdonald creates the North West Mounted Police.' },
            { type: 'text', text: 'Their job: bring order to the West and help with talks with First Nations.', tone: 'navy' },
            { type: 'text', text: 'They founded posts like Fort Calgary and Fort Macleod. Many grew into cities.' },
            { type: 'text', text: 'Sir Sam Steele was one of its famous heroes.' },
            { type: 'big', big: 'RCMP', text: 'Today: the Royal Canadian Mounted Police, Canada\'s national police force.' },
            { type: 'text', text: 'The "Mounties" are one of Canada\'s best-known symbols.', tone: 'red' },
            { type: 'remember', items: [
              'The North West Mounted Police was founded in 1873.',
              'They became the RCMP, Canada\'s national police force.'
            ] },
            { type: 'quiz', q: 'mounties-1' }
          ]
        },
        {
          id: 'last-spike',
          title: 'The last spike',
          short: 'Railway',
          cover: 'last-spike',
          slides: [
            { type: 'cover', kicker: 'Into the West', title: 'The last spike', img: 'last-spike' },
            { type: 'text', text: 'British Columbia joined Canada in 1871, on one promise: a railway to the West Coast.' },
            { type: 'big', big: 'Nov 7, 1885', text: 'At Craigellachie, B.C., Donald Smith drives the last spike of the Canadian Pacific Railway.' },
            { type: 'text', text: 'The railway\'s "ribbons of steel" became a powerful symbol of unity.', tone: 'navy' },
            { type: 'text', text: 'It was paid for by British and American investors, and built by European and Chinese workers.' },
            { type: 'text', text: 'Afterwards, Chinese immigrants had to pay the Head Tax, a race-based entry fee.', tone: 'red' },
            { type: 'big', big: '2006', text: 'The Government of Canada apologizes for the Head Tax.' },
            { type: 'remember', items: [
              'B.C. joined in 1871 after being promised a railway.',
              'CPR last spike: November 7, 1885 (Donald Smith).',
              'Chinese Head Tax: apology in 2006.'
            ] },
            { type: 'quiz', q: 'last-spike-1' },
            { type: 'quiz', q: 'last-spike-2' }
          ]
        },
        {
          id: 'laurier-west',
          title: 'Laurier fills the Prairies',
          short: 'Laurier',
          cover: 'laurier-west',
          slides: [
            { type: 'cover', kicker: 'Into the West', title: 'Laurier fills the Prairies', img: 'laurier-west' },
            { type: 'text', text: 'In the 1890s and early 1900s, Canada boomed and industrialized.' },
            { type: 'list', title: 'Newcomers poured in', items: [
              { k: '1M', t: 'From Britain' },
              { k: '1M', t: 'From the United States' }
            ] },
            { type: 'text', text: 'Sir Wilfrid Laurier was the first French-Canadian Prime Minister since Confederation.', tone: 'navy' },
            { type: 'text', text: 'He encouraged people to settle the West. His portrait is on the $5 bill.' },
            { type: 'list', title: 'Before 1914, the railway brought', items: [
              { k: '170,000', t: 'Ukrainians' },
              { k: '115,000', t: 'Poles' },
              { k: 'Thousands', t: 'From Germany, France, Norway and Sweden' }
            ] },
            { type: 'text', text: 'They built a thriving farming sector.', tone: 'red' },
            { type: 'remember', items: [
              'Sir Wilfrid Laurier: first French-Canadian Prime Minister since Confederation. On the $5 bill.',
              'Laurier encouraged immigration to the West.'
            ] },
            { type: 'quiz', q: 'laurier-west-1' }
          ]
        }
      ]
    },
    {
      id: 'first-world-war',
      title: 'The First World War',
      topics: [
        {
          id: 'boer-war',
          title: 'A war in South Africa',
          short: 'Boer War',
          cover: 'boer-war',
          slides: [
            { type: 'cover', kicker: 'War and peace', title: 'A war in South Africa', img: 'boer-war' },
            { type: 'text', text: 'Most Canadians were proud to belong to the British Empire.' },
            { type: 'big', big: '7,000+', text: 'Canadians volunteered for the South African War, or Boer War, 1899 to 1902.' },
            { type: 'text', text: 'More than 260 died.', tone: 'red' },
            { type: 'text', text: 'In 1900, Canadians fought at Paardeberg ("Horse Mountain") and Lillefontein.', tone: 'navy' },
            { type: 'text', text: 'Those victories boosted national pride.' },
            { type: 'remember', items: [
              'South African (Boer) War: 1899 to 1902, over 7,000 Canadian volunteers.',
              'Victories at Paardeberg and Lillefontein (1900).'
            ] },
            { type: 'quiz', q: 'boer-war-1' }
          ]
        },
        {
          id: 'vimy',
          title: 'Vimy Ridge: the birth of a nation',
          short: 'Vimy',
          cover: 'vimy',
          slides: [
            { type: 'cover', kicker: 'The First World War', title: 'Vimy Ridge: the birth of a nation', img: 'vimy' },
            { type: 'big', big: '1914', text: 'Germany attacks Belgium and France. Britain declares war.' },
            { type: 'big', big: '600,000+', text: 'Canadians served, out of a population of eight million. Most were volunteers.' },
            { type: 'big', big: 'April 1917', text: 'The Canadian Corps captures Vimy Ridge in France.' },
            { type: 'text', text: '10,000 were killed or wounded.', tone: 'red' },
            { type: 'text', text: 'Canadians earned a reputation as the "shock troops of the British Empire."', tone: 'navy' },
            { type: 'quote', text: 'In those few minutes I witnessed the birth of a nation.', by: 'A Canadian officer at Vimy' },
            { type: 'text', text: 'April 9 is Vimy Day.', tone: 'navy' },
            { type: 'remember', items: [
              'Over 600,000 Canadians served in the First World War.',
              'Vimy Ridge was captured in April 1917.',
              'Vimy Day: April 9.'
            ] },
            { type: 'quiz', q: 'vimy-1' },
            { type: 'quiz', q: 'vimy-2' }
          ]
        },
        {
          id: 'currie-armistice',
          title: 'The last hundred days',
          short: 'Armistice',
          cover: 'currie-armistice',
          slides: [
            { type: 'cover', kicker: 'The First World War', title: 'The last hundred days', img: 'currie-armistice' },
            { type: 'text', text: 'General Sir Arthur Currie is called Canada\'s greatest soldier.' },
            { type: 'big', big: 'Aug 8, 1918', text: 'Canadians win the Battle of Amiens.' },
            { type: 'quote', text: 'The black day of the German Army.', by: 'What the Germans called Amiens' },
            { type: 'text', text: 'Then came Arras, Canal du Nord, Cambrai and Mons.', tone: 'navy' },
            { type: 'big', big: 'Nov 11, 1918', text: 'The Armistice ends the war.' },
            { type: 'list', title: 'The cost', items: [
              { k: '60,000', t: 'Canadians killed' },
              { k: '170,000', t: 'Wounded' }
            ] },
            { type: 'text', text: 'A darker chapter: from 1914 to 1920, over 8,000 people, mostly Ukrainian men, were held as "enemy aliens" in labour camps.', tone: 'red' },
            { type: 'remember', items: [
              'Sir Arthur Currie: Canada\'s greatest soldier.',
              'Battle of Amiens: August 8, 1918.',
              'Armistice: November 11, 1918. 60,000 Canadians were killed.',
              'Over 8,000 people, mainly Ukrainian men, were interned as "enemy aliens."'
            ] },
            { type: 'quiz', q: 'currie-armistice-1' },
            { type: 'quiz', q: 'currie-armistice-2' }
          ]
        },
        {
          id: 'poppy',
          title: 'In Flanders Fields',
          short: 'Poppy',
          cover: 'poppy',
          slides: [
            { type: 'cover', kicker: 'Remembrance', title: 'In Flanders Fields', img: 'poppy' },
            { type: 'text', text: '1915. A battlefield in Belgium.' },
            { type: 'text', text: 'Canadian medical officer John McCrae writes a poem about poppies between soldiers\' graves.', tone: 'navy' },
            { type: 'big', big: '"In Flanders Fields"', text: 'The poem behind the red poppy.' },
            { type: 'big', big: '11 · 11 · 11', text: 'The 11th hour of the 11th day of the 11th month.' },
            { type: 'text', text: 'Every November 11, Remembrance Day, Canadians wear a red poppy and keep a moment of silence.', tone: 'red' },
            { type: 'text', text: 'We honour over a million who served in Canada\'s wars, and the 110,000 who gave their lives.' },
            { type: 'remember', items: [
              'Remembrance Day: November 11.',
              'The red poppy honours those who served and died.',
              'John McCrae wrote "In Flanders Fields" in 1915.'
            ] },
            { type: 'quiz', q: 'poppy-1' },
            { type: 'quiz', q: 'poppy-2' }
          ]
        }
      ]
    },
    {
      id: 'vote',
      title: 'Women Get the Vote',
      topics: [
        {
          id: 'suffrage',
          title: 'Votes for women',
          short: 'Suffrage',
          cover: 'suffrage',
          slides: [
            { type: 'cover', kicker: 'Women get the vote', title: 'Votes for women', img: 'suffrage' },
            { type: 'text', text: 'At Confederation, only adult white men who owned property could vote.' },
            { type: 'text', text: 'Dr. Emily Stowe, the first Canadian woman to practise medicine in Canada, led the fight for women\'s votes.', tone: 'navy' },
            { type: 'list', title: 'Step by step', items: [
              { k: '1916', t: 'Manitoba: first province to give women the vote' },
              { k: '1917', t: 'Military nurses, then women related to soldiers, vote federally' },
              { k: '1918', t: 'Most women 21 and over vote federally' }
            ] },
            { type: 'big', big: '1921', text: 'Agnes Macphail, a farmer and teacher, becomes the first woman MP.' },
            { type: 'big', big: '1940', text: 'Quebec gives women the vote, thanks to Thérèse Casgrain and others.' },
            { type: 'text', text: 'In the war, more than 3,000 nurses, called "Bluebirds," served in the army medical corps.', tone: 'navy' },
            { type: 'remember', items: [
              'Dr. Emily Stowe founded the women\'s suffrage movement in Canada.',
              '1916: Manitoba was the first province to give women the vote.',
              '1918: most women 21 and over could vote federally.',
              '1921: Agnes Macphail, first woman MP. 1940: Quebec.'
            ] },
            { type: 'quiz', q: 'suffrage-1' },
            { type: 'quiz', q: 'suffrage-2' }
          ]
        }
      ]
    },
    {
      id: 'second-world-war',
      title: 'Depression and the Second World War',
      topics: [
        {
          id: 'between-wars',
          title: 'Roaring Twenties, Dirty Thirties',
          short: 'Depression',
          cover: 'between-wars',
          slides: [
            { type: 'cover', kicker: 'Between the wars', title: 'Roaring Twenties, Dirty Thirties', img: 'between-wars' },
            { type: 'text', text: 'After the war, the British Empire became the Commonwealth, a free association of states.' },
            { type: 'text', text: 'Canada is still a leading member.', tone: 'navy' },
            { type: 'text', text: 'The "Roaring Twenties" were boom years.' },
            { type: 'big', big: '1929', text: 'The stock market crashes. The Great Depression begins.' },
            { type: 'big', big: '27%', text: 'Unemployment in 1933.' },
            { type: 'text', text: 'Western farmers suffered most: low grain prices and terrible drought.', tone: 'red' },
            { type: 'big', big: '1934', text: 'The Bank of Canada is created to manage money and steady the financial system.' },
            { type: 'text', text: 'Many refugees were turned away, including Jews fleeing Nazi Germany in 1939.', tone: 'navy' },
            { type: 'remember', items: [
              'The Great Depression followed the 1929 crash. Unemployment reached 27% in 1933.',
              'The Bank of Canada was created in 1934.',
              'Canada remains a leading member of the Commonwealth.'
            ] },
            { type: 'quiz', q: 'between-wars-1' }
          ]
        },
        {
          id: 'wwii',
          title: 'One million in uniform',
          short: 'Second World War',
          cover: 'wwii',
          slides: [
            { type: 'cover', kicker: 'The Second World War', title: 'One million in uniform', img: 'wwii' },
            { type: 'big', big: '1939', text: 'Hitler invades Poland. The Second World War begins.' },
            { type: 'big', big: '1M+', text: 'Canadians and Newfoundlanders served, out of 11.5 million people.' },
            { type: 'text', text: '44,000 were killed.', tone: 'red' },
            { type: 'text', text: 'Canadians fought bravely in the failed defence of Hong Kong (1941) and the failed raid on Dieppe (1942).' },
            { type: 'text', text: 'In the air, the RCAF fought in the Battle of Britain. Over 130,000 Allied aircrew trained in Canada.', tone: 'navy' },
            { type: 'text', text: 'At sea, the navy\'s finest hour was the Battle of the Atlantic, guarding convoys from German submarines.' },
            { type: 'big', big: '3rd', text: 'By war\'s end, Canada had the third-largest navy in the world.' },
            { type: 'remember', items: [
              'More than one million Canadians served. 44,000 were killed.',
              'Hong Kong (1941) and Dieppe (1942) were defeats.',
              'The navy\'s finest hour: the Battle of the Atlantic. Canada ended the war with the third-largest navy.'
            ] },
            { type: 'quiz', q: 'wwii-1' }
          ]
        },
        {
          id: 'd-day',
          title: 'Juno Beach',
          short: 'D-Day',
          cover: 'd-day',
          slides: [
            { type: 'cover', kicker: 'The Second World War', title: 'Juno Beach', img: 'd-day' },
            { type: 'big', big: 'June 6, 1944', text: 'D-Day. The Allies invade Normandy, France.' },
            { type: 'text', text: '15,000 Canadian troops storm and capture Juno Beach.', tone: 'navy' },
            { type: 'big', big: '1 in 10', text: 'Allied soldiers that day was Canadian.' },
            { type: 'text', text: 'Canadians had already helped free Italy in 1943 and 1944.' },
            { type: 'text', text: 'Then they liberated the Netherlands in 1944 and 1945.', tone: 'navy' },
            { type: 'list', title: 'The end of the war', items: [
              { k: 'May 8, 1945', t: 'Germany surrenders' },
              { k: 'Aug 14, 1945', t: 'Japan surrenders' }
            ] },
            { type: 'remember', items: [
              'D-Day: June 6, 1944. Canadians captured Juno Beach.',
              'Canadians liberated the Netherlands.',
              'Germany surrendered on May 8, 1945.'
            ] },
            { type: 'quiz', q: 'd-day-1' },
            { type: 'quiz', q: 'd-day-2' }
          ]
        },
        {
          id: 'japanese-canadians',
          title: 'A wrong, and an apology',
          short: 'Japanese Canadians',
          cover: 'japanese-canadians',
          slides: [
            { type: 'cover', kicker: 'The Second World War', title: 'A wrong, and an apology', img: 'japanese-canadians' },
            { type: 'text', text: 'During the war, public opinion in British Columbia turned against Canadians of Japanese origin.' },
            { type: 'text', text: 'The government forced them to move, and sold their property without compensation.', tone: 'red' },
            { type: 'text', text: 'The military and RCMP had said they posed little danger.' },
            { type: 'big', big: '1988', text: 'The Government of Canada apologizes and compensates the victims.' },
            { type: 'remember', items: [
              'Japanese Canadians were forcibly relocated during the Second World War.',
              'The government apologized and compensated victims in 1988.'
            ] },
            { type: 'quiz', q: 'japanese-canadians-1' },
            { type: 'audio', file: '07-canada-history.mp3', text: 'Book complete! Listen to the official audio for Canada\'s history.' }
          ]
        }
      ]
    }
  ]
}
