/* =========================================================
   MEDSHOP — Catalogue (EN source + FR / AR)
   Nouvelle collection bâtie sur les photos produits réelles.
   ========================================================= */
window.PRODUCTS = [

  /* ---------------- CHAUSSURES ---------------- */
  {
    id: 'sn1', name: 'ASICS Gel-1130 Cream', cat: 'shoes', sub: 'Sneakers', season: null,
    price: 500, old: null, badge: 'new', rating: 4.8, reviews: 143,
    img: 'assets/img/sn1-1.jpg',
    gal: ['assets/img/sn1-1.jpg', 'assets/img/sn1-2.jpg', 'assets/img/sn1-3.jpg', 'assets/img/price/sn1-price.jpg?v=25'],
    sizes: ['39','40','41','42'], colors: ['Cream'],
    desc: 'A cream Gel-1130 with green accents. Unisex sizing, a chunky sole and a mesh upper that holds the city.',
    fr: { name: 'ASICS Gel-1130 Crème', desc: "Une Gel-1130 crème aux accents verts. Tailles mixtes, semelle épaisse et tige en mesh qui tient la ville." },
    ar: { name: 'ASICS Gel-1130 كريمي', desc: 'حذاء Gel-1130 كريمي بلمسات خضراء. مقاسات للرجال والنساء، نعل سميك ووجه شبكي يصمد في المدينة.' }
  },
  {
    id: 'sn2', name: 'ASICS Runner Blue', cat: 'shoes', sub: 'Sneakers', season: null,
    price: 500, old: null, badge: null, rating: 4.7, reviews: 98,
    img: 'assets/img/sn2-1.jpg',
    gal: ['assets/img/sn2-1.jpg', 'assets/img/price/sn2-price.jpg?v=25'],
    sizes: ['39','40','41','42'], colors: ['Blue'],
    desc: 'A light blue runner with pink lines and a cushioned sole. Men and women, one pair for every day.',
    fr: { name: 'ASICS Runner Bleu', desc: "Une running bleu clair aux lignes roses et semelle amortie. Homme et femme, une paire pour tous les jours." },
    ar: { name: 'ASICS رانر أزرق', desc: 'حذاء رياضي أزرق فاتح بخطوط وردية ونعل مبطّن. للرجال والنساء، زوج لكل يوم.' }
  },
  {
    id: 'sn3', name: 'ASICS Gel-NYC', cat: 'shoes', sub: 'Sneakers', season: null,
    price: 500, old: null, badge: null, rating: 4.8, reviews: 121,
    img: 'assets/img/sn3-1.jpg',
    gal: ['assets/img/sn3-1.jpg', 'assets/img/price/sn3-price.jpg?v=25'],
    sizes: ['39','40','41','42'], colors: ['Silver','Noir'],
    desc: 'Gel-NYC in silver and black. A tech runner with a stable ride, worn with everything.',
    fr: { name: 'ASICS Gel-NYC', desc: "Gel-NYC argent et noir. Une running technique à la foulée stable, à porter avec tout." },
    ar: { name: 'ASICS Gel-NYC', desc: 'حذاء Gel-NYC فضي وأسود. حذاء رياضي تقني بثبات عالٍ، يُلبس مع كل شيء.' }
  },
  {
    id: 'sn4', name: 'ASICS White Low', cat: 'shoes', sub: 'Sneakers', season: null,
    price: 500, old: null, badge: null, rating: 4.6, reviews: 76,
    img: 'assets/img/sn4-1.jpg',
    gal: ['assets/img/sn4-1.jpg', 'assets/img/price/sn4-price.jpg?v=25'],
    sizes: ['39','40','41','42'], colors: ['White'],
    desc: 'A clean white low-top with grey suede panels. The quiet pair that goes with everything.',
    fr: { name: 'ASICS White Low', desc: "Une low-top blanche et propre, panneaux en suède gris. La paire discrète qui va avec tout." },
    ar: { name: 'ASICS White Low', desc: 'حذاء لو-توب أبيض نظيف بلمسات جلد رمادي. الزوج الهادئ الذي يناسب كل شيء.' }
  },
  {
    id: 'sn5', name: 'CHAORI Chunky White', cat: 'shoes', sub: 'Sneakers', season: null,
    price: 300, old: null, badge: 'new', rating: 4.9, reviews: 41,
    img: 'assets/img/sn5-1.jpg',
    gal: ['assets/img/sn5-1.jpg', 'assets/img/sn5-2.jpg', 'assets/img/sn5-3.jpg', 'assets/img/sn5-4.jpg', 'assets/img/sn5-5.jpg', 'assets/img/price/sn5-price.jpg?v=25'],
    sizes: ['42','43'], colors: ['White','Black'],
    desc: 'The CHAORI chunky sneaker in white and black. A sculpted sole, a breathable mesh upper and all-day comfort — the new pair of the season.',
    fr: { name: 'CHAORI Chunky Blanche', desc: "La sneaker CHAORI épaisse en blanc et noir. Semelle sculptée, tige en mesh respirante et confort toute la journée — la nouvelle paire de la saison." },
    ar: { name: 'CHAORI شانكي بيضاء', desc: 'حذاء CHAORI السميك باللونين الأبيض والأسود. نعل منحوت، وجه شبكي يسمح بالتهوية وراحة طوال اليوم — الزوج الجديد لهذا الموسم.' }
  },

  /* ---------------- HOMME / ÉTÉ ---------------- */
  {
    id: 'ts1', name: 'Skeleton Court Tee', cat: 'homme', sub: 'T-Shirts', season: 'ete',
    price: 149, old: null, badge: 'new', rating: 4.7, reviews: 210,
    img: 'assets/img/ts1-1.jpg',
    gal: ['assets/img/ts1-1.jpg'],
    sizes: ['S','M','L','XL','XXL'], colors: ['Ivory'],
    desc: 'Heavyweight cotton with a skeleton basketball print. Oversized fit, dropped shoulder, print that holds after fifty washes.',
    fr: { name: 'T-shirt Skeleton Court', desc: "Coton épais avec un print squelette basket. Coupe oversize, épaules tombées, impression qui tient après cinquante lavages." },
    ar: { name: 'تي شيرت سكيليتون كورت', desc: 'قطن ثقيل بطبعة هيكل عظمي لكرة السلة. قصّة واسعة، أكتاف منسدلة، وطبعة تصمد بعد خمسين غسلة.' }
  },
  {
    id: 'ts2', name: 'Gnawa Nights Tee', cat: 'homme', sub: 'T-Shirts', season: 'ete',
    price: 149, old: null, badge: null, rating: 4.6, reviews: 158,
    img: 'assets/img/ts2-1.jpg',
    gal: ['assets/img/ts2-1.jpg'],
    sizes: ['S','M','L','XL'], colors: ['Ivory','Noir'],
    desc: 'A white tee printed with the Gnawa Nights artwork. Traditional motif, modern cut, one colour of ink and a lot of silence.',
    fr: { name: 'T-shirt Gnawa Nights', desc: "Un t-shirt blanc imprimé du visuel Gnawa Nights. Motif traditionnel, coupe moderne, une seule couleur d'encre et beaucoup de silence." },
    ar: { name: 'تي شيرت غناوة نايتس', desc: 'تي شيرت أبيض بطبعة Gnawa Nights. زخرفة تقليدية وقصّة عصرية، بلون حبر واحد وكثير من الهدوء.' }
  },
  {
    id: 'ts3', name: 'Graffiti Studio Tee', cat: 'homme', sub: 'T-Shirts', season: 'ete',
    price: 149, old: null, badge: null, rating: 4.5, reviews: 96,
    img: 'assets/img/ts3-1.jpg',
    gal: ['assets/img/ts3-1.jpg'],
    sizes: ['S','M','L','XL'], colors: ['Ivory'],
    desc: 'Colour-block graffiti print on compact cotton. Loud on the chest, quiet everywhere else.',
    fr: { name: 'T-shirt Graffiti Studio', desc: "Print graffiti color-block sur coton compact. Bruyant sur la poitrine, silencieux partout ailleurs." },
    ar: { name: 'تي شيرت غرافيتي ستوديو', desc: 'طبعة غرافيتي ملوّنة على قطن مضغوط. صاخبة على الصدر، هادئة في كل مكان آخر.' }
  },
  {
    id: 'ts4', name: 'Chicago Varsity Tee', cat: 'homme', sub: 'T-Shirts', season: 'ete',
    price: 169, old: 219, badge: 'sale', rating: 4.8, reviews: 240,
    img: 'assets/img/ts4-1.jpg',
    gal: ['assets/img/ts4-1.jpg'],
    sizes: ['S','M','L','XL','XXL'], colors: ['Noir'],
    desc: 'Black tee, varsity lettering, washed-out print. The kind of piece that looks better after a season of wear.',
    fr: { name: 'T-shirt Chicago Varsity', desc: "T-shirt noir, lettrage varsity, print délavé. Le genre de pièce qui rend mieux après une saison de porté." },
    ar: { name: 'تي شيرت شيكاغو فارسيتي', desc: 'تي شيرت أسود بحروف جامعية وطبعة باهتة. قطعة تزداد جمالاً بعد موسم من الاستعمال.' }
  },
  {
    id: 'ts5', name: 'Linkin Park Tee', cat: 'homme', sub: 'T-Shirts', season: 'ete',
    price: 169, old: null, badge: 'best', rating: 4.7, reviews: 187,
    img: 'assets/img/ts5-1.jpg',
    gal: ['assets/img/ts5-1.jpg'],
    sizes: ['S','M','L','XL'], colors: ['Graphite','Noir'],
    desc: 'Charcoal tee with the Linkin Park print and a soft-hand finish. Cut boxy, worn loose.',
    fr: { name: 'T-shirt Linkin Park', desc: "T-shirt anthracite avec le print Linkin Park et un toucher doux. Coupe boxy, à porter large." },
    ar: { name: 'تي شيرت لينكين بارك', desc: 'تي شيرت فحمي بطبعة Linkin Park وملمس ناعم. قصّة واسعة، تُلبس مرتخية.' }
  },
  {
    id: 'fe6', name: 'Navy Swim Shorts', cat: 'homme', sub: 'Maillots', season: 'ete',
    price: 199, old: null, badge: null, rating: 4.5, reviews: 66,
    img: 'assets/img/fe6-1.jpg',
    gal: ['assets/img/fe6-1.jpg', 'assets/img/fe6-2.jpg'],
    sizes: ['S','M','L','XL'], colors: ['Navy'],
    desc: 'Navy swim shorts with a drawstring waist and a quick-dry lining. Cut short, worn all summer.',
    fr: { name: 'Short de Bain Marine', desc: "Short de bain marine, taille à cordon et doublure séchage rapide. Coupe courte, porté tout l'été." },
    ar: { name: 'شورت سباحة كحلي', desc: 'شورت سباحة كحلي بخصر مربوط وبطانة سريعة الجفاف. قصير، يُلبس طوال الصيف.' }
  },
  {
    id: 'fe7', name: 'Sun Swim Shorts', cat: 'homme', sub: 'Maillots', season: 'ete',
    price: 199, old: null, badge: 'new', rating: 4.5, reviews: 52,
    img: 'assets/img/fe7-1.jpg',
    gal: ['assets/img/fe7-1.jpg'],
    sizes: ['S','M','L','XL'], colors: ['Solar'],
    desc: 'A gradient yellow swim short, elastic waist, mesh lining. The loudest piece of a quiet wardrobe.',
    fr: { name: 'Short de Bain Soleil', desc: "Un short de bain jaune dégradé, taille élastique, doublure filet. La pièce la plus bruyante d'un vestiaire silencieux." },
    ar: { name: 'شورت سباحة شمسي', desc: 'شورت سباحة أصفر متدرّج بخصر مطاطي وبطانة شبكية. أكثر قطعة صاخبة في خزانة هادئة.' }
  },

  /* ---------------- HOMME / MI-SAISON & HIVER ---------------- */

  /* ---------------- FEMME ---------------- */
  {
    id: 'vt4', name: 'Silk Shirt Set', cat: 'femme', sub: 'Ensembles', season: 'ete',
    price: 249, old: null, badge: null, rating: 4.6, reviews: 74,
    img: 'assets/img/vt4-1.jpg',
    gal: ['assets/img/vt4-1.jpg', 'assets/img/vt4-2.jpg'],
    sizes: ['XS','S','M','L'], colors: ['Ivory'],
    desc: 'A fluid shirt and wide trousers in a washed silk blend, with a tonal embroidered pocket. Cut to drape.',
    fr: { name: 'Ensemble Chemise Soie', desc: "Chemise fluide et pantalon large en mélange de soie lavée, poche brodée tonale. Une coupe qui tombe juste." },
    ar: { name: 'طقم قميص حريري', desc: 'قميص سلس وبنطال واسع من مزيج الحرير المغسول، بجيب مطرّز بنفس اللون. قصّة تنسدل بأناقة.' }
  },
  {
    id: 'vt5', name: 'White Heart Shirt', cat: 'femme', sub: 'Chemises', season: 'ete',
    price: 249, old: null, badge: null, rating: 4.5, reviews: 63,
    img: 'assets/img/vt5-1.jpg',
    gal: ['assets/img/vt5-1.jpg'],
    sizes: ['XS','S','M','L'], colors: ['Ivory','Red'],
    desc: 'A clean white shirt with a red heart emblem on the chest. Soft cotton, worn open or buttoned.',
    fr: { name: 'Chemise Coeur Blanc', desc: "Une chemise blanche nette avec un coeur rouge sur la poitrine. Coton doux, à porter ouvert ou boutonné." },
    ar: { name: 'قميص قلب أبيض', desc: 'قميص أبيض نظيف بقلب أحمر على الصدر. قطن ناعم، يُلبس مفتوحاً أو مغلقاً.' }
  },
  {
    id: 'fe1', name: 'Sahara Floral Dress', cat: 'femme', sub: 'Robes', season: 'ete',
    price: 329, old: null, badge: 'new', rating: 4.8, reviews: 121,
    img: 'assets/img/fe1-1.jpg',
    gal: ['assets/img/fe1-1.jpg', 'assets/img/fe1-2.jpg'],
    sizes: ['XS','S','M','L'], colors: ['Ivory','Rosewood'],
    desc: 'A long floral dress with a fitted waist and a fluid skirt. Printed with desert roses, cut to move.',
    fr: { name: 'Robe Florale Sahara', desc: "Une robe longue fleurie, taille ajustée et jupe fluide. Imprimée de roses du désert, coupée pour le mouvement." },
    ar: { name: 'فستان صحراوي مزهّر', desc: 'فستان طويل بزهور، بخصر محدد وتنورة سلسة. مطبوع بورود الصحراء، ومقصوص للحركة.' }
  },
  {
    id: 'fe2', name: 'Powder Pink Dress', cat: 'femme', sub: 'Robes', season: 'ete',
    price: 299, old: 379, badge: 'sale', rating: 4.7, reviews: 98,
    img: 'assets/img/fe2-1.jpg',
    gal: ['assets/img/fe2-1.jpg'],
    sizes: ['XS','S','M','L'], colors: ['Blush'],
    desc: 'Powder pink, fine straps, a skirt that falls just below the knee. The summer dress you keep reaching for.',
    fr: { name: 'Robe Rose Poudré', desc: "Rose poudré, fines bretelles, jupe qui tombe juste sous le genou. La robe d'été vers laquelle on revient toujours." },
    ar: { name: 'فستان وردي باهت', desc: 'وردي باهت، بحمالات رفيعة وتنورة تصل تحت الركبة بقليل. فستان الصيف الذي تعودين إليه دائماً.' }
  },
  {
    id: 'fe3', name: 'Graphic Black Set', cat: 'femme', sub: 'Ensembles', season: 'mi-saison',
    price: 279, old: null, badge: null, rating: 4.6, reviews: 84,
    img: 'assets/img/fe3-1.jpg',
    gal: ['assets/img/fe3-1.jpg', 'assets/img/fe3-2.jpg'],
    sizes: ['XS','S','M','L'], colors: ['Noir'],
    desc: 'Black knit top with a graphic floral skirt. Two pieces, one line, endless combinations.',
    fr: { name: 'Ensemble Noir Graphique', desc: "Top en maille noir et jupe fleurie graphique. Deux pièces, une ligne, des combinaisons infinies." },
    ar: { name: 'طقم أسود غرافيك', desc: 'توب تريكو أسود وتنورة بزخرفة زهرية. قطعتان، خط واحد، وتوليفات لا تنتهي.' }
  },
  {
    id: 'fe4', name: 'Ivory Cardigan', cat: 'femme', sub: 'Mailles', season: 'hiver',
    price: 259, old: null, badge: null, rating: 4.5, reviews: 57,
    img: 'assets/img/fe4-1.jpg',
    gal: ['assets/img/fe4-1.jpg', 'assets/img/fe4-2.jpg'],
    sizes: ['XS','S','M','L'], colors: ['Ivory','Red'],
    desc: 'A soft ivory cardigan with contrast piping and gold buttons. Light enough for every season.',
    fr: { name: 'Cardigan Ivoire', desc: "Un cardigan ivoire tout doux, passepoil contrasté et boutons dorés. Assez léger pour toutes les saisons." },
    ar: { name: 'كارديغان عاجي', desc: 'كارديغان عاجي ناعم بحواف متباينة وأزرار ذهبية. خفيف بما يكفي لكل الفصول.' }
  },
  {
    id: 'fe5', name: 'Royal Blue Set', cat: 'femme', sub: 'Ensembles', season: 'mi-saison',
    price: 289, old: null, badge: null, rating: 4.6, reviews: 71,
    img: 'assets/img/fe5-1.jpg',
    gal: ['assets/img/fe5-1.jpg'],
    sizes: ['XS','S','M','L'], colors: ['Navy'],
    desc: 'Royal blue two-piece in a light crepe: short sleeve top and wide trousers. One colour, no compromise.',
    fr: { name: 'Ensemble Bleu Roi', desc: "Deux-pièces bleu roi en crêpe léger : haut à manches courtes et pantalon large. Une couleur, aucun compromis." },
    ar: { name: 'طقم أزرق ملكي', desc: 'طقم أزرق ملكي من الكريب الخفيف: توب بأكمام قصيرة وبنطال واسع. لون واحد، بلا تنازلات.' }
  },

  /* ---------------- ACCESSOIRES ---------------- */
  {
    id: 'ac1', name: 'Braided Leather Bracelet', cat: 'accessories', sub: 'Bracelets', season: null,
    price: 89, old: null, badge: 'best', rating: 4.7, reviews: 302,
    img: 'assets/img/ac1-1.jpg',
    gal: ['assets/img/ac1-1.jpg', 'assets/img/ac1-2.jpg'],
    sizes: ['Unique'], colors: ['Cognac','Noir'],
    desc: 'Braided leather bracelet with a brushed steel clasp. Two wraps, one clean line on the wrist.',
    fr: { name: 'Bracelet Cuir Tressé', desc: "Bracelet en cuir tressé, fermoir en acier brossé. Deux tours, une ligne nette au poignet." },
    ar: { name: 'إسوارة جلد مضفّرة', desc: 'إسوارة جلد مضفّر بمشبك من الفولاذ المصقول. لفّتان وخط نظيف على المعصم.' }
  },
  {
    id: 'ac2', name: 'Steel Bracelet', cat: 'accessories', sub: 'Bracelets', season: null,
    price: 99, old: null, badge: null, rating: 4.6, reviews: 178,
    img: 'assets/img/ac2-1.jpg',
    gal: ['assets/img/ac2-1.jpg', 'assets/img/ac2-2.jpg'],
    sizes: ['Unique'], colors: ['Silver'],
    desc: 'A steel chain bracelet with a lobster clasp. Heavy enough to feel, light enough to forget.',
    fr: { name: 'Bracelet Acier', desc: "Un bracelet chaîne en acier, fermoir mousqueton. Assez lourd pour se sentir, assez léger pour s'oublier." },
    ar: { name: 'إسوارة فولاذية', desc: 'إسوارة سلسلة فولاذية بمشبك جراد البحر. ثقيلة بما يكفي لتُحسّ، وخفيفة بما يكفي لتُنسى.' }
  },
  {
    id: 'ac3', name: 'Black Leather Bracelet', cat: 'accessories', sub: 'Bracelets', season: null,
    price: 79, old: null, badge: null, rating: 4.5, reviews: 144,
    img: 'assets/img/ac3-1.jpg',
    gal: ['assets/img/ac3-1.jpg', 'assets/img/ac3-2.jpg'],
    sizes: ['Unique'], colors: ['Noir'],
    desc: 'Multi-strand black leather with a magnetic clasp. Worn alone or stacked with steel.',
    fr: { name: 'Bracelet Cuir Noir', desc: "Cuir noir multi-tours, fermoir magnétique. À porter seul ou empilé avec de l'acier." },
    ar: { name: 'إسوارة جلد أسود', desc: 'جلد أسود متعدد اللفات بمشبك مغناطيسي. يُلبس وحده أو مع الفولاذ.' }
  },
  {
    id: 'ac4', name: 'Red Bracelet', cat: 'accessories', sub: 'Bracelets', season: null,
    price: 79, old: null, badge: null, rating: 4.4, reviews: 87,
    img: 'assets/img/ac4-1.jpg',
    gal: ['assets/img/ac4-1.jpg'],
    sizes: ['Unique'], colors: ['Red'],
    desc: 'Deep red leather, single wrap, steel buckle. The one colour that lifts a black outfit.',
    fr: { name: 'Bracelet Rouge', desc: "Cuir rouge profond, un seul tour, boucle acier. La couleur qui réveille une tenue noire." },
    ar: { name: 'إسوارة حمراء', desc: 'جلد أحمر عميق، لفّة واحدة، وإبزيم فولاذي. اللون الذي يُحيي إطلالة سوداء.' }
  },
  {
    id: 'ac5', name: 'Leather Bracelet Set', cat: 'accessories', sub: 'Bracelets', season: null,
    price: 149, old: 199, badge: 'sale', rating: 4.7, reviews: 119,
    img: 'assets/img/ac5-1.jpg',
    gal: ['assets/img/ac5-1.jpg', 'assets/img/ac5-2.jpg'],
    sizes: ['Unique'], colors: ['Noir','Cognac'],
    desc: 'A set of four leather bracelets, each a different weave. Stack them all or trade them.',
    fr: { name: 'Set Bracelets Cuir', desc: "Un set de quatre bracelets en cuir, chacun avec un tressage différent. À empiler ou à échanger." },
    ar: { name: 'طقم إسوارات جلدية', desc: 'طقم من أربع إسوارات جلدية، كل واحدة بضفيرة مختلفة. اجمعها كلها أو بادلها.' }
  },
  {
    id: 'ac6', name: 'Casio Vintage Watch', cat: 'accessories', sub: 'Montres', season: null,
    price: 349, old: 449, badge: 'sale', rating: 4.8, reviews: 205,
    img: 'assets/img/ac6-1.jpg',
    gal: ['assets/img/ac6-1.jpg'],
    sizes: ['42 mm'], colors: ['Gold','Noir'],
    desc: 'The gold digital watch that never left. Resin case, steel bracelet, a face that reads at a glance.',
    fr: { name: 'Montre Casio Vintage', desc: "La montre digitale dorée qui n'est jamais partie. Boîtier résine, bracelet acier, un cadran qui se lit d'un coup d'œil." },
    ar: { name: 'ساعة كاسيو فينتاج', desc: 'الساعة الرقمية الذهبية التي لم ترحل قط. هيكل راتنجي، سوار فولاذي، وواجهة تُقرأ بنظرة.' }
  }
];

