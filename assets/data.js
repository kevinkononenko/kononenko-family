/* ──────────────────────────────────────────────────────────────
   DATA — the people, the links between them, and the conflicts.

   A card is  [id, colour, gridRow, gridColumn, [people…]]
     colour   'k' Kononenko · 'm' Mishalow · 'me' Mykola · 'gap' unknown
     a plain string among the people is a caption between them

   A person is P(name, secondLine, born, died, buried, note, links)
     links are [label, url, recordId?] — a recordId adds a Doc button

   L(name, note) is a living person: named, nothing else.

   A link is [from, [children], style]
     style  0 on record · 1 likely · 2 possible
     'a+b'  drops the line from between two cards
   ────────────────────────────────────────────────────────────── */

const U = 'Not known';
const P = (n, s, b, d, g, t, l) => ({ n, s, b, d, g, t, l });
const L = (n, t) => ({ n, live: 1, t });

const cards = [

['tro','m',1,'8/10',[
  P('Trokhym Mishalo','Трохим Мішало',U,U,0,"Known only from his son's patronymic, Trokhymovych.")]],

['iko','k',1,'1/4',[
  P('Ivan Kononenko','Іван Кононенко · the elder',U,U,0,'Named only as the father of the Kononenko brothers in household No. 19 of the 1858 revision list of Velyki Kanivtsi.'),
  'Married, date not known',
  P('Yevdokiia Nykytivna','Євдокія Никитина','About 1800',U,0,'Aged 58 and living with her sons in March 1858.'),
  'Daughter',
  P('A daughter','Name not recorded',U,'Before 1858',0,'The 1858 list calls the boy Ivan the illegitimate son of the dead sister of Vasyl, Nykanor, Petro and Hryhorii Kononenko. She is not named.',[['1858 revision list',RL+'41','rev1858']])]],

['unv','k',2,'4/5',[
  P('Vasyl Ivanovych Kononenko','Василь · uncle of Ivan','About 1809',U,0,'Head of household No. 19. Entered as 49 in 1858, with a note in the same cell that he was taken for the army in 1856.',[['1858 revision list',RL+'41','rev1858']]),
  'Married, date not known',
  P('Uliana Mykhailivna','Уляна Михайлівна · given name hard to read','About 1815',U,0,'Aged 43 and alive in 1858; she is one of the eight women the household totals. No children of theirs are recorded.')]],

['unn','k',2,'5/6',[
  P('Nykanor Ivanovych Kononenko','Никанор · uncle of Ivan','About 1810',U),
  'Married, date not known',
  P('Mariia Ivanivna','Марія Іванівна','About 1818',U),
  'Their five children, in 1858',
  P('Yevdokiia Kononenko','Євдокія','About 1848',U),
  P('Mariia Kononenko','Марія','About 1850',U),
  P('Anna Kononenko','Анна','About 1851',U),
  P('Ivan Kononenko','Іван','1854',U,0,'A second Ivan Kononenko of the village born in the 1850s.'),
  P('Feodosiia Kononenko','Феодосія','About 1856',U)]],

['unp','k',2,'6/7',[
  P('Petro Ivanovych Kononenko','Петро · uncle of Ivan','About 1829',U),
  'Married before 1858',
  P('Paraskeva Semenivna','Параскева Семенівна','About 1830',U,0,'No children yet in March 1858.'),
  'Daughter, possible',
  P('Synklitykiia Kononenko','Синклітикія','2 Jan 1877 (old calendar), Velyki Kanivtsi',U,0,'Her father is a Petro Ivanovych Kononenko whose wife was Yevfrosyniia. Another man of that name kept household No. 214.',[['Baptism',FS+'6XHR-GPCX','bap1877s']])]],

['ung','k',2,'7/8',[
  P('Hryhorii Ivanovych Kononenko','Григорій · uncle of Ivan','About 1836',U,0,'Aged 22 and unmarried in 1858, so his whole family falls inside the surviving registers.'),
  'Married, date not known',
  P('Anastasiia Ivanivna','Анастасія Іванівна',U,U),
  'Their children',
  P('Dionisii Kononenko','Діонісій','3 Oct 1877 (old calendar), Velyki Kanivtsi',U,0,0,[['Baptism',FS+'6XHR-L2S2','bap1877d']]),
  P('Ahrypyna Kononenko','Агрипина','23 Jun 1880 (old calendar), Velyki Kanivtsi',U,0,0,[['Baptism',FS+'6XHR-LHYF','bap1880a']]),
  P('Anna Kononenko','Анна','About 1884','27 Mar 1886 (old calendar)'),
  P('Roman Kononenko','Роман','1 Oct 1886 (old calendar), Velyki Kanivtsi',U,0,'His mother is entered as Nataliia Ivanivna, probably a second wife.',[['Baptism',FS+'6XC9-5VVF','bap1886r']])]],

['rom','k',3,'6/7',[
  P('Mykhailo Romanovych Kononenko','Михайло Кононенко','7 Nov 1913 (old calendar), Velyki Kanivtsi',U,0,'Son of Roman and Maryna Yakivna. The only child of the next generation the registers show.',[['Baptism',FS+'6XC3-M1ZC','bap1913m']])]],

['ik','k',2,'2/4',[
  P('Ivan Kononenko','Іван Кононенко','1853, Velyki Kanivtsi (likely)',U,0,'Cossack of Velyki Kanivtsi. The 1880 and 1893 baptisms both mark him as born out of wedlock. In the 1858 revision list a five-year-old Ivan, born 1853, is entered in household No. 19 as the son of a dead unmarried sister, kept by her four brothers.',[['1880 baptism',FS+'6XHR-WP3W','bap1880t'],['1893 baptism',FS+'6XC9-KC7H','bap1893v'],['1858 revision list',RL+'41','rev1858']]),
  'Married, date not known',
  P('Melania Ivanivna','Меланія Іванівна · maiden name perhaps Kikot',U,U)]],

['vas','m',2,'8/10',[
  P('Vasyl Trokhymovych Mishalo','Василь Трохимович Мішало · later Mishalov',U+'; lived in Chornobai','In exile in Georgia, date not known (per his grandson Yurii)',0,'Branded a "kulak" for owning two cows. Exiled to Siberia, walked back, then exiled again to the Caucasus.',[["Yurii's interview",'https://catalogue.nla.gov.au/catalog/6386244'],["Victor's interview",'https://catalogue.nla.gov.au/catalog/6333317']]),
  'Married, date not known',
  P('Odarka (Daria) Parolys','Одарка Пароліс',U,U)]],

['tet','k',3,'1/2',[
  P('Tetiana Kononenko','Тетяна Кононенко','12 Jan 1878 (old calendar), Velyki Kanivtsi',U,0,0,[['Baptism',FS+'6XHR-KQ38','bap1878t']]),
  'Daughter before marriage (likely)',
  P('Yevpraksia Kononenko','Євпраксія','11 Jan 1901 (old calendar), Velyki Kanivtsi',U,0,0,[['Baptism',FS+'6XC7-X9HL','bap1901y']]),
  'Married 18 Jan 1902 (likely)',
  P('Petro Fedorovych Konets','Петро Конець','About 1867',U,0,'A widower with a son, Kuzma, born 1899. Two possible sons with Tetiana are described below the tree.',[['Marriage',FS+'6XCM-9S36','mar1902']])]],

['trk','k',3,'2/3',[
  P('Trokhym Kononenko','Трохим Кононенко','14 Apr 1880 (old calendar), Velyki Kanivtsi',U,0,'A soldier in 1913.',[['Baptism',FS+'6XHR-WP3W','bap1880t']]),
  'Married 14 Feb 1910, Lykholity',
  P('Hlykeriia Kodrativna Skrypka','Гликерія Скрипка','12 May 1890 (old calendar), Lykholity',U,0,0,[['Baptism',FS+'6XC3-SKHM','bap1890h'],['Marriage',FS+'6XH1-PSLB','mar1910']]),
  'Daughter',
  P('Anna Kononenko','Анна','16 Jul 1913 (old calendar), Velyki Kanivtsi',U,0,0,[['Baptism',FS+'6XC3-3QH1','bap1913a']])]],

['vol','k',3,'3/4',[
  P('Volodymyr Kononenko','Володимир Кононенко · Wladimir','13 Jul 1893 (old calendar; 25 Jul modern), Velyki Kanivtsi','After 23 Jun 1944, place not known',0,'Married Marfa about 1915–25, place not known. A portrait with number tag 287, probably of him, is on the page about Mykola\u2019s path.',[['Baptism',FS+'6XC9-KC7H','bap1893v'],['1944 list',AR+'71019687','leipzig44']])]],

['mar','m',3,'4/5',[
  P('Marfa Vasylivna Mishalow','Марфа Мішалова · Kononenko, Schpatschenko','28 Aug 1897, Chornobai','10 Sep 1987, Trenton, New Jersey','Morrisville Cemetery, Pennsylvania',0,[['Grave',FG+'69311204/marfa-schpatschenko','fgMarfa'],['Augsburg card',AR+'73049268','augsMarfa']])]],

['sem','',3,'5/6',[
  P('Semen Schpatschenko',"Marfa's second husband",'About 1887, Ukraine','3 Apr 1955, Trenton, New Jersey','Riverview Cemetery, Trenton',0,[['Grave',FG+'226004527/semen-schpatschenko']])]],

['mko','m',3,'7/9',[
  P('Marko Vasylovych Mishalow','Марко Мішалов · botanist and bandura player','26 Apr 1903, Chornobai','Aug 1995, Sydney, Australia','Rookwood Cemetery, Sydney',0,[['Encyclopedia','https://esu.com.ua/article-68015'],['Grave',FG+'189266258/marko-mishalow']]),
  'Married about 1926–28, probably Berezotocha',
  P('Domna Pohudina','Домна Погудіна · chemist, of Russian origin',U,U+'; stayed in Ukraine',0,'Came from Leningrad to recover from tuberculosis. Her parents, village shopkeepers, were exiled to Siberia, where her father died.',[["Yurii's interview",'https://catalogue.nla.gov.au/catalog/6386244']])]],

['trv','m',3,'9/11',[
  P('Trokhym Vasylovych Myshelov','Трохим Мишелов',U,U),
  'Married before 1913',
  P('Kateryna Moiseivna','Катерина Мойсеївна','About 1888',U)]],

['vav','m',3,'11/12',[
  P('Vasyl Vasylovych Myshalov','Василь Мишалов','About 1899',U),
  'Married before 1923',
  P('Anna Petrivna','Ганна Петрівна','About 1899',U)]],

['iva','',4,'1/2',[
  P('Ivan (John) Kononenko','Іван Кононенко','Not known','Before Mar 2025, place not known',0,'Birth order not known.')]],

['myk','me',4,'2/3',[
  P('Mykola Kononenko','Микола Кононенко','27 Jun 1927, Bakaieve','28 Jan 2001; last lived in Mercer County, New Jersey','Bordentown Cemetery, New Jersey','On 23 June 1944 he was registered as Nikolaj, a labourer at the ATG aircraft works in Leipzig-Seehausen, with his parents and three sisters. He was still there that August. By September 1946 he was a prisoner at Rimini, Italy, listed as an infantryman and, by trade, an electrical technician, and in August 1948 he left a prisoner-of-war camp in Suffolk as a civilian worker. His US Social Security entry gives his birthplace as Bakajewo and names both parents. The family remembers him doing a lot of electrical work in New Jersey.',[['Grave',FG+'287845928/mykola-kononenko','fgMyk'],['1944 list',AR+'71019687','leipzig44'],['Social security',FS+'6K96-FRYQ','numident'],['1954 arrival',FS+'2HWN-WYN','ny1954m']]),
  'Married April–June 1953, Leigh, Lancashire',
  P('Margaret Jones',0,'2 Aug 1931, Liverpool (per family)','21 Jan 2018, place not found','Bordentown Cemetery, New Jersey',0,[['Marriage','https://www.freebmd.org.uk/cgi/search.pl','mar1953'],['Grave',FG+'287845943/margaret-kononenko'],['1954 arrival',FS+'2HWN-WYJ','ny1954g']])]],

['ale','',4,'3/4',[
  P('Alexandra Kononenko','Олександра · Lewchenko','18 Mar 1930, Chornobai','20 Apr 2011, Bucks County, Pennsylvania','St. Andrew Cemetery, South Bound Brook, New Jersey',0,[['Grave',FG+'213138114'],['ID card',AR+'68043691','idAlex']]),
  'Married 1950',
  P('Paul Lewchenko','Son of Ihnat and Maria (Dadachko) Lewchenko','1924, Poltava','14 Apr 2019, Langhorne, Pennsylvania','St. Andrew Cemetery, South Bound Brook',0,[['Obituary',FS+'61JK-GWCK']])]],

['nad','',4,'4/5',[
  P('Nadia Kononenko','Надія · Kirichenko','4 Jun 1936, Chornobai or Dubynka','6 Mar 2025, Yardley, Pennsylvania','Morrisville Cemetery, Pennsylvania',0,[['Obituary','https://www.koschekmancusofuneralhome.com/obituaries/Nadia-Kirichenko?obId=38291141'],['Augsburg card',AR+'73049338','augsNadia']]),
  'Married, date not known',
  P('Vladimir (Walter) Kirichenko',0,U,'Before Jun 2012, place not found')]],

['nin','',4,'5/6',[
  L('Nina Kononenko','Ніна · Pluznyk'),
  'Married',
  L('Victor Pluznyk')]],

['bro','gap',4,'6/7',[
  P('Two more brothers','Names not known',U,'Both before Mar 2025',0,0,[["Nadia's obituary",'https://www.koschekmancusofuneralhome.com/obituaries/Nadia-Kirichenko?obId=38291141']])]],

['yur','m',4,'7/8',[
  P('Yurii (George) Mishalow','Юрій Мішалов · engineer','1928, Berezotocha, near Lubny','19 Sep 2020, Sydney, Australia','Rookwood Cemetery, Sydney',0,[['Grave',FG+'251616197'],['Interview','https://catalogue.nla.gov.au/catalog/6386244']]),
  'Married 1958',
  P('Liudmyla Vorotniuk','Людмила Воротнюк · nurse','1938, Dubrovytsia, Rivne region','1998, place not found')]],

['vik','m',4,'8/9',[
  P('Viktor Mishalov','Віктор Мішалов','After 1928, place not known',U+'; stayed in Ukraine',0,'He and his mother were wrongly reported killed by a grenade during the war.')]],

['iry','m',4,'9/10',[
  P('Iryna Myshelova','Ірина','8 May 1913 (old calendar), Chornobai',U,0,0,[['Baptism',FS+'6XC9-149W','bap1913i']])]],

['oks','m',4,'10/11',[
  P('Oksana','Оксана','9 Mar 1924, Chornobai',U,0,"Kateryna's daughter. No father named.")]],

['vv2','m',4,'11/12',[
  P('Vasyl Myshalov','Василь','24 Apr 1923, Chornobai',U)]],

['mkd','gap',5,'2/3',[
  { n: "Mykola and Margaret's children", t: 'Space for the family to add names.' }]],

['alk','',5,'3/4',[
  P('Olga Grozio',0,'26 Oct 1951, Trenton, New Jersey','16 Apr 2025, Thomas Jefferson University Hospital',0,0,[['Obituary','https://www.tributearchive.com/obituaries/42081348/olga-grozio/roebling/new-jersey/koschek-mancuso-funeral-home']]),
  L('Victor Lewchenko','Wife Rita'),
  L('Nina Decker','Husband Patrick Decker')]],

['nak','',5,'4/5',[
  P('Alexander Kirichenko',0,U,'Before Jun 2012, place not found'),
  P('Paul Kirichenko',0,'About 1958–59, Trenton, New Jersey','7 Jun 2012, Hamilton, New Jersey',0,0,[['Obituary','https://www.koschekmancusofuneralhome.com/obituaries/Paul-Kirichenko?obId=34542313']])]],

['yuk','m',5,'7/8',[
  L('Viktor (Victor) Mishalow','Віктор Мішалов · bandura player'),
  L('Roksoliana','Роксоляна'),
  L('Andrii','Андрій'),
  L('A grandson of Yurii','Mentioned in the 2013 interview, not named')]],

['gra','',6,'3/4',[
  L('Michael','Son of Olga'),
  L('Nicholas'),
  L('Ian Lewchenko'),
  L('Alexis Decker')]]
];

