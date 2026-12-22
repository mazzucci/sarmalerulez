// Romanian dialogue with English subtitles. Cycle through a group before repeating.
export const lines = {
  hello: [
    ['Hai, maică, ne prinde Ajunul!', 'Come on, dear, Christmas Eve is here!'],
    ['Tu rulezi, eu le așez în oală. Ne-am înțeles?', 'You roll, I’ll pack the pot. Deal?'],
    ['Ia o foaie, că vin colindătorii!', 'Grab a leaf, the carolers are coming!']
  ],
  // NEW · gameplay lines for Stelian’s review
  pick: [
    ['Întinde foaia, maică. Să nu se vadă masa prin mijloc!', 'Spread it out, dear. No tabletop showing through the middle!'],
    ['Întregi le umplem. Rupte ori găurite, le tocăm!', 'Whole leaves get filling. Torn or holey ones get chopped!'] // NEW
  ],
  warn: [['Jumătate de foaie! Pe asta o tocăm.', 'Half a leaf! This one goes in the chopping pile.']],
  chopped: [
    ['Bun ochi! Pun varza tocată pe fundul oalei.', 'Good eye! I’ll line the pot with chopped cabbage.'],
    ['Tocăm varza mărunt, să creadă bunicu’ că-i slănină!', 'Chop it fine so Grandpa thinks it’s bacon!'] // NEW
  ],
  returned: [
    ['Stai, că era bună! Am prins-o din zbor.', 'Wait, that was a keeper! Caught it in midair.'],
    ['Înapoi cu ea! E bună de învelit.', 'Back it comes! It’ll wrap just fine.']
  ],
  half: [['Din două jumătăți fac o căsnicie. O sarma, mai greu!', 'Two halves can make a marriage. A cabbage roll is trickier!']],
  scrap: [['Pe asta încape un bob. Și el pe dungă!', 'That’ll fit one grain. Sideways!']],
  hole: [['A curs prin gaură! Cine-a croșetat varza?', 'Straight through the hole! Who crocheted this cabbage?']],
  split: [['S-a rupt la îndoitură! Fir-ar cotorul să fie!', 'It tore at the fold! That blasted rib!']],
  shortCut: [
    ['Din ce-a rămas îi facem chiloței bobului de orez!', 'What’s left will make a pair of pants for a grain of rice!'],
    ['A rămas cât un timbru. Cui îi scriem?', 'It’s the size of a stamp. Who shall we write to?']
  ],
  bulky: [
    ['I-a rămas cotorul! O să facă o cocoașă.', 'The thick rib’s still there! It’ll make a hump.'],
    ['Cu codița asta o scoatem din oală fără furculiță!', 'With that tail we can lift it out without a fork!']
  ],
  spring: [['Până peste carne, maică! Altfel sare înapoi.', 'Right over the meat, dear, or it springs back!']],
  belly: [
    ['A ieșit burta peste curea. Cunosc pe cineva…', 'Belly over the belt. Reminds me of someone…'],
    ['Asta a mâncat bine de sărbători!', 'This one has had a good holiday feast!']
  ],
  ears: [
    ['I-au crescut urechi! De-acum bârfim în șoaptă.', 'It’s grown ears! We’ll have to whisper our gossip.'],
    ['Are urechiușe! Parcă-i iepuraș, nu sarma.', 'It has little ears! More bunny than cabbage roll.']
  ],
  crooked: [
    ['Asta a ieșit strâmbă, parcă a jucat hora toată noaptea!', 'This one came out crooked, like it danced the hora all night!'],
    ['Are o cotitură, ca ulița satului!', 'It’s got a bend in it, like the village lane!'],
    ['Parcă ai rulat-o cu mănușile pe mâini!', 'Looks like you rolled it with your mittens on!']
  ],
  loose: [
    ['S-a derulat mai repede decât lista de cumpărături de Crăciun!', 'It unrolled faster than the Christmas shopping list!'],
    ['Se desface singură, ca un cadou legat în grabă!', 'It unwraps itself, like a present tied in a hurry!']
  ],
  open: [
    ['A rămas deschisă la ambele capete. Trage curentul!', 'Open at both ends. What a draft!'],
    ['Capetele-s larg deschise, ca ușa la colindători!', 'The ends are wide open, like the door for the carolers!']
  ],
  squeeze: [
    ['Pe-aici îndes, pe dincolo iese! Ca pasta de dinți!', 'In one end, out the other! Just like toothpaste!'],
    ['Prea tare, maică! A sărit orezul ca dopul de la șampanie!', 'Too hard, dear! The rice popped out like a champagne cork!']
  ],
  finale: [['Facem moldovenești, cât degetul mic! Altă măsură, maică!', 'Moldovan style now, tiny as a pinky! A new size, dear!']],
  miniFirst: [['Așa mici să fie toate! Să încapă două pe furculiță.', 'Keep them this tiny! Two to a fork.']],
  trim: [
    ['Taie unde se subțiază cotorul, maică!', 'Cut where the thick rib narrows, dear!'],
    ['Taie cotorul, nu și degetul!', 'Trim the rib, spare the finger!'],
    ['Doar vârful, că nu-i tunsoare!', 'Just the tip, it’s not a haircut!']
  ],
  fold: [['Adu amândouă marginile peste carne, tot atât de mult.', 'Bring both sides equally far over the meat.']],
  roll: [['Rulează drept în sus, maică, dintr-o mișcare!', 'Roll straight up in one smooth slide, dear!']],
  tuck: [['Împinge-i capătul, maică, că-i iese orezul!', 'Push that end in, dear, or the rice will escape!']],
  shortFold: [
    ['Prea puțin, maică! Pe-acolo o să-i fugă orezul.', 'Too short, dear! The rice will run out that way.'],
    ['Așa scurt? Rămâne capătul deschis ca ușa la șură!', 'That short? The end will stay open like a barn door!']
  ],
  fallback: [['Acum și la celălalt capăt, să nu fugă orezul!', 'Now the other end, before the rice escapes!']],
  // End of new gameplay groups
  fill: [['Pe o foaie ca asta, vreo trei linguri, maică. Nici mai mult, nici mai puțin!', 'A leaf like this takes about three spoonfuls, dear. No more, no less!']],
  take: [['Ia o foaie din teanc, maică!', 'Take a leaf from the pile, dear!']],
  // Easter eggs: taps on the kitchen behind the board
  eggGarlic: [['Usturoiul e pentru musafiri… cei nepoftiți!', 'The garlic is for guests… the uninvited kind!']],
  eggDoor: [['Păi unde pleci, maică? Avem sarmale de făcut!', 'Where are you off to, dear? We’ve got sarmale to make!']],
  eggWindow: [['Ce tot te uiți pe geam? Colindătorii vin când sunt gata sarmalele!', 'Why stare out the window? The carolers come when the sarmale are ready!']],
  eggFire: [['Nu băga mâna în foc, maică! Focul e pentru oală.', 'Hands out of the fire, dear! The fire is for the pot.']],
  eggTree: [['Nu scutura bradul, maică, că-s globurile de la străbunica!', 'Don’t shake the tree, dear, those are Great-Grandma’s baubles!']],
  eggCandles: [['Lasă lumânările, că le aprindem la masă!', 'Leave the candles, we light them at dinner!']],
  practice: [['Pe prima o facem împreună, fără grabă. Ia o foaie din teanc!', 'We’ll make the first one together, no rush. Take a leaf from the pile!']],
  small: [
    ['Foaie mică, maică! Două linguri ajung.', 'Small leaf, dear! Two spoonfuls will do.'],
    ['Foaie mică! Vreo două linguri și gata.', 'Little leaf! About two spoonfuls and that’s it.']
  ],
  huge: [
    ['Ditamai foaia! Vreo patru linguri îi trebuie.', 'What a big leaf! It needs about four spoonfuls.'],
    ['E cât fața de masă! Patru linguri, maică!', 'It’s a tablecloth! Four spoonfuls, dear!']
  ],
  first: [['Așa, maică! Ia să-i facem o soră geamănă.', 'That’s it, dear! Let’s make her a twin.']], // NEW
  big: [
    ['Asta-i dovleac, celelalte-s cât degetul!', 'A pumpkin among finger-sized rolls!'],
    ['La asta adu cuțitul de cozonac!', 'Fetch the bread knife for this one!'] // NEW
  ],
  tiny: [
    ['În Moldova le fac cât degetul mic, maică!', 'In Moldova they’re as tiny as a pinky, dear!'],
    ['Asta-i puiul celorlalte!', 'This one’s the baby of the bunch!']
  ],
  serie: [['Gemene! Să le leg cu ață roșie, să nu le deochi!', 'Twins! Quick, some red thread to ward off the evil eye!']], // NEW
  streak3: [['Trei la fel! Nici mă-sa nu le mai deosebește!', 'Triplets! Even their mother couldn’t tell them apart!']], // NEW
  streak5: [['Cinci! Atâtea zice bunicu’ că ia. Până aduc pâinea.', 'Five! That’s all Grandpa takes. Until I bring the bread.']], // NEW
  streak10: [['Zece! Pun capacul, că bunicu’ numără cu furculița!', 'Ten! Lid on, quick! Grandpa counts with a fork.']], // NEW
  luck: [['Cât cântă colindătorii, fiecare sarma bună e cu noroc!', 'While the carolers sing, every good roll brings luck!']], // NEW
  carolers: [
    ['Au venit colindătorii! Le dau nuci și mere, tu rulează!', 'The carolers are here! I’ll give them nuts and apples, you keep rolling!'],
    ['Ce frumos cântă! Ia să le duc niște mere și nuci.', 'What lovely singing! I’ll take them some apples and walnuts.'],
    ['Iar colindătorii! Mai am nuci și mere pentru ei.', 'The carolers are back! I’ve got more nuts and apples for them.']
  ],
  thanks: [
    ['Colindătorii ne urează sănătate! La mulți ani!', 'The carolers wish us good health! Happy New Year!'],
    ['Să ne mai colindați și la anul!', 'Come sing for us again next year!']
  ],
  burst: [
    ['Asta-i sarma sau pernă?', 'Is that a cabbage roll or a pillow?'], // RESTORED (Stelian: "this is great")
    ['Aoleu, a strănutat sarmaua!', 'Goodness, the roll sneezed!'], // RESTORED
    ['Ține orezul, că fuge!', 'Catch the rice, it’s getting away!'],
    ['Poc! Artificii cu mărar!', 'Pop! Dill fireworks!'],
    ['Ai pus și masa de mâine aici?', 'Did you fit tomorrow’s dinner in there too?'],
    ['A dat umplutura pe dinafară de bucurie!', 'The filling burst with joy!']
  ],
  thin: [
    ['Asta-i numai varză!', 'That’s just cabbage!'],
    ['Unde-i carnea, maică?', 'Where’s the meat, dear?'],
    ['Ăsta-i doar un sul de varză!', 'That’s just a rolled-up cabbage leaf!'],
    ['Carnea e în concediu fără plată!', 'The meat’s on unpaid leave!'], // NEW
    ['Un bob de orez și ditamai plapuma!', 'One grain of rice under a great big quilt!']
  ],
  good: [
    ['La fel ca celelalte! Parcă-s surori!', 'Same size! They could be sisters!'],
    ['Mai facem două și le punem la horă!', 'Two more and they can dance a hora!'],
    ['Așa se îndeasă! Niciun bob n-a scăpat.', 'Snug! Not a single grain escaped.'],
    ['Stau mai lipite decât noi la primul dans!', 'Closer together than we were at our first dance!'], // NEW
    ['O punem sub smântână. Știu eu!', 'We’ll tuck it under sour cream. Trust me!'],
    ['Merge! Mai încape una în oală.', 'That’ll do! Room for one more.'],
    ['Ține tu socoteala, că eu am pierdut șirul la a treia!', 'You count them. I lost track at three!'], // NEW
    ['Are personalitate, ca mătușa Ana!', 'It’s got character, just like Aunt Ana!'],
    ['Ia uite cum dansează varza!', 'Look at that cabbage dance!'],
    ['Să nu-i spui bunicului câte sunt!', 'Don’t tell Grandpa how many we made!']
  ],
  perfect: [
    ['Cu mâinile astea deschidem cârciumă!', 'With hands like yours we could open a tavern!'], // NEW
    ['Pe asta i-o arăt vecinei, să moară de ciudă!', 'I’m showing this one to the neighbor. Let her turn green with envy!'], // NEW
    ['Ai sigilat-o mai bine ca solia regală!', 'Sealed better than a royal letter!'],
    ['Așa! Parcă-i învelită în plapumă!', 'Yes! Snug as a bug in a rug!'],
    ['Sarmaua asta merită colindă!', 'This one deserves its own carol!'],
    ['Până și oala aplaudă!', 'Even the pot is clapping!'],
    ['Îți las ție lingura de lemn!', 'You’ll inherit my wooden spoon!'],
    ['Asta o punem în vârful bradului!', 'This one goes on top of the tree!'],
    ['Ia te uită, ai mâini de aur!', 'Well, look at those golden hands!'],
    ['Mă dau la o parte, că mă întreci!', 'I’ll step aside, you’re outdoing me!']
  ],
  // NEW · challenge milestones
  close: [['Încă un pic, maică! Deja miroase a biruință!', 'Almost there, dear! I can smell victory!']],
  level: [['La fel de pline, amândouă oalele! Mai încape una?', 'Both pots are just as full! Room for one more?']],
  ahead: [['Ai luat fața tuturor! Îți dau polonicul de aur!', 'You’re ahead! The golden ladle is yours!']],
  moldova: [['Mici cât degetul, ca la Moldova!', 'Finger-sized, just like in Moldova!']],
  // NEW · alternatives for Stelian to pick
  hearty: [
    ['Una și te-ai săturat!', 'One and you’re full!'],
    ['La astea punem câte un cuțit și două furculițe!', 'One knife and two forks for each of these!'],
    ['Bunicu’ a cerut două. I-am adus și un scaun pentru a doua!', 'Grandpa asked for two. I brought a chair for the second one!']
  ],
  titles: [
    ['Mână de ajutor','A helping hand'],
    ['Ucenicie la sarmale','Sarmale apprenticeship'], // gender-neutral
    ['Ajutor de nădejde','Trusted helper'],
    ['Mâini pricepute','Skilled hands'],
    ['Mâini de aur','Golden hands'],
    ['Mândria Bunicii','Bunica’s pride']
  ],
  smell: [['Se simte până la poartă ce bine miroase!', 'You can smell them all the way to the gate!']],
  taste: [['Pe prima o gust eu, să fim siguri!', 'I’ll taste the first one, just to be sure!']],
  end: [
    ['Lasă, maică, am pus și cozonac!', 'Never mind, dear, I made sweet bread too!'],
    ['Încet, încet, se umple oala!', 'Little by little, the pot fills up!'],
    ['Ia uite ce frumos stau în oală!', 'Look how neatly they fit in the pot!'],
    ['Le punem la foc mic, maică!', 'We’ll cook them over a low fire, dear!'],
    ['De Crăciun îți fac statuie din orez!', 'For Christmas I’ll make you a statue of rice!'],
    ['Bunica-i mândră de tine!', 'Bunica is proud of you!']
  ]
}