/* Sous-catégories localisées */
window.SUBS = {
  'Sneakers':  { fr: 'Sneakers',   ar: 'أحذية رياضية' },
  'T-Shirts':  { fr: 'T-shirts',   ar: 'تي شيرت' },
  'Ensembles': { fr: 'Ensembles',  ar: 'أطقم' },
  'Vestes':    { fr: 'Vestes',     ar: 'جاكيتات' },
  'Chemises':  { fr: 'Chemises',   ar: 'قمصان' },
  'Robes':     { fr: 'Robes',      ar: 'فساتين' },
  'Mailles':   { fr: 'Mailles',    ar: 'تريكو' },
  'Maillots':  { fr: 'Maillots',   ar: 'ملابس سباحة' },
  'Bracelets': { fr: 'Bracelets',  ar: 'إسوارات' },
  'Montres':   { fr: 'Montres',    ar: 'ساعات' }
};

window.CATS = {
  shoes:    { label: { fr: 'CHAUSSURES', en: 'SHOES', ar: 'أحذية' }, title: { fr: 'Chaussures', en: 'Shoes', ar: 'أحذية' }, img: 'assets/img/sn1-1.jpg' },
  homme:    { label: { fr: 'VÊTEMENTS HOMME', en: "MEN'S CLOTHING", ar: 'ملابس الرجال' }, title: { fr: 'Vêtements Homme', en: "Men's Clothing", ar: 'ملابس الرجال' }, img: 'assets/img/ts4-1.jpg' },
  femme:    { label: { fr: 'VÊTEMENTS FEMME', en: "WOMEN'S CLOTHING", ar: 'ملابس النساء' }, title: { fr: 'Vêtements Femme', en: "Women's Clothing", ar: 'ملابس النساء' }, img: 'assets/img/fe1-1.jpg' },
  accessories: { label: { fr: 'ACCESSOIRES', en: 'ACCESSORIES', ar: 'إكسسوارات' }, title: { fr: 'Accessoires', en: 'Accessories', ar: 'إكسسوارات' }, img: 'assets/img/ac1-1.jpg' },
  sale:     { label: { fr: 'SOLDES', en: 'SALE', ar: 'تخفيضات' }, title: { fr: 'Soldes', en: 'Sale', ar: 'تخفيضات' }, img: 'assets/img/fe2-1.jpg' }
};

