// Native Nutriments Essential Oils Database
// Each oil includes: name, scientific name, description, benefits, and placeholder image

const essentialOils = [
    {
        id: "lavender",
        name: "Lavender",
        scientificName: "Lavandula angustifolia",
        description: "Country of Origin: Bulgaria (Organic). Botanical Name: Lavandula angustifolia. Plant Part: Flower and Plant. Note: Floral, Citrus and Herbaceous. High-altitude Bulgarian lavender.",
        benefits: ["skin conditions", "anti-spasmodic", "anti-inflammatory", "anti-infectious", "acne", "arthritis", "rheumatism", "phlebitis", "insomnia", "tachycardia", "mouth abscess", "nausea", "indigestion", "flatulence", "lowering blood pressure", "fluid retention", "elimination of waste through lymphatic system", "pre-menstrual and menopausal problems", "hair loss", "thrush", "dandruff", "stretch marks", "burns", "minimizing scarring", "herpes", "diaper rash", "cankers", "ulcers", "allergies", "asthma", "athlete’s foot", "boils", "dermatitis", "bruises", "wounds", "earache", "chronic fatigue syndrome", "boost immunity", "May assist with:", "tonsillitis", "cuts", "eczema", "fainting", "headaches", "hysteria", "moodiness", "irritability", "insect bites and stings", "sunburn", "lice", "ringworm", "muscular aches and pains", "dyspepsia", "abdominal cramps", "colic", "flu", "fears", "change", "restlessness", "insecurity", "inner child", "depression", "PMS", "sciatica", "shock", "vertigo", "nerves", "stress"],
        uses: "May increase cell growth (apply to wound or before having an operation to area going to be operated on, may assist the skin to heal and rejuvenate). When in doubt use this oil.<br>also used in aromatherapy (see diffuser)<br>Primary Aromatherapy Methods:<br>Bathing – in a tub of hot water add 1 teaspoon of jojoba oil which will avoid sensitizing your skin with 4 to 6 drops of pure Essential oils/Copals. Soak in the tub as long as you need to.<br>Inhalation – bring water to a steam state and add 2 to 3 drops of pure Essential oils/Copals. Breathe in the steam for a few minutes with a towel draped over the head over the bowl of steaming oils.<br>Massage – a therapeutic way of benefiting and relaxing the body using the Essential oils/Copals which also detoxes the body by draining the lymph system and stimulates the entire circulatory system. Add 15 to 20 drops of oil to your favorite massage oil.<br>Spray – mix 1 teaspoon of Essential oils/Copals to 1 ounce of Vodka (to emulsify the oils) with 7 ounces of distilled water and spray on linens, bedding, towels and use as a room deodorizer to disinfect the air.<br>Vaporization – the best way to add Essential oils/Copals to the air is to use a nebulizing diffuser (see diffuser) which disperses micron-sized particulates for aromatherapy benefits.<br>Aromatic influences: health, love, peace and consciousness. When angry massage the solar plexus with lavender.",
        image: "images/oils/lavender.jpg",
        prices: { "5ml": 10.5, "15ml": 21, "special": 0 }
    },
    {
        id: "sacred-frankincense",
        name: "Sacred Frankincense",
        scientificName: "Boswellia sacra",
        description: "Sacred Frankincense is derived from the resin of the Boswellia sacra tree, native to Oman. This precious oil has been treasured for thousands of years for its spiritual and meditative properties. It has a rich, warm, balsamic aroma that promotes feelings of relaxation and tranquility. Sacred Frankincense is prized for supporting healthy cellular function and promoting feelings of peace and overall wellness during meditation and prayer.",
        benefits: ["Supports spiritual awareness and meditation", "Promotes feelings of peace and relaxation", "Supports healthy cellular function", "Enhances prayer and contemplation"],
        uses: "Diffuse during meditation or prayer, apply to crown of head, add to skincare routines, or inhale directly from hands.",
        image: "images/oils/frankincense.jpg",
        prices: { "5ml": 45, "15ml": 92, "special": 0 }
    },
    {
        id: "lemon",
        name: "Lemon",
        scientificName: "Citrus limon",
        description: "Lemon Essential oil<br>Botanical Name: Citrus limon | Country of Origin: California | Plant Part: Fruit Rinds | Distillation Method: Cold Pressed | Cultivation: Organic<br>About the Oil: Lemon essential oil is considered the 'highest note' in aromatherapy and it is great in a diffuser as a mental 'brighten-me-up'. The oil is also used to detoxify with 3 or so drops ingested in a cup of purified water in the morning to assist in flushing the liver. This lemon oil is produced from cold pressing the peeling of the lemon from trees grown in California. It is a sourced naturally-grown organic fruit for citrus oil production. By cold-pressing the oil from the peels it leaves the lemon oil perfectly fresh and 'lively'. Cold-pressing will yield around six pounds of oil from one ton of fruit making it the freshest available.<br>Aromatherapy Notes: This Lemon essential oil carries a light, bright citrus and floral top note that blends into a deeper, soft honeyed orange blossom middle note, supported by a slightly sweet resinous undertone. Properties of lemon oil include limonene, which makes the oil's tangy-fruity aroma, and citral, which is responsible for the lemon note in the aroma profile.<br>Traditional Uses: It has been used extensively to combat any infectious illnesses, as a diuretic and helps excessive perspiration. It is rumored to be the best cure for hiccups, coughs, jaundice and heart palpitations as well as arthritis, rheumatism and any liver congestion.",
        benefits: ["Therapeutic Properties: Antibacterial; Anti-anemic; Anti-coagulant; Anti-infectious; Anti-inflammatory; Antimicrobial; Antifungal; Antirheumatic; Antisclerotic; Antispasmodic; Antitoxic; Antiviral; Astringent; Carminative; Depurative; Diaphoretic; Digestive; Diuretic (mild); Febrifuge; Insecticidal; Litholytic; Lymphatic decongestant; Stimulant (pancreas, immune system, white corpuscles); Phlebotonic; Stomachic; Tonic; Vermifuge", "Psychological: Warming, enhancing and invigorating; Antidepressant; Uplifting; Emotionally opens heart chakra; Alleviates fears of loss; Stimulates feelings of trust and security; Lemon oil also has a significant positive effect on concentration. Adding Jasmine and Lavender to the diffuser shows in tests that test scores increase by 50%.", "Dermatological: Alleviates acne; Strengthens nails and hair; Effective against boils, chilblains, corns, herpes, mouth sores and warts; Aids in reduction of varicose veins and cellulite", "Muscles and Joints: Promotes healthy circulation; Reduces blood pressure; Prevents and alleviates toxin buildup; Reduces pain associated with arthritis and rheumatism", "Respiratory System: Promotes opening of airways (combats asthmatic symptoms); Effective in treating bronchitis and throat infections", "Immune System: Effective detoxification of liver, pancreas and lymphatics; Prevents and the body fight colds, flus and infection"],
        uses: "Application and Use: Inhalation — Add a few milliliters of Lemon essential oil to a diffuser to disinfect and aromatically beautify a room. Lemon essential oil has been known to eliminate many types of bacteria and is often used in disinfecting blends with other antibacterial oils such as Pine or Eucalyptus. Lemon essential oil has powerful antiseptic properties and has a lovely aroma and therefore it is a great modifier for medicinal-smelling oils such as Tea Tree and Eucalyptus. Lemon works on a therapeutic, aesthetic and emotional level.<br>Topical: Massage, Compress, Ointment, Bath, Skin Care — Astringent qualities counteract the production of sebum, treating acne. Tones aging skin. Antibacterial properties beneficial to the treatment of boils. Can be added with Lemongrass to shampoo for oily hair.<br>Ingestion: Naturopathic remedies suggest 5-10 drops in a cup of water in the morning to detoxify the body and lift the spirits, \"1 to 3 drops of Lemon oil in a glass of water provides sufficient quantity of essential oil to produce a balanced inhibition and the induction of liver detoxification enzymes.\"<br>Safety: Lemon oil is non-toxic, a non-irritant and non-sensitizing. It may make skin more sensitive to sunlight thus it is advisable to avoid direct sun exposure on areas of skin that have been treated with this oil.",
        image: "images/oils/lemon.jpg",
        prices: { "5ml": 0, "15ml": 11, "special": 0 }
    },
    {
        id: "lime",
        name: "Lime",
        scientificName: "Citrus aurantiifolia",
        description: "Lime<br>Botanical Name: Citrus aurantifolia | Country of Origin: Mexico | Plant Part: Plant Rind | Distillation Method: Cold Pressed | Cultivation: Naturally Grown<br>About the Oil: This tree, a small fragrant evergreen, is native to many tropical and sub-tropical regions of the world. It reaches 4.5 meters in height with sharp spines, stiff leaves and white flowers. The fruit is half the size of a typical lemon and is a pale green color. Lime essential oil is cold-pressed from the rind of the ripe fruit grown naturally in Mexico and is pale yellow in color.<br>Aromatherapy Notes: This oil has a sweet-tart citrus brightness, with an uplifting fruity middle note, and a cool finish similar to that of the fresh fruit.<br>Traditional Uses: Lime juice and Lime essential oil have been used to reduce fevers, fight infections, sore throats and boost immune function.",
        benefits: ["Therapeutic Properties: The therapeutic properties of Lime essential oil are almost identical to those of Lemon, with the addition of these attributes: Antibacterial; Anti-rheumatic; Anti-scorbutic; Antiseptic; Antiviral; Febrifuge; Restorative", "Psychological: Sharpens the mind; clarity of thought; Promotes focused concentration", "Respiratory System: Promotes open breathing passages"],
        uses: "Application and Use: A drop of Lime per two teaspoons of Witch Hazel makes an anti-bacterial astringent. Store in a mixing bottle and apply a small amount twice a day. Lime oil can be sprinkled in the shower, or inhaled from a diffuser to open the respiratory pathways. It blends nicely with all Eucalyptus oils, for a fruity aroma to the herbaceous cineole component of Eucalyptus leaves. As a drink, put 10 drops to a half gallon of purified water. Can also mix 3-5 drops of other oils like Rejuvinate and Slim Me. Makes a tasty drink.<br>Safety: This oil is non-toxic and non-irritating. Cold pressed Lime oil may be photo sensitizing, therefore exposure to sunlight should be limited for 24 hours where it has been applied to the skin. If ingesting for medicinal purposes, consult with a physician if needed.",
        image: "images/oils/lime.jpg",
        prices: { "5ml": 0, "15ml": 12, "special": 0 }
    },
    {
        id: "mandarin",
        name: "Mandarin",
        scientificName: "Citrus reticulata",
        description: "Mandarin essential oil is cold-pressed from the peels of mandarin oranges, producing a sweet, tangy, and fruity aroma. This gentle citrus oil is known for its calming yet uplifting properties, making it one of the mildest citrus oils. Mandarin is traditionally used to support digestive comfort and promote relaxation. Its sweet, cheerful scent is particularly loved for creating a happy, peaceful atmosphere.",
        benefits: ["Gentle calming properties", "Supports digestive comfort", "Uplifting and cheerful aroma", "Promotes peaceful feelings"],
        uses: "Diffuse for a calming atmosphere, massage diluted onto abdomen, add to lotions, or use in relaxing bath blends.",
        image: "images/oils/mandarin.jpg",
        prices: { "5ml": 0, "15ml": 21, "special": 0 }
    },
    {
        id: "orange",
        name: "Orange",
        scientificName: "Citrus sinensis",
        description: "Orange essential oil is cold-pressed from the rinds of sweet oranges, capturing the fresh, sweet, and citrusy aroma we all know and love. This cheerful oil is known for its uplifting and energizing properties. Orange oil promotes a positive mood, supports healthy immune function, and has natural cleansing properties. Its warm, fruity scent creates a welcoming and happy atmosphere in any space.",
        benefits: ["Uplifting and mood-enhancing", "Supports healthy immune function", "Natural cleansing properties", "Creates a warm, welcoming atmosphere"],
        uses: "Diffuse for an uplifting environment, add to cleaning products, use in skincare blends, or inhale for a quick mood boost.",
        image: "images/oils/orange.jpg",
        prices: { "5ml": 0, "15ml": 12, "special": 0 }
    },
    {
        id: "grapefruit",
        name: "Grapefruit",
        scientificName: "Citrus paradisi",
        description: "Grapefruit essential oil is cold-pressed from the peel of the grapefruit, yielding a fresh, energizing, and slightly tart citrus aroma. This invigorating oil is prized for its uplifting properties and its ability to promote a positive outlook. Grapefruit oil supports healthy metabolism, promotes feelings of vitality, and is often used in weight management programs. Its clean, fresh scent helps reduce feelings of mental fatigue.",
        benefits: ["Energizing and invigorating", "Supports healthy metabolism", "Promotes positive outlook", "Reduces mental fatigue"],
        uses: "Diffuse in the morning for energy, add to body oils for massage, use in skincare for oily skin, or inhale before workouts.",
        image: "images/oils/grapefruit.jpg",
        prices: { "5ml": 0, "15ml": 12.5, "special": 0 }
    },
    {
        id: "clary-sage",
        name: "Clary Sage",
        scientificName: "Salvia sclarea",
        description: "Clary Sage essential oil is steam distilled from the flowering tops and leaves of the clary sage plant. This herbaceous oil has a warm, slightly floral aroma with earthy undertones. Clary Sage is renowned for its calming and balancing properties, particularly for women's wellness. It promotes relaxation, supports emotional balance, and helps ease monthly discomfort. The oil has been used traditionally to promote restful sleep and reduce tension.",
        benefits: ["Promotes emotional balance", "Supports women's wellness", "Calming and relaxing", "Eases monthly discomfort"],
        uses: "Diffuse for relaxation, massage diluted onto abdomen, add to bath water, or apply to pulse points.",
        image: "images/oils/clary-sage.jpg",
        prices: { "5ml": 0, "15ml": 27.5, "special": 0 }
    },
    {
        id: "sweet-basil",
        name: "Basil",
        scientificName: "Ocimum basilicum",
        description: "Sweet Basil essential oil is steam distilled from the leaves and flowering tops of the basil plant. This aromatic oil has a fresh, sweet, and slightly spicy herbal scent. Sweet Basil is known for its mentally stimulating properties, promoting clarity, focus, and alertness. It supports healthy respiratory function and digestive comfort. The refreshing aroma helps reduce mental fatigue and promotes a sense of well-being.",
        benefits: ["Promotes mental clarity and focus", "Supports respiratory health", "Aids digestive comfort", "Reduces mental fatigue"],
        uses: "Diffuse while studying or working, massage onto temples, add to steam inhalation, or use in culinary applications.",
        image: "images/oils/basil.jpg",
        prices: { "5ml": 0, "15ml": 16.00, "special": 0 }
    },
    {
        id: "turmeric",
        name: "Turmeric",
        scientificName: "Curcuma longa",
        description: "Turmeric essential oil is steam distilled from the rhizomes of the turmeric plant, prized for centuries in Ayurvedic traditions. This warm, spicy oil has an earthy, slightly woody aroma with subtle ginger-like notes. Turmeric oil is celebrated for its powerful antioxidant properties and its ability to support a healthy inflammatory response. It promotes joint comfort, supports healthy digestion, and nurtures overall wellness.",
        benefits: ["Powerful antioxidant properties", "Supports healthy inflammatory response", "Promotes joint comfort", "Supports digestive health"],
        uses: "Add to carrier oils for massage, diffuse for grounding, use in skincare blends, or add to wellness formulations.",
        image: "images/oils/turmeric.jpg",
        prices: { "5ml": 0, "15ml": 0, "special": 0 }
    },
    {
        id: "cedarwood",
        name: "Cedarwood",
        scientificName: "Cedrus atlantica",
        description: "Cedarwood essential oil is steam distilled from the wood of the cedar tree, producing a warm, woody, and slightly sweet aroma. This grounding oil has been used for centuries in spiritual practices and for its calming properties. Cedarwood promotes relaxation, supports healthy respiratory function, and is excellent for skin and hair care. Its rich, masculine scent creates a sense of peace and connection to nature.",
        benefits: ["Grounding and calming", "Supports healthy skin and hair", "Promotes relaxation", "Natural insect repellent"],
        uses: "Diffuse for relaxation, add to hair care products, use in meditation practice, or apply diluted to skin.",
        image: "images/oils/cedarwood.jpg",
        prices: { "5ml": 0, "15ml": 11, "special": 0 }
    },
    {
        id: "peppermint",
        name: "Peppermint",
        scientificName: "Mentha piperita",
        description: "Peppermint essential oil is steam distilled from the leaves of the peppermint plant, creating a fresh, cool, and invigorating aroma. This versatile oil is one of the most popular in aromatherapy for its energizing and refreshing properties. Peppermint promotes alertness, supports healthy respiratory function, soothes occasional stomach discomfort, and provides a cooling sensation when applied topically. Its crisp, clean scent instantly uplifts and refreshes.",
        benefits: ["Promotes alertness and energy", "Supports healthy digestion", "Cooling and refreshing sensation", "Supports respiratory health"],
        uses: "Inhale for alertness, massage diluted onto stomach, apply to temples for head tension, or add to foot baths.",
        image: "images/oils/peppermint.jpg",
        prices: { "5ml": 0, "15ml": 15, "special": 0 }
    },
    {
        id: "patchouli",
        name: "Patchouli",
        scientificName: "Pogostemon cablin",
        description: "Patchouli essential oil is steam distilled from the dried leaves of the patchouli plant, native to Southeast Asia. This rich, earthy oil has a deep, musky, and slightly sweet aroma that improves with age. Patchouli is renowned for its grounding and balancing properties, promoting feelings of relaxation and peace. It supports healthy skin appearance, helps reduce the appearance of wrinkles, and is often used in meditation practices.",
        benefits: ["Grounding and centering", "Supports healthy skin appearance", "Promotes emotional balance", "Enhances meditation"],
        uses: "Diffuse for grounding, add to skincare products, use in perfume blends, or apply to pulse points.",
        image: "images/oils/patchouli.jpg",
        prices: { "5ml": 12, "15ml": 24, "special": 0 }
    },
    {
        id: "jasmine",
        name: "Jasmine",
        scientificName: "Jasminum grandiflorum",
        description: "Jasmine essential oil is extracted through solvent extraction from the delicate white flowers of the jasmine plant. This precious, exotic oil has an intensely sweet, romantic, and floral aroma. Jasmine is celebrated for its uplifting and euphoric properties, promoting confidence, optimism, and emotional balance. It is traditionally used to enhance romance, support women's wellness, and promote healthy-looking skin. Jasmine is one of the most treasured oils in perfumery.",
        benefits: ["Uplifting and euphoric", "Promotes emotional confidence", "Supports women's wellness", "Enhances romantic atmosphere"],
        uses: "Diffuse for romance, add to perfume blends, use in skincare, or apply to pulse points for confidence.",
        image: "images/oils/jasmine.jpg",
        prices: { "5ml": 0, "15ml": 160, "special": 0 }
    },
    {
        id: "geranium",
        name: "Geranium",
        scientificName: "Pelargonium graveolens",
        description: "Geranium essential oil is steam distilled from the leaves and stems of the geranium plant. This beautiful oil has a sweet, floral aroma with subtle herbal undertones. Geranium is prized for its balancing properties, particularly for women's wellness and emotional equilibrium. It promotes healthy, radiant skin, supports balanced hormones, and creates a calming yet uplifting atmosphere. Geranium is often called the 'poor man's rose' due to its similar aromatic qualities.",
        benefits: ["Promotes emotional balance", "Supports healthy, radiant skin", "Balancing for hormones", "Uplifting and calming"],
        uses: "Add to skincare products, diffuse for emotional balance, massage diluted onto skin, or use in floral blends.",
        image: "images/oils/geranium.jpg",
        prices: { "5ml": 0, "15ml": 16.5, "special": 0 }
    },
    {
        id: "wintergreen",
        name: "Wintergreen",
        scientificName: "Gaultheria procumbens",
        description: "Wintergreen essential oil is steam distilled from the leaves of the wintergreen plant. This powerful oil has a fresh, sweet, minty aroma similar to birch. Wintergreen is composed primarily of methyl salicylate, which provides a warming sensation when applied topically. It is traditionally used to support joint and muscle comfort, particularly after exercise. The refreshing scent also promotes mental alertness and clarity.",
        benefits: ["Supports joint and muscle comfort", "Warming sensation when applied", "Promotes mental alertness", "Refreshing minty aroma"],
        uses: "Massage diluted onto sore muscles, add to sports rubs, diffuse for alertness, or use in pain-relief blends.",
        image: "images/oils/wintergreen.jpg",
        prices: { "5ml": 0, "15ml": 15, "special": 0 }
    },
    {
        id: "eucalyptus",
        name: "Eucalyptus",
        scientificName: "Eucalyptus globulus",
        description: "Eucalyptus essential oil is steam distilled from the leaves of the eucalyptus tree, native to Australia. This refreshing oil has a clean, camphoraceous aroma with woody undertones. Eucalyptus is one of the most popular oils for respiratory support, helping to promote clear breathing and open airways. It has natural cleansing properties, supports healthy immune function, and provides an invigorating, refreshing atmosphere.",
        benefits: ["Supports clear breathing", "Promotes healthy respiratory function", "Natural cleansing properties", "Invigorating and refreshing"],
        uses: "Add to steam inhalation, diffuse during cold season, use in chest rubs, or add to cleaning products.",
        image: "images/oils/eucalyptus.jpg",
        prices: { "5ml": 0, "15ml": 10, "special": 0 }
    },
    {
        id: "fennel-seed",
        name: "Fennel Seed",
        scientificName: "Foeniculum vulgare",
        description: "Fennel Seed essential oil is steam distilled from the seeds of the fennel plant. This aromatic oil has a sweet, licorice-like aroma with subtle earthy notes. Fennel is traditionally used to support healthy digestion and ease occasional stomach discomfort. It promotes feelings of vitality, supports women's wellness, and helps maintain healthy metabolic function. The warming properties make it excellent for massage blends.",
        benefits: ["Supports healthy digestion", "Eases occasional bloating", "Supports women's wellness", "Promotes metabolic health"],
        uses: "Massage diluted onto abdomen, diffuse for comfort, add to digestive blends, or use in wellness formulations.",
        image: "images/oils/fennel.jpg",
        prices: { "5ml": 0, "15ml": 13.5, "special": 0 }
    },
    {
        id: "carrot-seed",
        name: "Carrot Seed",
        scientificName: "Daucus carota",
        description: "Carrot Seed essential oil is steam distilled from the seeds of the wild carrot plant. This unique oil has an earthy, slightly sweet aroma with woody undertones. Carrot Seed is highly prized in skincare for its rejuvenating properties and its ability to promote healthy, youthful-looking skin. It supports cellular regeneration, helps reduce the appearance of wrinkles and scars, and nourishes mature or damaged skin.",
        benefits: ["Promotes youthful skin appearance", "Supports cellular regeneration", "Reduces appearance of scars", "Nourishes mature skin"],
        uses: "Add to facial serums, use in anti-aging blends, massage into skin, or add to body oils.",
        image: "images/oils/carrot-seed.jpg",
        prices: { "5ml": 0, "15ml": 24.5, "special": 0 }
    },
    {
        id: "galbanum",
        name: "Galbanum",
        scientificName: "Ferula galbaniflua",
        description: "Galbanum essential oil is steam distilled from the resin of the galbanum plant, an ancient aromatic mentioned in biblical texts. This complex oil has a green, earthy, and slightly balsamic aroma. Galbanum is valued for its grounding and centering properties, supporting meditation and spiritual practices. It promotes healthy skin appearance, supports the body's natural healing processes, and helps reduce the appearance of scars and stretch marks.",
        benefits: ["Grounding and centering", "Supports healthy skin", "Ancient spiritual oil", "Promotes meditation"],
        uses: "Diffuse during meditation, add to skincare blends, use in spiritual practices, or blend with other resins.",
        image: "images/oils/galbanum.jpg",
        prices: { "5ml": 0, "15ml": 20, "special": 0 }
    },
    {
        id: "oregano",
        name: "Oregano",
        scientificName: "Origanum vulgare",
        description: "Oregano essential oil is steam distilled from the leaves and flowers of the oregano plant. This potent oil has a warm, herbaceous, and camphoraceous aroma. Oregano is one of the most powerful essential oils for immune support, with strong cleansing and purifying properties. It supports healthy respiratory function, promotes digestive health, and helps maintain overall wellness. Due to its potency, oregano should always be used diluted.",
        benefits: ["Powerful immune support", "Strong cleansing properties", "Supports respiratory health", "Promotes digestive wellness"],
        uses: "Take internally in capsules, diffuse for immune support, use in cleaning products, or apply heavily diluted.",
        image: "images/oils/oregano.jpg",
        prices: { "5ml": 0, "15ml": 18.5, "special": 0 }
    },
    {
        id: "anise",
        name: "Anise",
        scientificName: "Pimpinella anisum",
        description: "Anise essential oil is steam distilled from the seeds of the anise plant. This aromatic oil has a sweet, licorice-like aroma that is warm and comforting. Anise is traditionally used to support healthy digestion and ease occasional stomach discomfort. It promotes respiratory health, supports emotional balance, and has a warming, soothing quality. The distinctive sweet scent is popular in aromatherapy for creating cozy atmospheres.",
        benefits: ["Supports healthy digestion", "Promotes respiratory health", "Warming and comforting", "Eases occasional discomfort"],
        uses: "Diffuse for comfort, massage onto abdomen, add to respiratory blends, or use in digestive formulations.",
        image: "images/oils/anise.jpg",
        prices: { "5ml": 0, "15ml": 16, "special": 0 }
    },
    {
        id: "rosemary",
        name: "Rosemary",
        scientificName: "Rosmarinus officinalis",
        description: "Rosemary essential oil is steam distilled from the flowering tops and leaves of the rosemary plant. This invigorating oil has a fresh, herbaceous, and slightly camphoraceous aroma. Rosemary is renowned for its ability to promote mental clarity, focus, and memory. It supports healthy hair growth, promotes scalp health, and provides respiratory support. The energizing scent helps reduce mental fatigue and promotes alertness.",
        benefits: ["Promotes mental clarity and memory", "Supports healthy hair growth", "Energizing and focusing", "Supports respiratory health"],
        uses: "Diffuse while studying, add to hair care products, massage onto scalp, or inhale for focus.",
        image: "images/oils/rosemary.jpg",
        prices: { "5ml": 0, "15ml": 13, "special": 0 }
    },
    {
        id: "birch-bark",
        name: "Birch Bark",
        scientificName: "Betula lenta",
        description: "Birch Bark essential oil is steam distilled from the bark of the sweet birch tree. This powerful oil has a sweet, minty aroma similar to wintergreen. Birch contains high levels of methyl salicylate, which provides warming and soothing properties when applied topically. It is traditionally used to support joint and muscle comfort, particularly for occasional discomfort after physical activity. The refreshing scent also promotes mental alertness.",
        benefits: ["Supports muscle and joint comfort", "Warming and soothing", "Promotes mental alertness", "Eases occasional discomfort"],
        uses: "Massage diluted onto muscles, add to sports blends, use in pain-relief formulations, or diffuse for energy.",
        image: "images/oils/birch.jpg",
        prices: { "5ml": 0, "15ml": 0, "special": 0 }
    },
    {
        id: "ginger",
        name: "Ginger",
        scientificName: "Zingiber officinale",
        description: "Ginger essential oil is steam distilled from the rhizomes of the ginger plant. This warming oil has a spicy, earthy, and slightly sweet aroma. Ginger is celebrated for its ability to support healthy digestion and ease occasional nausea. It promotes circulation, provides warming comfort to muscles and joints, and supports respiratory health. The invigorating scent helps reduce feelings of fatigue and promotes a sense of vitality.",
        benefits: ["Supports healthy digestion", "Eases occasional nausea", "Warming and comforting", "Promotes circulation"],
        uses: "Massage onto stomach, add to warming blends, diffuse for comfort, or use in digestive formulations.",
        image: "images/oils/ginger.jpg",
        prices: { "5ml": 0, "15ml": 21, "special": 0 }
    },
    {
        id: "thyme",
        name: "Thyme",
        scientificName: "Thymus vulgaris",
        description: "Thyme essential oil is steam distilled from the leaves and flowering tops of the thyme plant. This powerful oil has a warm, herbaceous, and slightly medicinal aroma. Thyme is one of the most potent oils for immune support, with strong cleansing and purifying properties. It supports healthy respiratory function, promotes digestive wellness, and helps maintain overall vitality. Due to its strength, thyme should be used diluted.",
        benefits: ["Powerful immune support", "Supports respiratory health", "Strong cleansing properties", "Promotes overall wellness"],
        uses: "Diffuse during cold season, add to cleaning products, use in immune blends, or apply heavily diluted.",
        image: "images/oils/thyme.jpg",
        prices: { "5ml": 0, "15ml": 20, "special": 0 }
    },
    {
        id: "helichrysum",
        name: "Helichrysum",
        scientificName: "Helichrysum italicum",
        description: "Helichrysum essential oil is steam distilled from the flowers of the helichrysum plant, also known as Immortelle or Everlasting. This precious oil has a warm, honey-like aroma with subtle herbaceous notes. Helichrysum is highly prized for its remarkable skin-supporting properties, promoting healthy skin appearance and supporting the body's natural healing processes. It helps reduce the appearance of scars, wrinkles, and skin blemishes.",
        benefits: ["Supports skin healing", "Reduces appearance of scars", "Anti-aging properties", "Promotes healthy skin"],
        uses: "Apply to skin concerns, add to facial serums, use in healing blends, or massage onto affected areas.",
        image: "images/oils/helichrysum.jpg",
        prices: { "5ml": 70, "15ml": 145, "special": 0 }
    },
    {
        id: "red-myrtle",
        name: "Red Myrtle",
        scientificName: "Myrtus communis",
        description: "Red Myrtle essential oil is steam distilled from the leaves and twigs of the myrtle plant. This gentle oil has a fresh, slightly camphoraceous aroma with sweet undertones. Red Myrtle is valued for its respiratory-supporting properties and its ability to promote clear breathing. It has a calming effect on the emotions, supports healthy skin, and is gentle enough for use with children. The purifying properties make it excellent for creating clean environments.",
        benefits: ["Supports respiratory health", "Gentle and calming", "Promotes clear breathing", "Suitable for sensitive users"],
        uses: "Diffuse for respiratory support, add to chest rubs, use in children's blends, or apply diluted to skin.",
        image: "images/oils/myrtle.jpg",
        prices: { "5ml": 0, "15ml": 0, "special": 0 }
    },
    {
        id: "black-pepper",
        name: "Black Pepper",
        scientificName: "Piper nigrum",
        description: "Black Pepper essential oil is steam distilled from the dried fruits of the black pepper plant. This warming oil has a spicy, sharp, and slightly woody aroma. Black Pepper is known for its ability to promote healthy circulation and provide warming comfort to muscles and joints. It supports healthy digestion, helps ease occasional discomfort, and has an energizing effect on the mind. The stimulating properties make it excellent for massage blends.",
        benefits: ["Promotes healthy circulation", "Warming and comforting", "Supports digestion", "Energizing and stimulating"],
        uses: "Add to massage oils, diffuse for energy, use in warming blends, or add to digestive formulations.",
        image: "images/oils/black-pepper.jpg",
        prices: { "5ml": 0, "15ml": 29.5, "special": 0 }
    },
    {
        id: "ylang-ylang",
        name: "Ylang Ylang Complete",
        scientificName: "Cananga odorata",
        description: "Ylang Ylang Complete essential oil is steam distilled from the fresh flowers of the ylang ylang tree. This exotic oil has an intensely sweet, floral, and romantic aroma. Ylang Ylang is celebrated for its ability to promote relaxation, reduce feelings of stress, and create a romantic atmosphere. It supports healthy skin and hair, promotes emotional balance, and is traditionally used to support cardiovascular health. The complete grade contains all distillation fractions.",
        benefits: ["Promotes relaxation", "Romantic and sensual", "Supports healthy skin and hair", "Calms nervous tension"],
        uses: "Diffuse for romance, add to hair care, massage for relaxation, or use in perfume blends.",
        image: "images/oils/ylang-ylang.jpg",
        prices: { "5ml": 0, "15ml": 22.5, "special": 0 }
    },
    {
        id: "roman-chamomile",
        name: "Roman Chamomile",
        scientificName: "Chamaemelum nobile",
        description: "Roman Chamomile essential oil is steam distilled from the flowers of the chamomile plant. This gentle, precious oil has a sweet, apple-like, and herbaceous aroma. Roman Chamomile is renowned for its deeply calming and soothing properties, making it ideal for relaxation and sleep support. It soothes skin irritations, supports digestive comfort, and is gentle enough for children. The peaceful aroma promotes feelings of peace and tranquility.",
        benefits: ["Deeply calming and soothing", "Supports restful sleep", "Gentle for sensitive skin", "Promotes digestive comfort"],
        uses: "Diffuse before bed, add to bath water, apply to skin, or use in calming blends for children.",
        image: "images/oils/chamomile.jpg",
        prices: { "5ml": 38, "15ml": 75, "special": 0 }
    },
    {
        id: "citronella",
        name: "Citronella",
        scientificName: "Cymbopogon nardus",
        description: "Citronella essential oil is steam distilled from the leaves of the citronella grass. This fresh, lemony oil has a bright, clean, and slightly grassy aroma. Citronella is best known for its natural insect-repelling properties, making it popular for outdoor use. It also has uplifting and purifying qualities, helps reduce feelings of fatigue, and creates a fresh, clean environment. The refreshing scent promotes a positive and energized atmosphere.",
        benefits: ["Natural insect repellent", "Uplifting and refreshing", "Purifying properties", "Creates fresh environments"],
        uses: "Use in outdoor sprays, diffuse to repel insects, add to candles, or use in cleaning products.",
        image: "images/oils/citronella.jpg",
        prices: { "5ml": 0, "15ml": 14, "special": 0 }
    },
    {
        id: "tea-tree",
        name: "Tea Tree",
        scientificName: "Melaleuca alternifolia",
        description: "Tea Tree essential oil is steam distilled from the leaves of the tea tree, native to Australia. This powerful oil has a fresh, medicinal, and slightly camphoraceous aroma. Tea Tree is one of the most versatile and widely used essential oils, renowned for its cleansing and purifying properties. It supports healthy skin, promotes immune function, and has natural antimicrobial qualities. Tea Tree is excellent for skincare, first aid, and household cleaning.",
        benefits: ["Powerful cleansing properties", "Supports healthy skin", "Natural purifying agent", "Promotes immune health"],
        uses: "Apply to skin blemishes, add to shampoo, use in cleaning products, or diffuse for purification.",
        image: "images/oils/tea-tree.jpg",
        prices: { "5ml": 9, "15ml": 18, "special": 0 }
    },
    {
        id: "black-cumin",
        name: "Black Cumin",
        scientificName: "Nigella sativa",
        description: "Black Cumin essential oil is extracted from the seeds of the Nigella sativa plant, also known as black seed. This ancient oil has a warm, spicy, and slightly bitter aroma. Black Cumin has been used for thousands of years for its remarkable health-supporting properties. It supports healthy immune function, promotes respiratory health, and has powerful antioxidant properties. The oil is traditionally used to support overall wellness and vitality.",
        benefits: ["Supports immune function", "Powerful antioxidant", "Promotes respiratory health", "Traditional wellness oil"],
        uses: "Take internally in capsules, add to wellness blends, massage diluted onto skin, or use in immune formulations.",
        image: "images/oils/black-cumin.jpg",
        prices: { "5ml": 0, "15ml": 12.5, "special": 0 }
    },
    {
        id: "marjoram",
        name: "Marjoram",
        scientificName: "Origanum majorana",
        description: "Marjoram essential oil is steam distilled from the leaves and flowering tops of the sweet marjoram plant. This gentle oil has a warm, herbaceous, and slightly sweet aroma. Marjoram is known for its deeply calming and comforting properties, promoting relaxation of both body and mind. It supports healthy muscle comfort, promotes restful sleep, and helps ease feelings of stress and tension. The soothing properties make it excellent for massage.",
        benefits: ["Deeply calming and relaxing", "Supports muscle comfort", "Promotes restful sleep", "Eases tension and stress"],
        uses: "Massage onto tense muscles, diffuse before bed, add to bath water, or use in calming blends.",
        image: "images/oils/marjoram.jpg",
        prices: { "5ml": 0, "15ml": 21, "special": 0 }
    },
    {
        id: "cypress",
        name: "Cypress",
        scientificName: "Cupressus sempervirens",
        description: "Cypress essential oil is steam distilled from the branches and leaves of the cypress tree. This fresh oil has a clean, woody, and slightly spicy aroma. Cypress is known for its ability to promote healthy circulation and support the appearance of skin. It has grounding and calming properties, supports respiratory health, and helps reduce the appearance of varicose veins. The refreshing scent promotes feelings of security and stability.",
        benefits: ["Supports healthy circulation", "Grounding and calming", "Promotes skin appearance", "Supports respiratory health"],
        uses: "Massage onto legs, diffuse for grounding, add to skincare, or use in respiratory blends.",
        image: "images/oils/cypress.jpg",
        prices: { "5ml": 0, "15ml": 13, "special": 0 }
    },
    {
        id: "tangerine",
        name: "Tangerine",
        scientificName: "Citrus tangerina",
        description: "Tangerine essential oil is cold-pressed from the rinds of fresh tangerines. This cheerful oil has a sweet, bright, and fresh citrus aroma. Tangerine is known for its uplifting and calming properties, creating a happy and peaceful atmosphere. It supports healthy digestion, promotes positive mood, and is gentle enough for use with children. The sweet, fruity scent is universally loved and creates a sense of joy and contentment.",
        benefits: ["Uplifting and calming", "Supports healthy digestion", "Gentle for all ages", "Creates joyful atmosphere"],
        uses: "Diffuse for positivity, add to beverages, massage onto abdomen, or use in children's blends.",
        image: "images/oils/tangerine.jpg",
        prices: { "5ml": 0, "15ml": 12, "special": 0 }
    },
    {
        id: "blue-spruce",
        name: "Blue Spruce",
        scientificName: "Picea pungens",
        description: "Blue Spruce essential oil is steam distilled from the needles and twigs of the blue spruce tree. This refreshing oil has a fresh, woody, and coniferous aroma with subtle citrus notes. Blue Spruce is grounding and calming, promoting feelings of relaxation and connection to nature. It supports healthy respiratory function, helps reduce muscle tension, and creates a peaceful, forest-like atmosphere. The oil is excellent for meditation and stress relief.",
        benefits: ["Grounding and relaxing", "Supports respiratory health", "Reduces muscle tension", "Creates peaceful atmosphere"],
        uses: "Diffuse for relaxation, massage onto muscles, use in meditation, or add to bath blends.",
        image: "images/oils/blue-spruce.jpg",
        prices: { "5ml": 0, "15ml": 0, "special": 0 }
    },
    {
        id: "hyssop",
        name: "Hyssop",
        scientificName: "Hyssopus officinalis",
        description: "Hyssop essential oil is steam distilled from the leaves and flowering tops of the hyssop plant, an ancient herb mentioned in biblical texts. This oil has a warm, slightly sweet, and camphoraceous aroma. Hyssop is traditionally used for spiritual cleansing and purification. It supports healthy respiratory function, promotes clear thinking, and helps with emotional release. The purifying properties make it valuable for meditation and prayer.",
        benefits: ["Spiritual purification", "Supports respiratory health", "Promotes clear thinking", "Emotional release"],
        uses: "Diffuse during meditation, add to prayer practices, use in respiratory blends, or apply for spiritual cleansing.",
        image: "images/oils/hyssop.jpg",
        prices: { "5ml": 0, "15ml": 20, "special": 0 }
    },
    {
        id: "sandalwood",
        name: "Sandalwood",
        scientificName: "Santalum album",
        description: "Sandalwood essential oil is steam distilled from the heartwood of mature sandalwood trees. This precious oil has a rich, warm, woody, and sweet aroma that deepens with age. Sandalwood is one of the most valued oils in perfumery and spiritual practices. It promotes deep relaxation, supports meditation and prayer, and has remarkable skin-nourishing properties. The grounding aroma helps quiet the mind and promote inner peace.",
        benefits: ["Promotes deep meditation", "Nourishes healthy skin", "Deeply grounding", "Supports spiritual practices"],
        uses: "Diffuse during meditation, add to skincare, use in perfume blends, or apply for grounding.",
        image: "images/oils/sandalwood.jpg",
        prices: { "5ml": 67, "15ml": 133, "special": 0 }
    },
    {
        id: "angelica-root",
        name: "Angelica Root",
        scientificName: "Angelica archangelica",
        description: "Angelica Root essential oil is steam distilled from the roots of the angelica plant, traditionally known as the 'oil of angels.' This powerful oil has an earthy, herbaceous, and slightly musky aroma. Angelica Root is highly valued for its grounding and protective properties, supporting emotional balance and spiritual connection. It promotes feelings of strength and courage, supports healthy digestion, and helps with nervous tension.",
        benefits: ["Grounding and protective", "Promotes courage and strength", "Supports digestion", "Spiritual connection"],
        uses: "Diffuse for grounding, use in meditation, massage for digestive support, or apply for emotional strength.",
        image: "images/oils/angelica.jpg",
        prices: { "5ml": 28, "15ml": 55, "special": 0 }
    },
    {
        id: "valerian",
        name: "Valerian",
        scientificName: "Valeriana officinalis",
        description: "Valerian essential oil is steam distilled from the roots of the valerian plant. This unique oil has an earthy, woody, and somewhat musky aroma. Valerian is renowned for its powerful calming and sedative properties, making it one of the most effective oils for supporting restful sleep. It helps ease nervous tension, promotes relaxation, and supports overall emotional well-being. The deeply calming properties make it excellent for evening use.",
        benefits: ["Promotes restful sleep", "Deeply calming", "Eases nervous tension", "Supports emotional balance"],
        uses: "Diffuse before bed, add to pillow spray, massage diluted onto feet, or use in calming blends.",
        image: "images/oils/valerian.jpg",
        prices: { "5ml": 45, "15ml": 90, "special": 0 }
    },
    {
        id: "melissa",
        name: "Melissa",
        scientificName: "Melissa officinalis",
        description: "Melissa essential oil, also known as Lemon Balm, is steam distilled from the leaves and flowers of the melissa plant. This precious, rare oil has a sweet, lemony, and herbaceous aroma. Melissa is highly valued for its calming and uplifting properties, promoting emotional balance and a positive outlook. It supports healthy immune function, promotes restful sleep, and helps ease occasional nervous tension. Due to low oil yield, melissa is one of the most valuable essential oils.",
        benefits: ["Calming and uplifting", "Supports emotional balance", "Promotes restful sleep", "Precious and valuable"],
        uses: "Diffuse for calmness, apply to pulse points, add to skincare, or use in emotional support blends.",
        image: "images/oils/melissa.jpg",
        prices: { "5ml": 93, "15ml": 185, "special": 0 }
    },
    {
        id: "goldenrod",
        name: "Goldenrod",
        scientificName: "Solidago canadensis",
        description: "Goldenrod essential oil is steam distilled from the flowering tops of the goldenrod plant. This unique oil has a warm, herbaceous, and slightly sweet aroma. Goldenrod is traditionally used to support healthy urinary and kidney function. It promotes healthy circulation, supports the body's natural cleansing processes, and has calming properties. The grounding scent helps promote relaxation and emotional balance.",
        benefits: ["Supports urinary health", "Promotes circulation", "Natural cleansing support", "Calming and grounding"],
        uses: "Massage onto lower back, add to cleansing blends, diffuse for relaxation, or use in wellness formulations.",
        image: "images/oils/goldenrod.jpg",
        prices: { "5ml": 0, "15ml": 0, "special": 0 }
    },
    {
        id: "bergamot",
        name: "Bergamot",
        scientificName: "Citrus bergamia",
        description: "Bergamot essential oil is cold-pressed from the rinds of bergamot oranges. This unique citrus oil has a fresh, sweet, and slightly floral aroma with spicy undertones. Bergamot is celebrated for its uplifting and calming properties, making it excellent for emotional balance. It promotes a positive mood, supports healthy skin, and creates a peaceful yet refreshing atmosphere. Bergamot is the signature scent in Earl Grey tea.",
        benefits: ["Uplifting and calming", "Promotes positive mood", "Supports healthy skin", "Emotionally balancing"],
        uses: "Diffuse for mood support, add to skincare, use in perfume blends, or apply to pulse points.",
        image: "images/oils/bergamot.jpg",
        prices: { "5ml": 0, "15ml": 19, "special": 0 }
    },
    {
        id: "clove-bud",
        name: "Clove Bud",
        scientificName: "Syzygium aromaticum",
        description: "Clove Bud essential oil is steam distilled from the dried flower buds of the clove tree. This potent oil has a warm, spicy, and slightly sweet aroma. Clove is known for its powerful antioxidant properties and its ability to support oral health and comfort. It promotes healthy immune function, provides warming comfort, and has natural cleansing properties. Due to its strength, clove should be used well diluted.",
        benefits: ["Supports oral health", "Powerful antioxidant", "Warming and comforting", "Strong immune support"],
        uses: "Use for oral care, add to warming blends, diffuse during cold season, or apply heavily diluted.",
        image: "images/oils/clove.jpg",
        prices: { "5ml": 0, "15ml": 12.00, "special": 0 }
    },
    {
        id: "sacred-basil",
        name: "Holy Basil",
        scientificName: "Ocimum sanctum",
        description: "Sacred Basil essential oil, also known as Holy Basil or Tulsi, is steam distilled from the leaves of this revered plant. This sacred oil has a warm, spicy, and slightly sweet aroma with clove-like notes. Sacred Basil is highly valued in Ayurvedic tradition for its adaptogenic properties, helping the body respond to stress. It promotes mental clarity, supports immune function, and is considered deeply purifying for mind, body, and spirit.",
        benefits: ["Adaptogenic stress support", "Promotes mental clarity", "Spiritually purifying", "Supports immune health"],
        uses: "Diffuse for stress relief, use in meditation, add to wellness blends, or apply for emotional support.",
        image: "images/oils/sacred-basil.jpg",
        prices: { "5ml": 0, "15ml": 17.00, "special": 0 }
    },
    {
        id: "balsam-fir",
        name: "Balsam Fir",
        scientificName: "Abies balsamea",
        description: "Balsam Fir essential oil is steam distilled from the needles of the balsam fir tree. This refreshing oil has a rich, sweet, and balsamic aroma reminiscent of the forest. Balsam Fir is known for its grounding and calming properties, promoting relaxation and connection to nature. It supports healthy respiratory function, helps ease muscle discomfort, and creates a peaceful, woodsy atmosphere. The oil is popular during the holiday season.",
        benefits: ["Grounding and calming", "Supports respiratory health", "Eases muscle discomfort", "Creates forest atmosphere"],
        uses: "Diffuse for relaxation, massage onto muscles, use in respiratory blends, or add to holiday diffuser recipes.",
        image: "images/oils/balsam-fir.jpg",
        prices: { "5ml": 0, "15ml": 0, "special": 0 }
    },
    {
        id: "black-spruce",
        name: "Black Spruce",
        scientificName: "Picea mariana",
        description: "Black Spruce essential oil is steam distilled from the needles and twigs of the black spruce tree. This invigorating oil has a fresh, woody, and balsamic aroma with subtle fruity notes. Black Spruce is known for its ability to support the adrenal glands and promote energy and vitality. It supports respiratory health, helps ease muscle fatigue, and has grounding properties. The refreshing scent promotes clarity and focus.",
        benefits: ["Supports adrenal health", "Promotes energy and vitality", "Eases muscle fatigue", "Grounding and clarifying"],
        uses: "Massage over adrenal area, diffuse for energy, add to muscle blends, or use for morning invigoration.",
        image: "images/oils/black-spruce.jpg",
        prices: { "5ml": 0, "15ml": 0, "special": 0 }
    },
    {
        id: "erigeron",
        name: "Erigeron",
        scientificName: "Erigeron canadensis",
        description: "Erigeron essential oil, also known as Canadian Fleabane, is steam distilled from the flowering plant. This unique oil has a fresh, herbaceous, and slightly sweet aroma. Erigeron is traditionally used to support healthy liver and kidney function. It promotes the body's natural cleansing processes, supports healthy urinary function, and has calming properties. The oil is valued for its gentle yet effective detoxification support.",
        benefits: ["Supports liver health", "Promotes kidney function", "Natural cleansing support", "Gentle detoxification"],
        uses: "Massage over liver area, add to cleansing blends, use in wellness formulations, or diffuse for purification.",
        image: "images/oils/erigeron.jpg",
        prices: { "5ml": 0, "15ml": 0, "special": 0 }
    },
    {
        id: "dalmatian-sage",
        name: "Dalmatian Sage",
        scientificName: "Salvia officinalis",
        description: "Dalmatian Sage essential oil is steam distilled from the leaves of sage plants grown in the Dalmatian region. This herbaceous oil has a warm, camphoraceous, and slightly spicy aroma. Dalmatian Sage is known for its purifying and cleansing properties, traditionally used in smudging and spiritual practices. It supports mental clarity, promotes oral health, and has a strengthening effect on the mind. The oil should be used in moderation.",
        benefits: ["Purifying and cleansing", "Promotes mental clarity", "Supports oral health", "Spiritually strengthening"],
        uses: "Diffuse for purification, use in spiritual practices, add to oral care, or use in mental clarity blends.",
        image: "images/oils/sage.jpg",
        prices: { "5ml": 0, "15ml": 0, "special": 0 }
    },
    {
        id: "pine",
        name: "Pine",
        scientificName: "Pinus sylvestris",
        description: "A fresh, clean forest-scented essential oil. Full description coming soon.",
        benefits: ["Crisp, grounding forest aroma", "Popular in cleansing and disinfecting blends"],
        uses: "Diffuse for a fresh forest scent, or blend with citrus oils such as Lemon in a room spray.",
        image: "images/oils/pine.jpg",
        prices: { "5ml": 0, "15ml": 12, "special": 0 }
    }
];

// Other products database
const otherProducts = [
    {
        id: "immune-defense",
        name: "Immune Defense",
        category: "Supplements",
        description: "Description coming soon - A powerful immune support supplement.",
        details: "180 Capsules per bottle",
        image: "images/products/immune-defense.jpg",
        prices: { "5ml": 0, "15ml": 0, "special": 67 }
    }
];

// Blends placeholder
const blends = [
    // Blends will be added here later
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { essentialOils, otherProducts, blends };
}
