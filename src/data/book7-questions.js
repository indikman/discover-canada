// Questions for Book 7. [id, topicId, question, options, correctIndex, explanation]
// Every answer comes from Discover Canada.
const raw = [
  ["flag-1", "flag", "When was the current Canadian flag first raised?", ["1965", "1867", "1921", "1982"], 0, "The red-white-red pattern comes from the Royal Military College flag."],
  ["flag-2", "flag", "What is Canada's official Royal Flag?", ["The Union Jack", "The Red Ensign", "The Maple Leaf flag", "The fleur-de-lys flag"], 0, "The Union Jack."],
  ["flag-3", "flag", "Since when have red and white been Canada's national colours?", ["1921", "1867", "1965", "1608"], 0, "Assigned by King George V in 1921."],
  ["maple-fleur-1", "maple-fleur", "Which symbol is carved on the headstones of Canadian soldiers?", ["The maple leaf", "The beaver", "The fleur-de-lys", "The crown"], 0, "Canada's best-known symbol."],
  ["maple-fleur-2", "maple-fleur", "In what year did Quebec adopt its flag with the fleur-de-lys?", ["1948", "1867", "1965", "1980"], 0, "Based on the cross and the fleur-de-lys."],
  ["coat-of-arms-1", "coat-of-arms", "What is Canada's motto?", ["A Mari Usque Ad Mare (from sea to sea)", "Je me souviens", "Peace, Order and Good Government", "True North Strong and Free"], 0, "Latin for \"from sea to sea.\""],
  ["beaver-1", "beaver", "Which animal appears on the five-cent coin?", ["The beaver", "The caribou", "The loon", "The polar bear"], 0, "The industrious beaver."],
  ["parliament-buildings-1", "parliament-buildings", "Which part of the original Parliament Buildings survived the 1916 fire?", ["The Library", "The Peace Tower", "The Senate chamber", "The East Block"], 0, "The Centre Block was rebuilt by 1922."],
  ["parliament-buildings-2", "parliament-buildings", "The Peace Tower was built in memory of...", ["The First World War", "Confederation", "The War of 1812", "Queen Victoria"], 0, "Completed in 1927."],
  ["hockey-1", "hockey", "What is Canada's official summer sport?", ["Lacrosse", "Hockey", "Soccer", "Canadian football"], 0, "An ancient sport first played by Aboriginals."],
  ["hockey-2", "hockey", "What is Canada's national winter sport?", ["Ice hockey", "Curling", "Skiing", "Lacrosse"], 0, "Developed in Canada in the 1800s."],
  ["hockey-3", "hockey", "Who donated the Stanley Cup?", ["Lord Stanley, the Governor General, in 1892", "Wayne Gretzky", "Queen Victoria", "The NHL"], 0, "Still the NHL championship trophy."],
  ["hockey-4", "hockey", "Which sport has the most registered players in Canada?", ["Soccer", "Hockey", "Basketball", "Lacrosse"], 0, "Soccer."],
  ["official-languages-1", "official-languages", "What are Canada's two official languages?", ["English and French", "English and Inuktitut", "French and Cree", "English and Chinese"], 0, "Important symbols of identity."],
  ["o-canada-1", "o-canada", "When was \"O Canada\" proclaimed the national anthem?", ["1980", "1880", "1867", "1965"], 0, "First sung in Québec City in 1880."],
  ["order-of-canada-1", "order-of-canada", "When did Canada start its own honours system with the Order of Canada?", ["1967", "1867", "1917", "1982"], 0, "The centennial of Confederation."],
  ["victoria-cross-1", "victoria-cross", "What is the highest honour available to Canadians?", ["The Victoria Cross", "The Order of Canada", "The Stanley Cup", "The Medal of Bravery"], 0, "For the most conspicuous bravery in the presence of the enemy."],
  ["victoria-cross-2", "victoria-cross", "Who was the first Canadian to receive the Victoria Cross?", ["Alexander Roberts Dunn", "William Hall", "Billy Bishop", "Robert Hampton Gray"], 0, "In the Charge of the Light Brigade, 1854."],
  ["victoria-cross-3", "victoria-cross", "Who was the last Canadian to receive the Victoria Cross (to date, per the guide)?", ["Robert Hampton Gray", "Paul Triquet", "Filip Konowal", "Billy Bishop"], 0, "A navy pilot killed in August 1945."],
  ["calendar-1", "calendar", "When is Remembrance Day?", ["November 11", "July 1", "April 9", "November 20"], 0, "At the 11th hour of the 11th day of the 11th month."],
  ["calendar-2", "calendar", "When is Victoria Day?", ["The Monday preceding May 25", "July 1", "The first Monday of September", "May 1"], 0, "It marks the Sovereign's birthday."],
  ["calendar-3", "calendar", "When is Thanksgiving in Canada?", ["The second Monday of October", "The fourth Thursday of November", "The first Monday of October", "October 31"], 0, "Second Monday of October."],
  ["crown-1", "crown", "What does the Crown symbolize in Canada?", ["The state, including Parliament, courts, police and the Forces", "The Prime Minister's office", "The Catholic Church", "The Hudson's Bay Company"], 0, "A symbol of the state for 400 years."]
]

export const questions = raw.map(([id, topic, q, options, answer, explain]) => ({ id, book: 'symbols', topic, q, options, answer: options[answer], explain }))
