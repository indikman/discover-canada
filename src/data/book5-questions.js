// Questions for Book 5. [id, topicId, question, options, correctIndex, explanation]
// Every answer comes from Discover Canada.
const raw = [
  ["prosperity-1", "prosperity", "In what year was oil discovered in Alberta, starting the modern energy industry?", ["1947", "1905", "1967", "1929"], 0, "Oil at Leduc in 1947."],
  ["world-stage-1", "world-stage", "What is NATO?", ["A military alliance of Western democracies", "A trade agreement", "A peacekeeping force of the UN", "An association of French-speaking countries"], 0, "The North Atlantic Treaty Organization."],
  ["world-stage-2", "world-stage", "What is NORAD?", ["The North American Aerospace Defence Command, with the U.S.", "A Canadian airline", "A trade agreement with Mexico", "A space agency"], 0, "Canada and the United States share NORAD."],
  ["quiet-revolution-1", "quiet-revolution", "What was the Quiet Revolution?", ["A period of rapid change in Quebec in the 1960s", "The Rebellions of 1837", "Canada's path to Confederation", "A protest movement in the Prairies"], 0, "Quebec in the 1960s."],
  ["quiet-revolution-2", "quiet-revolution", "When was the Official Languages Act passed?", ["1969", "1867", "1982", "1995"], 0, "It guarantees French and English services in the federal government."],
  ["quiet-revolution-3", "quiet-revolution", "In which years did Quebec hold referendums on sovereignty?", ["1980 and 1995", "1970 and 1982", "1960 and 1980", "1995 and 2006"], 0, "Sovereignty was defeated both times."],
  ["vote-for-all-1", "vote-for-all", "When did Aboriginal people gain the right to vote?", ["1960", "1918", "1948", "1982"], 0, "Aboriginal people were granted the vote in 1960."],
  ["refugees-1", "refugees", "About how many Vietnamese refugees found safety in Canada after 1975?", ["Over 50,000", "About 5,000", "About 37,000", "Over 1 million"], 0, "37,000 was the number of Hungarians in 1956."],
  ["group-of-seven-1", "group-of-seven", "The Group of Seven were...", ["Painters of Canada's rugged wilderness", "Fathers of Confederation", "Hockey players", "Nobel Prize scientists"], 0, "Founded in 1920."],
  ["group-of-seven-2", "group-of-seven", "Who pioneered modern Inuit art?", ["Kenojuak Ashevak", "Emily Carr", "Jean-Paul Riopelle", "Tom Thomson"], 0, "Etchings, prints and soapstone sculptures."],
  ["terry-fox-1", "terry-fox", "Terry Fox's \"Marathon of Hope\" raised money for...", ["Cancer research", "Spinal cord research", "Diabetes research", "Refugees"], 0, "He began in 1980."],
  ["terry-fox-2", "terry-fox", "Who wheeled around the world in 1985 for spinal cord research?", ["Rick Hansen", "Terry Fox", "Chantal Petitclerc", "Donovan Bailey"], 0, "A fellow British Columbian."],
  ["champions-1", "champions", "Who invented basketball in 1891?", ["James Naismith", "Wayne Gretzky", "Lord Stanley", "Alexander Graham Bell"], 0, "Canadian James Naismith."],
  ["champions-2", "champions", "Who scored the winning goal in the 1972 Summit Series?", ["Paul Henderson", "Wayne Gretzky", "Mario Lemieux", "Bobby Orr"], 0, "\"The goal heard around the world.\""],
  ["insulin-1", "insulin", "Who discovered insulin?", ["Sir Frederick Banting and Charles Best", "Alexander Graham Bell", "Dr. Wilder Penfield", "Dr. John A. Hopps"], 0, "Insulin treats diabetes and has saved millions of lives."],
  ["inventors-1", "inventors", "Who invented the snowmobile?", ["Joseph-Armand Bombardier", "Reginald Fessenden", "Sandford Fleming", "Mike Lazaridis"], 0, "A lightweight winter vehicle."],
  ["inventors-2", "inventors", "Who invented standard time zones?", ["Sir Sandford Fleming", "Alexander Graham Bell", "Reginald Fessenden", "Wilder Penfield"], 0, "Sir Sandford Fleming."],
  ["inventors-3", "inventors", "Who invented the first cardiac pacemaker?", ["Dr. John A. Hopps", "Dr. Wilder Penfield", "Frederick Banting", "Charles Best"], 0, "Used to treat heart disorders."],
  ["inventors-4", "inventors", "Who sent the first wireless voice message in the world?", ["Reginald Fessenden", "Alexander Graham Bell", "Marshall McLuhan", "Henry Woodward"], 0, "Fessenden contributed to the invention of radio."],
  ["inventors-5", "inventors", "The Canadarm was developed by...", ["SPAR Aerospace and the National Research Council", "Research in Motion", "Bombardier", "The Canadian Forces"], 0, "A robotic arm used in space."],
  ["writers-1", "writers", "Which of these is a famous Canadian writer named in the study guide?", ["Margaret Laurence", "Charles Dickens", "Mark Twain", "Victor Hugo"], 0, "Also Leacock, Pauline Johnson, Nelligan, Davies, Richler and others."]
]

export const questions = raw.map(([id, topic, q, options, answer, explain]) => ({ id, book: 'modern-canada', topic, q, options, answer: options[answer], explain }))