// Source: reteta.md §§1, 4 and 5.
export const tips = [
  ['Rulează ferm, maică, dar lasă loc să se umfle orezul.', 'Roll firmly, dear, but leave room for the rice to swell.'],
  ['Subțiază nervura groasă cu un cuțit. O să rulezi foaia mai ușor.', 'Trim the thick rib with a knife so the leaf rolls more easily.'],
  ['Pune la fel de multă umplutură în fiecare. Dacă-s de-o mărime, fierb deodată.', 'Use the same spoonful each time. Equal-sized rolls cook evenly.'],
  ['La 1 kg de carne pun cam 100 g de orez. Îl cântăresc crud.', 'I use about 100 g of rice for 1 kg of meat. Weigh it raw.'],
  ['Gustă varza murată. Dacă-i prea sărată, ține foile în apă rece și schimbă apa.', 'Taste the sour cabbage. If it’s too salty, soak the leaves in cold water and change the water.'],
  ['Nu arunca foile rupte! Toacă-le și așază-le pe fundul oalei.', 'Save the torn leaves! Chop them up and line the bottom of the pot.'],
  ['Fierbe sarmalele până când tai ușor varza cu furculița.', 'Simmer the rolls until you can cut the cabbage easily with a fork.'],
  ['A doua zi sunt și mai bune! Păstrează-le la frigider, maică.', 'They’re even better the next day! Keep them in the fridge, dear.'],
  ['Îndeasă ambele capete ca să nu se desfacă sarmaua la fiert.', 'Tuck in both ends to keep the roll from opening as it cooks.'],
  ['Lasă ceapa și orezul să se răcească după ce le călești. Abia apoi pune carnea.', 'Let the sautéed onion and rice cool before mixing them with the meat.'],
  ['Pune o farfurie cu fundul în sus peste sarmale, să nu se ridice la fiert.', 'Put an upside-down plate on the rolls to keep them from floating up.'],
  ['Lasă oala la foc mic. Dacă scade zeama, mai pune apă fierbinte.', 'Keep the pot at a gentle simmer. Top up with hot water as the liquid cooks down.']
]
