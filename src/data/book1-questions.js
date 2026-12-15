// Questions for Book 1. [id, topicId, question, options, correctIndex, explanation]
// Every answer comes from Discover Canada.
const raw = [
  ['oath-1', 'oath-words', 'The Oath of Citizenship says the Constitution recognizes and affirms the Aboriginal and treaty rights of...', ['First Nations, Inuit and Métis peoples', 'All provinces', 'New citizens only', 'The Loyalists'], 0, 'This wording is part of the Oath today.'],
  ['oath-3', 'oath-words', 'When you take the Oath of Citizenship, you can...', ['Swear or affirm', 'Only swear on a religious book', 'Only sign it, not say it', 'Say it in any language'], 0, 'You can swear or affirm the Oath.'],
  ['oath-2', 'oath-person', 'In the Oath of Citizenship, Canadians promise loyalty to...', ['The Sovereign (King Charles III)', 'The flag', 'The Prime Minister', 'The Constitution only'], 0, 'Canadians promise loyalty to the Sovereign, who personifies Canada.'],
  ['oath-4', 'oath-person', 'What kind of country is Canada?', ['A constitutional monarchy', 'A republic', 'A dictatorship', 'A colony of Britain'], 0, 'Canada is a constitutional monarchy.'],
  ['magna-1', 'magna-carta', 'In what year was Magna Carta signed?', ['1215', '1492', '1763', '1867'], 0, 'Magna Carta was signed in England in 1215.'],
  ['magna-2', 'magna-carta', 'What is another name for Magna Carta?', ['The Great Charter of Freedoms', 'The Royal Proclamation', 'The Quebec Act', 'The Bill of Rights'], 0, 'Magna Carta is also known as the Great Charter of Freedoms.'],
  ['magna-3', 'magna-carta', 'Which of these is a source of Canadian law?', ['English common law', 'American constitution', 'Roman law', 'United Nations rules'], 0, 'Sources: Parliament and legislatures, English common law, the civil code of France, and the unwritten British constitution.'],
  ['free-1', 'four-freedoms', 'Which of these is a fundamental freedom in Canada?', ['Freedom of peaceful assembly', 'Freedom from paying taxes', 'Freedom to skip jury duty', 'Freedom to vote at 16'], 0, 'The four fundamental freedoms: conscience and religion; thought, belief, opinion and expression; peaceful assembly; association.'],
  ['free-2', 'four-freedoms', 'Freedom of speech and of the press is part of which freedom?', ['Freedom of thought, belief, opinion and expression', 'Freedom of association', 'Mobility rights', 'Multiculturalism'], 0, 'Freedom of expression includes freedom of speech and of the press.'],
  ['free-3', 'four-freedoms', 'Name the four fundamental freedoms.', ['Conscience and religion; thought and expression; peaceful assembly; association', 'Speech; voting; travel; property', 'Religion; education; health; work', 'Mobility; language; equality; voting'], 0, 'These four freedoms are part of an 800-year-old tradition.'],
  ['habeas-1', 'habeas-corpus', 'What is habeas corpus?', ['The right to challenge unlawful detention by the state', 'The right to vote', 'The right to a passport', 'The right to free legal aid'], 0, 'Habeas corpus comes from English common law.'],
  ['habeas-2', 'habeas-corpus', 'Where does habeas corpus come from?', ['English common law', 'The French civil code', 'The Charter of 1982', 'The United Nations'], 0, 'It comes from English common law.'],
  ['charter-1', 'charter-1982', 'When was the Canadian Charter of Rights and Freedoms entrenched in the Constitution?', ['1982', '1867', '1960', '1999'], 0, 'The Constitution was amended in 1982 to entrench the Charter.'],
  ['charter-3', 'charter-1982', 'The Charter begins by recognizing which two principles?', ['The supremacy of God and the rule of law', 'Peace and prosperity', 'Liberty and equality', 'Unity and diversity'], 0, '"Whereas Canada is founded upon principles that recognize the supremacy of God and the rule of law."'],
  ['charter-2', 'charter-rights', 'Which right lets Canadians live and work anywhere in Canada?', ['Mobility rights', 'Aboriginal peoples\' rights', 'Official language rights', 'Habeas corpus'], 0, 'Mobility rights also let you enter and leave Canada freely and apply for a passport.'],
  ['charter-4', 'charter-rights', 'Which is described as a fundamental characteristic of Canadian heritage and identity?', ['Multiculturalism', 'Compulsory military service', 'A single official language', 'A republic'], 0, 'Multiculturalism is a fundamental characteristic of Canadian heritage and identity.'],
  ['charter-5', 'charter-rights', 'Under the Charter, English and French have...', ['Equal status in Parliament and throughout the government', 'Equal status only in Quebec', 'No official status', 'English has priority'], 0, 'Official language rights.'],
  ['equal-1', 'equality', 'In Canada, men and women are...', ['Equal under the law', 'Equal only in some provinces', 'Equal only at work', 'Treated according to cultural tradition'], 0, 'Men and women are equal under the law.'],
  ['equal-2', 'equality', 'How does Canadian law treat "honour killings" and forced marriage?', ['They are crimes and are severely punished', 'They are allowed by some cultures', 'They are private family matters', 'They are only illegal in some provinces'], 0, 'Gender-based violence is severely punished under Canada\'s criminal laws.'],
  ['duty-1', 'good-citizen-week', 'What are three responsibilities of citizenship?', ['Obeying the law, taking responsibility for oneself and one\'s family, serving on a jury', 'Being loyal to Canada, recycling newspapers, serving in the army', 'Learning both official languages, voting, belonging to a union', 'Buying Canadian products, owning a business, using less water'], 0, 'This is a real sample question from the study guide.'],
  ['duty-2', 'good-citizen-week', 'If you are called to serve on a jury, you are...', ['Legally required to serve', 'Free to decline', 'Paid only if you volunteer', 'Excused if you are a new citizen'], 0, 'Serving on a jury when called is a legal requirement.'],
  ['duty-3', 'good-citizen-week', 'What is the "rule of law"?', ['No person or group is above the law', 'Only judges must follow the law', 'The Prime Minister makes all laws', 'Laws apply only to citizens'], 0, 'Individuals and governments are regulated by laws, not by arbitrary actions.'],
  ['duty-4', 'good-citizen-week', 'Which of these is a citizenship responsibility?', ['Protecting and enjoying our heritage and environment', 'Owning a home', 'Speaking both official languages', 'Joining a political party'], 0, 'Every citizen has a role in avoiding waste and pollution and protecting heritage.'],
  ['duty-5', 'good-citizen-week', 'In which elections do citizens have the responsibility to vote?', ['Federal, provincial or territorial, and local', 'Only federal', 'Only provincial', 'Only if they own property'], 0, 'The right to vote comes with a responsibility to vote at all levels.'],
  ['serve-1', 'defending-canada', 'Is military service compulsory in Canada?', ['No', 'Yes, for all men 18 to 25', 'Yes, for one year', 'Only for new citizens'], 0, 'There is no compulsory military service, but serving is a noble choice.'],
  ['serve-2', 'defending-canada', 'Which of these is a way to serve your community in Canada?', ['Joining the Coast Guard, police or fire department', 'Paying extra taxes', 'Moving to Ottawa', 'Joining a union'], 0, 'You can also serve in the Canadian Forces, reserves or cadets.']
]

export const questions = raw.map(([id, topic, q, options, answer, explain]) => ({
  id,
  book: 'citizenship',
  topic,
  q,
  options,
  answer: options[answer],
  explain
}))
export const questionById = Object.fromEntries(questions.map((q) => [q.id, q]))
