// Questions for Book 4. [id, topicId, question, options, correctIndex, explanation]
// Every answer comes from Discover Canada.
const raw = [
  ["fathers-1", "fathers", "When did Canada become a country (Confederation)?", ["July 1, 1867", "November 7, 1885", "April 17, 1982", "January 1, 1900"], 0, "The Dominion of Canada was born on July 1, 1867."],
  ["fathers-2", "fathers", "Which four provinces formed Canada in 1867?", ["Ontario, Quebec, Nova Scotia, New Brunswick", "Ontario, Quebec, Manitoba, B.C.", "Nova Scotia, New Brunswick, P.E.I., Newfoundland", "Quebec, Ontario, Alberta, Saskatchewan"], 0, "The first four provinces."],
  ["fathers-3", "fathers", "What does Confederation mean?", ["The joining of provinces to make a new country", "A war between provinces", "An agreement with the U.S.", "Independence from Britain in 1982"], 0, "In 1867 provinces joined to form the Dominion of Canada."],
  ["fathers-4", "fathers", "What was Canada Day called before 1982?", ["Dominion Day", "Confederation Day", "Empire Day", "Victoria Day"], 0, "July 1 was Dominion Day until 1982."],
  ["dominion-1", "dominion", "Who suggested the name \"Dominion of Canada\"?", ["Sir Leonard Tilley", "Sir John A. Macdonald", "George-Étienne Cartier", "Queen Victoria"], 0, "Tilley was inspired by Psalm 72."],
  ["expansion-1", "expansion", "Which was the last province to join Canada, in 1949?", ["Newfoundland and Labrador", "Prince Edward Island", "Alberta", "British Columbia"], 0, "Newfoundland and Labrador joined in 1949."],
  ["expansion-2", "expansion", "Which territory was created in 1999?", ["Nunavut", "Yukon", "Northwest Territories", "Labrador"], 0, "Nunavut was created from the eastern N.W.T."],
  ["expansion-3", "expansion", "Which provinces joined Canada in 1905?", ["Alberta and Saskatchewan", "Manitoba and B.C.", "P.E.I. and Newfoundland", "Yukon and Nunavut"], 0, "Both joined in 1905."],
  ["expansion-4", "expansion", "Why did British Columbia join Canada in 1871?", ["Ottawa promised to build a railway to the West Coast", "To escape American invasion", "To gain gold mines", "For free trade"], 0, "The CPR fulfilled the promise."],
  ["macdonald-1", "macdonald", "Who was Canada's first Prime Minister?", ["Sir John A. Macdonald", "Sir Wilfrid Laurier", "Sir George-Étienne Cartier", "Sir Robert Borden"], 0, "Macdonald became Prime Minister in 1867."],
  ["macdonald-2", "macdonald", "When is Sir John A. Macdonald Day?", ["January 11", "July 1", "November 20", "April 9"], 0, "His birthday, January 11."],
  ["riel-1", "riel", "Who led the Métis uprising at Red River?", ["Louis Riel", "Gabriel Dumont", "Sam Steele", "Joseph Brant"], 0, "Riel seized Fort Garry in 1869."],
  ["riel-2", "riel", "Which province was created after the Red River uprising?", ["Manitoba", "Saskatchewan", "Alberta", "Ontario"], 0, "Manitoba, in 1870."],
  ["mounties-1", "mounties", "Why was the North West Mounted Police created in 1873?", ["To pacify the West and assist in negotiations with First Nations", "To fight in the War of 1812", "To build the railway", "To guard the U.S. border only"], 0, "They became today's RCMP."],
  ["last-spike-1", "last-spike", "What did the Canadian Pacific Railway symbolize?", ["Unity: a railway from sea to sea", "The end of the fur trade", "Independence from Britain", "The War of 1812"], 0, "The last spike was driven on November 7, 1885."],
  ["last-spike-2", "last-spike", "What was the Head Tax?", ["A race-based entry fee charged to Chinese immigrants", "A tax on beaver hats", "A tax on railway tickets", "An income tax"], 0, "The government apologized in 2006."],
  ["laurier-west-1", "laurier-west", "Who was the first French-Canadian Prime Minister since Confederation?", ["Sir Wilfrid Laurier", "Sir George-Étienne Cartier", "Louis-Hippolyte La Fontaine", "Pierre Trudeau"], 0, "Laurier encouraged immigration to the West. He is on the $5 bill."],
  ["vimy-1", "vimy", "In which First World War battle did Canadians win fame in April 1917?", ["Vimy Ridge", "Paardeberg", "Juno Beach", "Dieppe"], 0, "April 9 is Vimy Day."],
  ["vimy-2", "vimy", "About how many Canadians served in the First World War?", ["More than 600,000", "About 60,000", "About 7,000", "Over 3 million"], 0, "Out of a population of 8 million."],
  ["currie-armistice-1", "currie-armistice", "Who is called Canada's greatest soldier?", ["Sir Arthur Currie", "Sir Isaac Brock", "Billy Bishop", "Sir Sam Steele"], 0, "He commanded the Canadian Corps in 1918."],
  ["currie-armistice-2", "currie-armistice", "When did the First World War end?", ["November 11, 1918", "June 6, 1944", "April 9, 1917", "May 8, 1945"], 0, "The Armistice: November 11, 1918."],
  ["poppy-1", "poppy", "What is the meaning of the Remembrance Day poppy?", ["To remember the sacrifice of Canadians who served or died in wars up to the present day", "To celebrate Confederation", "To honour prime ministers who have died", "To remember the Sovereign"], 0, "A real sample question from the study guide."],
  ["poppy-2", "poppy", "Who wrote \"In Flanders Fields\"?", ["Lieutenant-Colonel John McCrae", "Robert W. Service", "Stephen Leacock", "Pauline Johnson"], 0, "A Canadian medical officer, in 1915."],
  ["suffrage-1", "suffrage", "Who founded the women's suffrage movement in Canada?", ["Dr. Emily Stowe", "Agnes Macphail", "Thérèse Casgrain", "Laura Secord"], 0, "The first Canadian woman to practise medicine in Canada."],
  ["suffrage-2", "suffrage", "Which province first gave women the right to vote, in 1916?", ["Manitoba", "Ontario", "Quebec", "Alberta"], 0, "Quebec was the last, in 1940."],
  ["suffrage-3", "suffrage", "Who was the first woman MP, elected in 1921?", ["Agnes Macphail", "Emily Stowe", "Thérèse Casgrain", "Nellie McClung"], 0, "A farmer and teacher."],
  ["between-wars-1", "between-wars", "When was the Bank of Canada created?", ["1934", "1867", "1929", "1945"], 0, "To manage the money supply during the Depression era."],
  ["wwii-1", "wwii", "In the Second World War, the Royal Canadian Navy's finest hour was...", ["The Battle of the Atlantic", "The Battle of Hong Kong", "The Dieppe Raid", "The Battle of Britain"], 0, "Canada ended the war with the third-largest navy in the world."],
  ["d-day-1", "d-day", "Which beach did Canadians capture on D-Day, June 6, 1944?", ["Juno Beach", "Omaha Beach", "Gold Beach", "Sword Beach"], 0, "15,000 Canadian troops stormed Juno Beach."],
  ["d-day-2", "d-day", "Which country did the Canadian Army liberate in 1944 to 1945?", ["The Netherlands", "Belgium", "Denmark", "Norway"], 0, "The Netherlands."],
  ["japanese-canadians-1", "japanese-canadians", "When did the Government of Canada apologize for wartime wrongs against Japanese Canadians?", ["1988", "1945", "2006", "2008"], 0, "It also compensated the victims."],
  ["boer-war-1", "boer-war", "In which war did over 7,000 Canadians volunteer between 1899 and 1902?", ["The South African (Boer) War", "The Korean War", "The War of 1812", "The Crimean War"], 0, "Victories at Paardeberg and Lillefontein boosted pride."]
]

export const questions = raw.map(([id, topic, q, options, answer, explain]) => ({ id, book: 'building-a-nation', topic, q, options, answer: options[answer], explain }))
