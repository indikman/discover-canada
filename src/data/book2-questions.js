// Questions for Book 2. [id, topicId, question, options, correctIndex, explanation]
// Every answer comes from Discover Canada.
const raw = [
  ["peace-order-1", "peace-order", "Who are the three founding peoples of Canada?", ["Aboriginal, French and British", "French, British and American", "Inuit, Métis and First Nations", "Scottish, Irish and English"], 0, "Aboriginal, French and British."],
  ["peace-order-2", "peace-order", "The phrase \"Peace, Order, and Good Government\" comes from...", ["The British North America Act, 1867", "The Charter, 1982", "Magna Carta", "The Quebec Act"], 0, "It is a key phrase of Canada's original constitutional document."],
  ["three-groups-1", "three-groups", "What does the word \"Inuit\" mean?", ["The people", "Our land", "Village", "Northern home"], 0, "Inuit means \"the people\" in Inuktitut."],
  ["three-groups-2", "three-groups", "Who are the Métis?", ["A distinct people of mixed Aboriginal and European ancestry", "The first French settlers", "An Arctic people", "Loyalists from the United States"], 0, "Most Métis live in the Prairie provinces and speak Michif."],
  ["three-groups-3", "three-groups", "What are the three distinct groups of Aboriginal peoples?", ["First Nations, Inuit and Métis", "Cree, Dene and Sioux", "Huron, Iroquois and Algonquin", "Haida, Inuit and Mohawk"], 0, "Today the term Aboriginal peoples refers to First Nations, Inuit and Métis."],
  ["first-here-1", "first-here", "Which document first guaranteed Aboriginal territorial rights?", ["The Royal Proclamation of 1763", "The Quebec Act of 1774", "The Constitutional Act of 1791", "The BNA Act of 1867"], 0, "King George III issued the Royal Proclamation of 1763."],
  ["residential-schools-1", "residential-schools", "In what year did Ottawa formally apologize to former residential school students?", ["2008", "1988", "1982", "2006"], 0, "The formal apology came in 2008."],
  ["two-languages-1", "two-languages", "Which is the only officially bilingual province?", ["New Brunswick", "Quebec", "Ontario", "Manitoba"], 0, "New Brunswick is the only officially bilingual province."],
  ["acadians-1", "acadians", "What is the deportation of the Acadians (1755 to 1763) called?", ["The Great Upheaval", "The Quiet Revolution", "The Great Migration", "The Dirty Thirties"], 0, "More than two-thirds of Acadians were deported during the Great Upheaval."],
  ["acadians-2", "acadians", "The Acadians are descendants of...", ["French colonists who settled the Maritimes from 1604", "British Loyalists", "Irish settlers", "Scottish fur traders"], 0, "Acadians began settling the Maritime provinces in 1604."],
  ["quebecers-1", "quebecers", "In 2006, the House of Commons recognized that the Quebecois...", ["Form a nation within a united Canada", "Should become independent", "Must speak English", "Are a founding people of Ontario"], 0, "The Quebecois form a nation within a united Canada."],
  ["land-of-immigrants-1", "land-of-immigrants", "Since the 1970s, most immigrants to Canada have come from...", ["Asian countries", "European countries", "The United States", "African countries"], 0, "Since the 1970s most immigrants have come from Asia."],
  ["land-of-immigrants-2", "land-of-immigrants", "After English, what languages are most spoken at home in Vancouver and Toronto?", ["Chinese languages", "French", "Punjabi", "Italian"], 0, "Chinese languages are second in both cities."],
  ["faith-and-freedom-1", "faith-and-freedom", "What is the largest religious affiliation in Canada?", ["Catholic", "Protestant", "Muslim", "No religion"], 0, "Catholic, followed by various Protestant churches."],
  ["unity-diversity-1", "unity-diversity", "What are newcomers expected to embrace?", ["Democratic principles such as the rule of law", "A single religion", "Only English", "Military service"], 0, "Newcomers are expected to embrace democratic principles such as the rule of law."],
  ["black-loyalists-1", "black-loyalists", "In the 1780s, Black Loyalists and freed slaves fled to Canada from...", ["America, where slavery stayed legal until 1863", "Britain", "France", "The Caribbean"], 0, "Olympian Marjorie Turner-Bailey descends from them."]
]

export const questions = raw.map(([id, topic, q, options, answer, explain]) => ({ id, book: 'who-we-are', topic, q, options, answer: options[answer], explain }))
