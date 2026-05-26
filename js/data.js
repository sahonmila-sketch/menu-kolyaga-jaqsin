const i18n = {
    uz: {
        splashTitle: "Gourmet",
        splashSub: "Restoran &bull; Menyu",
        splashTag: "Premium elektron menyu",
        splashHint: "Boshlash",
        menuLabel: "Premium menyu",
        heroChip: "Maxsus taklif",
        tavsiya: "Tavsiya",
        cooking: "Tayyorlanmoqda",
        ready: "Tayyor",
        som: "so'm",
        ta: "ta",
        ftDesc: "O'zbekistonning eng yaxshi an'anaviy va zamonaviy taomlari",
        workingHours: "Ish vaqti",
        weekdays: "Dushanba — Shanba",
        weekend: "Yakshanba",
        location: "Manzil",
        address: "Toshkent sh., Amir Temur shoh ko'chasi, 100",
        ftRights: "Barcha huquqlar himoyalangan",

        categoryIcons: {
            ichimliklar: "",
            salatlar: "",
            shorva: "",
            issiq: "",
            non: "",
            shirinlik: "",
            gosht: "",
            sous: ""
        }
    },
    ru: {
        splashTitle: "Gourmet",
        splashSub: "Ресторан &bull; Меню",
        splashTag: "Премиум электронное меню",
        splashHint: "Начать",
        menuLabel: "Премиум меню",
        heroChip: "Особое предложение",
        tavsiya: "Рекомендуем",
        cooking: "Готовится",
        ready: "Готово",
        som: "сум",
        ta: "шт",
        ftDesc: "Лучшие традиционные и современные блюда Узбекистана",
        workingHours: "Часы работы",
        weekdays: "Пн — Сб",
        weekend: "Воскресенье",
        location: "Адрес",
        address: "г. Ташкент, ул. Амира Темура, 100",
        ftRights: "Все права защищены",

        categoryIcons: {
            ichimliklar: "",
            salatlar: "",
            shorva: "",
            issiq: "",
            non: "",
            shirinlik: "",
            gosht: "",
            sous: ""
        }
    },
    en: {
        splashTitle: "Gourmet",
        splashSub: "Restaurant &bull; Menu",
        splashTag: "Premium digital menu",
        splashHint: "Start",
        menuLabel: "Premium menu",
        heroChip: "Special offer",
        tavsiya: "Recommended",
        cooking: "Cooking",
        ready: "Ready",
        som: "som",
        ta: "items",
        ftDesc: "The finest traditional and modern Uzbek cuisine",
        workingHours: "Working hours",
        weekdays: "Mon — Sat",
        weekend: "Sunday",
        location: "Location",
        address: "Tashkent, Amir Temur avenue, 100",
        ftRights: "All rights reserved",

        categoryIcons: {
            ichimliklar: "",
            salatlar: "",
            shorva: "",
            issiq: "",
            non: "",
            shirinlik: "",
            gosht: "",
            sous: ""
        }
    }
};

