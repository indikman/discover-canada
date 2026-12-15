// Openly licensed images from Wikimedia Commons: [file, author, licence]
import base from './media.json'

const extra = {
  runnymede: ['Runnymede meadows - geograph.org.uk - 847402.jpg', 'George Evans', 'CC BY-SA 2.0'],
  'parliament-summer': ['Parliament hill in Ottawa, summer 2017.jpg', 'African Hope', 'CC BY-SA 4.0'],
  'fire-truck': ['Toronto Fire Truck R5241.jpg', 'PvOberstein', 'CC0'],
  'coast-guard': ['Canadian Coast Guard ship on the Saint Lawrence, Quebec City.jpg', 'Wilfredo Rodríguez', 'CC0'],
  'navy-frigate': ['The Royal Canadian Navy Frigate HMCS Winnipeg (FFH 338).jpg', 'David Zhang', 'CC BY-SA 2.0'],
  ballot: ['2008 ballot Canada (1).jpg', 'Dean Shareski', 'CC BY-SA 2.0'],
  'family-day': ['Family on Canada Day (14367872908).jpg', 'Ruth Hartnup', 'CC BY 2.0'],
  highway: ["Trans-Canada Highway - approaching Calgary's western limits.jpg", 'Wiki.cullin', 'CC0'],
  'flag-canada-place': ['Vancouver (BC, Canada), Canada Place, Kanadaflagge -- 2022 -- 1896.jpg', 'Dietmar Rabich', 'CC BY-SA 4.0']
}

export const media = { ...base }
for (const [k, [file, artist, license]] of Object.entries(extra)) media[k] = { file, artist, license }

const enc = (f) => encodeURIComponent(f.replace(/ /g, '_'))
export const imgUrl = (key, width = 900) => (media[key] ? `https://commons.wikimedia.org/wiki/Special:FilePath/${enc(media[key].file)}?width=${width}` : null)
export const imgPage = (key) => (media[key] ? `https://commons.wikimedia.org/wiki/File:${enc(media[key].file)}` : null)