/* Saisons (uniquement pour les vêtements) */
window.SEASONS = {
  ete:        { fr: 'Été',        en: 'Summer',     ar: 'الصيف' },
  hiver:      { fr: 'Hiver',      en: 'Winter',     ar: 'الشتاء' },
  'mi-saison':{ fr: 'Mi-saison',  en: 'Mid-season', ar: 'بين المواسم' }
};

/* Univers affichés en grille sur l'accueil et la page « La maison » */
window.DEPTS = ['homme', 'femme', 'shoes', 'accessories'];

window.USP = [
  { t: { fr: 'Livraison offerte', en: 'Free delivery',     ar: 'توصيل مجاني' },     s: { fr: 'Partout au Maroc, sans minimum', en: 'Across Morocco, no minimum', ar: 'في كل المغرب، بدون حد أدنى' } },
  { t: { fr: 'Retours 30 jours',  en: '30-day returns',    ar: 'إرجاع خلال 30 يوماً' }, s: { fr: 'Sans justification', en: 'No questions asked', ar: 'دون تبرير' } },
  { t: { fr: 'Service client',    en: 'Customer service',  ar: 'خدمة العملاء' },     s: { fr: '9h — 20h, 7j/7', en: '9am — 8pm, 7 days', ar: '9ص — 8م، 7 أيام' } }
];