const data = [
    {
        id: "ichimliklar", name: "Ichimliklar", name_ru: "Напитки", name_en: "Drinks", icon: "I", color: "#3498db",
        img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80",
        items: [
            { name: "Coca Cola", desc: "Sovuq, tetiklantiruvchi gazlangan ichimlik. Muz bilan servis qilinadi (0.5L).", name_ru: "Кока-Кола", desc_ru: "Холодный, освежающий газированный напиток. Подается со льдом (0.5L).", name_en: "Coca Cola", desc_en: "Cold, refreshing carbonated soft drink. Served with ice (0.5L).", price: 8000, img: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&q=80" },
            { name: "Fanta", desc: "Achchiq-sho'r gazlangan apelsin ichimligi. Muz bilan (0.5L).", name_ru: "Фанта", desc_ru: "Острый газированный апельсиновый напиток. Со льдом (0.5L).", name_en: "Fanta", desc_en: "Tangy sparkling orange drink. With ice (0.5L).", price: 8000, img: "https://picsum.photos/seed/fanta/400/300" },
            { name: "Sprite", desc: "Limonli, tiniq gazlangan ichimlik. Eng yaxshi chanqoq bosuvchi (0.5L).", name_ru: "Спрайт", desc_ru: "Лимонный, прозрачный газированный напиток. Лучше всего утоляет жажду (0.5L).", name_en: "Sprite", desc_en: "Lemon-lime, crystal-clear sparkling drink. The ultimate thirst quencher (0.5L).", price: 8000, img: "https://picsum.photos/seed/soda/400/300" },
            { name: "Pepsi", desc: "Mashhur gazlangan kola ta'mi. Muz bilan (0.5L).", name_ru: "Пепси", desc_ru: "Знаменитый газированный вкус колы. Со льдом (0.5L).", name_en: "Pepsi", desc_en: "Famous carbonated cola taste. With ice (0.5L).", price: 8000, img: "https://picsum.photos/seed/pepsi/400/300" },
            { name: "Kok Choy", desc: "Yangi uzilgan yashil choy. Eng yaxshi o'zbek dasturxonining ajralmas qismi (1L).", name_ru: "Зеленый чай", desc_ru: "Свежезаваренный зеленый чай. Неотъемлемая часть лучшего узбекского дастархана (1L).", name_en: "Green Tea", desc_en: "Freshly brewed green tea. An essential part of the finest Uzbek dastarkhan (1L).", price: 5000, img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80" },
            { name: "Qora Choy", desc: "Kucheli, xushbo'y qora choy. Loy choynakda servis qilinadi (1L).", name_ru: "Черный чай", desc_ru: "Крепкий, ароматный черный чай. Подается в глиняном чайнике (1L).", name_en: "Black Tea", desc_en: "Strong, aromatic black tea. Served in a clay teapot (1L).", price: 5000, img: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=400&q=80" },
            { name: "Limonli Choy", desc: "Yangi limon sharbati bilan boyitilgan issiq choy. Asal bilan (1L).", name_ru: "Чай с лимоном", desc_ru: "Горячий чай, обогащенный свежим лимонным соком. С медом (1L).", name_en: "Lemon Tea", desc_en: "Hot tea enriched with fresh lemon juice. Served with honey (1L).", price: 7000, img: "https://picsum.photos/seed/lemontea/400/300" },
            { name: "Mineral Suv", desc: "Sovuq gazlangan mineral suv (0.5L).", name_ru: "Минеральная вода", desc_ru: "Холодная газированная минеральная вода (0.5L).", name_en: "Mineral Water", desc_en: "Cold sparkling mineral water (0.5L).", price: 3000 },
            { name: "Meva Sharbati", desc: "100% tabiiy, yangi siqilgan meva sharbati. Mavsumiy mevalardan tayyorlanadi (0.2L).", name_ru: "Фруктовый сок", desc_ru: "100% натуральный свежевыжатый фруктовый сок. Из сезонных фруктов (0.2L).", name_en: "Fruit Juice", desc_en: "100% natural fresh-pressed fruit juice. Made with seasonal fruits (0.2L).", price: 10000, img: "https://picsum.photos/seed/juice/400/300" },
            { name: "Moxito", desc: "Yalpiz barglari, yangi limon va gazlangan suv bilan tayyorlangan tetiklantiruvchi alkogolsiz kokteyl.", name_ru: "Мохито", desc_ru: "Освежающий безалкогольный коктейль из листьев мяты, свежего лимона и газированной воды.", name_en: "Mojito", desc_en: "Refreshing non-alcoholic cocktail made with mint leaves, fresh lime, and sparkling water.", price: 12000, img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&q=80" },
            { name: "Qahva", desc: "Fransuz pressida tayyorlangan, kucheli va xushbo'y qahva. Yangi kofe donalaridan (200ml).", name_ru: "Кофе", desc_ru: "Крепкий, ароматный кофе, приготовленный во французском прессе. Из свежих кофейных зерен (200ml).", name_en: "Coffee", desc_en: "Strong, aromatic coffee brewed in a French press. Made from fresh coffee beans (200ml).", price: 10000, img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80" },
            { name: "Kapuchino", desc: "Italiya usulida tayyorlangan, quyuq qaymoqli kapuchino. Dolchin bilan (250ml).", name_ru: "Капучино", desc_ru: "Капучино, приготовленный по-итальянски с густой сливочной пенкой. С корицей (250ml).", name_en: "Cappuccino", desc_en: "Italian-style cappuccino with thick creamy foam. Dusted with cinnamon (250ml).", price: 13000, img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80" },
            { name: "Latte", desc: "Yumshoq sutli ko'pik bilan qoplangan, mazali latte (300ml).", name_ru: "Латте", desc_ru: "Нежный латте с мягкой молочной пенкой (300ml).", name_en: "Latte", desc_en: "Smooth latte topped with soft milk foam (300ml).", price: 14000, img: "https://picsum.photos/seed/latte/400/300" }
        ]
    },
    {
        id: "salatlar", name: "Salatlar", name_ru: "Салаты", name_en: "Salads", icon: "S", color: "#2ecc71",
        img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
        items: [
            { name: "Sezar Salat", desc: "Juft-juft qovurilgan tovuq go'shti, хрустящий salat barglari, parmesan pishlog'i va maxsus Sezar sousi bilan. Krutonlar bilan bezatilgan.", name_ru: "Цезарь", desc_ru: "Сочная курица гриль, хрустящие листья салата, сыр пармезан и фирменный соус Цезарь. Украшен крутонами.", name_en: "Caesar Salad", desc_en: "Grilled chicken breast, crisp romaine lettuce, parmesan cheese, and signature Caesar dressing. Topped with croutons.", price: 25000, img: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400&q=80", tavsiya: true, video: "https://cdn.coverr.co/videos/coverr-grilling-meat-on-skewers-2903/coverr-grilling-meat-on-skewers-2903_1080.mp4" },
            { name: "Grecheskiy Salat", desc: "Pomidor, bodring, qizil piyoz, bulgar qalampiri, zaytun va feta pishlog'i. Zaytun moyi va limon bilan.", name_ru: "Греческий салат", desc_ru: "Помидоры, огурцы, красный лук, болгарский перец, оливки и сыр фета. С оливковым маслом и лимоном.", name_en: "Greek Salad", desc_en: "Tomatoes, cucumbers, red onion, bell peppers, olives, and feta cheese. Dressed with olive oil and lemon.", price: 22000, img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80" },
            { name: "Kapriz Salat", desc: "Yangi mozzarella, yetilgan pomidor va yashil reyhon barglari. Balzamik sirkada.", name_ru: "Капрезе", desc_ru: "Свежая моцарелла, спелые помидоры и листья зеленого базилика. С бальзамическим уксусом.", name_en: "Caprese Salad", desc_en: "Fresh mozzarella, ripe tomatoes, and fragrant basil leaves. Drizzled with balsamic vinegar.", price: 20000, img: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=400&q=80" },
            { name: "Olivye Salat", desc: "An'anaviy retsept bo'yicha tayyorlangan, tovuq go'shti, tuxum, kartoshka va yangi bodring bilan.", name_ru: "Оливье", desc_ru: "Приготовленный по традиционному рецепту с курицей, яйцом, картофелем и свежим огурцом.", name_en: "Olivier Salad", desc_en: "Traditional Russian-style salad with chicken, eggs, potatoes, and fresh cucumbers.", price: 18000, img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80" },
            { name: "Tovuq Salat", desc: "Dudlangan tovuq go'shti, yangi sabzavotlar va yumshoq sous bilan.", name_ru: "Куриный салат", desc_ru: "С копченой курицей, свежими овощами и нежным соусом.", name_en: "Chicken Salad", desc_en: "Smoked chicken breast with fresh vegetables tossed in a creamy dressing.", price: 23000, img: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=400&q=80" },
            { name: "Kokatli Salat", desc: "Mavsumiy ko'katlar, ismaloq, rukola va yangi sabzavotlar aralashmasi. Engil vinaigrette bilan.", name_ru: "Зеленый салат", desc_ru: "Микс сезонной зелени, шпината, рукколы и свежих овощей. С легким винегретом.", name_en: "Green Salad", desc_en: "Seasonal greens, spinach, arugula, and fresh vegetable mix. With a light vinaigrette.", price: 15000, img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=400&q=80" }
        ]
    },
    {
        id: "shorva", name: "Shorvalar", name_ru: "Супы", name_en: "Soups", icon: "SH", color: "#e67e22",
        img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80",
        items: [
            { name: "Mastava", desc: "Guruch va mayda tug'ralgan sabzavotlar bilan tayyorlangan, qaymoq va ko'katlar bilan bezatilgan an'anaviy shorva.", name_ru: "Мастава", desc_ru: "Традиционный суп с рисом и мелко нарезанными овощами, украшен сметаной и зеленью.", name_en: "Mastava", desc_en: "Traditional rice soup with finely diced vegetables, garnished with sour cream and herbs.", price: 15000, img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80", video: "https://cdn.coverr.co/videos/coverr-cooking-outdoors-4503/coverr-cooking-outdoors-4503_1080.mp4" },
            { name: "Lagmon", desc: "Qo'lda uzilgan uy lagmoni. Mol go'shti, bulg'or qalampiri, sabzi va maxsus ziravorlar bilan. Katta porsiya.", name_ru: "Лагман", desc_ru: "Домашняя лапша ручной работы. С говядиной, болгарским перцем, морковью и особыми специями. Большая порция.", name_en: "Lagman", desc_en: "Hand-pulled homemade noodles with beef, bell peppers, carrots, and aromatic spices. Large portion.", price: 20000, img: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&q=80", tavsiya: true, video: "https://cdn.coverr.co/videos/coverr-cooking-street-food-8470/coverr-cooking-street-food-8470_1080.mp4" },
            { name: "Shorva", desc: "Mol go'shti, kartoshka va sabzavotlar bilan boy, to'yimli shorva. Uzoq vaqt davomida past olovda pishirilgan.", name_ru: "Шурпа", desc_ru: "Наваристый суп с говядиной, картофелем и овощами, долго томленный на медленном огне.", name_en: "Shurpa", desc_en: "Hearty beef soup with potatoes and vegetables, slow-cooked for rich flavor. Large portion.", price: 18000, img: "https://picsum.photos/seed/shurpa/400/300" },
            { name: "Moshxorda", desc: "Mosh, guruch va mol go'shti bilan tayyorlangan to'yimli, quyuq sho'rva. Qatiq bilan servis qilinadi.", name_ru: "Машхурда", desc_ru: "Сытный, густой суп с машем, рисом и говядиной. Подается с катыком.", name_en: "Mashkhurda", desc_en: "Hearty thick soup with mung beans, rice, and beef. Served with qatiq (sour yogurt).", price: 17000 },
            { name: "Tovuq Shorva", desc: "Mayin tovuq go'shtli shorva, uy ugra bilan. Yengil va foydali.", name_ru: "Куриный суп", desc_ru: "Нежный куриный суп с домашней лапшой. Легкий и полезный.", name_en: "Chicken Soup", desc_en: "Delicate chicken soup with homemade noodles. Light and nourishing.", price: 18000 },
            { name: "Ugra", desc: "Uy ugra va mol go'shti bilan an'anaviy ugra sho'rva. Issiq servis qilinadi.", name_ru: "Угра", desc_ru: "Традиционный суп с домашней лапшой и говядиной. Подается горячим.", name_en: "Ugra Soup", desc_en: "Traditional noodle soup with homemade thin noodles and beef. Served hot.", price: 16000 }
        ]
    },
    {
        id: "issiq", name: "Issiq Taomlar", name_ru: "Горячие блюда", name_en: "Main Courses", icon: "IT", color: "#e74c3c",
        img: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=80",
        items: [
            { name: "Osh (Palov)", desc: "An'anaviy o'zbek palovi. Qo'y go'shti, sarimsoq, sabzi va zira bilan qozonda pishirilgan. Mayiz va no'xat bilan bezatilgan. Katta porsiya (350g).", name_ru: "Плов", desc_ru: "Традиционный узбекский плов. Готовится в казане с бараниной, чесноком, морковью и зирой. С изюмом и нутом. Большая порция (350g).", name_en: "Plov (Palov)", desc_en: "Traditional Uzbek plov cooked in a kazan with lamb, garlic, carrots, and cumin. Garnished with raisins and chickpeas. Large portion (350g).", price: 25000, img: "https://images.unsplash.com/photo-1630699144867-37acec97df5a?w=400&q=80", tavsiya: true, video: "https://cdn.coverr.co/videos/coverr-cooking-on-the-barbecue-26/coverr-cooking-on-the-barbecue-26_1080.mp4" },
            { name: "Manti", desc: "Yupqa yoyilgan xamirdan tayyorlangan, qiyma go'sht va piyoz bilan to'ldirilgan manti. Qaymoq bilan (6 dona).", name_ru: "Манты", desc_ru: "Манты из тонко раскатанного теста с мясным фаршем и луком. Со сметаной (6 шт.).", name_en: "Manti (Steamed Dumplings)", desc_en: "Steamed dumplings made from thin dough filled with seasoned minced meat and onion. Served with sour cream (6 pcs).", price: 20000, img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80", video: "https://cdn.coverr.co/videos/coverr-cooking-meat-with-bell-pepper-5862/coverr-cooking-meat-with-bell-pepper-5862_1080.mp4" },
            { name: "Chuchvara", desc: "Mayda chuchvara, mol go'shti bilan. Bulyonda yoki qatiq bilan servis qilinadi. Katta porsiya.", name_ru: "Чучвара", desc_ru: "Маленькие пельмени с говядиной. Подаются в бульоне или с катыком. Большая порция.", name_en: "Chuchvara (Dumplings)", desc_en: "Small dumplings filled with seasoned beef. Served in broth or with qatiq. Large portion.", price: 18000, img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80" },
            { name: "Kotlet", desc: "Qiyma go'shtdan tayyorlangan, oltin ranggacha qovurilgan kotlet. Kartoshka pyuresi bilan.", name_ru: "Котлета", desc_ru: "Котлета из мясного фарша, обжаренная до золотистой корочки. С картофельным пюре.", name_en: "Cutlet", desc_en: "Golden-fried minced meat cutlet served with creamy mashed potatoes.", price: 22000, img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&q=80" },
            { name: "Kabob", desc: "Maxsus marinadlangan qo'y go'shtidan tayyorlangan kabob. Yangi pishirilgan non va pomidor bilan (6 dona).", name_ru: "Шашлык", desc_ru: "Шашлык из баранины в специальном маринаде. Со свежеиспеченным хлебом и помидорами (6 шт.).", name_en: "Shashlik (Kebab)", desc_en: "Marinated lamb skewers grilled over charcoal. Served with fresh bread and tomatoes (6 skewers).", price: 28000, img: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&q=80", video: "https://cdn.coverr.co/videos/coverr-meat-on-skewers-2292/coverr-meat-on-skewers-2292_1080.mp4" },
            { name: "Tovuq Kabob", desc: "Tovuq son go'shtidan marinadlangan, grilda pishirilgan kabob. Sabzavotlar bilan (6 dona).", name_ru: "Куриный шашлык", desc_ru: "Маринованный шашлык из куриных бедер, приготовленный на гриле. С овощами (6 шт.).", name_en: "Chicken Kebab", desc_en: "Marinated chicken thigh skewers grilled to perfection. Served with grilled vegetables (6 pcs).", price: 25000, img: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&q=80", video: "https://cdn.coverr.co/videos/coverr-barbecued-meat-7638/coverr-barbecued-meat-7638_1080.mp4" },
            { name: "Jiz", desc: "Qo'y go'shtidan tayyorlangan, qovurilgan jiz. Piyoz va yangi pomidor bilan.", name_ru: "Жиз", desc_ru: "Жареное блюдо из бараньей печени и мяса. С луком и свежими помидорами.", name_en: "Jiz (Fried Liver)", desc_en: "Pan-fried lamb liver and meat dish with caramelized onions and fresh tomatoes.", price: 30000 },
            { name: "Dimlama", desc: "Go'sht va mavsumiy sabzavotlar sekin olovda dimlangan. Hammasi o'z sharbatida pishirilgan.", name_ru: "Димлама", desc_ru: "Мясо и сезонные овощи, медленно тушеные на слабом огне. Все готовится в собственном соку.", name_en: "Dimlama (Stew)", desc_en: "Meat and seasonal vegetables slow-cooked together. All ingredients steam in their own juices.", price: 25000 },
            { name: "Somsa", desc: "Tandirda pishirilgan, qiyma go'shtli somsa. Oltin qobiqqacha pishirilgan (4 dona).", name_ru: "Самса", desc_ru: "Самса с мясным фаршем, запеченная в тандыре до золотистой корочки (4 шт.).", name_en: "Samsa", desc_en: "Baked samsa filled with seasoned minced meat, cooked in a tandyr oven until golden (4 pcs).", price: 16000, img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80" }
        ]
    },
    {
        id: "non", name: "Non Mahsulotlari", name_ru: "Хлебобулочные", name_en: "Bakery", icon: "N", color: "#f39c12",
        img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80",
        items: [
            { name: "Non", desc: "Tandirda yangi pishirilgan, issiq o'zbek noni. Yumshoq va xushbo'y.", name_ru: "Лепешка", desc_ru: "Свежеиспеченная в тандыре горячая узбекская лепешка. Мягкая и ароматная.", name_en: "Bread (Non)", desc_en: "Freshly baked Uzbek bread from the tandyr oven. Soft and fragrant.", price: 3000, img: "https://picsum.photos/seed/bread/400/300" },
            { name: "Patir", desc: "Yog'li qatlamali patir, tandirda pishirilgan. Yuqori qismi qarsildoq.", name_ru: "Патир", desc_ru: "Слоеная лепешка с маслом, запеченная в тандыре. С хрустящей корочкой.", name_en: "Patir (Flaky Bread)", desc_en: "Flaky buttery layered bread baked in the tandyr. Crispy on top, soft inside.", price: 5000, img: "https://picsum.photos/seed/patir/400/300" },
            { name: "Qatlama", desc: "An'anaviy qatlamali non, yog' va piyoz bilan.", name_ru: "Катлама", desc_ru: "Традиционная слоеная лепешка с маслом и луком.", name_en: "Qatlama (Layered Bread)", desc_en: "Traditional layered bread with butter and green onions.", price: 6000 },
            { name: "Lavash", desc: "Yupqa, yumshoq arman lavashi. Kabob va shashlik bilan ideal.", name_ru: "Лаваш", desc_ru: "Тонкий, мягкий армянский лаваш. Идеален к шашлыку.", name_en: "Lavash", desc_en: "Thin, soft Armenian lavash bread. Perfect with kebabs and shashlik.", price: 4000, img: "https://images.unsplash.com/photo-1555244162-803834f70033?w=400&q=80" },
            { name: "Kulcha", desc: "Tandirda pishirilgan, kunjut urug'lari bilan sepilgan kichik non.", name_ru: "Кулча", desc_ru: "Небольшая лепешка, запеченная в тандыре, посыпанная кунжутом.", name_en: "Kulcha", desc_en: "Small tandyr-baked bread topped with sesame seeds.", price: 4000 }
        ]
    },
    {
        id: "shirinlik", name: "Shirinliklar", name_ru: "Десерты", name_en: "Desserts", icon: "D", color: "#e84393",
        img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80",
        items: [
            { name: "Chak-Chak", desc: "An'anaviy tatar shirinligi. Asalga botirilgan, qarsildoq qovurilgan xamir. Yong'oq bilan.", name_ru: "Чак-Чак", desc_ru: "Традиционное татарское лакомство. Хрустящее жареное тесто в меду. С орехами.", name_en: "Chak-Chak", desc_en: "Traditional Tatar dessert. Crispy fried dough pieces coated in honey syrup. With nuts.", price: 12000, video: "https://cdn.coverr.co/videos/coverr-pouring-flour-in-a-bowl-8988/coverr-pouring-flour-in-a-bowl-8988_1080.mp4" },
            { name: "Halva", desc: "Uy usulida tayyorlangan, yumshoq halva. Kunjut va yong'oq bilan.", name_ru: "Халва", desc_ru: "Домашняя мягкая халва. С кунжутом и орехами.", name_en: "Halva", desc_en: "Homemade soft halva. Made with sesame seeds and nuts.", price: 10000 },
            { name: "Pirojniy", desc: "Frantsuz usulida tayyorlangan, qaymoqli pirojniy. Mavsumiy mevalar bilan (1 dona).", name_ru: "Пирожное", desc_ru: "Французское пирожное с нежным кремом. С сезонными ягодами (1 шт.).", name_en: "Pastry", desc_en: "French-style pastry with velvety cream filling. Topped with seasonal berries (1 pc).", price: 15000, img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80" },
            { name: "Muzqaymoq", desc: "Kremli vanilli muzqaymoq. Shokoladli va mevali garnir bilan (2 shar).", name_ru: "Мороженое", desc_ru: "Сливочное ванильное мороженое. С шоколадным и фруктовым гарниром (2 шарика).", name_en: "Ice Cream", desc_en: "Creamy vanilla ice cream with chocolate sauce and berry topping (2 scoops).", price: 10000, img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80", tavsiya: true },
            { name: "Napoleon", desc: "Qarsildoq qatlamali xamirdan tayyorlangan, yumshoq qaymoqli Napoleon torti. 8 qavat.", name_ru: "Наполеон", desc_ru: "Торт Наполеон из хрустящего слоеного теста с нежным заварным кремом. 8 слоев.", name_en: "Napoleon Cake", desc_en: "Classic Napoleon cake with crispy puff pastry layers and silky custard cream. 8 layers.", price: 20000, img: "https://picsum.photos/seed/napoleon/400/300" },
            { name: "Mevali Tarelka", desc: "Mavsumiy yangi mevalar tarelkasi. Uzum, olma, nok, anor va qovun.", name_ru: "Фруктовая тарелка", desc_ru: "Тарелка свежих сезонных фруктов. Виноград, яблоки, груши, гранат и дыня.", name_en: "Fruit Plate", desc_en: "Platter of fresh seasonal fruits. Grapes, apples, pears, pomegranate, and melon.", price: 15000, img: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=400&q=80" }
        ]
    },
    {
        id: "gosht", name: "Gosht Taomlari", name_ru: "Мясные блюда", name_en: "Meat Dishes", icon: "G", color: "#c0392b",
        img: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=80",
        items: [
            { name: "Tovuq Gril", desc: "Maxsus marinadlangan tovuq soni, grilda pishirilgan. Sabzavotlar va kartoshka fri bilan.", name_ru: "Курица гриль", desc_ru: "Куриные бедра в специальном маринаде, приготовленные на гриле. С овощами и картофелем фри.", name_en: "Grilled Chicken", desc_en: "Specially marinated chicken thighs grilled to perfection. Served with vegetables and fries.", price: 28000, img: "https://picsum.photos/seed/grilledchicken/400/300", video: "https://cdn.coverr.co/videos/coverr-shrimps-on-the-barbecue-2876/coverr-shrimps-on-the-barbecue-2876_1080.mp4" },
            { name: "Bifshteks", desc: "Premium mol go'shtidan bifshteks. Qon bilan yoki to'liq pishirilgan holda. Quritilgan pomidor va rukola bilan.", name_ru: "Бифштекс", desc_ru: "Бифштекс из премиальной говядины. С кровью или полностью прожаренный. С вялеными томатами и рукколой.", name_en: "Beefsteak", desc_en: "Premium beefsteak cooked to your preference (rare to well-done). Served with sun-dried tomatoes and arugula.", price: 35000, img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&q=80", tavsiya: true, video: "https://cdn.coverr.co/videos/coverr-cooking-meat-with-bell-pepper-5862/coverr-cooking-meat-with-bell-pepper-5862_1080.mp4" },
            { name: "Lyula Kabob", desc: "Qiyma go'shtdan tayyorlangan, cho'g'da pishirilgan lyula kabob. Lavash va pomidor bilan (6 dona).", name_ru: "Люля-кебаб", desc_ru: "Люля-кебаб из мясного фарша, приготовленный на углях. С лавашем и помидорами (6 шт.).", name_en: "Lula Kebab", desc_en: "Minced meat lula kebab charcoal-grilled on skewers. Served with lavash and tomatoes (6 pcs).", price: 25000, img: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&q=80", video: "https://cdn.coverr.co/videos/coverr-meat-on-skewers-2292/coverr-meat-on-skewers-2292_1080.mp4" },
            { name: "Qovurma", desc: "Mol go'shtidan tayyorlangan qovurma. Piyoz va sabzi bilan, qozonda pishirilgan. Katta porsiya.", name_ru: "Жаркое", desc_ru: "Жаркое из говядины с луком и морковью, приготовленное в казане. Большая порция.", name_en: "Qovurma (Roast)", desc_en: "Pan-roasted beef with caramelized onions and carrots, cooked in a kazan. Large portion.", price: 30000 },
            { name: "Tandir Kabob", desc: "Tandirda pishiriligan, maxsus ziravorlar bilan marinadlangan qo'y go'shti. Pishgan pomidor bilan.", name_ru: "Тандыр-кебаб", desc_ru: "Баранина, маринованная в специях и запеченная в тандыре. С печеными помидорами.", name_en: "Tandyr Kebab", desc_en: "Lamb marinated in special spices and slow-cooked in the tandyr oven. Served with roasted tomatoes.", price: 32000, img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80" }
        ]
    },
    {
        id: "sous", name: "Souslar", name_ru: "Соусы", name_en: "Sauces", icon: "SR", color: "#95a5a6",
        img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80",
        items: [
            { name: "Ketchup", desc: "Pishgan pomidordan tayyorlangan klassik ketchup (50g).", name_ru: "Кетчуп", desc_ru: "Классический кетчуп из спелых помидоров (50g).", name_en: "Ketchup", desc_en: "Classic ketchup made from ripe tomatoes (50g).", price: 3000 },
            { name: "Mayonez", desc: "Uy usulida tayyorlangan mayonez. Tuxum sarig'i va limon bilan (50g).", name_ru: "Майонез", desc_ru: "Домашний майонез из яичных желтков и лимона (50g).", name_en: "Mayonnaise", desc_en: "Homemade mayonnaise made with egg yolks and lemon juice (50g).", price: 3000 },
            { name: "Qatiq Sous", desc: "Yangi qatiqdan tayyorlangan, sarimsoqli sous. Kabob va manti bilan ideal (50g).", name_ru: "Катык-соус", desc_ru: "Соус из свежего катыка с чесноком. Идеален к шашлыку и мантам (50g).", name_en: "Qatiq Sauce", desc_en: "Fresh qatiq (sour yogurt) sauce with garlic. Perfect with kebabs and manti (50g).", price: 4000 },
            { name: "Tomat Sous", desc: "Italiya o'tlari bilan boyitilgan maxsus tomat sousi (50g).", name_ru: "Томатный соус", desc_ru: "Особый томатный соус, обогащенный итальянскими травами (50g).", name_en: "Tomato Sauce", desc_en: "Special tomato sauce infused with Italian herbs (50g).", price: 5000 }
        ]
    }
];
