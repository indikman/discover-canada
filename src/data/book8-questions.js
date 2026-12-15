// Questions for Book 8. [id, topicId, question, options, correctIndex, explanation]
// Every answer comes from Discover Canada.
const raw = [
  ["trade-1", "trade", "In what year did Canada enact free trade with the United States?", ["1988", "1994", "1967", "2008"], 0, "Mexico joined in 1994 (NAFTA)."],
  ["three-industries-1", "three-industries", "What are the three main types of industries in Canada?", ["Service, manufacturing and natural resources", "Fishing, farming and mining", "Banking, oil and tourism", "Technology, retail and health"], 0, "More than 75% work in service industries."],
  ["us-partner-1", "us-partner", "Who is Canada's largest trading partner?", ["The United States", "China", "The United Kingdom", "Mexico"], 0, "Over three-quarters of exports go to the U.S."],
  ["size-1", "size", "Which three oceans border Canada?", ["Pacific, Atlantic and Arctic", "Pacific, Atlantic and Indian", "Atlantic, Arctic and Southern", "Pacific, Indian and Arctic"], 0, "West, east and north."],
  ["size-2", "size", "How many provinces and territories does Canada have?", ["10 provinces and 3 territories", "12 provinces and 1 territory", "9 provinces and 4 territories", "10 provinces and 2 territories"], 0, "Ten provinces and three territories."],
  ["size-3", "size", "What are the five regions of Canada?", ["Atlantic, Central, Prairie, West Coast, North", "East, West, North, South, Centre", "Maritimes, Quebec, Ontario, West, Arctic", "Coastal, Lakes, Plains, Mountains, Tundra"], 0, "The five regions."],
  ["ottawa-1", "ottawa", "Who chose Ottawa as the capital, and when?", ["Queen Victoria in 1857", "John A. Macdonald in 1867", "Champlain in 1608", "Lord Durham in 1840"], 0, "Ottawa is on the Ottawa River."],
  ["nl-1", "nl", "Which province is the most easterly point in North America?", ["Newfoundland and Labrador", "Nova Scotia", "Prince Edward Island", "New Brunswick"], 0, "It has its own time zone."],
  ["nl-2", "nl", "What is the capital of Newfoundland and Labrador?", ["St. John's", "Saint John", "Halifax", "Corner Brook"], 0, "Don't mix it up with Saint John, New Brunswick."],
  ["pei-1", "pei", "Which is the smallest province?", ["Prince Edward Island", "Nova Scotia", "New Brunswick", "Newfoundland and Labrador"], 0, "Known for potatoes and red soil."],
  ["pei-2", "pei", "Which provinces are the Atlantic Provinces?", ["Newfoundland and Labrador, P.E.I., Nova Scotia, New Brunswick", "Quebec, Nova Scotia, New Brunswick, P.E.I.", "Nova Scotia, New Brunswick, Quebec, Ontario", "Newfoundland, Nova Scotia, Nunavut, P.E.I."], 0, "Four Atlantic Provinces."],
  ["ns-1", "ns", "Where are the highest tides in the world?", ["The Bay of Fundy", "Hudson Bay", "The Gulf of St. Lawrence", "Georgian Bay"], 0, "Nova Scotia (and New Brunswick)."],
  ["ns-2", "ns", "Where is Canada's largest naval base?", ["Halifax", "Victoria", "Québec City", "St. John's"], 0, "Halifax is Canada's largest east coast port."],
  ["nb-1", "nb", "What is the capital of New Brunswick?", ["Fredericton", "Saint John", "Moncton", "Charlottetown"], 0, "Saint John is the largest city."],
  ["central-overview-1", "central-overview", "More than half of Canadians live in which region?", ["Central Canada (Ontario and Quebec)", "The Prairies", "The Atlantic Provinces", "The West Coast"], 0, "Near the Great Lakes and St. Lawrence."],
  ["quebec-prov-1", "quebec-prov", "Which province is Canada's largest producer of hydro-electricity?", ["Quebec", "Ontario", "British Columbia", "Manitoba"], 0, "Thanks to its huge supply of fresh water."],
  ["ontario-1", "ontario", "What is the largest city in Canada and its main financial centre?", ["Toronto", "Montreal", "Vancouver", "Ottawa"], 0, "Toronto is also the capital of Ontario."],
  ["ontario-2", "ontario", "Which Great Lake is entirely in the United States?", ["Lake Michigan", "Lake Superior", "Lake Huron", "Lake Erie"], 0, "Superior is the largest freshwater lake in the world."],
  ["manitoba-1", "manitoba", "Which are the Prairie Provinces?", ["Manitoba, Saskatchewan and Alberta", "Ontario, Manitoba and Saskatchewan", "Alberta, B.C. and Saskatchewan", "Manitoba, Alberta and Yukon"], 0, "Rich in energy and farmland."],
  ["manitoba-2", "manitoba", "What is the capital of Manitoba?", ["Winnipeg", "Regina", "Brandon", "Edmonton"], 0, "Home of Portage and Main."],
  ["saskatchewan-1", "saskatchewan", "Which province was known as the \"breadbasket of the world\"?", ["Saskatchewan", "Manitoba", "Alberta", "Ontario"], 0, "It has 40% of Canada's arable land."],
  ["saskatchewan-2", "saskatchewan", "Where is the RCMP training academy?", ["Regina", "Ottawa", "Winnipeg", "Calgary"], 0, "Regina, Saskatchewan."],
  ["alberta-1", "alberta", "Which province is the largest producer of oil and gas?", ["Alberta", "Saskatchewan", "Newfoundland and Labrador", "British Columbia"], 0, "Including the oil sands in the north."],
  ["alberta-2", "alberta", "What is the capital of Alberta?", ["Edmonton", "Calgary", "Banff", "Red Deer"], 0, "Edmonton."],
  ["bc-1", "bc", "What is Canada's largest and busiest port?", ["Port of Vancouver", "Port of Halifax", "Port of Montreal", "Port of Saint John"], 0, "Gateway to the Asia-Pacific."],
  ["bc-2", "bc", "What is the capital of British Columbia?", ["Victoria", "Vancouver", "Kelowna", "Surrey"], 0, "Home of the navy's Pacific fleet."],
  ["north-overview-1", "north-overview", "Why is the North called the \"Land of the Midnight Sun\"?", ["In summer, daylight can last up to 24 hours", "The sun never sets all year", "It has the most solar power", "Because of the northern lights"], 0, "In winter, darkness lasts three months."],
  ["yukon-1", "yukon", "What is the highest mountain in Canada?", ["Mount Logan", "Mount Robson", "Mount Assiniboine", "Mount Royal"], 0, "In Yukon, named after Sir William Logan."],
  ["yukon-2", "yukon", "What is the capital of Yukon?", ["Whitehorse", "Yellowknife", "Iqaluit", "Dawson City"], 0, "Whitehorse."],
  ["nwt-1", "nwt", "Which city is called the \"diamond capital of North America\"?", ["Yellowknife", "Whitehorse", "Iqaluit", "Sudbury"], 0, "Capital of the Northwest Territories."],
  ["nunavut-1", "nunavut", "What does \"Nunavut\" mean?", ["Our land", "The people", "Village", "Land of the midnight sun"], 0, "In Inuktitut."],
  ["nunavut-2", "nunavut", "What is the capital of Nunavut?", ["Iqaluit", "Yellowknife", "Whitehorse", "Rankin Inlet"], 0, "Formerly Frobisher Bay."]
]

export const questions = raw.map(([id, topic, q, options, answer, explain]) => ({ id, book: 'economy-regions', topic, q, options, answer: options[answer], explain }))