window.TESTIMONIALS = [
  {
    name: 'Yasmine B.', rating: 5,
    city: { fr: 'Rabat', en: 'Rabat', ar: 'الرباط' },
    text: {
      fr: "La robe Sahara est encore plus belle en vrai. Emballage impeccable, livraison en 24h.",
      en: 'The Sahara dress is even better in person. Flawless packaging, delivered in 24 hours.',
      ar: 'فستان Sahara أجمل على الطبيعة. تغليف ممتاز، والتوصيل في 24 ساعة.'
    }
  },
  {
    name: 'Mehdi A.', rating: 5,
    city: { fr: 'Casablanca', en: 'Casablanca', ar: 'الدار البيضاء' },
    text: {
      fr: "L'ensemble en lin est parfait pour l'été. La coupe est juste, la matière superbe.",
      en: 'The linen set is perfect for summer. The cut is right, the fabric superb.',
      ar: 'طقم الكتان مثالي للصيف. القصّة مضبوطة والقماش رائع.'
    }
  },
  {
    name: 'Omar R.', rating: 5,
    city: { fr: 'Tanger', en: 'Tangier', ar: 'طنجة' },
    text: {
      fr: "Les ASICS Gel-1130 sont impeccables : taille juste, confort immédiat, livraison rapide.",
      en: 'The ASICS Gel-1130 are flawless: true to size, comfortable from day one, quick delivery.',
      ar: 'حذاء ASICS Gel-1130 ممتاز: المقاس مضبوط، مريح من أول يوم، والتوصيل سريع.'
    }
  },
  {
    name: 'Salma K.', rating: 5,
    city: { fr: 'Fès', en: 'Fès', ar: 'فاس' },
    text: {
      fr: "Le t-shirt Gnawa est devenu mon préféré. Coton épais, coupe parfaite.",
      en: 'The Gnawa tee became my favourite. Heavy cotton, perfect cut.',
      ar: 'تي شيرت Gnawa أصبح المفضل عندي. قطن ثقيل وقصّة مثالية.'
    }
  }
];

