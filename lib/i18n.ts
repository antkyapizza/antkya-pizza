export type Language = 'ar' | 'en' | 'fr';

export const translations: Record<Language, Record<string, string>> = {
  ar: {
    'nav.home': 'الرئيسية',
    'nav.menu': 'المنيو',
    'nav.about': 'قصتنا',
    'nav.offers': 'العروض',
    'nav.gallery': 'المعرض',
    'nav.contact': 'تواصل',
    
    'hero.eyebrow': 'نار حقيقية · طعم أنطاكيا',
    'hero.title': 'بيتزا تُخبز بشغف عائلي.',
    'hero.description': 'عجين مُخمّر ٢٤ ساعة، صلصة طماطم طازجة، وجبنة تذوب كما ينبغي — من فرن أنطاكيا إلى طاولتك في دقائق.',
    'hero.cta.order': 'اطلب الآن',
    'hero.cta.menu': 'شاهد المنيو',
    'hero.scroll': 'مرّر للأسفل',
    
    'button.order': 'اطلب الآن',

    // About
    'about.eyebrow': 'قصتنا',
    'about.title': 'من أنطاكيا إلى مائدتك',
    'about.desc': 'بدأت أنطاكيا كفرن عائلي صغير، حاملةً وصفات توارثتها الأجيال من مطابخ الأناضول. اليوم، نقدّم نفس الشغف بحرفية أكبر، وبيئة عصرية تحترم أصالة النكهة وتجربة الضيافة الدافئة.',
    'about.stat1': 'سنة خبرة',
    'about.stat2': 'زبون سعيد',
    'about.stat3': 'عروض نشطة',
    'about.stat4': 'رضا العملاء',

    // Why Choose Us
    'why.eyebrow': 'لماذا أنطاكيا',
    'why.title': 'جودة تُذاق قبل أن تُرى',
    'why.item1.title': 'مكوّنات فاخرة',
    'why.item1.desc': 'خضار طازجة يوميًا وجبنة موزاريلا إيطالية أصلية.',
    'why.item2.title': 'توصيل سريع',
    'why.item2.desc': 'من الفرن إلى بابك خلال ٢٥ دقيقة كمعدل عام.',
    'why.item3.title': 'عجين طازج',
    'why.item3.desc': 'يُخمّر يوميًا لمدة ٢٤ ساعة لقوام مثالي.',
    'why.item4.title': 'طهاة محترفون',
    'why.item4.desc': 'خبرة أصيلة في فن صناعة البيتزا.',
    'why.item5.title': 'حلال ١٠٠٪',
    'why.item5.desc': 'جميع المكونات معتمدة ومطابقة للمعايير.',

    // Featured Pizza
    'featured.eyebrow': 'طبق الشهر',
    'featured.title': 'أنطاكيا الترابية',
    'featured.description': 'طبقة سميكة من الزعتر البري، جبنة حلوم مشوية، وزيت زيتون بكر — وصفة مستوحاة من مطابخ الأناضول القديمة، تُخبز على حجر ساخن حتى تصل حوافها إلى القرمشة المثالية.',
    'featured.button': 'اطلب هذا الطبق',

    // Offers
    'offers.eyebrow': 'عروض خاصة',
    'offers.title': 'لأن الطعم الجيد يستحق أكثر',
    'offers.item1.title': 'خصم العائلة',
    'offers.item1.desc': 'عند طلب ٣ بيتزا فأكثر',
    'offers.item2.title': 'وجبة مجانية',
    'offers.item2.desc': 'كل ٥ طلبات توصيل',
    'offers.item3.title': 'عرض الغداء',
    'offers.item3.desc': 'من ١٢ إلى ٤ مساءً يوميًا',
    'offers.follow_text': 'تابع صفحتنا من أجل معرفة عروضنا الخاصة.',
    'offers.follow_cta': 'تواصل معنا',

    // Gallery
    'gallery.eyebrow': 'من مطبخنا',
    'gallery.title': 'لحظات تستحق المشاركة',

    // Location
    'location.eyebrow': 'تواصل معنا',
    'location.title': 'تفضّل بزيارتنا',
    'location.address': 'العنوان',
    'location.address_val': 'سوق الفلاح (بجانب وكالة موبيليس)، برج بوعريريج',
    'location.hours': 'أوقات العمل',
    'location.hours_val': 'السبت - الخميس: 10:00 - 00:00 | الجمعة: 15:30 - 00:00',
    'location.phone': 'الهاتف',
    'location.email': 'البريد الإلكتروني',
    'location.call': 'اتصل بنا للطلب',
    'location.map_title': 'موقع مطعم أنطاكيا على الخريطة',

    // Testimonials
    'testimonials.eyebrow': 'ماذا يقول زبائننا',
    'testimonials.title': 'ثقة تُبنى بالطعم',
    'testimonials.rev1.name': 'أمين. م',
    'testimonials.rev1.text': 'من أفضل المطاعم في برج بوعريريج',
    'testimonials.rev2.name': 'سامي. ك',
    'testimonials.rev2.text': 'تستاهلوا 5 نجوم ⭐⭐⭐⭐⭐',
    'testimonials.rev3.name': 'ليلى. ت',
    'testimonials.rev3.text': 'المكان نظيف وديكور يفتح النفس',
    'testimonials.rev4.name': 'عبد الله. ف',
    'testimonials.rev4.text': 'أحسن بيتزا جربتها في البرج',
    'testimonials.rev5.name': 'فاطمة. س',
    'testimonials.rev5.text': 'بيتزا بنينة بزاف، ننصح بيها.',

    // Footer
    'footer.tagline': 'نار حقيقية، طعم أنطاكيا. من فرننا إلى مائدتك.',
    'footer.quick_links': 'روابط سريعة',
    'footer.newsletter': 'النشرة البريدية',
    'footer.newsletter_val': 'اشترك لتصلك أحدث العروض والأطباق الجديدة.',
    'footer.email_placeholder': 'بريدك الإلكتروني',
    'footer.subscribe': 'اشتراك',
    'footer.rights': 'جميع الحقوق محفوظة.',

    // Menu UI
    'menu.eyebrow': 'المنيو الشهير',
    'menu.title': 'اختر نكهتك المفضّلة',
    'menu.add_to_order': 'أضف للطلب',
    'menu.sizes': 'الأحجام المتوفرة:',
    'menu.supplements': 'الإضافات:',
    'menu.unclear_price': 'Sur demande'
  },
  en: {
    'nav.home': 'Home',
    'nav.menu': 'Menu',
    'nav.about': 'About',
    'nav.offers': 'Offers',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    
    'hero.eyebrow': 'Real Fire · Antakya Taste',
    'hero.title': 'Pizza Baked with Family Passion.',
    'hero.description': '24-hour fermented dough, fresh tomato sauce, and cheese that melts just right — from Antakya oven to your table in minutes.',
    'hero.cta.order': 'Order Now',
    'hero.cta.menu': 'View Menu',
    'hero.scroll': 'Scroll down',
    
    'button.order': 'Order Now',

    // About
    'about.eyebrow': 'Our Story',
    'about.title': 'From Antakya to Your Table',
    'about.desc': 'Antakya started as a small family oven, carrying recipes passed down through generations from the kitchens of Anatolia. Today, we deliver that same passion with refined craftsmanship, in a modern setting that honors authentic flavor and warm hospitality.',
    'about.stat1': 'Years of Experience',
    'about.stat2': 'Happy Customers',
    'about.stat3': 'Active Branches',
    'about.stat4': 'Client Satisfaction',

    // Why Choose Us
    'why.eyebrow': 'Why Antakya',
    'why.title': 'Quality Tasted Before Seen',
    'why.item1.title': 'Premium Ingredients',
    'why.item1.desc': 'Fresh vegetables daily and authentic Italian mozzarella cheese.',
    'why.item2.title': 'Fast Delivery',
    'why.item2.desc': 'From the oven to your door in 25 minutes on average.',
    'why.item3.title': 'Fresh Dough',
    'why.item3.desc': 'Fermented daily for 24 hours for the perfect texture.',
    'why.item4.title': 'Expert Chefs',
    'why.item4.desc': 'Authentic culinary expertise in pizza making.',
    'why.item5.title': '100% Halal',
    'why.item5.desc': 'All ingredients are fully certified and strictly compliant.',

    // Featured Pizza
    'featured.eyebrow': 'Dish of the Month',
    'featured.title': 'Earthy Antakya',
    'featured.description': 'A thick layer of wild thyme, grilled halloumi cheese, and extra virgin olive oil — a recipe inspired by ancient Anatolian kitchens, baked on hot stone until the edges reach perfect crispiness.',
    'featured.button': 'Order this Dish',

    // Offers
    'offers.eyebrow': 'Special Offers',
    'offers.title': 'Because Good Taste Deserves More',
    'offers.item1.title': 'Family Discount',
    'offers.item1.desc': 'When ordering 3 or more pizzas',
    'offers.item2.title': 'Free Meal',
    'offers.item2.desc': 'Every 5 delivery orders',
    'offers.item3.title': 'Lunch Special',
    'offers.item3.desc': 'Daily from 12 PM to 4 PM',
    'offers.follow_text': 'Follow our page to stay updated on our special offers.',
    'offers.follow_cta': 'Contact Us',

    // Gallery
    'gallery.eyebrow': 'From Our Kitchen',
    'gallery.title': 'Moments Worth Sharing',

    // Location
    'location.eyebrow': 'Contact Us',
    'location.title': 'Come Visit Us',
    'location.address': 'Address',
    'location.address_val': 'Souk El Fellah (Next to Mobilis), Bordj Bou Arreridj',
    'location.hours': 'Opening Hours',
    'location.hours_val': 'Sat - Thu: 10:00 AM — 12:00 AM | Fri: 03:30 PM — 12:00 AM',
    'location.phone': 'Phone',
    'location.email': 'Email',
    'location.call': 'Call Us to Order',
    'location.map_title': 'Antakya Restaurant location map',

    // Testimonials
    'testimonials.eyebrow': 'Testimonials',
    'testimonials.title': 'Trust Built on Taste',
    'testimonials.rev1.name': 'Amine M.',
    'testimonials.rev1.text': 'One of the best restaurants in Bordj Bou Arreridj.',
    'testimonials.rev2.name': 'Samy K.',
    'testimonials.rev2.text': 'You deserve 5 stars! ⭐⭐⭐⭐⭐',
    'testimonials.rev3.name': 'Layla T.',
    'testimonials.rev3.text': 'A very clean place with beautiful, appetizing decor.',
    'testimonials.rev4.name': 'Abdellah F.',
    'testimonials.rev4.text': 'The best pizza I have ever tried in Bordj.',
    'testimonials.rev5.name': 'Fatima S.',
    'testimonials.rev5.text': 'Extremely delicious pizza, highly recommended!',

    // Footer
    'footer.tagline': 'Real fire, Antakya taste. From our oven to your table.',
    'footer.quick_links': 'Quick Links',
    'footer.newsletter': 'Newsletter',
    'footer.newsletter_val': 'Subscribe to get updates on our latest offers and new dishes.',
    'footer.email_placeholder': 'Your Email Address',
    'footer.subscribe': 'Subscribe',
    'footer.rights': 'All rights reserved.',

    // Menu UI
    'menu.eyebrow': 'Popular Menu',
    'menu.title': 'Choose Your Favorite Flavor',
    'menu.add_to_order': 'Add to Order',
    'menu.sizes': 'Available Sizes:',
    'menu.supplements': 'Add-ons:',
    'menu.unclear_price': 'On Request'
  },
  fr: {
    'nav.home': 'Accueil',
    'nav.menu': 'Menu',
    'nav.about': 'À Propos',
    'nav.offers': 'Offres',
    'nav.gallery': 'Galerie',
    'nav.contact': 'Contact',
    
    'hero.eyebrow': 'Vrai Feu · Goût d\'Antioche',
    'hero.title': 'Pizza Cuite avec Passion Familiale.',
    'hero.description': 'Pâte fermentée 24h, sauce tomate fraîche et fromage qui fond à la perfection — du four d\'Antioche à votre table en quelques minutes.',
    'hero.cta.order': 'Commander',
    'hero.cta.menu': 'Voir le Menu',
    'hero.scroll': 'Faites défiler',
    
    'button.order': 'Commander',

    // About
    'about.eyebrow': 'Notre Histoire',
    'about.title': 'D\'Antakya à Votre Table',
    'about.desc': 'Antakya a commencé comme un petit four familial, héritant de recettes transmises de génération en génération depuis les cuisines d\'Anatolie. Aujourd\'hui, nous offrons la même passion avec un savoir-faire accru, dans un cadre moderne qui respecte l\'authenticité des saveurs et l\'accueil chaleureux.',
    'about.stat1': 'Ans d\'Expérience',
    'about.stat2': 'Clients Satisfaits',
    'about.stat3': 'Succursales Actives',
    'about.stat4': 'Satisfaction Client',

    // Why Choose Us
    'why.eyebrow': 'Pourquoi Antakya',
    'why.title': 'La Qualité se Goûte Avant Tout',
    'why.item1.title': 'Ingrédients de Premier Choix',
    'why.item1.desc': 'Légumes frais de saison récoltés chaque jour et mozzarella italienne authentique.',
    'why.item2.title': 'Livraison Express',
    'why.item2.desc': 'Du four chaud directement à votre porte en 25 minutes en moyenne.',
    'why.item3.title': 'Pâte Fraîche Artisanale',
    'why.item3.desc': 'Fermentée patiemment pendant 24 heures pour une légèreté incomparable.',
    'why.item4.title': 'Chefs Professionnels',
    'why.item4.desc': 'Savoir-faire traditionnel dans la confection des pizzas.',
    'why.item5.title': '100% Halal',
    'why.item5.desc': 'Tous nos ingrédients sont rigoureusement certifiés et conformes.',

    // Featured Pizza
    'featured.eyebrow': 'Plat du Mois',
    'featured.title': 'L\'Antakya Terrestre',
    'featured.description': 'Une couche généreuse de thym sauvage de montagne, fromage halloumi grillé et huile d\'olive vierge extra — une recette ancestrale d\'Anatolie cuite sur pierre.',
    'featured.button': 'Commander ce Plat',

    // Offers
    'offers.eyebrow': 'Offres Spéciales',
    'offers.title': 'Le Bon Goût Mérite d\'Être Partagé',
    'offers.item1.title': 'Remise Famille',
    'offers.item1.desc': 'Pour l\'achat de 3 pizzas ou plus',
    'offers.item2.title': 'Repas Offert',
    'offers.item2.desc': 'Un repas gratuit toutes les 5 livraisons',
    'offers.item3.title': 'Menu Midi',
    'offers.item3.desc': 'Chaque jour de 12h00 à 16h00',
    'offers.follow_text': 'Suivez notre page pour découvrir nos offres spéciales.',
    'offers.follow_cta': 'Nous Contacter',

    // Gallery
    'gallery.eyebrow': 'De Notre Cuisine',
    'gallery.title': 'Des Moments à Partager',

    // Location
    'location.eyebrow': 'Nous Trouver',
    'location.title': 'Venez Nous Voir',
    'location.address': 'Adresse',
    'location.address_val': 'Souk El Fellah (À côté de Mobilis), Bordj Bou Arreridj',
    'location.hours': 'Horaires d\'Ouverture',
    'location.hours_val': 'Sam - Jeu : 10h00 — 00h00 | Ven : 15h30 — 00h00',
    'location.phone': 'Téléphone',
    'location.email': 'E-mail',
    'location.call': 'Appelez-nous pour commander',
    'location.map_title': 'Plan d\'accès restaurant Antakya',

    // Testimonials
    'testimonials.eyebrow': 'Témoignages',
    'testimonials.title': 'La Confiance par le Goût',
    'testimonials.rev1.name': 'Amine M.',
    'testimonials.rev1.text': 'L\'un des meilleurs restaurants de Bordj Bou Arreridj.',
    'testimonials.rev2.name': 'Samy K.',
    'testimonials.rev2.text': 'Vous méritez 5 étoiles ! ⭐⭐⭐⭐⭐',
    'testimonials.rev3.name': 'Layla T.',
    'testimonials.rev3.text': 'Un endroit très propre avec un décor qui donne envie.',
    'testimonials.rev4.name': 'Abdellah F.',
    'testimonials.rev4.text': 'La meilleure pizza que j\'ai goûtée à Bordj.',
    'testimonials.rev5.name': 'Fatima S.',
    'testimonials.rev5.text': 'Pizza super délicieuse, je la recommande vivement.',

    // Footer
    'footer.tagline': 'Vrai feu, goût d\'Antioche. De notre four à votre table.',
    'footer.quick_links': 'Liens Rapides',
    'footer.newsletter': 'Newsletter',
    'footer.newsletter_val': 'Inscrivez-vous pour recevoir nos dernières offres et nouveautés.',
    'footer.email_placeholder': 'Votre Adresse E-mail',
    'footer.subscribe': 'S\'abonner',
    'footer.rights': 'Tous droits réservés.',

    // Menu UI
    'menu.eyebrow': 'Menu Célèbre',
    'menu.title': 'Choisissez Votre Saveur Préférée',
    'menu.add_to_order': 'Ajouter au Panier',
    'menu.sizes': 'Tailles Disponibles :',
    'menu.supplements': 'Suppléments :',
    'menu.unclear_price': 'Sur Demande'
  },
};

export function t(key: string, lang: Language): string {
  return translations[lang]?.[key] || key;
}
