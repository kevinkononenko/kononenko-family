/* ──────────────────────────────────────────────────────────────
   TIMELINE — Mykola Kononenko, 1927 to 2001.

   ev  'proven'  a surviving document names Mykola and places him here
       'likely'  inferred from documents about other people, or from
                 the administration he was moving through
       'none'    family memory only; no document found
   docs  record ids from records.js
   ────────────────────────────────────────────────────────────── */

const LEGEND = [
  ['proven', 'A document names him'],
  ['likely', 'Inferred from other records'],
  ['none', 'Family memory only — no document']
];

const TIMELINE = [

{ ev:'proven', when:'27 June 1927', t:'Born', where:'Bakaieve, Chornobai district, now Cherkasy oblast, Ukraine',
  body:'His United States Social Security entry gives this date, a birthplace of \u201cBakajewo Cho\u2026\u201d, and both parents\u2019 names. The death index and his grave memorial have the same date. No Ukrainian birth record has been found.',
  docs:['numident','ssdi','fgMyk'] },

{ ev:'likely', when:'1927 – 1943', t:'Childhood', where:'Bakaieve',
  body:'No record of him from these years has been found. The 1944 Leipzig list gives the family\u2019s last address in Ukraine as Bakaieve, the village named as his birthplace. The Germans occupied Chornobai on 19 September 1941, when he was 14.',
  docs:['leipzig44'] },

{ ev:'likely', when:'Probably by late September 1943', t:'The family leaves home', where:'Bakaieve, going west',
  body:'Chornobai\u2019s German occupation ended on 27 September 1943, and the family was in German hands in Leipzig by May 1944. So they had most likely left home before the front passed. Whether they were taken or fled, and where they were over the next seven months, is not known.',
  docs:['leipzig44'] },

{ ev:'proven', when:'14 May – 22 June 1944', t:'Transit camp in Leipzig', where:'Riebeckstraße 63, Leipzig',
  body:'The heading of the Leipzig list gives this as the last address of the people on it. Riebeckstraße 63 was the city workhouse, used as Leipzig\u2019s central transit camp for forced labourers.',
  docs:['leipzig44'] },

{ ev:'proven', when:'23 June 1944', t:'Registered at an aircraft factory', where:'ATG Works 3, Leipzig-Seehausen',
  body:'Mykola is on line 74 with his parents and sisters, four days before he turned 17. His occupation is given as \u201cH.-Arb.\u201d, most likely Hilfsarbeiter, an unskilled labourer. ATG was a Leipzig arms firm that built aircraft with forced labour. The list has his birth date as 8 October 1927.',
  docs:['leipzig44'] },

{ ev:'none', when:'After June 1944', t:'Building tanks in Italy', where:'Italy, place not known',
  body:'This is family memory. No document placing him in Italy has been found.' },

{ ev:'likely', when:'After June 1944', t:'Separated from his mother and sisters', where:'Place not known',
  body:'The family was still together on 23 June 1944. After the war Marfa and Nadia have cards from Augsburg, in the American zone of Germany, and Mykola went to England. Marfa\u2019s card calls her a widow.',
  docs:['augsMarfa','augsNadia'] },

{ ev:'none', when:'1945 – 1947', t:'The missing years', where:'Not known',
  body:'Nothing has been found for these years. A displaced-person registration form, if one survives, would be the best source, because it asked where a person had lived and worked.' },

{ ev:'likely', when:'About 1947 – 1948', t:'To Britain', where:'England',
  body:'No record of his arrival has been found. Britain recruited displaced people for coal mining and other industries from 1947, and about 21,000 Ukrainians came that way, most of them in late 1947 and early 1948. A Ukrainian miner at Astley fits that scheme.' },

{ ev:'none', when:'About 1948 – 1954', t:'Coal miner at Astley', where:'Astley Green Colliery, Lancashire',
  body:'Family memory. The setting fits: in November 1948 Parliament was told that about 450 European workers lived at the Scotia South hostel in Lowton, and that most people there worked at Astley Green. His own colliery or hostel record has not been found.' },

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
  docs:['res1976'] },

{ ev:'proven', when:'28 January 2001', t:'Died', where:'Mercer County, New Jersey; buried at Bordentown',
  body:'He was 73. He and Margaret, who died in 2018, share a headstone in Bordentown Cemetery.',
  docs:['ssdi','fgMyk'] }

];
