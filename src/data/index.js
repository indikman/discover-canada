import book1 from './book1.js'
import book2 from './book2.js'
import book3 from './book3.js'
import book4 from './book4.js'
import book5 from './book5.js'
import book6 from './book6.js'
import book7 from './book7.js'
import book8 from './book8.js'
import { questions as q1 } from './book1-questions.js'
import { questions as q2 } from './book2-questions.js'
import { questions as q3 } from './book3-questions.js'
import { questions as q4 } from './book4-questions.js'
import { questions as q5 } from './book5-questions.js'
import { questions as q6 } from './book6-questions.js'
import { questions as q7 } from './book7-questions.js'
import { questions as q8 } from './book8-questions.js'

export const AUDIO_BASE = 'https://www.canada.ca/content/dam/ircc/migration/ircc/english/department/media/multimedia/audio/discover/'
export const GUIDE_BASE = 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/discover-canada/read-online/'
export const GUIDE_HOME = 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/discover-canada.html'

export const books = [book1, book2, book3, book4, book5, book6, book7, book8]
export const bookById = Object.fromEntries(books.map((b) => [b.id, b]))

// Flat, ordered list of topics (each topic is one story)
export const topics = []
for (const b of books) {
  for (const c of b.chapters) {
    for (const t of c.topics) topics.push({ ...t, bookId: b.id, bookTitle: b.title, chapterId: c.id, chapterTitle: c.title })
  }
}
export const topicById = Object.fromEntries(topics.map((t) => [t.id, t]))
export const topicsOfBook = (id) => topics.filter((t) => t.bookId === id)

export const questions = [...q1, ...q2, ...q3, ...q4, ...q5, ...q6, ...q7, ...q8]
export const questionById = Object.fromEntries(questions.map((q) => [q.id, q]))
export const questionsOfBook = (id) => questions.filter((q) => q.book === id)