const links = [
  ['tro',['vas'],0],
  ['iko',['ik'],1],
  ['iko',['unv','unn','unp','ung'],0],
  ['ung',['rom'],1],
  ['ik',['tet','trk'],0],
  ['ik',['vol'],1],
  ['vas',['mar'],0],
  ['vas',['mko'],1],
  ['vas',['trv','vav'],2],
  ['vol+mar',['iva','myk','ale','nad','nin','bro'],0],
  ['mko',['yur','vik'],0],
  ['trv',['iry','oks'],0],
  ['vav',['vv2'],0],
  ['myk',['mkd'],0],
  ['ale',['alk'],0],
  ['nad',['nak'],0],
  ['yur',['yuk'],0],
  ['alk',['gra'],0]
];

const disagreements = [
  ['Volodymyr Kononenko','Born 13 July 1893 (old calendar), from the baptism','15 July 1893, "Kaniwzi" (1944 Leipzig list)'],
  ['Marfa Mishalow','Born 28 August 1897, Chornobai','20 September 1897, "Poltawa" (1944 list), and 27 September 1902 on another paper'],
  ['Mykola Kononenko','Born 27 June 1927, Bakaieve','8 October 1927, "Poltawa" (1944 list), and 27 January 1927 (1944 work card and 1946 Rimini booklet)'],
  ['Alexandra Lewchenko','Born 18 March 1930, Chornobai','5 August 1930, "Poltawa" (1944 list)'],
  ['Nadia Kirichenko','Born 4 June 1936, Chornobai or Dubynka','30 September 1935, "Poltawa" (1944 list). Marfa\u2019s Augsburg card says Chornobai, her own says Dubynka, and her obituary says Poltava'],
  ['Marko Mishalow','Died August 1995','8 August (Encyclopedia of Modern Ukraine) or 5 August (Find a Grave)'],
  ['Marko and Domna','Married about 1926–28','Yurii said they met around 1925–26, and he was born in 1928. A Poltava newspaper profile gives 1949, but she had stayed in Ukraine'],
  ['Vasyl Mishalo','Died in exile in Georgia, as Yurii said','Victor said the second exile was to Ordzhonikidze and called it Grozny. Ordzhonikidze is today Vladikavkaz, just north of the Georgian border'],
  ['Marko and Yurii','Reached Sydney 6 June 1949, as Yurii said','Victor said 1948']
];
