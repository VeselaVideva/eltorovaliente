import type { PedigreeDog } from '../../types';

export const elToro = {
    name: 'Karballido Staffs El Toro Valiente',
    details: 'LOE 2581750, born 18.02.2021',
};

export const GENERATION_LABELS = ['1st generation', '2nd generation', '3rd generation', '4th generation'];

/** One list for each generation, starting with the parents. Father first, then mother. */
export const generations: PedigreeDog[][] = [
    [
        { name: 'Karballido Staffs Mambo Golden Legend', details: ['LOE 2223368', 'NCL-A Clear'], photo: 'https://www.pedigreedatabase.com/pictures/2376359-789988.jpg' },
        { name: 'Karballido Staffs Queen Of Hearts', details: ['LOE 2444673', 'NCL-A Carrier'], photo: 'https://www.pedigreedatabase.com/pictures/3059602-1020319.jpg' },
    ],
    [
        { name: 'Karballido Staffs Pomerland Secret Weapon', details: ['LOE 2152001'], photo: 'https://www.pedigreedatabase.com/pictures/2168997-585633.jpg' },
        { name: 'Citadela King Of Ring\'s', details: ['LOE 2023370 - JR 7000592 AST'], photo: 'https://www.pedigreedatabase.com/pictures/1857755-537969.jpg' },
        { name: 'Alpine\'s LBK Living On The Road', details: ['AKC RN 29302101'], photo: 'https://www.pedigreedatabase.com/pictures/2591118-831006.jpg' },
        { name: 'Karballido Staffs Electra Natchios', details: ['LOE 2029126'], photo: 'https://www.pedigreedatabase.com/pictures/1963527-529463.jpg' },
    ],
    [
        { name: 'Cuda\'s Playboy', details: ['ROI 09/51046'], photo: 'https://www.pedigreedatabase.com/pictures/1324056-125516.jpg' },
        { name: 'Or Starlight "Red Mist" King Of Ring\'s', details: ['LOE 2064023 - JR 702392 AST'] },
        { name: 'Don King Of Ring\'s', details: ['JR 76275 AST'], photo: 'https://www.pedigreedatabase.com/pictures/2459568-692778.jpg' },
        { name: 'Francesca Of Eagle Blend', details: ['JR 75920 AST'], photo: 'https://www.pedigreedatabase.com/pictures/1017456-64281.jpg' },
        { name: 'Sbigstaff Enuf Is Enuf For LBK', details: ['AKC RN 20061701'], photo: 'https://www.pedigreedatabase.com/pictures/964721-877023.jpg' },
        { name: 'Alpine\'s Isn\'t She Lovely', details: ['AKC RN 20431405'], photo: 'https://www.pedigreedatabase.com/pictures/1981332-588327.jpg' },
        { name: 'Builder\'s Best Heavenly Rider Long Step', details: ['JR 77655 AST'], photo: 'https://www.pedigreedatabase.com/pictures/818553-43733.jpg' },
        { name: 'Karballido Staffs Quite Easy', details: ['LOE 1914498'], photo: 'https://www.pedigreedatabase.com/pictures/1962459-1034320.jpg' },
    ],
    [
        { name: 'Builder\'s Best Heavenly Rider Long Step', details: ['JR 77655 AST'], photo: 'https://www.pedigreedatabase.com/pictures/818553-43733.jpg' },
        { name: 'Bloody Merry Of Nimiloxus', details: ['ROI 08/90522 - JR 77090 AST'] },
        { name: 'Paton King Of Ring\'s', details: ['JR 78747 AST'] },
        { name: 'Golden Heart Long Step', details: ['JR 78505 AST'] },
        { name: 'Lari Long Step', details: ['JR 75834 AST'] },
        { name: 'Cool Wind Kennel Tara', details: ['JR 75428 AST'] },
        { name: 'Picasso Of Eagle Blend', details: ['JR 75112 AST'] },
        { name: 'Srcky\'s Shady Lady', details: ['JR ... AST'] },
        { name: 'Alpine\'s Rio Grande', details: ['AKC RN 15899501'] },
        { name: 'Castle Rocks Precious Gem', details: ['AKC RN 09183405 - MET 738/H/09'] },
        { name: 'Alpine\'s Ring Of Fire', details: ['AKC RN 18739603'] },
        { name: 'Sindelar\'s Sweet Child O Mine', details: ['AKC RN 14023605'] },
        { name: 'White Head Long Step', details: ['JR 75805 AST'] },
        { name: 'Ko Bo\'s Europa', details: ['MET 9125/06'] },
        { name: 'John Bull Fekete Domino', details: ['MET 9330/06'] },
        { name: 'Karballido Staffs Honey Moon', details: ['LOE 1570621 (LOP 359103)'] },
    ],
];