window.CITIES = [
  { fr: 'Rabat', ar: 'الرباط' },
  { fr: 'Salé', ar: 'سلا' },
  { fr: 'Témara', ar: 'تمارة' },
  { fr: 'Skhirat', ar: 'الصخيرات' },
  { fr: 'Casablanca', ar: 'الدار البيضاء' },
  { fr: 'Mohammedia', ar: 'المحمدية' },
  { fr: 'Berrechid', ar: 'برشيد' },
  { fr: 'Settat', ar: 'سطات' },
  { fr: 'El Jadida', ar: 'الجديدة' },
  { fr: 'Safi', ar: 'آسفي' },
  { fr: 'Marrakech', ar: 'مراكش' },
  { fr: 'Agadir', ar: 'أكادير' },
  { fr: 'Tiznit', ar: 'تيزنيت' },
  { fr: 'Ouarzazate', ar: 'ورزازات' },
  { fr: 'Tinghir', ar: 'تنغير' },
  { fr: 'Errachidia', ar: 'الراشيدية' },
  { fr: 'Béni Mellal', ar: 'بني ملال' },
  { fr: 'Khémisset', ar: 'الخميسات' },
  { fr: 'Kénitra', ar: 'القنيطرة' },
  { fr: 'Sidi Kacem', ar: 'سيدي قاسم' },
  { fr: 'Ouezzane', ar: 'وزان' },
  { fr: 'Chefchaouen', ar: 'شفشاون' },
  { fr: 'Larache', ar: 'العرائش' },
  { fr: 'Tanger', ar: 'طنجة' },
  { fr: 'Tétouan', ar: 'تطوان' },
  { fr: 'Nador', ar: 'الناظور' },
  { fr: 'Oujda', ar: 'وجدة' },
  { fr: 'Fès', ar: 'فاس' },
  { fr: 'Meknès', ar: 'مكناس' },
  { fr: 'Laâyoune', ar: 'العيون' },
  { fr: 'Dakhla', ar: 'الداخلة' }
];

