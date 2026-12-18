// Timeline: key years in Canada's story, from Discover Canada.
// Each entry is a year with one or more events. `people` are the names to remember.
// `topic` links an event to its story. `label` replaces the year when it is not exact.

export default [
  { year: 1000, label: 'About 1000', events: [
    { people: ['Vikings'], text: 'Vikings from Iceland and Greenland reach Labrador and Newfoundland. Their settlement, L\'Anse aux Meadows, is now a World Heritage Site.', topic: 'vikings-cabot' }
  ] },
  { year: 1215, events: [
    { people: ['King John'], text: 'Magna Carta, the Great Charter of Freedoms, is signed in England. Canada\'s freedoms grow from it.', topic: 'magna-carta' }
  ] },
  { year: 1497, events: [
    { people: ['John Cabot'], text: 'Reaches Newfoundland or Cape Breton Island. First to map Canada\'s Atlantic shore, claiming the "New Founde Land" for England.', topic: 'vikings-cabot' }
  ] },
  { year: 1534, events: [
    { people: ['Jacques Cartier'], text: 'First of three voyages (1534 to 1542) for King Francis I of France. First European to explore the St. Lawrence River. "Canada" comes from kanata, "village".', topic: 'kanata' }
  ] },
  { year: 1604, events: [
    { people: ['Pierre de Monts', 'Samuel de Champlain'], text: 'First European settlement north of Florida: St. Croix Island, then Port-Royal in Acadia.', topic: 'champlain' },
    { text: 'French colonists begin settling the Maritimes. Their descendants are the Acadians.', topic: 'acadians' }
  ] },
  { year: 1608, events: [
    { people: ['Samuel de Champlain'], text: 'Builds a fortress at what is now Québec City.', topic: 'champlain' }
  ] },
  { year: 1610, events: [
    { text: 'English settlement begins in Newfoundland.', topic: 'vikings-cabot' }
  ] },
  { year: 1670, events: [
    { people: ['King Charles II'], text: 'Grants the Hudson\'s Bay Company trading rights over the lands draining into Hudson Bay.', topic: 'fur-trade' }
  ] },
  { year: 1690, events: [
    { people: ['Count Frontenac'], text: 'Refuses to surrender Quebec to the English: "My only reply will be from the mouths of my cannons!"', topic: 'fur-trade' }
  ] },
  { year: 1701, events: [
    { text: 'The French and the Iroquois make peace after a century of conflict.', topic: 'champlain' }
  ] },
  { year: 1755, events: [
    { text: 'The Great Upheaval: more than two-thirds of the Acadians are deported (1755 to 1763).', topic: 'acadians' }
  ] },
  { year: 1758, events: [
    { text: 'First elected assembly meets in Halifax, Nova Scotia.', topic: 'democracy-begins' }
  ] },
  { year: 1759, events: [
    { people: ['James Wolfe', 'Marquis de Montcalm'], text: 'Battle of the Plains of Abraham at Québec City. Both commanders are killed. The British win, ending France\'s empire in America.', topic: 'plains-of-abraham' }
  ] },
  { year: 1763, events: [
    { people: ['King George III'], text: 'The Royal Proclamation first guarantees Aboriginal territorial rights.', topic: 'first-here' }
  ] },
  { year: 1773, events: [
    { text: 'Prince Edward Island gets an elected assembly.', topic: 'democracy-begins' }
  ] },
  { year: 1774, events: [
    { text: 'The Quebec Act: religious freedom for Catholics, the right to hold public office, French civil law and British criminal law.', topic: 'quebec-act' }
  ] },
  { year: 1776, events: [
    { people: ['Joseph Brant'], text: 'The United States declares independence. More than 40,000 Loyalists flee north, including Loyalist Mohawks led by Joseph Brant and about 3,000 Black Loyalists.', topic: 'loyalists' }
  ] },
  { year: 1785, events: [
    { text: 'New Brunswick gets an elected assembly.', topic: 'democracy-begins' }
  ] },
  { year: 1791, events: [
    { text: 'The Constitutional Act creates Upper Canada (later Ontario) and Lower Canada (later Quebec). The name Canada becomes official.', topic: 'democracy-begins' }
  ] },
  { year: 1792, events: [
    { text: 'Some Black Nova Scotians leave to found Freetown, Sierra Leone.', topic: 'loyalists' }
  ] },
  { year: 1793, events: [
    { people: ['John Graves Simcoe'], text: 'Upper Canada becomes the first province in the British Empire to move toward abolishing slavery.', topic: 'abolition' }
  ] },
  { year: 1807, events: [
    { text: 'Britain bans the buying and selling of slaves.', topic: 'abolition' }
  ] },
  { year: 1812, events: [
    { people: ['Sir Isaac Brock', 'Chief Tecumseh'], text: 'The United States invades Canada. Brock captures Detroit, then dies defending Queenston Heights. Tecumseh leads the Shawnee.', topic: 'war-1812-invasion' }
  ] },
  { year: 1813, events: [
    { people: ['Laura Secord'], text: 'Walks 30 km to warn of an American attack, helping win the Battle of Beaver Dams.', topic: 'laura-secord' },
    { people: ['Charles de Salaberry'], text: 'With 460 soldiers, mostly French Canadiens, turns back 4,000 Americans at Châteauguay.', topic: 'war-1812-invasion' },
    { text: 'Americans burn the Parliament Buildings in York (Toronto).', topic: 'white-house-burns' }
  ] },
  { year: 1814, events: [
    { people: ['Robert Ross'], text: 'British forces burn the White House in Washington. The American invasion has failed.', topic: 'white-house-burns' }
  ] },
  { year: 1832, events: [
    { text: 'The Montreal Stock Exchange opens.', topic: 'early-economy' }
  ] },
  { year: 1833, events: [
    { text: 'Slavery is abolished throughout the British Empire.', topic: 'abolition' }
  ] },
  { year: 1837, events: [
    { text: 'Armed rebellions near Montreal and in Toronto (1837 and 1838). They fail.', topic: 'rebellions' }
  ] },
  { year: 1838, events: [
    { people: ['Lord Durham'], text: 'Recommends uniting Upper and Lower Canada and giving them responsible government.', topic: 'rebellions' }
  ] },
  { year: 1840, events: [
    { text: 'Upper and Lower Canada are united as the Province of Canada.', topic: 'responsible-gov' }
  ] },
  { year: 1847, events: [
    { people: ['Joseph Howe'], text: 'Nova Scotia becomes the first colony to have responsible government (1847 to 1848).', topic: 'responsible-gov' }
  ] },
  { year: 1849, events: [
    { people: ['Louis-Hippolyte La Fontaine', 'Robert Baldwin', 'Lord Elgin'], text: 'Responsible government comes to the Province of Canada. La Fontaine is its first leader.', topic: 'responsible-gov' }
  ] },
  { year: 1853, events: [
    { people: ['Mary Ann Shadd Cary'], text: 'Becomes Canada\'s first woman publisher, with The Provincial Freeman.', topic: 'abolition' }
  ] },
  { year: 1854, events: [
    { people: ['Alexander Roberts Dunn'], text: 'First Canadian to win the Victoria Cross, in the Charge of the Light Brigade.', topic: 'victoria-cross' }
  ] },
  { year: 1857, events: [
    { people: ['Queen Victoria'], text: 'Chooses Ottawa as the capital.', topic: 'ottawa' },
    { people: ['William Hall'], text: 'First Black recipient of the Victoria Cross, at Lucknow.', topic: 'victoria-cross' }
  ] },
  { year: 1863, events: [
    { text: 'Slavery ends in the United States. Black Loyalists and escaped slaves had found freedom in Canada.', topic: 'black-loyalists' }
  ] },
  { year: 1864, events: [
    { people: ['Sir Leonard Tilley'], text: 'Suggests the name "Dominion of Canada", from Psalm 72.', topic: 'dominion' },
    { text: 'The first Confederation meeting is held in Charlottetown.', topic: 'pei' }
  ] },
  { year: 1867, events: [
    { people: ['Sir John A. Macdonald', 'Sir George-Étienne Cartier'], text: 'Confederation on July 1: Ontario, Quebec, Nova Scotia and New Brunswick form the Dominion of Canada. Macdonald becomes the first Prime Minister.', topic: 'fathers' }
  ] },
  { year: 1869, events: [
    { people: ['Louis Riel'], text: 'Leads the Métis uprising at Red River and seizes Fort Garry.', topic: 'riel' }
  ] },
  { year: 1870, events: [
    { text: 'Manitoba and the Northwest Territories join Canada.', topic: 'expansion' }
  ] },
  { year: 1871, events: [
    { text: 'British Columbia joins Canada, promised a railway to the West Coast.', topic: 'expansion' }
  ] },
  { year: 1873, events: [
    { text: 'Prince Edward Island joins Canada.', topic: 'expansion' },
    { people: ['Sir John A. Macdonald'], text: 'Creates the North West Mounted Police, today\'s RCMP.', topic: 'mounties' }
  ] },
  { year: 1880, events: [
    { text: 'O Canada is first sung, in Québec City. The Arctic Islands are added to the Northwest Territories.', topic: 'o-canada' }
  ] },
  { year: 1885, events: [
    { people: ['Donald Smith'], text: 'Drives the last spike of the Canadian Pacific Railway at Craigellachie, B.C., on November 7.', topic: 'last-spike' },
    { people: ['Louis Riel', 'Gabriel Dumont'], text: 'Second rebellion in Saskatchewan. Riel is executed for high treason.', topic: 'riel' },
    { text: 'Banff becomes Canada\'s first national park.', topic: 'alberta' }
  ] },
  { year: 1891, events: [
    { people: ['James Naismith'], text: 'Invents basketball.', topic: 'champions' }
  ] },
  { year: 1892, events: [
    { people: ['Lord Stanley'], text: 'Donates the Stanley Cup.', topic: 'hockey' }
  ] },
  { year: 1898, events: [
    { people: ['Robert W. Service'], text: 'Yukon becomes a territory during the Klondike Gold Rush, celebrated in Service\'s poems.', topic: 'yukon' }
  ] },
  { year: 1899, events: [
    { text: 'More than 7,000 Canadians volunteer for the South African (Boer) War, 1899 to 1902.', topic: 'boer-war' }
  ] },
  { year: 1905, events: [
    { people: ['Sir Wilfrid Laurier'], text: 'Alberta and Saskatchewan join Canada as Laurier fills the West with settlers.', topic: 'laurier-west' }
  ] },
  { year: 1909, events: [
    { people: ['Lord Grey'], text: 'Donates the Grey Cup, the Canadian Football League trophy.', topic: 'champions' }
  ] },
  { year: 1914, events: [
    { text: 'The First World War begins. More than 600,000 Canadians serve.', topic: 'vimy' }
  ] },
  { year: 1915, events: [
    { people: ['John McCrae'], text: 'Writes "In Flanders Fields".', topic: 'poppy' }
  ] },
  { year: 1916, events: [
    { people: ['Dr. Emily Stowe'], text: 'Manitoba becomes the first province to give women the vote, after the movement Stowe founded.', topic: 'suffrage' },
    { text: 'Fire destroys the Centre Block of Parliament. Only the Library survives.', topic: 'parliament-buildings' }
  ] },
  { year: 1917, events: [
    { text: 'The Canadian Corps captures Vimy Ridge in April.', topic: 'vimy' },
    { people: ['Sir Robert Borden'], text: 'Gives military nurses, then soldiers\' female relatives, the federal vote.', topic: 'suffrage' }
  ] },
  { year: 1918, events: [
    { people: ['Sir Arthur Currie'], text: 'Battle of Amiens on August 8. The Armistice ends the war on November 11.', topic: 'currie-armistice' },
    { text: 'Most women citizens 21 and over can vote federally.', topic: 'suffrage' }
  ] },
  { year: 1920, events: [
    { people: ['Group of Seven', 'Tom Thomson'], text: 'The Group of Seven begins painting Canada\'s wilderness.', topic: 'group-of-seven' }
  ] },
  { year: 1921, events: [
    { people: ['Agnes Macphail'], text: 'Becomes the first woman elected to Parliament.', topic: 'suffrage' },
    { people: ['King George V'], text: 'Makes red and white Canada\'s national colours.', topic: 'flag' }
  ] },
  { year: 1927, events: [
    { text: 'The Peace Tower is completed, in memory of the First World War.', topic: 'parliament-buildings' }
  ] },
  { year: 1929, events: [
    { text: 'The stock market crashes. The Great Depression begins.', topic: 'between-wars' }
  ] },
  { year: 1934, events: [
    { text: 'The Bank of Canada is created.', topic: 'between-wars' }
  ] },
  { year: 1937, events: [
    { people: ['John Buchan, Lord Tweedsmuir'], text: 'The Governor General urges newcomers to keep their traditions and share a new loyalty.', topic: 'unity-diversity' }
  ] },
  { year: 1939, events: [
    { text: 'The Second World War begins. More than one million Canadians and Newfoundlanders serve.', topic: 'wwii' }
  ] },
  { year: 1940, events: [
    { people: ['Thérèse Casgrain'], text: 'Quebec gives women the vote.', topic: 'suffrage' },
    { text: 'Unemployment insurance is introduced (now employment insurance).', topic: 'prosperity' }
  ] },
  { year: 1941, events: [
    { text: 'Canadians fight in the failed defence of Hong Kong.', topic: 'wwii' }
  ] },
  { year: 1942, events: [
    { text: 'The failed raid on Dieppe.', topic: 'wwii' }
  ] },
  { year: 1944, events: [
    { text: 'D-Day, June 6: 15,000 Canadians capture Juno Beach.', topic: 'd-day' }
  ] },
  { year: 1945, events: [
    { text: 'Germany surrenders on May 8. Japan surrenders on August 14.', topic: 'd-day' },
    { people: ['Robert Hampton Gray'], text: 'Navy pilot, the last Canadian to receive the Victoria Cross.', topic: 'victoria-cross' }
  ] },
  { year: 1947, events: [
    { text: 'Oil is discovered at Leduc, Alberta.', topic: 'prosperity' }
  ] },
  { year: 1948, events: [
    { text: 'Japanese Canadians gain the vote. Quebec adopts its flag.', topic: 'vote-for-all' }
  ] },
  { year: 1949, events: [
    { text: 'Newfoundland and Labrador joins Canada, the last province.', topic: 'nl' }
  ] },
  { year: 1950, events: [
    { text: 'The Korean War (1950 to 1953). 500 Canadians die.', topic: 'world-stage' }
  ] },
  { year: 1956, events: [
    { text: 'About 37,000 Hungarians escape Soviet tyranny and find refuge in Canada.', topic: 'refugees' }
  ] },
  { year: 1960, events: [
    { text: 'Aboriginal people gain the vote. The Quiet Revolution begins in Quebec.', topic: 'vote-for-all' }
  ] },
  { year: 1965, events: [
    { text: 'The new Canadian flag is raised for the first time. The Canada and Quebec Pension Plans begin.', topic: 'flag' }
  ] },
  { year: 1967, events: [
    { text: 'Canada turns 100 and creates the Order of Canada.', topic: 'order-of-canada' }
  ] },
  { year: 1969, events: [
    { text: 'The Official Languages Act makes English and French equal in the federal government.', topic: 'official-languages' }
  ] },
  { year: 1970, events: [
    { text: 'Canada helps found La Francophonie.', topic: 'quiet-revolution' }
  ] },
  { year: 1972, events: [
    { people: ['Paul Henderson'], text: 'Scores "the goal heard around the world" in the Canada-Soviet Summit Series.', topic: 'champions' }
  ] },
  { year: 1975, events: [
    { text: 'After the Vietnam War, more than 50,000 Vietnamese come to Canada.', topic: 'refugees' }
  ] },
  { year: 1980, events: [
    { people: ['Terry Fox'], text: 'Runs the Marathon of Hope for cancer research.', topic: 'terry-fox' },
    { text: 'O Canada becomes the national anthem. Quebecers vote against sovereignty.', topic: 'o-canada' }
  ] },
  { year: 1982, events: [
    { text: 'The Charter of Rights and Freedoms is entrenched in the Constitution. Dominion Day becomes Canada Day.', topic: 'charter-1982' }
  ] },
  { year: 1985, events: [
    { people: ['Rick Hansen'], text: 'Wheels around the world for spinal cord research.', topic: 'terry-fox' }
  ] },
  { year: 1988, events: [
    { text: 'Free trade with the United States. The government apologizes to Japanese Canadians.', topic: 'trade' }
  ] },
  { year: 1989, events: [
    { text: 'The Canadian Space Agency is created.', topic: 'insulin' }
  ] },
  { year: 1994, events: [
    { text: 'Mexico joins: the North American Free Trade Agreement (NAFTA).', topic: 'trade' }
  ] },
  { year: 1995, events: [
    { text: 'Quebecers vote against sovereignty a second time.', topic: 'quiet-revolution' }
  ] },
  { year: 1996, events: [
    { people: ['Donovan Bailey'], text: 'Sets a world record and wins two Olympic gold medals.', topic: 'champions' }
  ] },
  { year: 1999, events: [
    { text: 'Nunavut, "our land", becomes Canada\'s newest territory.', topic: 'nunavut' }
  ] },
  { year: 2005, events: [
    { people: ['Adrienne Clarkson'], text: 'Creates the Clarkson Cup for women\'s hockey.', topic: 'hockey' }
  ] },
  { year: 2006, events: [
    { text: 'The House of Commons recognizes the Quebecois as a nation within a united Canada.', topic: 'quebecers' },
    { text: 'The government apologizes for the Chinese Head Tax.', topic: 'last-spike' }
  ] },
  { year: 2008, events: [
    { text: 'Ottawa formally apologizes to former students of residential schools.', topic: 'residential-schools' }
  ] }
]
