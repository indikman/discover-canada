// Book 7: Canadian Symbols
// Same story format as Book 1. See book1.js for the slide types.

export default {
  id: 'symbols',
  number: 7,
  title: 'Canadian Symbols',
  subtitle: 'Flags, anthems, honours and holidays',
  source: 'canadian-symbols',
  chapters: [
    {
      id: 'crown-flag',
      title: 'Crown, Flags and Emblems',
      topics: [
        {
          id: 'crown',
          title: 'The Crown on everything',
          short: 'The Crown',
          cover: 'crown',
          slides: [
            { type: 'cover', kicker: 'Symbols', title: 'The Crown on everything', img: 'crown' },
            { type: 'text', text: 'Look closely at a police badge, a courthouse or a military cap badge. You will often see a crown.' },
            { type: 'big', big: '400 years', text: 'The Crown has been a symbol of the state in Canada this long.' },
            { type: 'text', text: 'Canada has been a constitutional monarchy in its own right since 1867.', tone: 'navy' },
            { type: 'list', title: 'The Crown stands for', items: [
              { k: '', t: 'Parliament and the legislatures' },
              { k: '', t: 'The courts' },
              { k: '', t: 'Police services' },
              { k: '', t: 'The Canadian Forces' }
            ] },
            { type: 'text', text: 'The guide talks about Queen Elizabeth II. Today\'s Sovereign is King Charles III.', tone: 'red' },
            { type: 'remember', items: [
              'The Crown has symbolized the state in Canada for 400 years.',
              'It represents Parliament, legislatures, courts, police and the Canadian Forces.'
            ] },
            { type: 'quiz', q: 'crown-1' }
          ]
        },
        {
          id: 'flag',
          title: 'Red, white, red',
          short: 'Flag',
          cover: 'flag',
          slides: [
            { type: 'cover', kicker: 'Symbols', title: 'Red, white, red', img: 'flag' },
            { type: 'big', big: '1965', text: 'Canada\'s new flag is raised for the first time.' },
            { type: 'text', text: 'A red maple leaf on white, between two red bars.', tone: 'red' },
            { type: 'text', text: 'The red-white-red pattern came from the flag of the Royal Military College in Kingston.' },
            { type: 'big', big: '1921', text: 'King George V makes red and white Canada\'s national colours.' },
            { type: 'list', title: 'Other flags', items: [
              { k: 'Red Ensign', t: 'Canada\'s flag for about 100 years before' },
              { k: 'Union Jack', t: 'The official Royal Flag' },
              { k: '13', t: 'Every province and territory has its own flag' }
            ] },
            { type: 'remember', items: [
              'The current Canadian flag was first raised in 1965.',
              'Red and white have been Canada\'s national colours since 1921.',
              'The Union Jack is the official Royal Flag. The Red Ensign was used for about 100 years.'
            ] },
            { type: 'quiz', q: 'flag-1' },
            { type: 'quiz', q: 'flag-2' }
          ]
        },
        {
          id: 'maple-fleur',
          title: 'A leaf and a lily',
          short: 'Maple leaf',
          cover: 'maple-fleur',
          slides: [
            { type: 'cover', kicker: 'Symbols', title: 'A leaf and a lily', img: 'maple-fleur' },
            { type: 'text', text: 'The maple leaf is Canada\'s best-known symbol.' },
            { type: 'text', text: 'French Canadians adopted it in the 1700s.', tone: 'navy' },
            { type: 'text', text: 'It has been on uniforms and badges since the 1850s, and is carved on the graves of fallen soldiers.' },
            { type: 'text', text: 'The fleur-de-lys, a lily flower, was a symbol of French royalty for over 1,000 years.', tone: 'navy' },
            { type: 'big', big: '1948', text: 'Quebec adopts its own flag, with a cross and the fleur-de-lys.' },
            { type: 'remember', items: [
              'The maple leaf has been on uniforms since the 1850s.',
              'The fleur-de-lys was a symbol of French royalty. Quebec\'s flag (1948) uses it.'
            ] },
            { type: 'quiz', q: 'maple-fleur-1' },
            { type: 'quiz', q: 'maple-fleur-2' }
          ]
        },
        {
          id: 'coat-of-arms',
          title: 'Arms and a motto',
          short: 'Coat of arms',
          cover: 'coat-of-arms',
          slides: [
            { type: 'cover', kicker: 'Symbols', title: 'Arms and a motto', img: 'coat-of-arms' },
            { type: 'text', text: 'After the First World War, a proud Canada adopted a coat of arms and a motto.' },
            { type: 'big', big: 'A Mari Usque Ad Mare', text: 'Latin for "from sea to sea."' },
            { type: 'text', text: 'The arms mix symbols of England, France, Scotland and Ireland with red maple leaves.', tone: 'navy' },
            { type: 'text', text: 'You can find them on bank notes, government documents and public buildings.' },
            { type: 'remember', items: [
              'Motto: A Mari Usque Ad Mare, "from sea to sea."',
              'The arms include symbols of England, France, Scotland and Ireland, plus maple leaves.'
            ] },
            { type: 'quiz', q: 'coat-of-arms-1' }
          ]
        },
        {
          id: 'beaver',
          title: 'The hardworking beaver',
          short: 'Beaver',
          cover: 'beaver',
          slides: [
            { type: 'cover', kicker: 'Symbols', title: 'The hardworking beaver', img: 'beaver' },
            { type: 'text', text: 'Beaver fur drove the fur trade.' },
            { type: 'text', text: 'So the Hudson\'s Bay Company put the beaver on its emblem.', tone: 'navy' },
            { type: 'big', big: '1834', text: 'The St. Jean Baptiste Society, a French-Canadian group, makes it their emblem too.' },
            { type: 'big', big: '5¢', text: 'Today the beaver is on the five-cent coin, the nickel.' },
            { type: 'text', text: 'It is also on the coats of arms of Saskatchewan, Alberta, Montreal and Toronto.', tone: 'navy' },
            { type: 'remember', items: [
              'The beaver is on the five-cent coin (nickel).',
              'It was first a symbol of the Hudson\'s Bay Company.'
            ] },
            { type: 'quiz', q: 'beaver-1' }
          ]
        }
      ]
    },
    {
      id: 'places-sports',
      title: 'Parliament and Sports',
      topics: [
        {
          id: 'parliament-buildings',
          title: 'The fire of 1916',
          short: 'Parliament Hill',
          cover: 'parliament-buildings',
          slides: [
            { type: 'cover', kicker: 'Symbols', title: 'The fire of 1916', img: 'parliament-buildings' },
            { type: 'text', text: 'The Parliament Buildings were finished in the 1860s, in the Gothic Revival style.' },
            { type: 'text', text: 'They mix French, English and Aboriginal traditions.', tone: 'navy' },
            { type: 'big', big: '1916', text: 'An accidental fire destroys the Centre Block.' },
            { type: 'text', text: 'Only the Library survived. The Centre Block was rebuilt by 1922.', tone: 'red' },
            { type: 'big', big: '1927', text: 'The Peace Tower is completed, in memory of the First World War.' },
            { type: 'text', text: 'Inside, the Memorial Chamber holds the Books of Remembrance: the names of those who died serving Canada.', tone: 'navy' },
            { type: 'remember', items: [
              'The Centre Block burned in 1916. The Library is the only original part left.',
              'The Peace Tower was completed in 1927, in memory of the First World War.',
              'The Books of Remembrance are in the Peace Tower\'s Memorial Chamber.'
            ] },
            { type: 'quiz', q: 'parliament-buildings-1' },
            { type: 'quiz', q: 'parliament-buildings-2' }
          ]
        },
        {
          id: 'hockey',
          title: 'Lord Stanley\'s cup',
          short: 'Sports',
          cover: 'hockey',
          slides: [
            { type: 'cover', kicker: 'Symbols', title: 'Lord Stanley\'s cup', img: 'hockey' },
            { type: 'text', text: 'Ice hockey was developed in Canada in the 1800s.' },
            { type: 'text', text: 'It is the national winter sport and the most popular sport to watch.', tone: 'navy' },
            { type: 'big', big: '1892', text: 'Governor General Lord Stanley donates the Stanley Cup.' },
            { type: 'text', text: 'The Clarkson Cup (2005) is for women\'s hockey. Adrienne Clarkson, the first Governor General of Asian origin, created it.', tone: 'navy' },
            { type: 'list', title: 'Other sports', items: [
              { k: 'Lacrosse', t: 'Official summer sport, an ancient Aboriginal game' },
              { k: 'Football', t: 'Second most popular sport' },
              { k: 'Curling', t: 'Brought by Scottish pioneers' },
              { k: 'Soccer', t: 'Most registered players' }
            ] },
            { type: 'remember', items: [
              'Hockey: national winter sport. Lacrosse: official summer sport.',
              'Stanley Cup: donated by Lord Stanley in 1892.',
              'Clarkson Cup (2005) for women\'s hockey. Soccer has the most registered players.'
            ] },
            { type: 'quiz', q: 'hockey-1' },
            { type: 'quiz', q: 'hockey-2' }
          ]
        }
      ]
    },
    {
      id: 'language-anthem',
      title: 'Languages and Anthems',
      topics: [
        {
          id: 'official-languages',
          title: 'The Official Languages Act',
          short: 'Languages',
          cover: 'official-languages',
          slides: [
            { type: 'cover', kicker: 'Symbols', title: 'The Official Languages Act', img: 'official-languages' },
            { type: 'text', text: 'English and French speakers have lived together for more than 300 years.' },
            { type: 'big', big: '1969', text: 'Parliament passes the Official Languages Act.' },
            { type: 'list', title: 'Its three goals', items: [
              { k: '1', t: 'French and English are equal in Parliament and the federal government' },
              { k: '2', t: 'Support official language minority communities' },
              { k: '3', t: 'Promote French and English in Canadian society' }
            ] },
            { type: 'big', big: '18–54', text: 'Adults this age must show enough English or French to become citizens.' },
            { type: 'remember', items: [
              'Official Languages Act: 1969.',
              'Applicants 18 to 54 must show adequate knowledge of English or French.'
            ] },
            { type: 'quiz', q: 'official-languages-1' }
          ]
        },
        {
          id: 'o-canada',
          title: 'O Canada',
          short: 'Anthem',
          cover: 'o-canada',
          slides: [
            { type: 'cover', kicker: 'Symbols', title: 'O Canada', img: 'o-canada' },
            { type: 'big', big: '1880', text: 'O Canada is first sung, in Québec City.' },
            { type: 'big', big: '1980', text: 'One hundred years later, it becomes the national anthem.' },
            { type: 'text', text: 'English and French Canadians sing different words to the same music.', tone: 'navy' },
            { type: 'text', text: 'In 2018, one English line was changed to be gender-neutral. The guide shows the older words.' },
            { type: 'text', text: 'The Royal Anthem, "God Save the King", honours the Sovereign.', tone: 'red' },
            { type: 'remember', items: [
              'O Canada: first sung in 1880, proclaimed the national anthem in 1980.',
              'Royal Anthem: "God Save the King."'
            ] },
            { type: 'quiz', q: 'o-canada-1' }
          ]
        }
      ]
    },
    {
      id: 'honours',
      title: 'Honours',
      topics: [
        {
          id: 'order-of-canada',
          title: 'Canada\'s own honours',
          short: 'Order of Canada',
          cover: 'order-of-canada',
          slides: [
            { type: 'cover', kicker: 'Honours', title: 'Canada\'s own honours', img: 'order-of-canada' },
            { type: 'text', text: 'For years, Canadians received British honours.' },
            { type: 'big', big: '1967', text: 'Canada turns 100 and creates its own honours, starting with the Order of Canada.' },
            { type: 'text', text: 'Honours are orders, decorations and medals.', tone: 'navy' },
            { type: 'text', text: 'Jazz pianist Oscar Peterson received the Order of Canada in 1973.' },
            { type: 'text', text: 'Any citizen can nominate someone who deserves recognition.', tone: 'red' },
            { type: 'remember', items: [
              'The Order of Canada was created in 1967, the centennial of Confederation.',
              'Honours = orders, decorations and medals.'
            ] },
            { type: 'quiz', q: 'order-of-canada-1' }
          ]
        },
        {
          id: 'victoria-cross',
          title: 'Faces of the Victoria Cross',
          short: 'Victoria Cross',
          cover: 'victoria-cross',
          slides: [
            { type: 'cover', kicker: 'Honours', title: 'Faces of the Victoria Cross', img: 'victoria-cross' },
            { type: 'text', text: 'The Victoria Cross is the highest honour available to Canadians.' },
            { type: 'text', text: 'It is for the most conspicuous bravery in the face of the enemy.', tone: 'navy' },
            { type: 'big', big: '96', text: 'Canadians have received it since 1854.' },
            { type: 'list', title: 'Firsts', items: [
              { k: 'Dunn', t: 'First Canadian V.C., Charge of the Light Brigade, 1854' },
              { k: 'Hall', t: 'First Black V.C., a Nova Scotian sailor, 1857' },
              { k: 'Konowal', t: 'Born in Ukraine, earned it at Hill 70, 1917' }
            ] },
            { type: 'list', title: 'More heroes', items: [
              { k: 'Bishop', t: 'Flying ace, First World War' },
              { k: 'Triquet', t: 'Casa Berardi, Italy, 1943' },
              { k: 'Gray', t: 'Navy pilot, the last Canadian V.C., 1945' }
            ] },
            { type: 'remember', items: [
              'The Victoria Cross is the highest honour available to Canadians.',
              'First Canadian V.C.: Alexander Roberts Dunn. First Black V.C.: William Hall.',
              'Last Canadian V.C. to date: Robert Hampton Gray (1945).'
            ] },
            { type: 'quiz', q: 'victoria-cross-1' },
            { type: 'quiz', q: 'victoria-cross-2' }
          ]
        }
      ]
    },
    {
      id: 'holidays',
      title: 'Holidays',
      topics: [
        {
          id: 'calendar',
          title: 'A year of important dates',
          short: 'Holidays',
          cover: 'calendar',
          slides: [
            { type: 'cover', kicker: 'Holidays', title: 'A year of important dates', img: 'calendar' },
            { type: 'text', text: 'Let\'s walk through the calendar.' },
            { type: 'list', title: 'Winter and spring', items: [
              { k: 'Jan 1', t: 'New Year\'s Day' },
              { k: 'Jan 11', t: 'Sir John A. Macdonald Day' },
              { k: 'Spring', t: 'Good Friday and Easter Monday' },
              { k: 'Apr 9', t: 'Vimy Day' }
            ] },
            { type: 'list', title: 'Summer', items: [
              { k: 'Mon before May 25', t: 'Victoria Day, the Sovereign\'s birthday' },
              { k: 'June 24', t: 'Fête Nationale (Quebec)' },
              { k: 'July 1', t: 'Canada Day' }
            ] },
            { type: 'list', title: 'Fall and winter', items: [
              { k: '1st Mon of Sept', t: 'Labour Day' },
              { k: '2nd Mon of Oct', t: 'Thanksgiving' },
              { k: 'Nov 11', t: 'Remembrance Day' },
              { k: 'Nov 20', t: 'Sir Wilfrid Laurier Day' },
              { k: 'Dec 25–26', t: 'Christmas and Boxing Day' }
            ] },
            { type: 'remember', items: [
              'Victoria Day: Monday before May 25 (the Sovereign\'s birthday).',
              'Canada Day: July 1. Remembrance Day: November 11.',
              'Thanksgiving: second Monday of October. Labour Day: first Monday of September.'
            ] },
            { type: 'quiz', q: 'calendar-1' },
            { type: 'quiz', q: 'calendar-2' },
            { type: 'audio', file: '12-canadian-symbols.mp3', text: 'Book complete! Listen to the official audio on Canadian symbols.' }
          ]
        }
      ]
    }
  ]
}
