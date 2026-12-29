import type { Abbreviation, Show } from '../../types';

/** Every show, from the oldest to the newest. A new one goes at the end:
 *  the years, their number of shows and the summary on the page are counted from this list.
 *  `best: true` also puts the show in "Best results". */
export const shows: Show[] = [
    // 2021
    { date: '16.10.2021', name: 'CAC The DOG Show', city: 'Parvomay', country: 'Bulgaria', dogClass: 'Puppy', grade: 'Very Promising', awards: ['Puppy BOB', 'R.BIS Puppy'], judge: 'George Trevor Hiscock (South Africa)', best: true },
    { date: '17.10.2021', name: 'CAC The DOG Show', city: 'Parvomay', country: 'Bulgaria', dogClass: 'Puppy', grade: 'Very Promising', awards: ['Puppy BOB', 'BIS Puppy 4'], judge: 'Peter Kujumdjiev (Bulgaria)' },

    // 2022
    { date: '16.04.2022', name: 'Amstaff Major #13', city: 'Szilvasvarad', country: 'Hungary', dogClass: 'Junior', grade: 'Very good', awards: [], judge: 'Patrik Cederlöf (Sweden)' },
    { date: '30.04.2022', name: 'Royal Cup AST Speciality', city: 'Kraljevo', country: 'Serbia', dogClass: 'Junior', grade: 'Excellent 2', awards: ['R.JCACS'], judge: 'Savvas Shiapanis (Cyprus)', best: true },
    { date: '30.04.2022', name: 'CAC', city: 'Kraljevo', country: 'Serbia', dogClass: 'Junior', grade: 'Excellent 2', awards: ['R.JCAC'], judge: 'Peter Lauber (Switzerland)' },
    { date: '01.05.2022', name: 'CACIB', city: 'Vranje', country: 'Serbia', dogClass: 'Junior', grade: 'Excellent 1', awards: ['JCAC', 'JBOB'], judge: 'Dejan Gujanicic (Serbia)' },
    { date: '08.05.2022', name: 'CACIB', city: 'Niš', country: 'Serbia', dogClass: 'Junior', grade: 'Excellent 1', awards: ['JCAC', 'JBOB'], judge: 'Dragan Krstić (Serbia)' },
    { date: '08.05.2022', name: 'Naissa Terrier Show AST Speciality', city: 'Niš', country: 'Serbia', dogClass: 'Junior', grade: 'Excellent 3', awards: [], judge: 'Alin Dumitrescu (Romania)', best: true },
    { date: '21.05.2022', name: 'CACIB', city: 'Skopje', country: 'North Macedonia', dogClass: 'Junior', grade: 'Excellent 1', awards: ['JCAC', 'JBOB', 'R.BIS Junior'], judge: 'Livija Zizevske (Lithuania)', best: true },
    { date: '22.05.2022', name: 'CAC', city: 'Skopje', country: 'North Macedonia', dogClass: 'Junior', grade: 'Excellent 1', awards: ['JCAC', 'JBOB'], judge: 'Igoris Zizevskis (Lithuania)' },
    { date: '22.05.2022', name: 'CACIB', city: 'Skopje', country: 'North Macedonia', dogClass: 'Junior', grade: 'Excellent 1', awards: ['JCAC', 'JBOB'], judge: 'Oliver Simon (Croatia)' },
    { date: '23.05.2022', name: 'CACIB', city: 'Skopje', country: 'North Macedonia', dogClass: 'Junior', grade: 'Excellent 1', awards: ['JCAC', 'JBOB', 'BIS Junior 3'], judge: 'Milivoje Urosevic (Serbia)', best: true },
    { date: '18.06.2022', name: 'CACIB', city: 'Thessaloniki', country: 'Greece', dogClass: 'Junior', grade: 'Excellent 1', awards: ['JCAC', 'JBOB'], judge: 'Antonio Mracevic (Montenegro)' },
    { date: '19.06.2022', name: 'CACIB', city: 'Thessaloniki', country: 'Greece', dogClass: 'Junior', grade: 'Excellent 1', awards: ['JCAC', 'JBOB', 'BOS'], judge: 'Calin Mitra Valentin (Romania)' },
    { date: '19.06.2022', name: 'CAC', city: 'Thessaloniki', country: 'Greece', dogClass: 'Junior', grade: 'Excellent 1', awards: ['JCAC', 'JBOB', 'BOS'], judge: 'Suncica Lazic (Serbia)' },
    { date: '16.07.2022', name: 'CAC', city: 'Ploiesti', country: 'Romania', dogClass: 'Junior', grade: 'Excellent 2', awards: ['R.JCAC'], judge: 'Jeff Horswell (United Kingdom)' },
    { date: '16.07.2022', name: 'CACIB', city: 'Ploiesti', country: 'Romania', dogClass: 'Junior', grade: 'Excellent 2', awards: ['R.JCAC'], judge: 'Tino Pehar (Croatia)' },
    { date: '17.07.2022', name: 'CACIB', city: 'Ploiesti', country: 'Romania', dogClass: 'Junior', grade: 'Excellent 1', awards: ['JCAC', 'BOS'], judge: 'George Schogol (Georgia)' },
    { date: '05.11.2022', name: 'NDS', city: 'Plovdiv', country: 'Bulgaria', dogClass: 'Intermediate', grade: 'Excellent 1', awards: ['CW', 'BOB', 'BOG 3'], judge: 'George Trevor Hiscock (South Africa)' },
    { date: '06.11.2022', name: 'NDS', city: 'Plovdiv', country: 'Bulgaria', dogClass: 'Intermediate', grade: 'Excellent 1', awards: ['CW', 'BOB', 'BOG 3'], judge: 'Zlatko Jojkic (Serbia)' },

    // 2023
    { date: '29.04.2023', name: 'Amstaff Major #14', city: 'Andrevlje', country: 'Serbia', dogClass: 'Open', grade: 'Very good', awards: [], judge: 'Olaf Verhorevoort (Netherlands)' },
    { date: '30.04.2023', name: 'Amstaff Major #15', city: 'Andrevlje', country: 'Serbia', dogClass: 'Open', grade: 'Excellent 2', awards: ['R.CACS'], judge: 'Bob Busby (USA)', best: true },
    { date: '01.05.2023', name: 'CACIB', city: 'Vranje', country: 'Serbia', dogClass: 'Open', grade: 'Excellent 1', awards: ['CAC', 'CACIB'], judge: 'Dalibor Antić (Serbia)' },
    { date: '13.05.2023', name: 'XIII DERBY AST Speciality', city: 'Indjija', country: 'Serbia', dogClass: 'Open', grade: 'Excellent 4', awards: [], judge: 'Piergiorgio Lievore (Italy)', best: true },
    { date: '03.06.2023', name: '10-breed EDS', city: 'Budapest', country: 'Hungary', dogClass: 'Open', grade: 'Very good 8 / 13 entries', awards: [], judge: 'Connie Clark (USA)' },
    { date: '04.06.2023', name: 'Karakan Club Show', city: 'Budapest', country: 'Hungary', dogClass: 'Open', grade: 'Excellent 4', awards: [], judge: 'Billie Kellogg Kneale (USA)', best: true },
    { date: '10.06.2023', name: 'CACIB', city: 'Thessaloniki', country: 'Greece', dogClass: 'Open', grade: 'Excellent 1', awards: ['R.CAC', 'R.CACIB'], judge: 'Julija Aidietiene (Lithuania)' },
    { date: '11.06.2023', name: 'CACIB', city: 'Thessaloniki', country: 'Greece', dogClass: 'Open', grade: 'Excellent 1', awards: ['CAC', 'CACIB', 'BOB', 'BOG'], judge: 'Sissi Adramitli (Greece)' },
    { date: '01.07.2023', name: 'CAC', city: 'Pirot', country: 'Serbia', dogClass: 'Open', grade: 'Excellent 1', awards: ['CAC', 'BOB', 'BOG'], judge: 'Olivera Stojanovic (Serbia)' },
    { date: '22.07.2023', name: 'CAC', city: 'Aleksinac', country: 'Serbia', dogClass: 'Open', grade: 'Excellent 1', awards: ['CAC', 'BOS'], judge: 'Nenad Matejevic (Serbia)' },
    { date: '22.07.2023', name: 'CACIB', city: 'Sokobanja', country: 'Serbia', dogClass: 'Open', grade: 'Excellent 2', awards: ['R.CAC', 'R.CACIB'], judge: 'Marija Radovanović (Serbia)' },
    { date: '31.08.2023', name: 'CACIB', city: 'Ohrid', country: 'North Macedonia', dogClass: 'Champion', grade: 'Excellent 1', awards: ['CAC', 'R.CACIB'], judge: 'Janusz Opara (Poland)' },
    { date: '01.09.2023', name: 'CACIB', city: 'Ohrid', country: 'North Macedonia', dogClass: 'Champion', grade: 'Excellent 1', awards: ['CAC'], judge: 'Siret Lepasaar (Estonia)' },
    { date: '23.09.2023', name: 'NDS', city: 'Plovdiv', country: 'Bulgaria', dogClass: 'Champion', grade: 'Excellent 1', awards: ['CW', 'BOB', 'R.BOG'], judge: 'Dusko Piljevic (Serbia)' },
    { date: '28.10.2023', name: 'CACIB', city: 'Thessaloniki', country: 'Greece', dogClass: 'Champion', grade: 'Excellent 1', awards: ['CAC', 'CACIB', 'BOB', 'BOG 4'], judge: 'Tino Pehar (Croatia)' },
    { date: '29.10.2023', name: 'CACIB', city: 'Thessaloniki', country: 'Greece', dogClass: 'Champion', grade: 'Excellent 1', awards: ['R.CAC', 'R.CACIB'], judge: 'Angel Garach Domech (Spain)' },
    { date: '04.11.2023', name: 'Pannon Cup 2023', city: 'Budapest', country: 'Hungary', dogClass: 'Champion', grade: 'Excellent 5 / 6 entries', awards: [], judge: 'Greg Roadhouse (USA)' },
    { date: '02.12.2023', name: 'CAC', city: 'Skopje', country: 'North Macedonia', dogClass: 'Champion', grade: 'Excellent 2', awards: [], judge: 'Boris Chapiro (France)' },
    { date: '02.12.2023', name: 'CACIB', city: 'Skopje', country: 'North Macedonia', dogClass: 'Champion', grade: 'Excellent 2', awards: [], judge: 'Ernestas Balsiukas (Lithuania)' },
    { date: '03.12.2023', name: 'CACIB', city: 'Skopje', country: 'North Macedonia', dogClass: 'Champion', grade: 'Excellent 2', awards: ['R.CAC'], judge: 'Inga Siil (Estonia)' },

    // 2024
    { date: '02.02.2024', name: 'CACIB', city: 'Skopje', country: 'North Macedonia', dogClass: 'Champion', grade: 'Excellent 2', awards: ['R.CAC', 'R.CACIB'], judge: 'Stefan Mitrevski (North Macedonia)' },
    { date: '06.04.2024', name: 'CACIB', city: 'Plovdiv', country: 'Bulgaria', dogClass: 'Champion', grade: 'Excellent 1', awards: ['CAC', 'R.CACIB'], judge: 'Petru Muntean (Romania)' },
    { date: '07.04.2024', name: 'CACIB', city: 'Plovdiv', country: 'Bulgaria', dogClass: 'Champion', grade: 'Excellent 1', awards: ['CAC', 'R.CACIB'], judge: 'Rui Oliveira (Portugal)' },
    { date: '20.04.2024', name: 'Royal Cup AST Speciality', city: 'Kraljevo', country: 'Serbia', dogClass: 'Champion', grade: 'Excellent 2', awards: ['R.CACS'], judge: 'Luisma Benitez (Spain)', best: true },
    { date: '26.04.2024', name: 'WORLD DOG SHOW 2024', city: 'Zagreb', country: 'Croatia', dogClass: 'Open', grade: 'Excellent 3 / 11 entries', awards: [], judge: 'Boris Chapiro (France)', best: true },
    { date: '26.04.2024', name: 'CAC Croatia Winner', city: 'Zagreb', country: 'Croatia', dogClass: 'Open', grade: 'Excellent 2', awards: ['R.CAC'], judge: 'Péter Harsányi (Hungary)' },
    { date: '18.05.2024', name: 'Amstaff Major #16', city: 'Voghera', country: 'Italy', dogClass: 'Open', grade: 'Excellent 4 / 12 entries', awards: [], judge: 'Igor Miletic (USA)', best: true },
    { date: '19.05.2024', name: 'Mediterranean Cup Speciality', city: 'Voghera', country: 'Italy', dogClass: 'Open', grade: 'Excellent 3 / 8 entries', awards: [], judge: 'Peter Lauber (Switzerland)', best: true },
    { date: '01.06.2024', name: 'CACIB', city: 'Elin Pelin', country: 'Bulgaria', dogClass: 'Champion', grade: 'Excellent 1', awards: ['CAC', 'CACIB', 'BOS'], judge: 'Dragan Janjic (Serbia)' },
    { date: '02.06.2024', name: 'CACIB', city: 'Elin Pelin', country: 'Bulgaria', dogClass: 'Champion', grade: 'Excellent 1', awards: ['CAC', 'CACIB', 'BOB', 'R.BOG'], judge: 'Dragan Krstić (Serbia)' },
    { date: '08.06.2024', name: 'CACIB', city: 'Katerini', country: 'Greece', dogClass: 'Champion', grade: 'Excellent 1', awards: ['CAC', 'CACIB', 'BOS'], judge: 'Maria-Luise Doppelreiter (Austria)' },
    { date: '08.06.2024', name: 'CAC', city: 'Katerini', country: 'Greece', dogClass: 'Champion', grade: 'Excellent 1', awards: ['CAC', 'BOB'], judge: 'Jasna Matejcic (Croatia)' },
    { date: '04.10.2024', name: 'EUROPEAN DOG SHOW 2024', city: 'Celje', country: 'Slovenia', dogClass: 'Champion', grade: 'Excellent', awards: [], judge: 'Stefan Sinko (Slovenia)' },
    { date: '04.10.2024', name: 'CAC Club Speciality Winner', city: 'Celje', country: 'Slovenia', dogClass: 'Champion', grade: 'Excellent 3 / 5 entries', awards: [], judge: 'Juan Carrero Naveda (Spain)', best: true },

    // 2025
    { date: '15.11.2025', name: 'Amstaff Major #17', city: 'Budapest', country: 'Hungary', dogClass: 'Champion', grade: 'Very good', awards: [], judge: 'Lisa Cornett (USA)' },
    { date: '15.11.2025', name: 'Pannon Cup 2025', city: 'Budapest', country: 'Hungary', dogClass: 'Champion', grade: 'Excellent', awards: [], judge: 'Nacho Carballido (Spain)' },

    // 2026
    { date: '31.10.2026', name: 'Amstaff Major #18', city: 'Timisoara', country: 'Romania', dogClass: 'Champion', grade: 'Very good', awards: [], judge: 'Hana Brezinova (Czech Republic)' },
    { date: '01.11.2026', name: 'CACIB Special Trophy', city: 'Timisoara', country: 'Romania', dogClass: 'Champion', grade: 'Excellent', awards: [], judge: 'Peggy Beisel - Mcilwaine (USA)' },
];

