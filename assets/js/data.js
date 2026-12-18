/* =========================================================
   MEDSHOP — Catalogue (EN source + FR / AR)
   Catalogue MEDSHOP — photos produits et prix en dirhams.
   ========================================================= */
window.PRODUCTS = [

  /* ---------------- CHAUSSURES ---------------- */
  {
    id: 'sn1', name: 'ASICS Gel-1130 Cream', cat: 'shoes', sub: 'Sneakers', season: null,
    price: 500, old: null, badge: null,
    img: 'assets/img/sn1-1.webp',
    gal: ['assets/img/sn1-1.webp', 'assets/img/sn1-2.webp', 'assets/img/sn1-3.webp', 'assets/img/price/sn1-price.webp?v=38'],
    sizes: ['39','40','41','42'], colors: ['Cream'],
    desc: 'A cream Gel-1130 with green accents. Unisex sizing, a chunky sole and a mesh upper that holds the city.',
    fr: { name: 'ASICS Gel-1130 Crème', desc: "Une Gel-1130 crème aux accents verts. Tailles mixtes, semelle épaisse et tige en mesh qui tient la ville." },
    ar: { name: 'ASICS Gel-1130 كريمي', desc: 'حذاء Gel-1130 كريمي بلمسات خضراء. مقاسات للرجال والنساء، نعل سميك ووجه شبكي يصمد في المدينة.' }
  },
  {
    id: 'sn2', name: 'ASICS Runner Blue', cat: 'shoes', sub: 'Sneakers', season: null,
    price: 500, old: null, badge: null,
    img: 'assets/img/sn2-1.webp',
    gal: ['assets/img/sn2-1.webp', 'assets/img/price/sn2-price.webp?v=38'],
    sizes: ['39','40','41','42'], colors: ['Blue'],
    desc: 'A light blue runner with pink lines and a cushioned sole. Men and women, one pair for every day.',
    fr: { name: 'ASICS Runner Bleu', desc: "Une running bleu clair aux lignes roses et semelle amortie. Homme et femme, une paire pour tous les jours." },
    ar: { name: 'ASICS رانر أزرق', desc: 'حذاء رياضي أزرق فاتح بخطوط وردية ونعل مبطّن. للرجال والنساء، زوج لكل يوم.' }
  },
  {
    id: 'sn3', name: 'ASICS Gel-NYC', cat: 'shoes', sub: 'Sneakers', season: null,
    price: 500, old: null, badge: null,
    img: 'assets/img/sn3-1.webp',
    gal: ['assets/img/sn3-1.webp', 'assets/img/price/sn3-price.webp?v=38'],
    sizes: ['39','40','41','42'], colors: ['Silver','Noir'],
    desc: 'Gel-NYC in silver and black. A tech runner for every day.',
    fr: { name: 'ASICS Gel-NYC', desc: "Gel-NYC argent et noir. Une running technique pour tous les jours." },
    ar: { name: 'ASICS Gel-NYC', desc: 'حذاء Gel-NYC فضي وأسود. حذاء رياضي تقني لكل يوم.' }
  },
  {
    id: 'sn4', name: 'ASICS White Low', cat: 'shoes', sub: 'Sneakers', season: null,
    price: 500, old: null, badge: null,
    img: 'assets/img/sn4-1.webp',
    gal: ['assets/img/sn4-1.webp', 'assets/img/price/sn4-price.webp?v=38'],
    sizes: ['39','40','41','42'], colors: ['White'],
    desc: 'A clean white low-top with grey panels. The quiet pair that goes with everything.',
    fr: { name: 'ASICS White Low', desc: "Une low-top blanche et propre, panneaux gris. La paire discrète qui va avec tout." },
    ar: { name: 'ASICS White Low', desc: 'حذاء لو-توب أبيض نظيف بلمسات رمادية. الزوج الهادئ الذي يناسب كل شيء.' }
  },
  {
    id: 'sn5', name: 'CHAORI Chunky White', cat: 'shoes', sub: 'Sneakers', season: null,
    price: 300, old: null, badge: null,
    img: 'assets/img/sn5-1.webp',
    gal: ['assets/img/sn5-1.webp', 'assets/img/sn5-2.webp', 'assets/img/sn5-3.webp', 'assets/img/sn5-4.webp', 'assets/img/sn5-5.webp', 'assets/img/price/sn5-price.webp?v=38'],
    sizes: ['42','43'], colors: ['White','Black'],
    desc: 'The CHAORI chunky sneaker in white and black. A sculpted sole and a mesh upper.',
    fr: { name: 'CHAORI Chunky Blanche', desc: "La sneaker CHAORI épaisse en blanc et noir. Semelle sculptée et tige en mesh." },
    ar: { name: 'CHAORI شانكي بيضاء', desc: 'حذاء CHAORI السميك باللونين الأبيض والأسود. نعل منحوت ووجه شبكي.' }
  },
  {
    id: 'sn6', name: 'CHAORI Chunky Sage', cat: 'shoes', sub: 'Sneakers', season: null,
    price: 300, old: null, badge: null,
    img: 'assets/img/life/sn6-hero.webp',
    gal: ['assets/img/life/sn6-hero.webp', 'assets/img/life/sn6-detail.webp', 'assets/img/sn6-1.webp', 'assets/img/sn6-2.webp', 'assets/img/sn6-3.webp', 'assets/img/price/sn6-price.webp?v=38'],
    sizes: ['43'], colors: ['White','Sage'],
    desc: 'The CHAORI chunky sneaker in white with sage-green panels and gum accents. A sculpted sole and a mesh upper.',
    fr: { name: 'CHAORI Chunky Sauge', desc: "La sneaker CHAORI épaisse en blanc, panneaux vert sauge et touches gomme. Semelle sculptée et tige en mesh." },
    ar: { name: 'CHAORI شانكي ساج', desc: 'حذاء CHAORI السميك باللون الأبيض مع لمسات أخضر ساج وتفاصيل بلون الصمغ. نعل منحوت ووجه شبكي.' }
  },

  /* ---------------- HOMME / ÉTÉ ---------------- */
  {
    id: 'ts1', name: 'Skeleton Court Tee', cat: 'homme', sub: 'T-Shirts', season: 'ete',
    price: 149, old: null, badge: null,
    img: 'assets/img/ts1-1.webp',
    gal: ['assets/img/ts1-1.webp'],
    sizes: ['S','M','L','XL','XXL'], colors: ['Ivory'],
    desc: 'Cotton with a skeleton basketball print. Oversized fit, dropped shoulder.',
    fr: { name: 'T-shirt Skeleton Court', desc: "Coton avec un print squelette basket. Coupe oversize, épaules tombées." },
    ar: { name: 'تي شيرت سكيليتون كورت', desc: 'قطن بطبعة هيكل عظمي لكرة السلة. قصّة واسعة وأكتاف منسدلة.' }
  },
  {
    id: 'ts2', name: 'Gnawa Nights Tee', cat: 'homme', sub: 'T-Shirts', season: 'ete',
    price: 149, old: null, badge: null,
    img: 'assets/img/ts2-1.webp',
    gal: ['assets/img/ts2-1.webp'],
    sizes: ['S','M','L','XL'], colors: ['Ivory','Noir'],
    desc: 'A white tee printed with the Gnawa Nights artwork. Traditional motif, modern cut, one colour of ink and a lot of silence.',
    fr: { name: 'T-shirt Gnawa Nights', desc: "Un t-shirt blanc imprimé du visuel Gnawa Nights. Motif traditionnel, coupe moderne, une seule couleur d'encre et beaucoup de silence." },
    ar: { name: 'تي شيرت غناوة نايتس', desc: 'تي شيرت أبيض بطبعة Gnawa Nights. زخرفة تقليدية وقصّة عصرية، بلون حبر واحد وكثير من الهدوء.' }
  },
  {
    id: 'ts3', name: 'Graffiti Studio Tee', cat: 'homme', sub: 'T-Shirts', season: 'ete',
    price: 149, old: null, badge: null,
    img: 'assets/img/ts3-1.webp',
    gal: ['assets/img/ts3-1.webp'],
    sizes: ['S','M','L','XL'], colors: ['Ivory'],
    desc: 'Colour-block graffiti print on cotton. Loud on the chest, quiet everywhere else.',
    fr: { name: 'T-shirt Graffiti Studio', desc: "Print graffiti color-block sur coton. Bruyant sur la poitrine, silencieux partout ailleurs." },
    ar: { name: 'تي شيرت غرافيتي ستوديو', desc: 'طبعة غرافيتي ملوّنة على قطن. صاخبة على الصدر، هادئة في كل مكان آخر.' }
  },
  {
    id: 'ts4', name: 'Chicago Varsity Tee', cat: 'homme', sub: 'T-Shirts', season: 'ete',
    price: 169, old: null, badge: null,
    img: 'assets/img/ts4-1.webp',
    gal: ['assets/img/ts4-1.webp'],
    sizes: ['S','M','L','XL','XXL'], colors: ['Noir'],
    desc: 'Black tee, varsity lettering, washed-out print. The kind of piece that looks better after a season of wear.',
    fr: { name: 'T-shirt Chicago Varsity', desc: "T-shirt noir, lettrage varsity, print délavé. Le genre de pièce qui rend mieux après une saison de porté." },
    ar: { name: 'تي شيرت شيكاغو فارسيتي', desc: 'تي شيرت أسود بحروف جامعية وطبعة باهتة. قطعة تزداد جمالاً بعد موسم من الاستعمال.' }
  },
  {
    id: 'ts5', name: 'Linkin Park Tee', cat: 'homme', sub: 'T-Shirts', season: 'ete',
    price: 169, old: null, badge: null,
    img: 'assets/img/ts5-1.webp',
    gal: ['assets/img/ts5-1.webp'],
    sizes: ['S','M','L','XL'], colors: ['Graphite','Noir'],
    desc: 'Charcoal tee with the Linkin Park print and a soft-hand finish. Cut boxy, worn loose.',
    fr: { name: 'T-shirt Linkin Park', desc: "T-shirt anthracite avec le print Linkin Park et un toucher doux. Coupe boxy, à porter large." },
    ar: { name: 'تي شيرت لينكين بارك', desc: 'تي شيرت فحمي بطبعة Linkin Park وملمس ناعم. قصّة واسعة، تُلبس مرتخية.' }
  },
  {
    id: 'fe6', name: 'Navy Swim Shorts', cat: 'homme', sub: 'Maillots', season: 'ete',
    price: 199, old: null, badge: null,
    img: 'assets/img/fe6-1.webp',
    gal: ['assets/img/fe6-1.webp', 'assets/img/fe6-2.webp'],
    sizes: ['S','M','L','XL'], colors: ['Navy'],
    desc: 'Navy swim shorts with a drawstring waist and a mesh lining. Cut short.',
    fr: { name: 'Short de Bain Marine', desc: "Short de bain marine, taille à cordon et doublure filet. Coupe courte." },
    ar: { name: 'شورت سباحة كحلي', desc: 'شورت سباحة كحلي بخصر مربوط وبطانة شبكية. قصير.' }
  },
  {
    id: 'fe7', name: 'Sun Swim Shorts', cat: 'homme', sub: 'Maillots', season: 'ete',
    price: 199, old: null, badge: null,
    img: 'assets/img/fe7-1.webp',
    gal: ['assets/img/fe7-1.webp'],
    sizes: ['S','M','L','XL'], colors: ['Solar'],
    desc: 'A gradient yellow swim short, elastic waist, mesh lining. The loudest piece of a quiet wardrobe.',
    fr: { name: 'Short de Bain Soleil', desc: "Un short de bain jaune dégradé, taille élastique, doublure filet. La pièce la plus bruyante d'un vestiaire silencieux." },
    ar: { name: 'شورت سباحة شمسي', desc: 'شورت سباحة أصفر متدرّج بخصر مطاطي وبطانة شبكية. أكثر قطعة صاخبة في خزانة هادئة.' }
  },

  /* ---------------- HOMME / MI-SAISON & HIVER ---------------- */

  /* ---------------- FEMME ---------------- */
  {
    id: 'vt4', name: 'Silk Shirt Set', cat: 'femme', sub: 'Ensembles', season: 'ete',
    price: 249, old: null, badge: null,
    img: 'assets/img/vt4-1.webp',
    gal: ['assets/img/vt4-1.webp', 'assets/img/vt4-2.webp'],
    sizes: ['XS','S','M','L'], colors: ['Ivory'],
    desc: 'A fluid shirt and wide trousers with a tonal embroidered pocket. Cut to drape.',
    fr: { name: 'Ensemble Chemise Soie', desc: "Chemise fluide et pantalon large, poche brodée tonale. Une coupe qui tombe juste." },
    ar: { name: 'طقم قميص حريري', desc: 'قميص سلس وبنطال واسع، بجيب مطرّز بنفس اللون. قصّة تنسدل بأناقة.' }
  },
  {
    id: 'vt5', name: 'White Heart Shirt', cat: 'femme', sub: 'Chemises', season: 'ete',
    price: 249, old: null, badge: null,
    img: 'assets/img/vt5-1.webp',
    gal: ['assets/img/vt5-1.webp'],
    sizes: ['XS','S','M','L'], colors: ['Ivory','Red'],
    desc: 'A clean white shirt with a red heart emblem on the chest. Soft cotton, worn open or buttoned.',
    fr: { name: 'Chemise Coeur Blanc', desc: "Une chemise blanche nette avec un coeur rouge sur la poitrine. Coton doux, à porter ouvert ou boutonné." },
    ar: { name: 'قميص قلب أبيض', desc: 'قميص أبيض نظيف بقلب أحمر على الصدر. قطن ناعم، يُلبس مفتوحاً أو مغلقاً.' }
  },
  {
    id: 'fe1', name: 'Hibiscus Wrap Dress', cat: 'femme', sub: 'Robes', season: 'ete',
    price: 329, old: null, badge: null,
    img: 'assets/img/fe1-1.webp',
    gal: ['assets/img/fe1-1.webp', 'assets/img/fe1-2.webp'],
    sizes: ['XS','S','M','L'], colors: ['Ivory','Rosewood'],
    desc: 'A cream wrap dress printed with coral hibiscus and green leaves. Short flutter sleeves, a tie belt at the waist and a flowing skirt.',
    fr: { name: 'Robe Portefeuille Hibiscus', desc: "Une robe portefeuille crème imprimée d'hibiscus corail et de feuilles vertes. Manches courtes volantées, ceinture nouée à la taille et jupe fluide." },
    ar: { name: 'فستان هيبيسكوس ملفوف', desc: 'فستان ملفوف بلون كريمي مطبوع بزهرة الهيبيسكوس المرجانية وأوراق خضراء. أكمام قصيرة مرفرفة، حزام مربوط عند الخصر وتنورة سلسة.' }
  },
  {
    id: 'fe2', name: 'Powder Pink Dress', cat: 'femme', sub: 'Robes', season: 'ete',
    price: 299, old: null, badge: null,
    img: 'assets/img/fe2-1.webp',
    gal: ['assets/img/fe2-1.webp'],
    sizes: ['XS','S','M','L'], colors: ['Blush'],
    desc: 'Powder pink, fine straps, a skirt that falls just below the knee. The summer dress you keep reaching for.',
    fr: { name: 'Robe Rose Poudré', desc: "Rose poudré, fines bretelles, jupe qui tombe juste sous le genou. La robe d'été vers laquelle on revient toujours." },
    ar: { name: 'فستان وردي باهت', desc: 'وردي باهت، بحمالات رفيعة وتنورة تصل تحت الركبة بقليل. فستان الصيف الذي تعودين إليه دائماً.' }
  },
  {
    id: 'fe3', name: 'Graphic Black Set', cat: 'femme', sub: 'Ensembles', season: 'mi-saison',
    price: 279, old: null, badge: null,
    img: 'assets/img/fe3-1.webp',
    gal: ['assets/img/fe3-1.webp', 'assets/img/fe3-2.webp'],
    sizes: ['XS','S','M','L'], colors: ['Noir'],
    desc: 'Black knit top with a graphic floral skirt. Two pieces, one line, endless combinations.',
    fr: { name: 'Ensemble Noir Graphique', desc: "Top en maille noir et jupe fleurie graphique. Deux pièces, une ligne, des combinaisons infinies." },
    ar: { name: 'طقم أسود غرافيك', desc: 'توب تريكو أسود وتنورة بزخرفة زهرية. قطعتان، خط واحد، وتوليفات لا تنتهي.' }
  },
  {
    id: 'fe4', name: 'Ivory Cardigan', cat: 'femme', sub: 'Mailles', season: 'hiver',
    price: 259, old: null, badge: null,
    img: 'assets/img/fe4-1.webp',
    gal: ['assets/img/fe4-1.webp', 'assets/img/fe4-2.webp'],
    sizes: ['XS','S','M','L'], colors: ['Ivory','Red'],
    desc: 'A soft ivory cardigan with contrast piping and gold buttons. Light enough for every season.',
    fr: { name: 'Cardigan Ivoire', desc: "Un cardigan ivoire tout doux, passepoil contrasté et boutons dorés. Assez léger pour toutes les saisons." },
    ar: { name: 'كارديغان عاجي', desc: 'كارديغان عاجي ناعم بحواف متباينة وأزرار ذهبية. خفيف بما يكفي لكل الفصول.' }
  },
  {
    id: 'fe5', name: 'Royal Blue Set', cat: 'femme', sub: 'Ensembles', season: 'mi-saison',
    price: 289, old: null, badge: null,
    img: 'assets/img/fe5-1.webp',
    gal: ['assets/img/fe5-1.webp'],
    sizes: ['XS','S','M','L'], colors: ['Navy'],
    desc: 'Royal blue two-piece in a light fabric: short sleeve top and wide trousers. One colour, no compromise.',
    fr: { name: 'Ensemble Bleu Roi', desc: "Deux-pièces bleu roi en tissu léger : haut à manches courtes et pantalon large. Une couleur, aucun compromis." },
    ar: { name: 'طقم أزرق ملكي', desc: 'طقم أزرق ملكي من قماش خفيف: توب بأكمام قصيرة وبنطال واسع. لون واحد، بلا تنازلات.' }
  },

  /* ---------------- ACCESSOIRES ---------------- */
  {
    id: 'ac1', name: 'Braided Leather Bracelet', cat: 'accessories', sub: 'Bracelets', season: null,
    price: 89, old: null, badge: null,
    img: 'assets/img/ac1-1.webp',
    gal: ['assets/img/ac1-1.webp', 'assets/img/ac1-2.webp'],
    sizes: ['Unique'], colors: ['Cognac','Noir'],
    desc: 'Braided leather bracelet with a brushed steel clasp. Two wraps, one clean line on the wrist.',
    fr: { name: 'Bracelet Cuir Tressé', desc: "Bracelet en cuir tressé, fermoir en acier brossé. Deux tours, une ligne nette au poignet." },
    ar: { name: 'إسوارة جلد مضفّرة', desc: 'إسوارة جلد مضفّر بمشبك من الفولاذ المصقول. لفّتان وخط نظيف على المعصم.' }
  },
  {
    id: 'ac2', name: 'Steel Bracelet', cat: 'accessories', sub: 'Bracelets', season: null,
    price: 99, old: null, badge: null,
    img: 'assets/img/ac2-1.webp',
    gal: ['assets/img/ac2-1.webp', 'assets/img/ac2-2.webp'],
    sizes: ['Unique'], colors: ['Silver'],
    desc: 'A steel chain bracelet with a lobster clasp. Heavy enough to feel, light enough to forget.',
    fr: { name: 'Bracelet Acier', desc: "Un bracelet chaîne en acier, fermoir mousqueton. Assez lourd pour se sentir, assez léger pour s'oublier." },
    ar: { name: 'إسوارة فولاذية', desc: 'إسوارة سلسلة فولاذية بمشبك جراد البحر. ثقيلة بما يكفي لتُحسّ، وخفيفة بما يكفي لتُنسى.' }
  },
  {
    id: 'ac3', name: 'Black Leather Bracelet', cat: 'accessories', sub: 'Bracelets', season: null,
    price: 79, old: null, badge: null,
    img: 'assets/img/ac3-1.webp',
    gal: ['assets/img/ac3-1.webp', 'assets/img/ac3-2.webp'],
    sizes: ['Unique'], colors: ['Noir'],
    desc: 'Multi-strand black leather with a magnetic clasp. Worn alone or stacked with steel.',
    fr: { name: 'Bracelet Cuir Noir', desc: "Cuir noir multi-tours, fermoir magnétique. À porter seul ou empilé avec de l'acier." },
    ar: { name: 'إسوارة جلد أسود', desc: 'جلد أسود متعدد اللفات بمشبك مغناطيسي. يُلبس وحده أو مع الفولاذ.' }
  },
  {
    id: 'ac4', name: 'Red Bracelet', cat: 'accessories', sub: 'Bracelets', season: null,
    price: 79, old: null, badge: null,
    img: 'assets/img/ac4-1.webp',
    gal: ['assets/img/ac4-1.webp'],
    sizes: ['Unique'], colors: ['Red'],
    desc: 'Deep red leather, single wrap, steel buckle. The one colour that lifts a black outfit.',
    fr: { name: 'Bracelet Rouge', desc: "Cuir rouge profond, un seul tour, boucle acier. La couleur qui réveille une tenue noire." },
    ar: { name: 'إسوارة حمراء', desc: 'جلد أحمر عميق، لفّة واحدة، وإبزيم فولاذي. اللون الذي يُحيي إطلالة سوداء.' }
  },
  {
    id: 'ac5', name: 'Leather Bracelet Set', cat: 'accessories', sub: 'Bracelets', season: null,
    price: 149, old: null, badge: null,
    img: 'assets/img/ac5-1.webp',
    gal: ['assets/img/ac5-1.webp', 'assets/img/ac5-2.webp'],
    sizes: ['Unique'], colors: ['Noir','Cognac'],
    desc: 'A set of four leather bracelets, each a different weave. Stack them all or trade them.',
    fr: { name: 'Set Bracelets Cuir', desc: "Un set de quatre bracelets en cuir, chacun avec un tressage différent. À empiler ou à échanger." },
    ar: { name: 'طقم إسوارات جلدية', desc: 'طقم من أربع إسوارات جلدية، كل واحدة بضفيرة مختلفة. اجمعها كلها أو بادلها.' }
  },
  {
    id: 'ac6', name: 'Casio Vintage Watch', cat: 'accessories', sub: 'Montres', season: null,
    price: 349, old: null, badge: null,
    img: 'assets/img/ac6-1.webp',
    gal: ['assets/img/ac6-1.webp'],
    sizes: ['42 mm'], colors: ['Gold','Noir'],
    desc: 'A gold digital watch. Resin case, steel bracelet, and a face that reads at a glance.',
    fr: { name: 'Montre Casio Vintage', desc: "Une montre digitale dorée. Boîtier résine, bracelet acier, un cadran qui se lit d'un coup d'œil." },
    ar: { name: 'ساعة كاسيو فينتاج', desc: 'ساعة رقمية ذهبية. هيكل راتنجي، سوار فولاذي، وواجهة تُقرأ بنظرة.' }
  },

  /* ---------------- COQUES ---------------- */
  {
    id: 'pc1', name: 'Rugged Case Xiaomi Redmi A5', cat: 'coques', sub: 'Coques', season: null,
    price: 35, old: null, badge: 'new',
    img: 'assets/img/pc1-1.webp',
    gal: ['assets/img/pc1-1.webp'],
    sizes: ['Unique'], colors: ['Grey'],
    desc: 'Grey rugged case for Xiaomi Redmi A5 with reinforced corners and a textured back.',
    fr: { name: 'Coque Rugged Xiaomi Redmi A5', desc: "Coque rigide grise pour Xiaomi Redmi A5, coins renforcés et dos texturé." },
    ar: { name: 'غلاف Rugged لـ Xiaomi Redmi A5', desc: 'غلاف متين رمادي لـ Xiaomi Redmi A5 بزوايا مقوّاة وظهر منقّش.' }
  },
  {
    id: 'pc2', name: 'Rugged Case Xiaomi Redmi K30 5G', cat: 'coques', sub: 'Coques', season: null,
    price: 35, old: null, badge: 'new',
    img: 'assets/img/pc2-1.webp',
    gal: ['assets/img/pc2-1.webp'],
    sizes: ['Unique'], colors: ['Noir'],
    desc: 'Black rugged case for Xiaomi Redmi K30 5G with red accents and a textured grip.',
    fr: { name: 'Coque Rugged Xiaomi Redmi K30 5G', desc: "Coque robuste noire pour Xiaomi Redmi K30 5G, accents rouges et prise texturée." },
    ar: { name: 'غلاف Rugged لـ Xiaomi Redmi K30 5G', desc: 'غلاف متين أسود لـ Xiaomi Redmi K30 5G بلمسات حمراء وملمس متين.' }
  },
  {
    id: 'pc3', name: 'Clear Case Oppo A18 / A38', cat: 'coques', sub: 'Coques', season: null,
    price: 30, old: null, badge: 'new',
    img: 'assets/img/pc3-1.webp',
    gal: ['assets/img/pc3-1.webp'],
    sizes: ['Unique'], colors: ['Sky'],
    desc: 'Transparent case with a light blue tint for Oppo A18 4G and Oppo A38.',
    fr: { name: 'Coque Transparente Oppo A18 / A38', desc: "Coque transparente teintée bleu clair pour Oppo A18 4G et Oppo A38." },
    ar: { name: 'غلاف شفاف لـ Oppo A18 / A38', desc: 'غلاف شفاف بلمسة زرقاء فاتحة لـ Oppo A18 4G و Oppo A38.' }
  },
  {
    id: 'pc4', name: 'Clear MagSafe Case iPhone 15', cat: 'coques', sub: 'Coques', season: null,
    price: 40, old: null, badge: 'new',
    img: 'assets/img/pc4-1.webp',
    gal: ['assets/img/pc4-1.webp'],
    sizes: ['Unique'], colors: ['Transparent'],
    desc: 'Transparent case for iPhone 15 with a visible MagSafe ring and a slim profile.',
    fr: { name: 'Coque Transparente MagSafe iPhone 15', desc: "Coque transparente pour iPhone 15 avec anneau MagSafe visible et profil fin." },
    ar: { name: 'غلاف شفاف MagSafe لـ iPhone 15', desc: 'غلاف شفاف لـ iPhone 15 بحلقة MagSafe ظاهرة وتصميم نحيف.' }
  },
  {
    id: 'pc5', name: 'Phone Cover Samsung Galaxy S25', cat: 'coques', sub: 'Coques', season: null,
    price: 39, old: null, badge: 'new',
    img: 'assets/img/pc5-1.webp',
    gal: ['assets/img/pc5-1.webp'],
    sizes: ['Unique'], colors: ['Bordeaux'],
    desc: 'Burgundy case for Samsung Galaxy S25 with a matte back and open camera cutouts.',
    fr: { name: 'Coque Samsung Galaxy S25', desc: "Coque bordeaux pour Samsung Galaxy S25, dos mat et découpes photo dégagées." },
    ar: { name: 'غلاف Samsung Galaxy S25', desc: 'غلاف عنابي لـ Samsung Galaxy S25 بظهر مطفي وفتحات مفتوحة للكاميرا.' }
  },

  /* ---------------- LUNETTES ---------------- */
  {
    id: 'sg1', name: 'Guess Cat-Eye Sunglasses', cat: 'lunettes', sub: 'Lunettes', season: null,
    price: 119, old: null, badge: 'new',
    img: 'assets/img/sg1-1.webp',
    gal: ['assets/img/sg1-1.webp'],
    sizes: ['Unique'], colors: ['Tortoise'],
    desc: 'Cat-eye sunglasses with a tortoiseshell frame and gradient lenses.',
    fr: { name: 'Lunettes Cat-Eye Guess', desc: "Lunettes cat-eye à monture écaille et verres dégradés." },
    ar: { name: 'نظارات Cat-Eye من Guess', desc: 'نظارات شمسية كات-آي بإطار بنقشة السلحفاة وعدسات متدرّجة.' }
  },
  {
    id: 'sg2', name: 'Chanel Square Sunglasses', cat: 'lunettes', sub: 'Lunettes', season: null,
    price: 119, old: null, badge: 'new',
    img: 'assets/img/sg2-1.webp',
    gal: ['assets/img/sg2-1.webp'],
    sizes: ['Unique'], colors: ['Gold'],
    desc: 'Square sunglasses with a thin gold-tone frame and grey gradient lenses.',
    fr: { name: 'Lunettes Carrées Chanel', desc: "Lunettes carrées à fine monture dorée et verres gris dégradés." },
    ar: { name: 'نظارات شمسية مربعة من Chanel', desc: 'نظارات مربعة بإطار ذهبي رفيع وعدسات رمادية متدرّجة.' }
  },
  {
    id: 'sg3', name: 'Coach Cat-Eye Sunglasses', cat: 'lunettes', sub: 'Lunettes', season: null,
    price: 119, old: null, badge: 'new',
    img: 'assets/img/sg3-1.webp',
    gal: ['assets/img/sg3-1.webp'],
    sizes: ['Unique'], colors: ['Noir'],
    desc: 'Black cat-eye sunglasses with a gold-tone C emblem on the temple and grey gradient lenses.',
    fr: { name: 'Lunettes Cat-Eye Coach', desc: "Lunettes cat-eye noires avec emblème C doré sur la branche et verres gris dégradés." },
    ar: { name: 'نظارات كات-آي من Coach', desc: 'نظارات كات-آي سوداء بشعار C ذهبي على الذراع وعدسات رمادية متدرّجة.' }
  },
  {
    id: 'sg4', name: 'Quay Big Time Sunglasses', cat: 'lunettes', sub: 'Lunettes', season: null,
    price: 109, old: null, badge: 'new',
    img: 'assets/img/sg4-1.webp',
    gal: ['assets/img/sg4-1.webp'],
    sizes: ['Unique'], colors: ['RoseGold'],
    desc: 'Oversized square sunglasses with a rose-gold frame and brown gradient lenses.',
    fr: { name: 'Lunettes Quay Big Time', desc: "Lunettes carrées oversize à monture rose doré et verres bruns dégradés." },
    ar: { name: 'نظارات Quay Big Time', desc: 'نظارات مربعة كبيرة بإطار ذهبي وردي وعدسات بنية متدرّجة.' }
  },
  {
    id: 'sg5', name: 'Solediva Rhinestone Sunglasses', cat: 'lunettes', sub: 'Lunettes', season: null,
    price: 109, old: null, badge: 'new',
    img: 'assets/img/sg5-1.webp',
    gal: ['assets/img/sg5-1.webp'],
    sizes: ['Unique'], colors: ['Noir','Purple'],
    desc: 'Oval sunglasses with a black frame, rhinestone detail on the temples and purple gradient lenses.',
    fr: { name: 'Lunettes Solediva Strass', desc: "Lunettes ovales à monture noire, détails strass sur les branches et verres violets dégradés." },
    ar: { name: 'نظارات Solediva بالكريستال', desc: 'نظارات بيضاوية بإطار أسود وتفاصيل كريستالية على الذراعين وعدسات بنفسجية متدرّجة.' }
  },
  {
    id: 'sg6', name: 'Moscot Square Sunglasses', cat: 'lunettes', sub: 'Lunettes', season: null,
    price: 99, old: null, badge: 'new',
    img: 'assets/img/sg6-1.webp',
    gal: ['assets/img/sg6-1.webp'],
    sizes: ['Unique'], colors: ['Navy','Amber'],
    desc: 'Square sunglasses with a navy frame and amber lenses.',
    fr: { name: 'Lunettes Carrées Moscot', desc: "Lunettes carrées à monture marine et verres ambrés." },
    ar: { name: 'نظارات مربعة من Moscot', desc: 'نظارات مربعة بإطار كحلي وعدسات كهرمانية.' }
  },
  {
    id: 'sg7', name: 'Rectangle Sunglasses Gold & Green', cat: 'lunettes', sub: 'Lunettes', season: null,
    price: 109, old: null, badge: 'new',
    img: 'assets/img/sg7-1.webp',
    gal: ['assets/img/sg7-1.webp'],
    sizes: ['Unique'], colors: ['Gold','Green'],
    desc: 'Slim rectangular sunglasses with a gold frame, green lenses and tortoiseshell temples.',
    fr: { name: 'Lunettes Rectangulaires Or et Vert', desc: "Lunettes rectangulaires fines à monture dorée, verres verts et branches écaille." },
    ar: { name: 'نظارات مستطيلة ذهبية وخضراء', desc: 'نظارات مستطيلة رفيعة بإطار ذهبي وعدسات خضراء وذراعين بنقشة السلحفاة.' }
  },
  {
    id: 'sg8', name: 'Gucci Rectangle Sunglasses', cat: 'lunettes', sub: 'Lunettes', season: null,
    price: 119, old: null, badge: 'new',
    img: 'assets/img/sg8-1.webp',
    gal: ['assets/img/sg8-1.webp'],
    sizes: ['Unique'], colors: ['Noir'],
    desc: 'Black rectangular sunglasses with grey-green lenses and a wide frame.',
    fr: { name: 'Lunettes Rectangulaires Gucci', desc: "Lunettes rectangulaires noires à verres gris-vert et monture large." },
    ar: { name: 'نظارات مستطيلة من Gucci', desc: 'نظارات مستطيلة سوداء بعدسات رمادية مخضرة وإطار عريض.' }
  },
  {
    id: 'sg9', name: 'Ray-Ban Clubmaster', cat: 'lunettes', sub: 'Lunettes', season: null,
    price: 119, old: null, badge: 'new',
    img: 'assets/img/sg9-1.webp',
    gal: ['assets/img/sg9-1.webp'],
    sizes: ['Unique'], colors: ['Noir','Gold'],
    desc: 'Clubmaster sunglasses with a black frame, gold-tone bridge and green-grey lenses.',
    fr: { name: 'Ray-Ban Clubmaster', desc: "Lunettes Clubmaster à monture noire, pont doré et verres vert-gris." },
    ar: { name: 'Ray-Ban Clubmaster', desc: 'نظارات Clubmaster بإطار أسود وجسر ذهبي وعدسات رمادية مخضرة.' }
  },
  {
    id: 'sg10', name: 'Polarized Square Sunglasses', cat: 'lunettes', sub: 'Lunettes', season: null,
    price: 89, old: null, badge: 'new',
    img: 'assets/img/sg10-1.webp',
    gal: ['assets/img/sg10-1.webp'],
    sizes: ['Unique'], colors: ['Noir'],
    desc: 'All-black square sunglasses with dark polarized lenses and a matte frame.',
    fr: { name: 'Lunettes Carrées Polarisées', desc: "Lunettes carrées tout noir à verres polarisés foncés et monture mate." },
    ar: { name: 'نظارات مربعة مستقطبة', desc: 'نظارات مربعة سوداء بالكامل بعدسات مستقطبة داكنة وإطار مطفي.' }
  },
  {
    id: 'sg11', name: 'Calvin Klein Sunglasses', cat: 'lunettes', sub: 'Lunettes', season: null,
    price: 119, old: null, badge: 'new',
    img: 'assets/img/sg11-1.webp',
    gal: ['assets/img/sg11-1.webp'],
    sizes: ['Unique'], colors: ['Noir','Brown'],
    desc: 'Square sunglasses with a black frame and brown gradient lenses.',
    fr: { name: 'Lunettes Calvin Klein', desc: "Lunettes carrées à monture noire et verres bruns dégradés." },
    ar: { name: 'نظارات Calvin Klein', desc: 'نظارات مربعة بإطار أسود وعدسات بنية متدرّجة.' }
  },

  /* ---------------- CASQUETTES ---------------- */
  {
    id: 'cp1', name: 'Chicago Snapback Cap', cat: 'casquettes', sub: 'Casquettes', season: null,
    price: 75, old: null, badge: 'new',
    img: 'assets/img/cp1-1.webp',
    gal: ['assets/img/cp1-1.webp'],
    sizes: ['Unique'], colors: ['Green','Cream'],
    desc: 'Two-tone green and cream snapback with Chicago embroidery on the front.',
    fr: { name: 'Casquette Snapback Chicago', desc: "Casquette snapback bicolore verte et crème avec broderie Chicago devant." },
    ar: { name: 'قبعة سناباك شيكاغو', desc: 'قبعة سناباك بلونين أخضر وكريمي بتطريز Chicago في الأمام.' }
  },
  {
    id: 'cp2', name: 'YETI Prost! Flat Brim Cap', cat: 'casquettes', sub: 'Casquettes', season: null,
    price: 79, old: null, badge: 'new',
    img: 'assets/img/cp2-1.webp',
    gal: ['assets/img/cp2-1.webp'],
    sizes: ['Unique'], colors: ['Camel'],
    desc: 'Camel flat-brim cap with a YETI Prost! patch on the front.',
    fr: { name: 'Casquette YETI Prost!', desc: "Casquette à visière plate camel avec écusson YETI Prost! devant." },
    ar: { name: 'قبعة YETI Prost!', desc: 'قبعة بحافة مسطحة بلون الجمل مع شعار YETI Prost! في الأمام.' }
  },
  {
    id: 'cp3', name: 'Adidas Trefoil Cap', cat: 'casquettes', sub: 'Casquettes', season: null,
    price: 79, old: null, badge: 'new',
    img: 'assets/img/cp3-1.webp',
    gal: ['assets/img/cp3-1.webp'],
    sizes: ['Unique'], colors: ['Yellow'],
    desc: 'Yellow cap with the Adidas Trefoil logo embroidered on the front and side.',
    fr: { name: 'Casquette Adidas Trefoil', desc: "Casquette jaune avec logo Adidas Trefoil brodé devant et sur le côté." },
    ar: { name: 'قبعة Adidas Trefoil', desc: 'قبعة صفراء بشعار Adidas Trefoil مطرّز في الأمام والجانب.' }
  },
  {
    id: 'cp4', name: 'Nike DRI-FIT Cap', cat: 'casquettes', sub: 'Casquettes', season: null,
    price: 79, old: null, badge: 'new',
    img: 'assets/img/cp4-1.webp',
    gal: ['assets/img/cp4-1.webp'],
    sizes: ['Unique'], colors: ['Sage'],
    desc: 'Sage-green cap with a Nike swoosh and perforated mesh panels.',
    fr: { name: 'Casquette Nike DRI-FIT', desc: "Casquette vert sauge avec swoosh Nike et panneaux en mesh perforé." },
    ar: { name: 'قبعة Nike DRI-FIT', desc: 'قبعة أخضر ساج بشعار Nike وجوانب شبكية مثقّبة.' }
  },
  {
    id: 'cp5', name: 'NY Yankees 9FIFTY Snapback', cat: 'casquettes', sub: 'Casquettes', season: null,
    price: 75, old: null, badge: 'new',
    img: 'assets/img/cp5-1.webp',
    gal: ['assets/img/cp5-1.webp'],
    sizes: ['Unique'], colors: ['Navy'],
    desc: 'Navy snapback with the white NY logo and side embroidery.',
    fr: { name: 'Casquette NY Yankees 9FIFTY', desc: "Casquette snapback marine avec logo NY blanc et broderies sur le côté." },
    ar: { name: 'قبعة NY Yankees 9FIFTY', desc: 'قبعة سناباك كحلية بشعار NY أبيض وتطريز على الجانب.' }
  },
  {
    id: 'cp6', name: 'Space Print Bucket Hat', cat: 'casquettes', sub: 'Casquettes', season: null,
    price: 70, old: null, badge: 'new',
    img: 'assets/img/cp6-1.webp',
    gal: ['assets/img/cp6-1.webp'],
    sizes: ['Unique'], colors: ['White'],
    desc: 'White bucket hat covered with colourful space and planet prints.',
    fr: { name: 'Bob Imprimé Espace', desc: "Bob blanc couvert d'imprimés colorés de l'espace et des planètes." },
    ar: { name: 'قبعة دلو بطبعة الفضاء', desc: 'قبعة دلو بيضاء مليئة برسومات ملوّنة للفضاء والكواكب.' }
  },
  {
    id: 'cp7', name: 'LA Dodgers Fitted Cap', cat: 'casquettes', sub: 'Casquettes', season: null,
    price: 79, old: null, badge: 'new',
    img: 'assets/img/cp7-1.webp',
    gal: ['assets/img/cp7-1.webp'],
    sizes: ['Unique'], colors: ['Blue'],
    desc: 'Light blue fitted cap with a white LA logo and a flat brim.',
    fr: { name: 'Casquette LA Dodgers', desc: "Casquette ajustée bleu clair avec logo LA blanc et visière plate." },
    ar: { name: 'قبعة LA Dodgers', desc: 'قبعة زرقاء فاتحة بمقاس ثابت وشعار LA أبيض وحافة مسطحة.' }
  },

  /* ---------------- AUDIO ---------------- */
  {
    id: 'au1', name: 'TWS Pro 60 Earbuds', cat: 'audio', sub: 'Audio', season: null,
    price: 149, old: null, badge: 'new',
    img: 'assets/img/au1-1.webp',
    gal: ['assets/img/au1-1.webp'],
    sizes: ['Unique'], colors: ['Grey'],
    desc: 'Grey wireless earbuds with a translucent case and a glowing ring.',
    fr: { name: 'Écouteurs TWS Pro 60', desc: "Écouteurs sans fil gris avec boîtier translucide et anneau lumineux." },
    ar: { name: 'سماعات TWS Pro 60', desc: 'سماعات لاسلكية رمادية بعلبة شبه شفافة وحلقة ضوئية.' }
  },
  {
    id: 'au2', name: 'Oraimo Wireless Earbuds', cat: 'audio', sub: 'Audio', season: null,
    price: 199, old: null, badge: 'new',
    img: 'assets/img/au2-1.webp',
    gal: ['assets/img/au2-1.webp'],
    sizes: ['Unique'], colors: ['Noir'],
    desc: 'Black Oraimo wireless earbuds with a matching case and small indicator lights.',
    fr: { name: 'Écouteurs Oraimo', desc: "Écouteurs sans fil Oraimo noirs avec boîtier assorti et petits témoins lumineux." },
    ar: { name: 'سماعات Oraimo اللاسلكية', desc: 'سماعات Oraimo لاسلكية سوداء مع علبة بنفس اللون ومؤشرات ضوئية صغيرة.' }
  },
  {
    id: 'au3', name: 'JBL Live Over-Ear Headphones', cat: 'audio', sub: 'Audio', season: null,
    price: 299, old: null, badge: 'new',
    img: 'assets/img/au3-1.webp',
    gal: ['assets/img/au3-1.webp'],
    sizes: ['Unique'], colors: ['Navy'],
    desc: 'Navy blue JBL Live over-ear headphones with a padded headband and plush ear cushions.',
    fr: { name: 'Casque JBL Live', desc: "Casque JBL Live bleu marine à arceau rembourré et coussinets moelleux." },
    ar: { name: 'سماعة رأس JBL Live', desc: 'سماعة رأس JBL Live كحلية بحزام مبطّن ووسائد ناعمة.' }
  },
  {
    id: 'au4', name: 'AirPods Pro 3', cat: 'audio', sub: 'Audio', season: null,
    price: 299, old: null, badge: 'new',
    img: 'assets/img/au4-1.webp',
    gal: ['assets/img/au4-1.webp'],
    sizes: ['Unique'], colors: ['White'],
    desc: 'White wireless earbuds with a white case and black acoustic vents.',
    fr: { name: 'AirPods Pro 3', desc: "Écouteurs sans fil blancs avec boîtier blanc et ouvertures noires." },
    ar: { name: 'AirPods Pro 3', desc: 'سماعات لاسلكية بيضاء بعلبة بيضاء وفتحات سوداء.' }
  },
  {
    id: 'au5', name: 'AirPods 4', cat: 'audio', sub: 'Audio', season: null,
    price: 279, old: null, badge: 'new',
    img: 'assets/img/au5-1.webp',
    gal: ['assets/img/au5-1.webp'],
    sizes: ['Unique'], colors: ['White'],
    desc: 'White wireless earbuds with a compact white case and a small indicator light.',
    fr: { name: 'AirPods 4', desc: "Écouteurs sans fil blancs avec boîtier blanc compact et petit témoin lumineux." },
    ar: { name: 'AirPods 4', desc: 'سماعات لاسلكية بيضاء بعلبة بيضاء صغيرة ومؤشر ضوئي صغير.' }
  },
  {
    id: 'au6', name: 'UGREEN Over-Ear Headphones', cat: 'audio', sub: 'Audio', season: null,
    price: 249, old: null, badge: 'new',
    img: 'assets/img/au6-1.webp',
    gal: ['assets/img/au6-1.webp'],
    sizes: ['Unique'], colors: ['Noir'],
    desc: 'Black UGREEN over-ear headphones with a padded headband and soft ear cushions.',
    fr: { name: 'Casque UGREEN', desc: "Casque UGREEN noir à arceau rembourré et coussinets doux." },
    ar: { name: 'سماعة رأس UGREEN', desc: 'سماعة رأس UGREEN سوداء بحزام مبطّن ووسائد ناعمة.' }
  },
  {
    id: 'au7', name: 'Sony Wireless Earbuds', cat: 'audio', sub: 'Audio', season: null,
    price: 249, old: null, badge: 'new',
    img: 'assets/img/au7-1.webp',
    gal: ['assets/img/au7-1.webp'],
    sizes: ['Unique'], colors: ['Noir'],
    desc: 'Black Sony wireless earbuds with a black case and a row of indicator lights.',
    fr: { name: 'Écouteurs Sony', desc: "Écouteurs sans fil Sony noirs avec boîtier noir et rangée de témoins lumineux." },
    ar: { name: 'سماعات Sony اللاسلكية', desc: 'سماعات Sony لاسلكية سوداء مع علبة سوداء وصف من المؤشرات الضوئية.' }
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
  'Montres':   { fr: 'Montres',    ar: 'ساعات' },
  'Coques':    { fr: 'Coques',     ar: 'أغطية هواتف' },
  'Lunettes':  { fr: 'Lunettes',   ar: 'نظارات شمسية' },
  'Casquettes':{ fr: 'Casquettes', ar: 'قبعات' },
  'Audio':     { fr: 'Audio',      ar: 'صوتيات' }
};

window.CATS = {
  shoes:    { label: { fr: 'CHAUSSURES', en: 'SHOES', ar: 'أحذية' }, title: { fr: 'Chaussures', en: 'Shoes', ar: 'أحذية' }, img: 'assets/img/sn1-1.webp' },
  homme:    { label: { fr: 'VÊTEMENTS HOMME', en: "MEN'S CLOTHING", ar: 'ملابس الرجال' }, title: { fr: 'Vêtements Homme', en: "Men's Clothing", ar: 'ملابس الرجال' }, img: 'assets/img/ts4-1.webp' },
  femme:    { label: { fr: 'VÊTEMENTS FEMME', en: "WOMEN'S CLOTHING", ar: 'ملابس النساء' }, title: { fr: 'Vêtements Femme', en: "Women's Clothing", ar: 'ملابس النساء' }, img: 'assets/img/fe1-1.webp' },
  accessories: { label: { fr: 'ACCESSOIRES', en: 'ACCESSORIES', ar: 'إكسسوارات' }, title: { fr: 'Accessoires', en: 'Accessories', ar: 'إكسسوارات' }, img: 'assets/img/ac1-1.webp' },
  lunettes: { label: { fr: 'LUNETTES', en: 'SUNGLASSES', ar: 'نظارات شمسية' }, title: { fr: 'Lunettes', en: 'Sunglasses', ar: 'نظارات شمسية' }, img: 'assets/img/sg2-1.webp' },
  casquettes: { label: { fr: 'CASQUETTES', en: 'CAPS', ar: 'قبعات' }, title: { fr: 'Casquettes', en: 'Caps', ar: 'قبعات' }, img: 'assets/img/cp3-1.webp' },
  coques:   { label: { fr: 'COQUES', en: 'PHONE CASES', ar: 'أغطية هواتف' }, title: { fr: 'Coques', en: 'Phone Cases', ar: 'أغطية هواتف' }, img: 'assets/img/pc1-1.webp' },
  audio:    { label: { fr: 'AUDIO', en: 'AUDIO', ar: 'صوتيات' }, title: { fr: 'Audio', en: 'Audio', ar: 'صوتيات' }, img: 'assets/img/au3-1.webp' }
};

/* Saisons (uniquement pour les vêtements) */
window.SEASONS = {
  ete:        { fr: 'Été',        en: 'Summer',     ar: 'الصيف' },
  hiver:      { fr: 'Hiver',      en: 'Winter',     ar: 'الشتاء' },
  'mi-saison':{ fr: 'Mi-saison',  en: 'Mid-season', ar: 'بين المواسم' }
};

/* Univers affichés en grille sur l'accueil et la page « La boutique » */
window.DEPTS = ['homme', 'femme', 'shoes', 'accessories', 'lunettes', 'casquettes', 'coques', 'audio'];

window.USP = [
  { t: { fr: 'Livraison offerte', en: 'Free delivery',     ar: 'توصيل مجاني' },     s: { fr: 'Partout au Maroc', en: 'Across Morocco', ar: 'في كل المغرب' } },
  { t: { fr: 'Paiement à la livraison', en: 'Cash on delivery', ar: 'الدفع عند الاستلام' }, s: { fr: 'Aucun paiement en ligne', en: 'No online payment', ar: 'بدون دفع إلكتروني' } },
  { t: { fr: 'Service client',    en: 'Customer service',  ar: 'خدمة العملاء' },     s: { fr: 'Lun–Sam, 9h — 20h', en: 'Mon–Sat, 9am — 8pm', ar: 'الاثنين–السبت، 9ص — 8م' } }
];

/* Villes et communes : liste complète des 1503 communes du Maroc dans assets/js/cities.js
   (242 urbaines + 1261 rurales, HCP RGPH 2024). */

/* Libellé bilingue : « Rabat — الرباط » (arabe d'abord en RTL) */
window.cityLabel = function (fr) {
  if (!fr) return '';
  var lang = (window.I18N && window.I18N.lang) || 'fr';
  var c = (window.CITY_INDEX && window.CITY_INDEX[fr]) || null;
  if (!c) {
    var list = window.CITIES || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].fr === fr) { c = list[i]; break; }
    }
  }
  if (!c) return fr;
  return lang === 'ar' ? c.ar + ' — ' + c.fr : c.fr + ' — ' + c.ar;
};

