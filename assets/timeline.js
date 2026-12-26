/* ──────────────────────────────────────────────────────────────
   TIMELINE — Mykola Kononenko, 1927 to 2001.

   ev  'proven'  a surviving document names Mykola and places him here
       'likely'  inferred from documents about other people, or from
                 the administration he was moving through
       'none'    family memory only; no document found
   docs  record ids from records.js
   fact  [label, value, note] shown as a highlighted line in the step
   pics  record ids whose photographs are shown in the step
   ────────────────────────────────────────────────────────────── */

const LEGEND = [
  ['proven', 'A document names him'],
  ['likely', 'Inferred from other records']
];

const TIMELINE = [

{ ev:'proven', when:'27 June 1927', t:'Born', where:'Bakaieve, Chornobai district, now Cherkasy oblast, Ukraine',
  body:'His United States Social Security entry gives this date, a birthplace of \u201cBakajewo Cho\u2026\u201d, and both parents\u2019 names. The death index and his grave memorial have the same date. His 1944 work card and 1946 camp booklet say 27 January 1927 instead. No Ukrainian birth record has been found.',
  docs:['numident','ssdi','fgMyk','workcard44','rimini46'] },

{ ev:'likely', when:'1927 – 1943', t:'Childhood', where:'Bakaieve',
  body:'No record of him from these years has been found. The 1944 Leipzig list gives the family\u2019s last address in Ukraine as Bakaieve, the village named as his birthplace. The Germans occupied Chornobai on 19 September 1941, when he was 14.',
  docs:['leipzig44'] },

{ ev:'likely', when:'Probably by late September 1943', t:'The family leaves home', where:'Bakaieve, going west',
  body:'Chornobai\u2019s German occupation ended on 27 September 1943, and the family was in German hands in Leipzig by May 1944. So they had most likely left home before the front passed. Whether they were taken or fled, and where they were over the next seven months, is not known.',
  docs:['leipzig44'] },

{ ev:'proven', when:'14 May – 22 June 1944', t:'Transit camp in Leipzig', where:'Riebeckstraße 63, Leipzig',
  body:'The heading of the Leipzig list gives this as the last address of the people on it. Riebeckstraße 63 was the city workhouse, used as Leipzig\u2019s central transit camp for forced labourers. His work card also has him in Germany since 14 May 1944, on transport No. 408.',
  docs:['leipzig44','workcard44'] },

{ ev:'proven', when:'23 June 1944', t:'Registered at an aircraft factory', where:'ATG Works 3, Leipzig-Seehausen',
  body:'Mykola is on line 74 with his parents and sisters, four days before he turned 17. His occupation is given as \u201cH.-Arb.\u201d, most likely Hilfsarbeiter, an unskilled labourer. ATG was a Leipzig arms firm that built aircraft with forced labour. The list has his birth date as 8 October 1927.',
  docs:['leipzig44'] },

{ ev:'likely', when:'Probably summer 1944', t:'Photographed with number tags', where:'ATG workers\u2019 camp, Leipzig',
  body:'Mykola wears tag 289, and one print is stamped WOLA, the name of ATG\u2019s workers\u2019 camps. The man with tag 287 is probably his father, Volodymyr: the two are also two lines apart on the June list, with Marfa between them. Neither photo has a name or date on it.',
  docs:['portrait','portrait287','leipzig44'], pics:['portrait','portrait287'] },

{ ev:'proven', when:'8 August 1944', t:'Still a forced labourer in Leipzig', where:'ATG Maschinenbau, Schönauer Straße 101, Leipzig',
  body:'The Leipzig employment office issued him a work card as an Ostarbeiter, the German label for workers taken from the occupied Soviet lands. He was a metalworker\u2019s helper.',
  docs:['workcard44'], pics:['workcard44'] },

{ ev:'likely', when:'After June 1944', t:'Separated from his mother and sisters', where:'Place not known',
  body:'The family was still together on 23 June 1944. After the war Marfa and Nadia have cards from Augsburg, in the American zone of Germany, while Mykola was held in Italy. Marfa\u2019s card calls her a widow. At some point the photo of the man with tag 287 was sent to him with a note on the back: \u201cKolya, I am sending you a photograph.\u201d It is not signed or dated.',
  docs:['augsMarfa','augsNadia','note287'], pics:['note287'] },

{ ev:'likely', when:'Between August 1944 and May 1945', t:'A soldier on the German side', where:'Unit and place not known',
  body:'His camp booklet of 1946 lists him as an infantry rifleman trained on German weapons, so he became a soldier after his work card was issued and before Germany surrendered. The unit was most likely the Galicia Division of the Waffen-SS, because most of the men at Rimini came from it, but no paper names it. Whether he was forced or volunteered is not known, and nothing found shows that he saw combat.',
  fact:['Trade','Electrical technician','The booklet leaves his post in the army blank, so it does not say whether he did electrical work as a soldier.'],
  docs:['rimini46'] },

{ ev:'likely', when:'May 1945 – 1946', t:'Taken prisoner and held in Italy', where:'Probably Bellaria, then Rimini',
  body:'Most of the men later at Rimini surrendered to the British in Austria in May 1945. They were moved to a camp near Bellaria, on the Italian coast, and in October 1945 to Rimini, a short distance away. If he was with them, this was his route. His own papers first place him in Italy in September 1946.',
  docs:['rimini46'] },

{ ev:'proven', when:'28 September 1946', t:'Prisoner at Rimini', where:'British camp for Ukrainian soldiers, Rimini, Italy',
  body:'The camp issued him booklet No. 8553. He was very likely in the camp\u2019s Youth Battalion, a school unit for the youngest prisoners: one of the officers who signed the booklet, Ensign Mykola Ohliuk, belonged to it, and the other appears to be its commander, Captain Mykhailo Dliaboha. The war had been over for more than a year, but these men were held while the Allies decided what to do with them; the Soviet Union wanted them back. The signpost is from a photo he kept, and the family says he took it. It does not name the camp, but it fits Rimini.',
  fact:['Trade','Electrical technician','As written in the booklet. He told his family that he had learned the trade. It may have been here: the camp opened a technical school on 25 June 1946, and the members of the Youth Battalion all went to school. The book on the camp does not say whether electrical work was taught.'],
  docs:['rimini46','signpost','riminibook'], pics:['rimini46','signpost'] },

{ ev:'likely', when:'29 April – 10 June 1947', t:'Shipped to Britain as a prisoner', where:'Venice to Britain',
  body:'About 8,500 Ukrainians from Rimini were moved to prisoner-of-war camps in Britain. The first group left the camp on 29 April and the last on 10 June, on eight ships from near Venice. He was at Rimini before the move and in a British camp after it. Which ship he took is not known.',
  docs:['rimini46','botesdale48','riminibook'] },

{ ev:'proven', when:'24 August 1948', t:'From prisoner to civilian worker', where:'Prisoner of War Camp 56, Botesdale, Suffolk',
  body:'He signed on as a European Volunteer Worker, agreeing to take the work the Ministry of Labour gave him. The form was stamped at Ipswich and approved by the Home Office. Nothing has been found on where he was sent.',
  docs:['botesdale48'], pics:['botesdale48'] },

{ ev:'proven', when:'April – June 1953', t:'Married Margaret Jones', where:'Leigh, Lancashire',
  body:'The marriage is in the civil index for England and Wales. The full certificate has not been seen; it should give his father\u2019s name, his job and his address.',
  docs:['mar1953'] },

{ ev:'proven', when:'1954', t:'Arrived in New York', where:'On the Queen Elizabeth',
  body:'Mykola and Margaret are both indexed on the ship\u2019s passenger list.',
  docs:['ny1954m','ny1954g'] },

{ ev:'proven', when:'March 1954', t:'Applied for a Social Security number', where:'United States',
  body:'The entry names his parents as Wolodymyr Kononenko and Marfa Mishalow, the same couple who are on the Leipzig list with him.',
  docs:['numident'] },

{ ev:'proven', when:'April 1976', t:'Living in Trenton', where:'Trenton, New Jersey',
  body:'A residence database places him there in April 1976.',
  fact:['Trade, from family memory','Electrical work','The family remembers him doing a lot of electrical work in New Jersey, the trade written in his Rimini booklet 30 years earlier. No job record has been found yet.'],
  docs:['res1976'] },

{ ev:'proven', when:'28 January 2001', t:'Died', where:'Mercer County, New Jersey; buried at Bordentown',
  body:'He was 73. He and Margaret, who died in 2018, share a headstone in Bordentown Cemetery.',
  docs:['ssdi','fgMyk'] }

];
