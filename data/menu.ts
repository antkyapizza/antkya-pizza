export interface TranslationText {
  ar: string;
  en: string;
  fr: string;
}

export interface MenuItem {
  id: string;
  name: TranslationText;
  desc?: TranslationText;
  image: string;
  badge?: TranslationText;
  price?: string; // For single-price items
  prices?: Record<string, string>; // For multi-size items: { L: '450 DA', XL: '900' ... }
}

export interface MenuSubSection {
  id: string;
  title: TranslationText;
  items: MenuItem[];
}

export interface MenuSection {
  id: string; // pizza, fastfood, chicken, plats, desserts, drinks
  title: TranslationText;
  icon: string; // Emoji representing the category
  subSections: MenuSubSection[];
  supplements?: {
    title: TranslationText;
    items: {
      name: TranslationText;
      price?: string;
      prices?: Record<string, string>;
    }[];
  }[];
}

export const MENU_DATA: MenuSection[] = [
  {
    id: 'pizza',
    title: { ar: 'البيتزا', en: 'Pizzas', fr: 'Pizzas' },
    icon: '🍕',
    subSections: [
      {
        id: 'tomato_base',
        title: { ar: 'قاعدة صلصة طماطم', en: 'Tomato Sauce Base', fr: 'Base Sauce Tomate' },
        items: [
          {
            id: 'pz_margh',
            name: { ar: 'مارغريتا', en: 'Margherita', fr: 'Margherita' },
            desc: { ar: 'صلصة طماطم، جبنة موزاريلا، ريحان طازج، زيت زيتون', en: 'Tomato sauce, mozzarella, fresh basil, olive oil', fr: 'Sauce tomate, mozzarella, basilic frais, huile d\'olive' },
            image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=800&auto=format&fit=crop',
            prices: { L: '450 DA', XL: '900 DA', GEGA: '1300 DA' }
          },
          {
            id: 'pz_poulet',
            name: { ar: 'بيتزا الدجاج', en: 'Chicken Pizza', fr: 'Pizza Poulet' },
            desc: { ar: 'صلصة طماطم، جبنة موزاريلا، قطع دجاج متبلة، زيتون', en: 'Tomato sauce, mozzarella, marinated chicken, olives', fr: 'Sauce tomate, mozzarella, morceaux de poulet, olives' },
            image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop',
            prices: { L: '550 DA', XL: '1100 DA', GEGA: '1650 DA' }
          },
          {
            id: 'pz_viande',
            name: { ar: 'بيتزا اللحم المفروم', en: 'Minced Meat Pizza', fr: 'Pizza Viande Hachée' },
            desc: { ar: 'صلصة طماطم، جبنة موزاريلا، لحم مفروم متبل، أعشاب', en: 'Tomato sauce, mozzarella, seasoned minced meat, herbs', fr: 'Sauce tomate, mozzarella, viande hachée assaisonnée, herbes' },
            image: 'https://images.unsplash.com/photo-1571066811602-716837d681de?q=80&w=800&auto=format&fit=crop',
            prices: { L: '600 DA', XL: '1200 DA', GEGA: '1800 DA' }
          },
          {
            id: 'pz_5from',
            name: { ar: 'بيتزا ٥ أجبان', en: '5 Cheeses Pizza', fr: 'Pizza 5 Fromages' },
            desc: { ar: 'صلصة طماطم، مزيج فاخر من ٥ أجبان تذوب بالفم', en: 'Tomato sauce, premium blend of 5 rich melting cheeses', fr: 'Sauce tomate, mélange premium de 5 fromages fondants' },
            image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop',
            prices: { L: '700 DA', XL: '1400 DA', GEGA: '2100 DA' }
          },
          {
            id: 'pz_poulet_mar',
            name: { ar: 'بيتزا الدجاج المتبل', en: 'Marinated Chicken Pizza', fr: 'Pizza Poulet Mariné' },
            desc: { ar: 'صلصة طماطم، موزاريلا، دجاج متبل بخلطة أنطاكيا الخاصة', en: 'Tomato sauce, mozzarella, chicken marinated in special Antakya recipe', fr: 'Sauce tomate, mozzarella, poulet mariné avec la recette spéciale Antakya' },
            image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=800&auto=format&fit=crop',
            prices: { L: '650 DA', XL: '1300 DA', GEGA: '1950 DA' }
          },
          {
            id: 'pz_thon',
            name: { ar: 'بيتزا التونة', en: 'Tuna Pizza', fr: 'Pizza Thon' },
            desc: { ar: 'صلصة طماطم، جبنة موزاريلا، تونة فاخرة، بصل، زيتون', en: 'Tomato sauce, mozzarella, premium tuna, onions, olives', fr: 'Sauce tomate, mozzarella, thon premium, oignons, olives' },
            image: 'https://images.unsplash.com/photo-1548365328-9f547fb0953b?q=80&w=800&auto=format&fit=crop',
            prices: { L: '650 DA', XL: '1300 DA', GEGA: '1950 DA' }
          },
          {
            id: 'pz_vege',
            name: { ar: 'بيتزا الخضار', en: 'Vegetarian Pizza', fr: 'Pizza Végétarienne' },
            desc: { ar: 'صلصة طماطم، موزاريلا، فطر، فلفل أخضر، طماطم وبصل وبازلاء', en: 'Tomato sauce, mozzarella, mushrooms, bell peppers, tomatoes, onions', fr: 'Sauce tomate, mozzarella, champignons, poivrons, tomates, oignons' },
            image: 'https://images.unsplash.com/photo-1571066811602-716837d681de?q=80&w=800&auto=format&fit=crop',
            prices: { L: '550 DA', XL: '1100 DA', GEGA: '1650 DA' }
          },
          {
            id: 'pz_poulet_fume',
            name: { ar: 'بيتزا الدجاج المدخن', en: 'Smoked Chicken Pizza', fr: 'Pizza Poulet Fumé' },
            desc: { ar: 'صلصة طماطم، جبنة موزاريلا، دجاج مدخن فاخر، صوص باربيكيو', en: 'Tomato sauce, mozzarella, premium smoked chicken, BBQ sauce', fr: 'Sauce tomate, mozzarella, poulet fumé premium, sauce BBQ' },
            image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop',
            prices: { L: '750 DA', XL: '1400 DA', GEGA: '2150 DA' }
          }
        ]
      },
      {
        id: 'cream_base',
        title: { ar: 'قاعدة كريمة طازجة (بوازيه)', en: 'Fresh Cream Base (Boisée)', fr: 'Base Crème Fraîche (Boisée)' },
        items: [
          {
            id: 'pz_3from',
            name: { ar: 'بيتزا ٣ أجبان بالكريمة', en: '3 Cheeses Cream Pizza', fr: 'Pizza 3 Fromages Crème' },
            desc: { ar: 'كريمة طازجة، جبنة موزاريلا، جبن أحمر، غرويير', en: 'Fresh cream, mozzarella, red cheese, gruyère', fr: 'Crème fraîche, mozzarella, fromage rouge, gruyère' },
            image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop',
            prices: { L: '500 DA', XL: '1000 DA', GEGA: '1500 DA' }
          },
          {
            id: 'pz_poulet_cr',
            name: { ar: 'بيتزا الدجاج بالكريمة', en: 'Chicken Cream Pizza', fr: 'Pizza Poulet Crème' },
            desc: { ar: 'كريمة طازجة، جبنة موزاريلا، دجاج متبل، فطر', en: 'Fresh cream, mozzarella, marinated chicken, mushrooms', fr: 'Crème fraîche, mozzarella, poulet mariné, champignons' },
            image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=800&auto=format&fit=crop',
            prices: { L: '600 DA', XL: '1200 DA', GEGA: '1800 DA' }
          },
          {
            id: 'pz_viande_cr',
            name: { ar: 'بيتزا اللحم المفروم بالكريمة', en: 'Minced Meat Cream Pizza', fr: 'Pizza Viande Hachée Crème' },
            desc: { ar: 'كريمة طازجة، جبنة موزاريلا، لحم مفروم متبل، بصل', en: 'Fresh cream, mozzarella, seasoned minced meat, onions', fr: 'Crème fraîche, mozzarella, viande hachée assaisonnée, oignons' },
            image: 'https://images.unsplash.com/photo-1571066811602-716837d681de?q=80&w=800&auto=format&fit=crop',
            prices: { L: '650 DA', XL: '1300 DA', GEGA: '1950 DA' }
          },
          {
            id: 'pz_poulet_mar_cr',
            name: { ar: 'بيتزا الدجاج المتبل بالكريمة', en: 'Marinated Chicken Cream Pizza', fr: 'Pizza Poulet Mariné Crème' },
            desc: { ar: 'كريمة طازجة، موزاريلا، دجاج متبل بخلطة أنطاكيا الخاصة، فطر', en: 'Fresh cream, mozzarella, marinated chicken in special spices, mushrooms', fr: 'Crème fraîche, mozzarella, poulet mariné aux épices spéciales, champignons' },
            image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop',
            prices: { L: '700 DA', XL: '1400 DA', GEGA: '2100 DA' }
          },
          {
            id: 'pz_5from_cr',
            name: { ar: 'بيتزا ٥ أجبان بالكريمة', en: '5 Cheeses Cream Pizza', fr: 'Pizza 5 Fromages Crème' },
            desc: { ar: 'كريمة طازجة مع مزيج غني من ٥ أجبان ذائبة', en: 'Fresh cream with a rich blend of 5 melting cheeses', fr: 'Crème fraîche avec un riche mélange de 5 fromages fondants' },
            image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop',
            prices: { L: '750 DA', XL: '1500 DA', GEGA: '2250 DA' }
          },
          {
            id: 'pz_poulet_fume_cr',
            name: { ar: 'بيتزا الدجاج المدخن بالكريمة', en: 'Smoked Chicken Cream Pizza', fr: 'Pizza Poulet Fumé Crème' },
            desc: { ar: 'كريمة طازجة، جبنة موزاريلا، دجاج مدخن فاخر، أعشاب', en: 'Fresh cream, mozzarella, premium smoked chicken, herbs', fr: 'Crème fraîche, mozzarella, poulet fumé premium, herbes' },
            image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop',
            prices: { L: '750 DA', XL: '1500 DA', GEGA: '2250 DA' }
          },
          {
            id: 'pz_crev_cr',
            name: { ar: 'بيتزا الجمبري بالكريمة', en: 'Shrimp Cream Pizza', fr: 'Pizza Crevette Crème' },
            desc: { ar: 'كريمة طازجة، جبنة موزاريلا، جمبري متبل بالثوم والأعشاب', en: 'Fresh cream, mozzarella, shrimp seasoned with garlic and herbs', fr: 'Crème fraîche, mozzarella, crevettes assaisonnées à l\'ail et aux herbes' },
            image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=800&auto=format&fit=crop',
            prices: { L: '950 DA', XL: '1900 DA', GEGA: '2850 DA' }
          },
          {
            id: 'pz_saum_cr',
            name: { ar: 'بيتزا السلمون المدخن بالكريمة', en: 'Smoked Salmon Cream Pizza', fr: 'Pizza Saumon Fumé Crème' },
            desc: { ar: 'كريمة طازجة، جبنة موزاريلا، سالمون مدخن فاخر، شبت، ليمون', en: 'Fresh cream, mozzarella, premium smoked salmon, dill, lemon', fr: 'Crème fraîche, mozzarella, saumon fumé premium, aneth, citron' },
            image: 'https://images.unsplash.com/photo-1548365328-9f547fb0953b?q=80&w=800&auto=format&fit=crop',
            prices: { L: '1000 DA', XL: '2000 DA', GEGA: '2950 DA' }
          },
          {
            id: 'pz_crispy_cr',
            name: { ar: 'بيتزا كريسبي بالكريمة', en: 'Crispy Chicken Cream Pizza', fr: 'Pizza Crispy Crème' },
            desc: { ar: 'كريمة طازجة، جبنة موزاريلا، قطع دجاج كريسبي مقرمشة، صوص رانش', en: 'Fresh cream, mozzarella, crispy chicken pieces, ranch sauce', fr: 'Crème fraîche, mozzarella, morceaux de poulet croustillant, sauce ranch' },
            image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=800&auto=format&fit=crop',
            prices: { L: '750 DA', XL: '1500 DA', GEGA: '2250 DA' }
          }
        ]
      },
      {
        id: 'house_pizza',
        title: { ar: 'بيتزا البيت (المميزة)', en: 'Antakya House Pizzas', fr: 'Pizza Maison' },
        items: [
          {
            id: 'pz_panache',
            name: { ar: 'بيتزا باناشي', en: 'Panaché Pizza', fr: 'Pizza Panaché' },
            desc: { ar: 'مزيج رائع من اللحم المفروم والدجاج والصلصة الخاصة للبيت', en: 'A great mix of minced meat, chicken and house special sauce', fr: 'Un excellent mélange de viande hachée, poulet et sauce spéciale maison' },
            image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop',
            prices: { L: '700 DA', XL: '1400 DA', GEGA: '2100 DA' }
          },
          {
            id: 'pz_3sais',
            name: { ar: 'بيتزا ٣ مواسم', en: '3 Seasons Pizza', fr: 'Pizza 3 Saisons' },
            desc: { ar: 'ثلاثة أقسام بنكهات مختلفة لتجربة متنوعة (متوفرة فقط XL و GEGA)', en: 'Three sections with different flavors for a varied taste (Only XL & GEGA)', fr: 'Trois sections avec des saveurs différentes (Seulement XL & GEGA)' },
            image: 'https://images.unsplash.com/photo-1571066811602-716837d681de?q=80&w=800&auto=format&fit=crop',
            prices: { XL: '1500 DA', GEGA: '2100 DA' }
          },
          {
            id: 'pz_4sais',
            name: { ar: 'بيتزا ٤ مواسم', en: '4 Seasons Pizza', fr: 'Pizza 4 Saisons' },
            desc: { ar: 'أربعة أقسام بنكهات منوعة ومكونات طازجة ترضي جميع الأذواق', en: 'Four sections with distinct flavors and fresh ingredients', fr: 'Quatre sections aux saveurs distinctes et ingrédients frais' },
            image: 'https://images.unsplash.com/photo-1548365328-9f547fb0953b?q=80&w=800&auto=format&fit=crop',
            prices: { L: '800 DA', XL: '1600 DA', GEGA: '2400 DA' }
          },
          {
            id: 'pz_royal',
            name: { ar: 'بيتزا رويال الملكية', en: 'Royal Pizza', fr: 'Pizza Royal' },
            desc: { ar: 'صلصة طماطم وكريمة، دجاج، لحم مفروم، جمبري، جبنة موزاريلا مضاعفة وفطر', en: 'Tomato & cream sauce, chicken, minced meat, shrimp, double mozzarella and mushrooms', fr: 'Sauce tomate & crème, poulet, viande hachée, crevettes, double mozzarella et champignons' },
            image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop',
            prices: { L: '1200 DA', XL: '2300 DA', GEGA: '3400 DA' },
            badge: { ar: 'الملكية', en: 'Royal Choice', fr: 'Choix Royal' }
          }
        ]
      }
    ]
  },
  {
    id: 'fastfood',
    title: { ar: 'فاست فود وبرغر', en: 'Burgers & Fast Food', fr: 'Burgers & Fast Food' },
    icon: '🌮',
    subSections: [
      {
        id: 'calzone',
        title: { ar: 'كالزون', en: 'Calzone', fr: 'Calzone' },
        items: [
          {
            id: 'cz_poulet',
            name: { ar: 'كالزون دجاج', en: 'Chicken Calzone', fr: 'Calzone Poulet' },
            image: 'https://images.unsplash.com/photo-1628824851008-b4b6ba55b576?q=80&w=800&auto=format&fit=crop',
            price: '700 DA'
          },
          {
            id: 'cz_viande',
            name: { ar: 'كالزون لحم مفروم', en: 'Minced Meat Calzone', fr: 'Calzone Viande Hachée' },
            image: 'https://images.unsplash.com/photo-1628824851008-b4b6ba55b576?q=80&w=800&auto=format&fit=crop',
            price: '750 DA'
          },
          {
            id: 'cz_panache',
            name: { ar: 'كالزون باناشي', en: 'Panaché Calzone', fr: 'Calzone Panaché' },
            image: 'https://images.unsplash.com/photo-1628824851008-b4b6ba55b576?q=80&w=800&auto=format&fit=crop',
            price: '750 DA'
          },
          {
            id: 'cz_royale',
            name: { ar: 'كالزون رويال الملكية', en: 'Royal Calzone', fr: 'Calzone Royale' },
            image: 'https://images.unsplash.com/photo-1628824851008-b4b6ba55b576?q=80&w=800&auto=format&fit=crop',
            price: '1000 DA'
          }
        ]
      },
      {
        id: 'tacos',
        title: { ar: 'تاكو', en: 'Tacos', fr: 'Tacos' },
        items: [
          {
            id: 'tc_poulet',
            name: { ar: 'تاكو دجاج', en: 'Chicken Tacos', fr: 'Tacos Poulet' },
            image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop',
            price: '500 DA'
          },
          {
            id: 'tc_viande',
            name: { ar: 'تاكو لحم بقري', en: 'Meat Tacos', fr: 'Tacos Viande' },
            image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop',
            price: '550 DA'
          },
          {
            id: 'tc_mixte',
            name: { ar: 'تاكو مشكل (ميكس)', en: 'Mix Tacos', fr: 'Tacos Mixte' },
            image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop',
            price: '600 DA'
          },
          {
            id: 'tc_grat',
            name: { ar: 'تاكو غراتيني سبيشل', en: 'Special Gratiné Tacos', fr: 'Tacos Gratiné Spéciale' },
            image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop',
            price: '600 DA'
          },
          {
            id: 'tc_dbl_pan',
            name: { ar: 'تاكو دوبل باناشي', en: 'Double Panaché Tacos', fr: 'Tacos Double Panaché' },
            image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop',
            price: '750 DA'
          },
          {
            id: 'tc_maxi',
            name: { ar: 'أنطاكيا ماكسي تاكو', en: 'Antakya Maxi Tacos', fr: 'Tacos ANTAKYA MAXI' },
            image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop',
            price: '1200 DA',
            badge: { ar: 'الحجم الضخم', en: 'Huge Portion', fr: 'Portion Géante' }
          }
        ]
      },
      {
        id: 'fajitas',
        title: { ar: 'فاهيتا', en: 'Fajitas', fr: 'Fajitas' },
        items: [
          {
            id: 'fj_poulet',
            name: { ar: 'فاهيتا دجاج', en: 'Chicken Fajitas', fr: 'Fajitas Poulet' },
            image: 'https://images.unsplash.com/photo-1534790566855-4cb788d389ec?q=80&w=800&auto=format&fit=crop',
            price: '550 DA'
          },
          {
            id: 'fj_viande',
            name: { ar: 'فاهيتا لحم بقري', en: 'Meat Fajitas', fr: 'Fajitas Viande' },
            image: 'https://images.unsplash.com/photo-1534790566855-4cb788d389ec?q=80&w=800&auto=format&fit=crop',
            price: '600 DA'
          },
          {
            id: 'fj_mixte',
            name: { ar: 'فاهيتا مشكلة (ميكس)', en: 'Mix Fajitas', fr: 'Fajitas Mixte' },
            image: 'https://images.unsplash.com/photo-1534790566855-4cb788d389ec?q=80&w=800&auto=format&fit=crop',
            price: '650 DA'
          },
          {
            id: 'fj_spec',
            name: { ar: 'فاهيتا سبيشل', en: 'Special Fajitas', fr: 'Fajitas Spéciale' },
            image: 'https://images.unsplash.com/photo-1534790566855-4cb788d389ec?q=80&w=800&auto=format&fit=crop',
            price: '950 DA'
          }
        ]
      },
      {
        id: 'sandwich',
        title: { ar: 'سندويش كلاسيك وسبيشل', en: 'Sandwiches', fr: 'Sandwiches' },
        items: [
          {
            id: 'sw_chick',
            name: { ar: 'سندويش دجاج كلاسيك', en: 'Classic Chicken Sandwich', fr: 'Sandwich Chicken' },
            image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?q=80&w=800&auto=format&fit=crop',
            price: '450 DA'
          },
          {
            id: 'sw_meat',
            name: { ar: 'سندويش لحم كلاسيك', en: 'Classic Meat Sandwich', fr: 'Sandwich Meat' },
            image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?q=80&w=800&auto=format&fit=crop',
            price: '550 DA'
          },
          {
            id: 'sw_pan',
            name: { ar: 'سندويش باناشي مشكل', en: 'Panaché Sandwich', fr: 'Sandwich Panaché' },
            image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?q=80&w=800&auto=format&fit=crop',
            price: '600 DA'
          },
          {
            id: 'sw_ch_mar',
            name: { ar: 'سندويش دجاج متبل', en: 'Marinated Chicken Sandwich', fr: 'Sandwich Poulet Mariné' },
            image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?q=80&w=800&auto=format&fit=crop',
            price: '650 DA'
          },
          {
            id: 'sw_amer',
            name: { ar: 'سندويش أمريكي مشكل', en: 'American Mix Sandwich', fr: 'Sandwich Américain Mixte' },
            image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?q=80&w=800&auto=format&fit=crop',
            price: '750 DA'
          },
          {
            id: 'sw_crisp',
            name: { ar: 'سندويش كريسبي دجاج مقرمش', en: 'Crispy Chicken Sandwich', fr: 'Sandwich Crispy' },
            image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?q=80&w=800&auto=format&fit=crop',
            price: '700 DA'
          },
          {
            id: 'sw_complet',
            name: { ar: 'سندويش كامل جزائري', en: 'Complet Algérien Sandwich', fr: 'Sandwich Complet Algérien' },
            image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?q=80&w=800&auto=format&fit=crop',
            price: '750 DA',
            badge: { ar: 'محلي مميز', en: 'Local Favorite', fr: 'Favori Local' }
          }
        ]
      },
      {
        id: 'burger',
        title: { ar: 'برغر', en: 'Burgers', fr: 'Burgers' },
        items: [
          {
            id: 'bg_chick',
            name: { ar: 'برغر دجاج كلاسيك', en: 'Chicken Burger', fr: 'Burger Chicken' },
            image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
            price: '400 DA'
          },
          {
            id: 'bg_meat',
            name: { ar: 'برغر لحم كلاسيك', en: 'Meat Burger', fr: 'Burger Meat' },
            image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
            price: '450 DA'
          },
          {
            id: 'bg_cheese',
            name: { ar: 'تشيز برغر', en: 'Cheese Burger', fr: 'Burger Cheese' },
            image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
            price: '600 DA'
          },
          {
            id: 'bg_bigmac',
            name: { ar: 'بيغ ماك أنطاكيا', en: 'Big Mac Antakya', fr: 'Burger Big Mac' },
            image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
            price: '700 DA',
            badge: { ar: 'ضخم', en: 'Huge Double', fr: 'Double Géant' }
          },
          {
            id: 'bg_crisp',
            name: { ar: 'برغر دجاج مقرمش (كريسبي)', en: 'Crispy Chicken Burger', fr: 'Burger Crispy' },
            image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
            price: '500 DA'
          }
        ]
      }
    ],
    supplements: [
      {
        title: { ar: 'إضافات البرغر', en: 'Burger Suppléments', fr: 'Suppléments Burger' },
        items: [
          { name: { ar: 'صلصة إضافية', en: 'Extra Sauce', fr: 'Sauce' }, price: '50 DA' },
          { name: { ar: 'بيض', en: 'Egg', fr: 'Œuf' }, price: '50 DA' },
          { name: { ar: 'جبن غرويير', en: 'Gruyère Cheese', fr: 'Gruyère' }, price: '200 DA' },
          { name: { ar: 'بطاطا مقلية', en: 'Fries', fr: 'Frite' }, price: '200 DA' }
        ]
      },
      {
        title: { ar: 'إضافات التاكو', en: 'Tacos Suppléments', fr: 'Suppléments Tacos' },
        items: [
          { name: { ar: 'جبن كاممبرت', en: 'Camembert', fr: 'Camembert' }, prices: { 'x2': '200 DA', 'x3': '400 DA' } },
          { name: { ar: 'جبن شيدر', en: 'Cheddar', fr: 'Cheddar' }, prices: { 'x2': '200 DA', 'x3': '400 DA' } },
          { name: { ar: 'جبن غرويير', en: 'Gruyère', fr: 'Gruyère' }, prices: { 'x2': '200 DA', 'x3': '400 DA' } },
          { name: { ar: 'صلصة إضافية', en: 'Extra Sauce', fr: 'Sauce' }, prices: { 'x2': '150 DA', 'x3': '250 DA' } }
        ]
      }
    ]
  },
  {
    id: 'chicken',
    title: { ar: 'دجاج مقلي (بروستد)', en: 'Fried Chicken', fr: 'Poulet Frit' },
    icon: '🍗',
    subSections: [
      {
        id: 'pilons',
        title: { ar: 'أفخاذ الدجاج (دبابيس)', en: 'Chicken Drumsticks', fr: 'Pilons de Poulet' },
        items: [
          {
            id: 'ch_pil3',
            name: { ar: '٣ قطع دبابيس + علبة بطاطا', en: '3 Drumsticks + Box of Fries', fr: '3 Pilons + Barquette' },
            image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=800&auto=format&fit=crop',
            price: '500 DA'
          },
          {
            id: 'ch_pil6',
            name: { ar: '٦ قطع دبابيس + علبة بطاطا', en: '6 Drumsticks + Box of Fries', fr: '6 Pilons + Barquette' },
            image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=800&auto=format&fit=crop',
            price: '900 DA'
          },
          {
            id: 'ch_pil9',
            name: { ar: '٩ قطع دبابيس + علبة بطاطا', en: '9 Drumsticks + Box of Fries', fr: '9 Pilons + Barquette' },
            image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=800&auto=format&fit=crop',
            price: '1400 DA',
            badge: { ar: 'عائلي صغير', en: 'Family Mini', fr: 'Mini Famille' }
          }
        ]
      },
      {
        id: 'haut_cuisse',
        title: { ar: 'أوراك الدجاج', en: 'Thigh Pieces', fr: 'Haut de Cuisse' },
        items: [
          {
            id: 'ch_hc3',
            name: { ar: '٣ قطع أوراك + علبة بطاطا', en: '3 Thighs + Box of Fries', fr: '3 Pièces Haut de Cuisse + Barquette' },
            image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=800&auto=format&fit=crop',
            price: '500 DA'
          },
          {
            id: 'ch_hc6',
            name: { ar: '٦ قطع أوراك + علبة بطاطا', en: '6 Thighs + Box of Fries', fr: '6 Pièces Haut de Cuisse + Barquette' },
            image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=800&auto=format&fit=crop',
            price: '900 DA'
          },
          {
            id: 'ch_hc9',
            name: { ar: '٩ قطع أوراك + علبة بطاطا', en: '9 Thighs + Box of Fries', fr: '9 Pièces Haut de Cuisse + Barquette' },
            image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=800&auto=format&fit=crop',
            price: '1400 DA'
          }
        ]
      },
      {
        id: 'tenders',
        title: { ar: 'تندرز (شرائح دجاج مقرمشة)', en: 'Chicken Tenders', fr: 'Tenders' },
        items: [
          {
            id: 'ch_tend3',
            name: { ar: '٣ قطع تندرز + علبة بطاطا', en: '3 Tenders + Box of Fries', fr: '3 Tenders + Barquette' },
            image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=800&auto=format&fit=crop',
            price: '500 DA'
          },
          {
            id: 'ch_tend6',
            name: { ar: '٦ قطع تندرز + علبة بطاطا', en: '6 Tenders + Box of Fries', fr: '6 Tenders + Barquette' },
            image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=800&auto=format&fit=crop',
            price: '900 DA'
          },
          {
            id: 'ch_tend9',
            name: { ar: '٩ قطع تندرز + علبتين بطاطا', en: '9 Tenders + 2 Boxes of Fries', fr: '9 Tenders + 2 Barquettes' },
            image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=800&auto=format&fit=crop',
            price: '1400 DA',
            badge: { ar: 'الأكثر مبيعًا', en: 'Best Seller', fr: 'Top Ventes' }
          }
        ]
      },
      {
        id: 'family_pack',
        title: { ar: 'عروض العائلة (باك فاميلي)', en: 'Family Packs', fr: 'Packs Family' },
        items: [
          {
            id: 'pk_small',
            name: { ar: 'العرض العائلي الصغير', en: 'Small Family Pack', fr: 'Pack Family Small' },
            desc: { ar: '١ تندرز + ١ دبوس + ٢ أوراك + بطاطا مقلية', en: '1 Tender + 1 Drumstick + 2 Thighs + Fries', fr: '1 Tender + 1 Pilon + 2 Hautes de Cuisse + Frites' },
            image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=800&auto=format&fit=crop',
            price: '650 DA'
          },
          {
            id: 'pk_med',
            name: { ar: 'العرض العائلي المتوسط', en: 'Medium Family Pack', fr: 'Pack Family Medium' },
            desc: { ar: '٢ تندرز + ٢ دبوس + ٤ أوراك + بطاطا مقلية', en: '2 Tenders + 2 Drumsticks + 4 Thighs + Fries', fr: '2 Tenders + 2 Pilons + 4 Hautes de Cuisse + Frites' },
            image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=800&auto=format&fit=crop',
            price: '1350 DA',
            badge: { ar: 'توفير ممتاز', en: 'Great Value', fr: 'Super Économique' }
          },
          {
            id: 'pk_large',
            name: { ar: 'العرض العائلي الكبير', en: 'Large Family Pack', fr: 'Pack Family Large' },
            desc: { ar: '٤ تندرز + ٤ دبوس + ٨ أوراك + بطاطا مقلية', en: '4 Tenders + 4 Drumsticks + 8 Thighs + Fries', fr: '4 Tenders + 4 Pilons + 8 Hautes de Cuisse + Frites' },
            image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=800&auto=format&fit=crop',
            price: '2450 DA',
            badge: { ar: 'وليمة كاملة', en: 'Full Feast', fr: 'Festin Complet' }
          }
        ]
      }
    ]
  },
  {
    id: 'plats',
    title: { ar: 'أطباق، باستا وسلطة', en: 'Plates & Salads', fr: 'Plats & Salades' },
    icon: '🍽️',
    subSections: [
      {
        id: 'plat_simple',
        title: { ar: 'الأطباق الرئيسية', en: 'Main Plates', fr: 'Plats Principaux' },
        items: [
          {
            id: 'pl_frites',
            name: { ar: 'طبق بطاطا مقلية', en: 'French Fries Plate', fr: 'Plat Frites' },
            image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop',
            price: '300 DA'
          },
          {
            id: 'pl_riz',
            name: { ar: 'طبق أرز سادة', en: 'Plain Rice Plate', fr: 'Plat Riz Simple' },
            image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=800&auto=format&fit=crop',
            price: '250 DA'
          },
          {
            id: 'pl_mixte',
            name: { ar: 'طبق ميكس مشكل', en: 'Mixed Plate', fr: 'Plat Mixte' },
            desc: { ar: 'متوفر بثلاثة أحجام لتناسب رغبتك', en: 'Available in three sizes to fit your appetite', fr: 'Disponible en trois tailles selon votre appétit' },
            image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=800&auto=format&fit=crop',
            prices: { L: '1200 DA', XL: '2400 DA', XXL: '3600 DA' }
          },
          {
            id: 'pl_escalope',
            name: { ar: 'طبق إسكالوب دجاج', en: 'Chicken Escalope Plate', fr: 'Plat Escalope' },
            desc: { ar: 'إسكالوب دجاج يقدم مع سلطة وأرز وبطاطا مقلية', en: 'Chicken escalope served with salad, rice, and fries', fr: 'Escalope de poulet servie avec salade, riz et frites' },
            image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=800&auto=format&fit=crop',
            price: '750 DA'
          },
          {
            id: 'pl_steak',
            name: { ar: 'طبق ستيك لحم مفروم', en: 'Minced Meat Steak Plate', fr: 'Plat Steak Haché' },
            desc: { ar: 'ستيك لحم مفروم مشوي يقدم مع سلطة وأرز', en: 'Grilled minced meat steak served with salad and rice', fr: 'Steak de viande hachée grillé servi avec salade et riz' },
            image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=800&auto=format&fit=crop',
            price: '750 DA'
          },
          {
            id: 'pl_crispy',
            name: { ar: 'طبق دجاج كريسبي مقرمش', en: 'Crispy Chicken Plate', fr: 'Plat Crispy' },
            desc: { ar: 'دجاج كريسبي مقرمش يقدم مع سلطة وأرز وبطاطا مقلية', en: 'Crispy chicken served with salad, rice, and fries', fr: 'Poulet croustillant servi avec salade, riz et frites' },
            image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=800&auto=format&fit=crop',
            price: '750 DA'
          }
        ]
      },
      {
        id: 'salads',
        title: { ar: 'السلطات', en: 'Salads', fr: 'Salades' },
        items: [
          {
            id: 'sl_cesar',
            name: { ar: 'سلطة سيزر بالدجاج', en: 'Chicken Caesar Salad', fr: 'Salade César' },
            image: 'https://images.unsplash.com/photo-1600628421066-f6bda6a7b976?q=80&w=800&auto=format&fit=crop',
            price: '450 DA'
          },
          {
            id: 'sl_chou',
            name: { ar: 'سلطة الملفوف (كولسلو)', en: 'Coleslaw Salad', fr: 'Salade de Chou' },
            image: 'https://images.unsplash.com/photo-1600628421066-f6bda6a7b976?q=80&w=800&auto=format&fit=crop',
            price: '380 DA'
          }
        ]
      },
      {
        id: 'pasta',
        title: { ar: 'الباستا (المعكرونة)', en: 'Pasta Dishes', fr: 'Pâtes' },
        items: [
          {
            id: 'ps_mac',
            name: { ar: 'ماك أند تشيز', en: 'Mac & Cheese', fr: 'Mac & Cheese' },
            image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=800&auto=format&fit=crop',
            price: '500 DA'
          },
          {
            id: 'ps_carbonara',
            name: { ar: 'باستا كاربونارا بالكريمة', en: 'Pasta Carbonara', fr: 'Carbonara' },
            image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=800&auto=format&fit=crop',
            price: '600 DA'
          }
        ]
      },
      {
        id: 'poutine',
        title: { ar: 'بوتين (بطاطا مقلية مغطاة)', en: 'Poutine (Loaded Fries)', fr: 'Poutine' },
        items: [
          {
            id: 'pt_tenders',
            name: { ar: 'بوتين بطاطا مقلية + تندرز', en: 'Fries + Tenders Poutine', fr: 'Poutine Frite + Tenders' },
            image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop',
            price: '650 DA'
          },
          {
            id: 'pt_tenders_mar',
            name: { ar: 'بوتين بطاطا مقلية + تندرز متبل', en: 'Fries + Marinated Tenders Poutine', fr: 'Poutine Frite + Tenders Mariné' },
            image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop',
            price: '650 DA'
          }
        ]
      },
      {
        id: 'tramp',
        title: { ar: 'ترامب (أرز مع الدجاج)', en: 'Tramp (Rice Bowls)', fr: 'Tramp (Riz & Poulet)' },
        items: [
          {
            id: 'tr_tenders',
            name: { ar: 'ترامب أرز + تندرز مقرمش', en: 'Rice + Tenders Tramp', fr: 'Tramp Riz + Tenders' },
            image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=800&auto=format&fit=crop',
            price: '650 DA'
          },
          {
            id: 'tr_poulet_mar',
            name: { ar: 'ترامب أرز + دجاج متبل', en: 'Rice + Marinated Chicken Tramp', fr: 'Tramp Riz + Poulet Mariné' },
            image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=800&auto=format&fit=crop',
            price: '—' // Unclear / Contact restaurant
          }
        ]
      }
    ],
    supplements: [
      {
        title: { ar: 'إضافات الأطباق', en: 'Plate Extras', fr: 'Suppléments Plat' },
        items: [
          { name: { ar: 'صلصة إضافية', en: 'Extra Sauce', fr: 'Sauce' }, price: '+150 DA' },
          { name: { ar: 'جبنة غراتيني', en: 'Gratiné Cheese', fr: 'Gratiné' }, price: '+250 DA' },
          { name: { ar: 'لحم إضافي', en: 'Extra Meat', fr: 'Viande' }, price: '+250 DA' }
        ]
      }
    ]
  },
  {
    id: 'desserts',
    title: { ar: 'الحلويات', en: 'Desserts', fr: 'Desserts' },
    icon: '🍰',
    subSections: [
      {
        id: 'crepe_croust',
        title: { ar: 'كريب مقرمشة (كروستيون)', en: 'Crispy Crepe', fr: 'Crêpe Croustillante' },
        items: [
          {
            id: 'cr_cr_choc',
            name: { ar: 'كريب مقرمشة شوكولاتة', en: 'Crispy Chocolate Crepe', fr: 'Crêpe Croustillante Chocolat' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '300 DA'
          },
          {
            id: 'cr_cr_fruit',
            name: { ar: 'كريب مقرمشة فواكه (نوع واحد)', en: 'Crispy 1 Fruit Crepe', fr: 'Crêpe Croustillante 1 Fruit' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '450 DA'
          },
          {
            id: 'cr_cr_maxi',
            name: { ar: 'كريب مقرمشة حجم ماكسي', en: 'Crispy Maxi Crepe', fr: 'Crêpe Croustillante Maxi' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '550 DA'
          },
          {
            id: 'cr_cr_antakya',
            name: { ar: 'كريب مقرمشة خلطة أنطاكيا الخاصة', en: 'Crispy Antakya Crepe', fr: 'Crêpe Croustillante Antakya' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '850 DA',
            badge: { ar: 'توقيعنا', en: 'Signature', fr: 'Signature' }
          },
          {
            id: 'cr_cr_pist',
            name: { ar: 'كريب مقرمشة فستق ماكسي', en: 'Crispy Pistachio Maxi Crepe', fr: 'Crêpe Croustillante Pistachio Maxi' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '800 DA'
          }
        ]
      },
      {
        id: 'crepe_class',
        title: { ar: 'كريب كلاسيكية', en: 'Classic Crepe', fr: 'Crêpe Classique' },
        items: [
          {
            id: 'cr_cl_choc',
            name: { ar: 'كريب كلاسيك شوكولاتة', en: 'Classic Chocolate Crepe', fr: 'Crêpe Classique Chocolat' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '300 DA'
          },
          {
            id: 'cr_cl_fruit',
            name: { ar: 'كريب كلاسيك فواكه (نوع واحد)', en: 'Classic 1 Fruit Crepe', fr: 'Crêpe Classique 1 Fruit' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '450 DA'
          },
          {
            id: 'cr_cl_maxi',
            name: { ar: 'كريب كلاسيك حجم ماكسي', en: 'Classic Maxi Crepe', fr: 'Crêpe Classique Maxi' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '550 DA'
          },
          {
            id: 'cr_cl_antakya',
            name: { ar: 'كريب كلاسيك خلطة أنطاكيا الخاصة', en: 'Classic Antakya Crepe', fr: 'Crêpe Classique Antakya' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '850 DA'
          }
        ]
      },
      {
        id: 'pasta_choc',
        title: { ar: 'باستا الشوكولاتة', en: 'Chocolate Pasta (Sweet Crepe Strips)', fr: 'Pasta Chocolat' },
        items: [
          {
            id: 'ps_ch_simp',
            name: { ar: 'باستا شوكولاتة سادة', en: 'Simple Chocolate Pasta', fr: 'Pasta Chocolat Simple' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '300 DA'
          },
          {
            id: 'ps_ch_fruit',
            name: { ar: 'باستا شوكولاتة بالفواكه', en: 'Fruit Chocolate Pasta', fr: 'Pasta Chocolat Fruit' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '500 DA'
          }
        ]
      },
      {
        id: 'tarte_crunchy',
        title: { ar: 'تارت كرانشي', en: 'Tarte Crunchy', fr: 'Tarte Crunchy' },
        items: [
          {
            id: 'tc_simp',
            name: { ar: 'تارت كرانشي سادة', en: 'Simple Crunchy Tarte', fr: 'Tarte Crunchy Simple' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '2400 DA'
          },
          {
            id: 'tc_1fruit',
            name: { ar: 'تارت كرانشي فواكه (نوع واحد)', en: '1 Fruit Crunchy Tarte', fr: 'Tarte Crunchy 1 Fruit' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '2900 DA'
          },
          {
            id: 'tc_2fruit',
            name: { ar: 'تارت كرانشي فواكه (نوعين)', en: '2 Fruits Crunchy Tarte', fr: 'Tarte Crunchy 2 Fruits' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '3500 DA'
          },
          {
            id: 'tc_maxi',
            name: { ar: 'تارت كرانشي حجم ماكسي', en: 'Maxi Crunchy Tarte', fr: 'Tarte Crunchy Maxi' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '4800 DA'
          },
          {
            id: 'tc_antakya',
            name: { ar: 'تارت كرانشي خلطة أنطاكيا الخاصة', en: 'Antakya Crunchy Tarte', fr: 'Tarte Crunchy Antakya' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '6800 DA',
            badge: { ar: 'قمة الفخامة', en: 'Premium Luxury', fr: 'Luxe Suprême' }
          }
        ]
      },
      {
        id: 'pancake',
        title: { ar: 'بان كيك', en: 'Pancake', fr: 'Pancake' },
        items: [
          {
            id: 'pc_choc',
            name: { ar: 'بان كيك شوكولاتة', en: 'Chocolate Pancake', fr: 'Pancake Chocolat' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '300 DA'
          },
          {
            id: 'pc_fruit',
            name: { ar: 'بان كيك فواكه (نوع واحد)', en: '1 Fruit Pancake', fr: 'Pancake 1 Fruit' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '500 DA'
          },
          {
            id: 'pc_maxi',
            name: { ar: 'بان كيك حجم ماكسي', en: 'Maxi Pancake', fr: 'Pancake Maxi' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '600 DA'
          },
          {
            id: 'pc_antakya',
            name: { ar: 'بان كيك خلطة أنطاكيا الخاصة', en: 'Antakya Pancake', fr: 'Pancake Antakya' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '850 DA'
          }
        ]
      },
      {
        id: 'gauffre',
        title: { ar: 'وافل (غوفير)', en: 'Waffle', fr: 'Gauffre' },
        items: [
          {
            id: 'gf_choc',
            name: { ar: 'وافل شوكولاتة', en: 'Chocolate Waffle', fr: 'Gauffre Chocolat' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '300 DA'
          },
          {
            id: 'gf_fruit',
            name: { ar: 'وافل فواكه (نوع واحد)', en: '1 Fruit Waffle', fr: 'Gauffre 1 Fruit' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '450 DA'
          },
          {
            id: 'gf_maxi',
            name: { ar: 'وافل حجم ماكسي', en: 'Maxi Waffle', fr: 'Gauffre Maxi' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '550 DA'
          },
          {
            id: 'gf_antakya',
            name: { ar: 'وافل خلطة أنطاكيا الخاصة', en: 'Antakya Waffle', fr: 'Gauffre Antakya' },
            image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop',
            price: '850 DA'
          }
        ]
      }
    ],
    supplements: [
      {
        title: { ar: 'إضافات الحلويات', en: 'Dessert Extras', fr: 'Suppléments Desserts' },
        items: [
          { name: { ar: 'مكسرات جافة (فواكه جافة)', en: 'Dry Fruits / Nuts', fr: 'Fruits Secs' }, price: '150 DA' },
          { name: { ar: 'صلصة شوكولاتة إضافية', en: 'Extra Chocolate Sauce', fr: 'Sauce Chocolat' }, price: '150 DA' },
          { name: { ar: 'فاكهة إضافية (نوع واحد)', en: '1 Extra Fruit Slice', fr: '1 Fruit' }, price: '50 DA' },
          { name: { ar: 'كرة آيس كريم', en: 'Ice Cream Scoop', fr: 'Boule de Glace' }, price: '150 DA' }
        ]
      }
    ]
  },
  {
    id: 'drinks',
    title: { ar: 'عصائر ومشروبات', en: 'Drinks & Juices', fr: 'Jus & Boissons' },
    icon: '🥤',
    subSections: [
      {
        id: 'jus_nat',
        title: { ar: 'العصائر الطبيعية والموهيتو', en: 'Natural Juices & Mojitos', fr: 'Jus Naturel & Mojitos' },
        items: [
          {
            id: 'dr_cocktail',
            name: { ar: 'كوكتيل طبيعي', en: 'Natural Cocktail Juice', fr: 'Cocktail' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '400 DA'
          },
          {
            id: 'dr_mojito',
            name: { ar: 'موهيتو بارد كلاسيك', en: 'Classic Mojito', fr: 'Mojito' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '300 DA'
          },
          {
            id: 'dr_season',
            name: { ar: 'عصير فواكه الموسم', en: 'Seasonal Fruit Juice', fr: 'Fruit de la Saison' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '450 DA'
          },
          {
            id: 'dr_pinacolada',
            name: { ar: 'بينا كولادا', en: 'Pina Colada', fr: 'Pina Colada' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '400 DA'
          },
          {
            id: 'dr_citron',
            name: { ar: 'ليمون طبيعي منعش', en: 'Fresh Lemon Juice', fr: 'Citron Nature' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '300 DA'
          },
          {
            id: 'dr_moj_energy',
            name: { ar: 'موهيتو مشروب الطاقة', en: 'Energy Mojito', fr: 'Mojito Énergie' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '350 DA'
          },
          {
            id: 'dr_moj_curacao',
            name: { ar: 'موهيتو بلو كوراكاو الأزرق', en: 'Blue Curaçao Mojito', fr: 'Mojito Bleu Curaçao' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '450 DA'
          }
        ]
      },
      {
        id: 'boisson_class',
        title: { ar: 'المشروبات الغازية والساخنة', en: 'Sodas & Hot Drinks', fr: 'Boissons & Cafés' },
        items: [
          {
            id: 'dr_eau1l',
            name: { ar: 'مياه معدنية ١ لتر', en: 'Mineral Water 1L', fr: 'Eau 1L' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '50 DA'
          },
          {
            id: 'dr_eau33',
            name: { ar: 'مياه معدنية ٣٣ مل', en: 'Mineral Water 33 cl', fr: 'Eau 33 cl' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '40 DA'
          },
          {
            id: 'dr_cannette',
            name: { ar: 'كانات (مشروب غازي علبة)', en: 'Soda Can', fr: 'Cannette' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '100 DA'
          },
          {
            id: 'dr_soda1l',
            name: { ar: 'مشروب غازي ١ لتر', en: 'Soda Bottle 1L', fr: 'Soda 1L' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '150 DA'
          },
          {
            id: 'dr_soda33',
            name: { ar: 'عصير / مشروب غازي ٣٣ مل', en: 'Juice / Soda 33 cl', fr: 'Jus / Soda 33 cl' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '80 DA'
          },
          {
            id: 'dr_jus1l',
            name: { ar: 'عصير علبة ١ لتر', en: 'Juice Carton 1L', fr: 'Jus 1L' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '150 DA'
          },
          {
            id: 'dr_cappuccino',
            name: { ar: 'كابوتشينو دافئ رغوة غنية', en: 'Cappuccino', fr: 'Cappuccino' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '300 DA'
          },
          {
            id: 'dr_cafe',
            name: { ar: 'قهوة دافئة', en: 'Coffee', fr: 'Café' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '150 DA'
          },
          {
            id: 'dr_milkshake',
            name: { ar: 'ميلك شيك بارد كلاسيك', en: 'Classic Milkshake', fr: 'Milk Shake' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '400 DA'
          },
          {
            id: 'dr_milkshake_maxi',
            name: { ar: 'ميلك شيك حجم ماكسي', en: 'Maxi Milkshake', fr: 'Milk Shake Maxi' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '700 DA'
          },
          {
            id: 'dr_smoothie',
            name: { ar: 'سموذي فواكه طبيعي', en: 'Fruit Smoothie', fr: 'Smoothie Fruit' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '500 DA'
          },
          {
            id: 'dr_icecoffee',
            name: { ar: 'آيس كوفي بارد منعش', en: 'Ice Coffee', fr: 'Ice Coffee' },
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
            price: '200 DA'
          }
        ]
      }
    ]
  }
];
