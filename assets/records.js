/* ──────────────────────────────────────────────────────────────
   RECORDS — the document catalogue.

   Scans are not reproduced here. FamilySearch permits personal use
   only and not republication, and its Cherkasy church-book images
   additionally sit behind a sign-in. Find a Grave photographs belong
   to their contributors. Documents whose originals are held by the
   Arolsen Archives may be published, with the details of living
   people withheld.

   Each entry:
     t     title
     d     date of the document
     r     repository
     u     link to the original
     c     citation
     seen  'original' = read from the document image
           'index'    = taken from the repository's index entry only
     text  transcription, as laid out in the document
     table {head, rows, redacted:[row indexes]}
     note  what the document does and does not establish
   ────────────────────────────────────────────────────────────── */

const FS = 'https://www.familysearch.org/ark:/61903/1:1:';
const AR = 'https://collections.arolsen-archives.org/en/document/';
const FG = 'https://www.findagrave.com/memorial/';
const RL = 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9Y-KSPF-D?i=';

const RECORDS = {

/* ───────────── 1858 revision list ───────────── */
rev1858: {
  t: 'Revision list of the Cossacks of Velyki Kanivtsi, household No. 19',
  d: '16 March 1858',
  r: 'Cherkasy State Regional Archive (ДАЧкО), f. 402, op. 2, spr. 28',
  u: RL + '41',
  c: 'Ревизские сказки казаков м. Великие Каневцы, Белоусовка, Красеновка, 1858. ДАЧкО ф.402 оп.2 спр.28. Filmed by FamilySearch, film 007812557, item 1, image 42.',
  seen: 'original',
  text:
`[Household No. 19, 16 March 1858. Layout and bracketed
 headings added here; names and notes read from the page.]

[MALE PAGE]                                    [earlier] [1858]
─────────────────────────────────────────────────────────────
Василій Ивановъ Кононенко                          41       49
   [same cell] «Взятъ въ 1856 году въ рекруты»
Василія Иванова братъ Никаноръ Ивановъ             40       48
   Никанора сынъ Иванъ            рожд. 1854        —        4
Василія Иванова второй братъ Петръ Ивановъ         21       29
Василія Иванова третій братъ Григорій Ивановъ      14       22
Василія Иванова сестры умершей
   незаконнорожденный сынъ Иванъ
   «рожденъ въ 1853 году»                           —        5

[FEMALE PAGE]
─────────────────────────────────────────────────────────────
Василія Иванова Кононенка мать Евдокія Никитина            58
Его жена [У]ліана(?) Михайлова                             43
Никанора Иванова жена Марія Иванова                        40
   Ея дочери:  Евдокія 10   Марія 8   Анна 7   Феодосія 2
Петра Иванова жена Параскева Семенова                      28
                                        [total females]   8`,
  note:
`<p>This is the document that settles Ivan&rsquo;s parentage, and the single most important line is the sixth: <b>&ldquo;the illegitimate son of the deceased sister of Vasyl Ivanovych&rdquo;</b>, named Ivan, born 1853, aged five. He is kept in the household by his four uncles. His mother is dead and is not named &mdash; the list never names her, and neither does anything else found so far.</p>
<p>He is the only child of that sister entered in the household, so the list shows <b>no brother or sister</b> of his.</p>
<p>The two age columns are the age at the previous revision and the age in 1858. Vasyl carries both a pair of ages and a note that he was taken as a recruit in 1856, which is how the clerk recorded a man who had left the household but still had to be accounted for; the layout of that one cell is hard to read with certainty.</p>`
},

/* ───────────── Velyki Kanivtsi parish registers ───────────── */
bap1877d: {
  t: 'Baptism of Dionisii Kononenko',
  d: '3 October 1877 (old calendar)',
  r: 'Cherkasy State Regional Archive (ДАЧкО), f. 931 — Velyki Kanivtsi parish register',
  u: FS + '6XHR-L2S2',
  c: 'Украина, Черкассы Метрические Книги, 1734-1930. ДАЧкО ф.931. FamilySearch film 007804026, image 25.',
  seen: 'original',
  text:
`Мѣстечка Каневцу козакъ
Григорій Ивановъ Кононенко
и законная жена его Анастасія Иванова`,
  note: `<p>Read from the register itself, and the reason Hryhorii&rsquo;s family can be drawn as a solid line: the entry names him as a Cossack of the village with his lawful wife Anastasiia Ivanivna. Hryhorii was 22 and unmarried in 1858, so unlike his brothers his whole family falls inside the surviving books, which begin in 1877.</p>`
},

bap1877s: {
  t: 'Baptism of Synklitykiia Kononenko',
  d: '2 January 1877 (old calendar)',
  r: 'Cherkasy State Regional Archive (ДАЧкО), f. 931',
  u: FS + '6XHR-GPCX',
  c: 'Украина, Черкассы Метрические Книги, 1734-1930. ДАЧкО ф.931.',
  seen: 'index',
  text:
`Child      Synklitykiia Kononenko
Born       2 January 1877 (old calendar), Velyki Kanivtsi
Father     Petro Ivanovych Kononenko
Mother     Yevfrosyniia`,
  note: `<p>The line to this child is drawn as <i>possible</i> only. Two men named Petro Ivanovych Kononenko lived in Velyki Kanivtsi in 1858 &mdash; the brother in household No. 19 and the head of household No. 214 &mdash; and the entry does not say which one this is. The 1858 wife of the brother in No. 19 was Paraskeva Semenivna, not Yevfrosyniia, so either he remarried or this is the other man.</p>`
},

bap1880a: {
  t: 'Baptism of Ahrypyna Kononenko',
  d: '23 June 1880 (old calendar)',
  r: 'Cherkasy State Regional Archive (ДАЧкО), f. 931',
  u: FS + '6XHR-LHYF',
  c: 'Украина, Черкассы Метрические Книги, 1734-1930. ДАЧкО ф.931.',
  seen: 'index',
  text:
`Child      Ahrypyna Kononenko
Born       23 June 1880 (old calendar), Velyki Kanivtsi
Father     Hryhorii Ivanovych Kononenko
Mother     Anastasiia Ivanivna`,
  note: `<p>Same parents as the 1877 baptism of Dionisii, which is what ties the children of Hryhorii together.</p>`
},

bap1886r: {
  t: 'Baptism of Roman Kononenko',
  d: '1 October 1886 (old calendar)',
  r: 'Cherkasy State Regional Archive (ДАЧкО), f. 931',
  u: FS + '6XC9-5VVF',
  c: 'Украина, Черкассы Метрические Книги, 1734-1930. ДАЧкО ф.931.',
  seen: 'index',
  text:
`Child      Roman Kononenko
Born       1 October 1886 (old calendar), Velyki Kanivtsi
Father     Hryhorii Ivanovych Kononenko
Mother     Nataliia Ivanivna`,
  note: `<p>The father is the same Hryhorii, but the mother is entered as Nataliia Ivanivna rather than Anastasiia. Most likely a second wife; the same patronymic may also mean a clerk&rsquo;s slip. No burial for Anastasiia has been found to settle it.</p>`
},

bap1913m: {
  t: 'Baptism of Mykhailo Romanovych Kononenko',
  d: '7 November 1913 (old calendar)',
  r: 'Cherkasy State Regional Archive (ДАЧкО), f. 931',
  u: FS + '6XC3-M1ZC',
  c: 'Украина, Черкассы Метрические Книги, 1734-1930. ДАЧкО ф.931.',
  seen: 'index',
  text:
`Child      Mykhailo Kononenko
Born       7 November 1913 (old calendar), Velyki Kanivtsi
Father     Roman Hryhorovych Kononenko
Mother     Maryna Yakivna`,
  note: `<p>The only child of the generation after Hryhorii&rsquo;s that the registers show. Everything beyond this point in that branch is lost: the village has no indexed marriages at all, so the daughters cannot be followed past their maiden surname.</p>`
},

bap1878t: {
  t: 'Baptism of Tetiana Kononenko',
  d: '12 January 1878 (old calendar)',
  r: 'Cherkasy State Regional Archive (ДАЧкО), f. 931',
  u: FS + '6XHR-KQ38',
  c: 'Украина, Черкассы Метрические Книги, 1734-1930. ДАЧкО ф.931.',
  seen: 'index',
  text:
`Child      Tetiana Kononenko
Born       12 January 1878 (old calendar), Velyki Kanivtsi
Father     Ivan Kononenko
Mother     Melania Ivanivna`,
  note: `<p>The eldest of the three children of Ivan and Melania. The three are held together by the same parents and the same godmother, Yuliania Ivanivna born Kikot.</p>`
},

bap1880t: {
  t: 'Baptism of Trokhym Kononenko',
  d: '14 April 1880 (old calendar)',
  r: 'Cherkasy State Regional Archive (ДАЧкО), f. 931',
  u: FS + '6XHR-WP3W',
  c: 'Украина, Черкассы Метрические Книги, 1734-1930. ДАЧкО ф.931.',
  seen: 'index',
  text:
`Child      Trokhym Kononenko
Born       14 April 1880 (old calendar), Velyki Kanivtsi
Father     Ivan Kononenko (noted as born out of wedlock)
Mother     Melania Ivanivna
Godmother  Yuliania Ivanivna, born Kikot`,
  note: `<p>One of the two records that mark Ivan himself as born out of wedlock &mdash; the detail that matches him to the five-year-old in household No. 19 of the 1858 list, and keeps him apart from his cousin Ivan, born 1854 in marriage to Nykanor.</p>`
},

bap1893v: {
  t: 'Baptism of Volodymyr Kononenko',
  d: '13 July 1893 (old calendar) · 25 July modern',
  r: 'Cherkasy State Regional Archive (ДАЧкО), f. 931',
  u: FS + '6XC9-KC7H',
  c: 'Украина, Черкассы Метрические Книги, 1734-1930. ДАЧкО ф.931.',
  seen: 'index',
  text:
`Child      Volodymyr Kononenko
Born       13 July 1893 (old calendar), Velyki Kanivtsi
Father     Ivan Kononenko (noted as born out of wedlock)
Mother     Melania Ivanivna
Godmother  Yuliania Ivanivna, born Kikot`,
  note:
`<p>Probably Mykola&rsquo;s father. The name, village, year and month of birth fit the Wladimir Kononenko on the 1944 Leipzig list, who gave 15 July 1893 and &ldquo;Kaniwzi&rdquo;.</p>
<p>Nothing yet ties this boy <i>directly</i> to the man who married Marfa Mishalow, which is why the line from Ivan to Volodymyr is drawn as likely rather than certain.</p>`
},

bap1901y: {
  t: 'Baptism of Yevpraksia Kononenko',
  d: '11 January 1901 (old calendar)',
  r: 'Cherkasy State Regional Archive (ДАЧкО), f. 931',
  u: FS + '6XC7-X9HL',
  c: 'Украина, Черкассы Метрические Книги, 1734-1930. ДАЧкО ф.931.',
  seen: 'index',
  text:
`Child      Yevpraksia Kononenko
Born       11 January 1901 (old calendar), Velyki Kanivtsi
Mother     Tetiana Kononenko`,
  note: `<p>Born a year before Tetiana&rsquo;s marriage to Petro Konets, and carrying her surname, so most likely her daughter born before that marriage.</p>`
},

mar1902: {
  t: 'Marriage of Tetiana Kononenko and Petro Konets',
  d: '18 January 1902 (old calendar)',
  r: 'Cherkasy State Regional Archive (ДАЧкО), f. 931',
  u: FS + '6XCM-9S36',
  c: 'Украина, Черкассы Метрические Книги, 1734-1930. ДАЧкО ф.931.',
  seen: 'index',
  text:
`Groom      Petro Fedorovych Konets, born about 1867, a widower
Bride      Tetiana Kononenko
Married    18 January 1902 (old calendar)`,
  note: `<p>Petro brought a son, Kuzma, born 1899, from his first marriage. Two men named Konets who were born in the district and died in the war may be sons of this marriage; both are set out under <i>Possible relatives</i> on the tree page.</p>`
},

bap1890h: {
  t: 'Baptism of Hlykeriia Skrypka',
  d: '12 May 1890 (old calendar)',
  r: 'Cherkasy State Regional Archive (ДАЧкО), f. 931 — Lykholity',
  u: FS + '6XC3-SKHM',
  c: 'Украина, Черкассы Метрические Книги, 1734-1930. ДАЧкО ф.931.',
  seen: 'index',
  text:
`Child      Hlykeriia Skrypka
Born       12 May 1890 (old calendar), Lykholity
Father     Kodrat`,
  note: `<p>Trokhym&rsquo;s wife. Her village, Lykholity, is where they married in 1910.</p>`
},

mar1910: {
  t: 'Marriage of Trokhym Kononenko and Hlykeriia Skrypka',
  d: '14 February 1910',
  r: 'Cherkasy State Regional Archive (ДАЧкО), f. 931 — Lykholity',
  u: FS + '6XH1-PSLB',
  c: 'Украина, Черкассы Метрические Книги, 1734-1930. ДАЧкО ф.931.',
  seen: 'index',
  text:
`Groom      Trokhym Kononenko
Bride      Hlykeriia Kodrativna Skrypka
Married    14 February 1910, Lykholity
Witness    Artemii Romanenko`,
  note: `<p>The witness matters. Artemii Romanenko married an Anna Ivanivna Kononenko in 1901, and his standing as a witness here is the thread that suggests Anna may be another sister of Trokhym &mdash; suggestive, not proof.</p>`
},

bap1913a: {
  t: 'Baptism of Anna Kononenko',
  d: '16 July 1913 (old calendar)',
  r: 'Cherkasy State Regional Archive (ДАЧкО), f. 931',
  u: FS + '6XC3-3QH1',
  c: 'Украина, Черкассы Метрические Книги, 1734-1930. ДАЧкО ф.931.',
  seen: 'index',
  text:
`Child      Anna Kononenko
Born       16 July 1913 (old calendar), Velyki Kanivtsi
Father     Trokhym Kononenko, a soldier
Mother     Hlykeriia Kodrativna`,
  note: `<p>The entry records Trokhym as a soldier, which places him in the army in 1913, the year before the war.</p>`
},

bap1913i: {
  t: 'Baptism of Iryna Myshelova',
  d: '8 May 1913 (old calendar)',
  r: 'Cherkasy State Regional Archive (ДАЧкО) — Chornobai',
  u: FS + '6XC9-149W',
  c: 'Украина, Черкассы Метрические Книги, 1734-1930. ДАЧкО.',
  seen: 'index',
  text:
`Child      Iryna Myshelova
Born       8 May 1913 (old calendar), Chornobai
Father     Trokhym Vasylovych Myshelov
Mother     Kateryna Moiseivna`,
  note: `<p>On the Mishalow side. The surname is spelled several ways in the Chornobai books, and several local men named Vasyl shared it, so this branch is drawn as possible rather than proven.</p>`
},

/* ───────────── Arolsen Archives ───────────── */
leipzig44: {
  t: 'Police registration list, ATG Works 3, Leipzig-Seehausen',
  d: '23 June 1944',
  r: 'Arolsen Archives',
  u: AR + '71019687',
  c: 'Lists of names and correspondence of the community of Seehausen, reference code 10006802, DocID 71019687, ITS Digital Archive, Arolsen Archives.',
  seen: 'original',
  head: 'Werk 3 · Polizeiliche Anmeldung · Zugezogen am 23.6.44 nach Leipzig-Seehausen A.T.G. · Letzte Wohnung in Leipzig: Riebeckstr. 63 (v. 14.5.–22.6.)',
  table: {
    head: ['Nr.', 'Name', 'Familienstand', 'Beruf', 'Geburtstag, Geburtsort', 'Letzter Wohnort i. d. Ukraine'],
    rows: [
      ['72', 'Kononenko, Wladimir', 'verh.', 'H.-Arb.', '15.7.1893, Kaniwzi', 'Bakajewa'],
      ['73', 'Kononenko geb. Mischalowa, Marfa', 'verh.', 'H.-Arb.', '20.9.1897, Poltawa', 'Bakajewa'],
      ['74', 'Kononenko, Nikolaj', 'led.', 'H.-Arb.', '8.10.1927, Poltawa', 'Bakajewa'],
      ['75', 'Kononenko, Nadja', 'led.', '—', '30.9.1935, Poltawa', 'Bakajewa'],
      ['76', 'Kononenko, Sanja', 'led.', 'H.-Arb.', '5.8.1930, Poltawa', 'Bakajewa'],
      ['77', 'A living person', '', '', 'withheld', '']
    ],
    redacted: [5]
  },
  note:
`<p>One household on a police registration for <b>ATG Works 3</b>. Ditto marks on the page are written out here.</p>
<p><b>The factory.</b> ATG, Allgemeine Transportanlagen, was a Leipzig arms firm that built aircraft with forced labour. The Leipzig forced labour memorial&rsquo;s map puts its Works III on Seehausener Stra&szlig;e, at Mockau airfield.</p>
<p><b>The address before it.</b> From 14 May to 22 June 1944 they had been at Riebeckstra&szlig;e 63, the city workhouse, which served as Leipzig&rsquo;s central transit camp for forced labourers. So the family was in Leipzig by mid-May 1944.</p>
<p><b>The work.</b> <i>H.-Arb.</i> most likely stands for <i>Hilfsarbeiter</i>, unskilled labourer. It is entered for both parents, for Mykola, who was days short of 17, and for Sanja, who was 13 or 14.</p>
<p><b>The dates.</b> The birth dates given for all five differ from the ones used on the tree. Why is not known.</p>`
},

augsMarfa: {
  t: 'Registration card, Augsburg — Marfa Kononenko',
  d: 'Post-war, American zone',
  r: 'Arolsen Archives',
  u: AR + '73049268',
  c: 'DocID 73049268, ITS Digital Archive, Arolsen Archives.',
  seen: 'index',
  note: `<p>Marfa at Augsburg, in the American occupation zone, after the war. The card calls her a <b>widow</b>, the only sign found so far of what became of Volodymyr, who is on the Leipzig list of June 1944.</p>`
},

augsNadia: {
  t: 'Registration card, Augsburg — Nadia Kononenko',
  d: 'Post-war, American zone',
  r: 'Arolsen Archives',
  u: AR + '73049338',
  c: 'DocID 73049338, ITS Digital Archive, Arolsen Archives.',
  seen: 'index',
  note: `<p>Nadia&rsquo;s own card gives Dubynka as her birthplace. Her mother&rsquo;s card says Chornobai and her obituary says Poltava.</p>`
},

idAlex: {
  t: 'Identity card — Alexandra Kononenko',
  d: 'Post-war',
  r: 'Arolsen Archives',
  u: AR + '68043691',
  c: 'DocID 68043691, ITS Digital Archive, Arolsen Archives.',
  seen: 'index',
  note: `<p>Alexandra is the <i>Sanja</i> of the 1944 list, where her birth date is given as 5 August 1930. The tree uses 18 March 1930.</p>`
},

/* ───────────── England ───────────── */
mar1953: {
  t: 'Marriage index entry, Leigh, Lancashire',
  d: 'April to June 1953',
  r: 'FreeBMD, index to the civil registers of England and Wales',
  u: 'https://www.freebmd.org.uk/cgi/search.pl',
  c: 'England and Wales marriage index, June quarter 1953, Leigh, vol. 10d, page 2.',
  seen: 'index',
  text:
`Groom      Mykola Kononenko
Bride      Margaret Jones
Registered April to June 1953, Leigh, Lancashire
Reference  vol. 10d, page 2`,
  note: `<p>The index gives no birthplace or parents. The full certificate, from the General Register Office, should give his father&rsquo;s name, his job and his address.</p>`
},

/* ───────────── United States ───────────── */
numident: {
  t: 'Social Security application — Mykola Kononenko',
  d: 'Applied March 1954',
  r: 'United States Social Security Administration (NUMIDENT)',
  u: FS + '6K96-FRYQ',
  c: 'United States, Social Security Numerical Identification Files (NUMIDENT), 1936-2007. FamilySearch ark 1:1:6K96-FRYQ.',
  seen: 'index',
  text:
`Name            Mykola Kononenko
Sex             Male
Born            27 June 1927,  Bakajewo Cho*
Application     March 1954
Death           28 January 2001
Residence       Trenton, Mercer, New Jersey
Father          Wolodymyr Kononenko
Mother          Marfa Mishalow`,
  note:
`<p>An index entry made from Social Security files. It gives his birthplace as <b>Bakajewo Cho&hellip;</b>, which fits Bakaieve in Chornobai district, and names <b>both parents</b>. That ties the man buried at Bordentown to line 74 of the Leipzig list, which has the same parents and the same village.</p>
<p>It gives his birth date as 27 June 1927, where the Leipzig list has 8 October. The index has no image, so the original form has not been seen.</p>`
},

ny1954m: {
  t: 'Passenger list, New York — Mykola Kononenko',
  d: '1954',
  r: 'United States National Archives',
  u: FS + '2HWN-WYN',
  c: 'New York, New York Passenger and Crew Lists, 1909, 1925-1958. FamilySearch ark 1:1:2HWN-WYN.',
  seen: 'index',
  text:
`Name          Mykola Kononenko
Immigration   1954,  New York City, New York
Birth         Ukraine
Ship          Queen Elizabeth`,
  note: `<p>Mykola and Margaret are both indexed as arriving in New York on the <i>Queen Elizabeth</i> in 1954. They had married at Leigh in 1953. The index does not give the sailing date or port of departure.</p>`
},

ny1954g: {
  t: 'Passenger list, New York — Margaret Kononenko',
  d: '1954',
  r: 'United States National Archives',
  u: FS + '2HWN-WYJ',
  c: 'New York, New York Passenger and Crew Lists, 1909, 1925-1958. FamilySearch ark 1:1:2HWN-WYJ.',
  seen: 'index',
  text:
`Name          Margaret Kononenko
Immigration   1954,  New York City, New York
Birth         Britain
Ship          Queen Elizabeth`,
  note: `<p>Margaret is indexed on the same ship in the same year as Mykola, already under his surname.</p>`
},

res1976: {
  t: 'Residence record — Trenton, New Jersey',
  d: 'April 1976',
  r: 'United States residence database',
  u: FS + '6YM3-WBTS',
  c: 'United States, Residence Database, 1970-2024. FamilySearch ark 1:1:6YM3-WBTS.',
  seen: 'index',
  text:
`Name        Mykola Kononenko
Residence   April 1976,  Trenton, Mercer, New Jersey
Birth       June 1927`,
  note: `<p>Places him in Trenton in April 1976.</p>`
},

ssdi: {
  t: 'Social Security Death Index — Mykola Kononenko',
  d: '28 January 2001',
  r: 'United States Social Security Administration',
  u: FS + 'JKT2-BNP',
  c: 'United States, Social Security Death Index. FamilySearch ark 1:1:JKT2-BNP.',
  seen: 'index',
  text:
`Name     Mykola Kononenko
Born     27 June 1927
Died     28 January 2001,  Mercer, New Jersey`,
  note: `<p>The death index has the same birth date, 27 June 1927, as his Social Security entry and his grave memorial.</p>`
},

fgMyk: {
  t: 'Grave — Bordentown Cemetery, New Jersey',
  d: 'Died 28 January 2001',
  r: 'Find a Grave',
  u: FG + '287845928/mykola-kononenko',
  c: 'Find a Grave memorial 287845928, Bordentown Cemetery, Burlington County, New Jersey.',
  seen: 'index',
  text:
`Mykola Kononenko
27 June 1927  —  28 January 2001
Bordentown Cemetery, Burlington County, New Jersey`,
  note: `<p>He and Margaret, who died on 21 January 2018, share a headstone. The photograph on the memorial page belongs to the contributor who took it and is not reproduced here; the link opens it.</p>`
},

fgMarfa: {
  t: 'Grave — Marfa Schpatschenko',
  d: 'Died 10 September 1987',
  r: 'Find a Grave',
  u: FG + '69311204/marfa-schpatschenko',
  c: 'Find a Grave memorial 69311204, Morrisville Cemetery, Pennsylvania.',
  seen: 'index',
  text:
`Marfa Schpatschenko,  born Mishalow,  formerly Kononenko
28 August 1897  —  10 September 1987
Morrisville Cemetery, Pennsylvania`,
  note: `<p>Buried under the surname of her second husband, Semen Schpatschenko. The 1944 Leipzig list gives her birth date as 20 September 1897 instead.</p>`
}

};