/* Nom de ville bilingue : « Rabat — الرباط » (arabe d'abord en RTL) */
window.cityLabel = function (fr) {
  if (!fr) return '';
  var lang = (window.I18N && window.I18N.lang) || 'fr';
  for (var i = 0; i < window.CITIES.length; i++) {
    var c = window.CITIES[i];
    if (c.fr === fr) return lang === 'ar' ? c.ar + ' — ' + c.fr : c.fr + ' — ' + c.ar;
  }
  return fr;
};

window.COLLECTIONS = [
  {
    key: 'new', img: 'assets/img/vt4-1.jpg', href: 'shop.html?tag=new',
    kicker: { fr: 'Tout juste arrivé', en: 'Just landed', ar: 'وصل للتو' },
    title:  { fr: 'NOUVEAUTÉS', en: 'NEW ARRIVALS', ar: 'وصل حديثاً' },
    text:   { fr: 'Les pièces qui définissent la saison.', en: 'The pieces that define the season.', ar: 'القطع التي تُحدّد الموسم.' }
  },
  {
    key: 'best', img: 'assets/img/ts4-1.jpg', href: 'shop.html?tag=best',
    kicker: { fr: 'Les plus désirés', en: 'Most wanted', ar: 'الأكثر طلباً' },
    title:  { fr: 'MEILLEURES VENTES', en: 'BEST SELLERS', ar: 'الأكثر مبيعاً' },
    text:   { fr: 'Ce que tout le monde porte en ce moment.', en: 'What everyone is wearing right now.', ar: 'ما يرتديه الجميع الآن.' }
  },
  {
    key: 'trending', img: 'assets/img/ts1-1.jpg', href: 'shop.html?cat=homme',
    kicker: { fr: 'En ce moment', en: 'Right now', ar: 'الآن' },
    title:  { fr: 'TENDANCE', en: 'TRENDING NOW', ar: 'رائج الآن' },
    text:   { fr: 'Les silhouettes qui prennent la ville.', en: 'The silhouettes taking over the city.', ar: 'الخطوط التي تجتاح المدينة.' }
  },
  {
    key: 'exclusive', img: 'assets/img/fe3-1.jpg', href: 'shop.html?cat=femme',
    kicker: { fr: 'Membres uniquement', en: 'Members only', ar: 'للأعضاء فقط' },
    title:  { fr: 'EXCLUSIF', en: 'EXCLUSIVE', ar: 'حصري' },
    text:   { fr: 'Séries limitées. Jamais rééditées.', en: 'Limited runs. Never restocked.', ar: 'إصدارات محدودة. لا تُعاد.' }
  },
  {
    key: 'sale', img: 'assets/img/fe2-1.jpg', href: 'shop.html?tag=sale',
    kicker: { fr: 'Dernier appel', en: 'Final call', ar: 'الفرصة الأخيرة' },
    title:  { fr: 'SOLDES', en: 'SALE', ar: 'تخفيضات' },
    text:   { fr: "Jusqu'à −30 % — jusqu'à épuisement des tailles.", en: 'Up to 30% off — while sizes last.', ar: 'حتى 30% خصم — حتى نفاد المقاسات.' }
  }
];