/** The left and the right column of the explanations. On phones the right one comes under the left one. */
export const abbreviations: Abbreviation[][] = [
    [
        { short: 'BISS', meaning: 'Best in Speciality Show: a BIS from a speciality show.' },
        { short: 'BIS', meaning: 'Best in Show. A number after it is the place, for example BIS Junior 3.' },
        { short: 'BOG', meaning: 'Best of Group. AmStaffs compete in FCI group 3, the terriers. R.BOG is the 2nd place, BOG 3 the 3rd and so on.' },
        { short: 'BOB', meaning: 'Best of Breed.' },
        { short: 'BOS', meaning: 'Best of Opposite Sex, the next title after BOB: the best dog of the breed from the other sex than the BOB.' },
        { short: 'JBOB', meaning: 'Best Junior: the best junior of the breed.' },
    ],
    [
        { short: 'CACIB', meaning: 'Certificate for the title International Champion, given at international shows.' },
        { short: 'CACS', meaning: 'CAC from a speciality show, which is a show for one breed or a group of breeds.' },
        { short: 'CAC', meaning: 'Certificate for the title Champion of the country.' },
        { short: 'JCACS', meaning: 'JCAC from a speciality show.' },
        { short: 'JCAC', meaning: 'CAC for juniors, for the title Junior Champion.' },
        { short: 'CW', meaning: 'Class Winner: first in its class.' },
        { short: 'R.', meaning: 'Reserve: the second best. For example, R.CAC goes to the dog after the one with the CAC.' },
    ],
];
