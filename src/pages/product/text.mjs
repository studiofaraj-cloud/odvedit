// Text of the products (src/content/products.mjs has their prices and sizes) and of the product pages.
//   card       one line under the name in product grids (home, shop, suggestions)
//   tagline    the label above the name on the product page
//   title      the page title, before " | l'Olio di Valeria" (keep it within 40 characters)
//   intro      the paragraph under the name, also the page description (120–155 characters)
//   pack       what the oil comes in (details table)
//   faq        three questions and answers
// Only facts the site already states: certified organic (EU) and vegan, from San Biagio Platani,
// hand-picked, family business since 1987.

export default {
    productPage: {
        sizes: { it: 'Formato', en: 'Size', de: 'Größe', fr: 'Format' },
        vat: { it: 'IVA inclusa', en: 'VAT included', de: 'inkl. MwSt.', fr: 'TVA incluse' },
        add: { it: 'Aggiungi al carrello', en: 'Add to cart', de: 'In den Warenkorb', fr: 'Ajouter au panier' },
        badges: {
            organic: { it: 'Biologico UE', en: 'EU organic', de: 'EU-Bio', fr: 'Bio UE' },
            vegan: { it: 'Vegano', en: 'Vegan', de: 'Vegan', fr: 'Vegan' },
            handPicked: { it: 'Raccolto a mano', en: 'Hand-picked', de: 'Handgepflückt', fr: 'Récolté à la main' },
            since: { it: 'Dal 1987', en: 'Since 1987', de: 'Seit 1987', fr: 'Depuis 1987' },
        },
        details: {
            title: { it: 'Scheda prodotto', en: 'Product details', de: 'Produktdetails', fr: 'Fiche produit' },
            oil: { it: 'Olio', en: 'Oil', de: 'Öl', fr: 'Huile' },
            oilValue: {
                it: 'Extravergine di oliva, categoria superiore',
                en: 'Extra virgin olive oil, superior category',
                de: 'Natives Olivenöl extra, höchste Güteklasse',
                fr: 'Huile d\'olive vierge extra, catégorie supérieure',
            },
            sizes: { it: 'Formati', en: 'Sizes', de: 'Größen', fr: 'Formats' },
            pack: { it: 'Confezione', en: 'Packaging', de: 'Verpackung', fr: 'Conditionnement' },
            origin: { it: 'Origine', en: 'Origin', de: 'Herkunft', fr: 'Origine' },
            originValue: {
                it: 'San Biagio Platani (Agrigento), Sicilia',
                en: 'San Biagio Platani (Agrigento), Sicily',
                de: 'San Biagio Platani (Agrigent), Sizilien',
                fr: 'San Biagio Platani (Agrigente), Sicile',
            },
            certs: { it: 'Certificazioni', en: 'Certifications', de: 'Zertifizierungen', fr: 'Certifications' },
            certsValue: {
                it: 'Biologico UE, vegano (V-Label)',
                en: 'EU organic, vegan (V-Label)',
                de: 'EU-Bio, vegan (V-Label)',
                fr: 'Bio UE, vegan (V-Label)',
            },
            maker: { it: 'Produttore', en: 'Producer', de: 'Erzeuger', fr: 'Producteur' },
            makerValue: {
                it: 'l\'Olio di Valeria, azienda agricola di famiglia dal 1987',
                en: 'l\'Olio di Valeria, family farm since 1987',
                de: 'l\'Olio di Valeria, Familienbetrieb seit 1987',
                fr: 'l\'Olio di Valeria, exploitation familiale depuis 1987',
            },
        },
        shipping: {
            title: { it: 'Spedizione e pagamento', en: 'Shipping and payment', de: 'Versand und Zahlung', fr: 'Livraison et paiement' },
            italy: { it: 'Italia: {price}, gratis da {free}', en: 'Italy: {price}, free from {free}', de: 'Italien: {price}, ab {free} kostenlos', fr: 'Italie : {price}, offerte dès {free}' },
            europe: { it: 'Europa: {price}', en: 'Europe: {price}', de: 'Europa: {price}', fr: 'Europe : {price}' },
            world: { it: 'Resto del mondo: {price}', en: 'Rest of the world: {price}', de: 'Übrige Welt: {price}', fr: 'Reste du monde : {price}' },
            perOrder: {
                it: 'Le tariffe sono a ordine, non a bottiglia.',
                en: 'Rates are per order, not per bottle.',
                de: 'Die Versandkosten gelten pro Bestellung, nicht pro Flasche.',
                fr: 'Les tarifs s\'entendent par commande, et non par bouteille.',
            },
            payment: {
                it: 'Paghi con carta tramite Stripe oppure con bonifico bancario.',
                en: 'Pay by card through Stripe or by bank transfer.',
                de: 'Sie zahlen per Karte über Stripe oder per Banküberweisung.',
                fr: 'Payez par carte via Stripe ou par virement bancaire.',
            },
            more: { it: 'Tutte le informazioni sulle spedizioni', en: 'All about shipping', de: 'Alles zum Versand', fr: 'Tout sur la livraison' },
        },
        faqTitle: { it: 'Domande frequenti', en: 'Frequently asked questions', de: 'Häufige Fragen', fr: 'Questions fréquentes' },
        related: { it: 'Potrebbe piacerti anche', en: 'You may also like', de: 'Das könnte Ihnen auch gefallen', fr: 'Vous aimerez aussi' },
        all: { it: 'Vedi tutto lo shop', en: 'See the whole shop', de: 'Zum ganzen Shop', fr: 'Voir toute la boutique' },
    },

    products: {
        grandolio: {
            card: {
                it: 'Bottiglia classica in tre formati',
                en: 'Classic bottle in three sizes',
                de: 'Klassische Flasche in drei Größen',
                fr: 'Bouteille classique en trois formats',
            },
            tagline: { it: 'Il classico', en: 'The classic', de: 'Der Klassiker', fr: 'Le classique' },
            title: {
                it: 'Grandolio, olio EVO siciliano biologico',
                en: 'Grandolio organic Sicilian olive oil',
                de: 'Grandolio: Bio-Olivenöl aus Sizilien',
                fr: 'Grandolio, huile d\'olive bio de Sicile',
            },
            intro: {
                it: 'Olio extravergine di oliva siciliano, biologico e vegano, nella classica bottiglia Grandolio: tre formati per la tavola di casa e per la cucina professionale.',
                en: 'Organic, vegan Sicilian extra virgin olive oil in the classic Grandolio bottle: three sizes for the family table and the professional kitchen.',
                de: 'Sizilianisches natives Bio-Olivenöl extra, vegan, in der klassischen Grandolio-Flasche: drei Größen für den Familientisch und die Profiküche.',
                fr: 'Huile d\'olive vierge extra sicilienne, bio et vegan, dans la bouteille classique Grandolio : trois formats pour la table familiale et la cuisine pro.',
            },
            pack: { it: 'Bottiglia in vetro', en: 'Glass bottle', de: 'Glasflasche', fr: 'Bouteille en verre' },
            faq: {
                q1: { it: 'In quali formati è disponibile?', en: 'Which sizes does it come in?', de: 'In welchen Größen gibt es sie?', fr: 'Quels formats existent ?' },
                a1: {
                    it: 'In 250, 500 e 750 ml: si sceglie in base a quanto olio si usa in casa.',
                    en: '250, 500 and 750 ml, so you can choose by how much oil your household uses.',
                    de: 'In 250, 500 und 750 ml – je nachdem, wie viel Öl Sie im Haushalt verbrauchen.',
                    fr: 'En 250, 500 et 750 ml : à choisir selon la quantité d\'huile que vous utilisez.',
                },
                q2: { it: 'L\'olio è certificato biologico?', en: 'Is the oil certified organic?', de: 'Ist das Öl bio-zertifiziert?', fr: 'L\'huile est-elle certifiée bio ?' },
                a2: {
                    it: 'Sì, tutti i nostri oli sono certificati biologici secondo le norme dell\'Unione Europea.',
                    en: 'Yes, all our oils are certified organic under European Union rules.',
                    de: 'Ja, alle unsere Öle sind nach den Vorschriften der Europäischen Union bio-zertifiziert.',
                    fr: 'Oui, toutes nos huiles sont certifiées bio selon les règles de l\'Union européenne.',
                },
                q3: { it: 'Spedite anche all\'estero?', en: 'Do you ship abroad?', de: 'Liefern Sie auch ins Ausland?', fr: 'Livrez-vous à l\'étranger ?' },
                a3: {
                    it: 'Sì, spediamo in tutta Europa e nel resto del mondo, con tariffe fisse a ordine.',
                    en: 'Yes, we ship across Europe and worldwide, at flat rates per order.',
                    de: 'Ja, wir liefern in ganz Europa und weltweit, zu festen Versandkosten pro Bestellung.',
                    fr: 'Oui, nous livrons dans toute l\'Europe et dans le monde, à tarif fixe par commande.',
                },
            },
        },

        marasca: {
            card: {
                it: 'Bottiglia tradizionale da 1 litro',
                en: 'Traditional 1-litre bottle',
                de: 'Klassische 1-Liter-Flasche',
                fr: 'Bouteille traditionnelle d\'un litre',
            },
            tagline: { it: 'Formato famiglia', en: 'Family size', de: 'Familiengröße', fr: 'Format familial' },
            title: {
                it: 'Marasca 1 litro, olio EVO siciliano bio',
                en: 'Marasca 1 L organic Sicilian olive oil',
                de: 'Marasca 1 Liter: Bio-Olivenöl, Sizilien',
                fr: 'Marasca 1 L, huile d\'olive bio de Sicile',
            },
            intro: {
                it: 'Olio extravergine di oliva biologico e vegano nella tradizionale bottiglia Marasca da 1 litro: il formato giusto per chi lo usa ogni giorno.',
                en: 'Organic, vegan extra virgin olive oil in the traditional 1-litre Marasca bottle: the right size for those who cook with it every day.',
                de: 'Natives Bio-Olivenöl extra, vegan, in der traditionellen 1-Liter-Flasche Marasca: die richtige Größe für alle, die täglich damit kochen.',
                fr: 'Huile d\'olive vierge extra bio et vegan dans la bouteille traditionnelle Marasca d\'un litre : le bon format pour cuisiner chaque jour.',
            },
            pack: { it: 'Bottiglia in vetro scuro', en: 'Dark glass bottle', de: 'Flasche aus dunklem Glas', fr: 'Bouteille en verre foncé' },
            faq: {
                q1: { it: 'Per chi è indicata la Marasca?', en: 'Who is the Marasca for?', de: 'Für wen ist die Marasca gedacht?', fr: 'À qui s\'adresse la Marasca ?' },
                a1: {
                    it: 'Per le famiglie che usano l\'olio tutti i giorni e cercano un formato pratico e conveniente.',
                    en: 'For families who use olive oil every day and want a practical, good-value size.',
                    de: 'Für Familien, die täglich Olivenöl verwenden und eine praktische, preiswerte Größe suchen.',
                    fr: 'Aux familles qui utilisent l\'huile chaque jour et cherchent un format pratique et avantageux.',
                },
                q2: { it: 'La bottiglia è in vetro?', en: 'Is the bottle glass?', de: 'Ist die Flasche aus Glas?', fr: 'La bouteille est-elle en verre ?' },
                a2: {
                    it: 'Sì, in vetro scuro, che protegge l\'olio dalla luce e ne conserva le proprietà.',
                    en: 'Yes, dark glass, which shields the oil from light and preserves its qualities.',
                    de: 'Ja, aus dunklem Glas, das das Öl vor Licht schützt und seine Eigenschaften bewahrt.',
                    fr: 'Oui, en verre foncé, qui protège l\'huile de la lumière et préserve ses qualités.',
                },
                q3: { it: 'È olio siciliano biologico?', en: 'Is it organic Sicilian oil?', de: 'Ist es sizilianisches Bio-Öl?', fr: 'Est-ce une huile sicilienne bio ?' },
                a3: {
                    it: 'Sì, 100% da olive siciliane, con certificazione biologica.',
                    en: 'Yes, made entirely from Sicilian olives and certified organic.',
                    de: 'Ja, vollständig aus sizilianischen Oliven und bio-zertifiziert.',
                    fr: 'Oui, issue à 100 % d\'olives siciliennes et certifiée bio.',
                },
            },
        },

        'king-quadra': {
            card: {
                it: 'Bottiglia squadrata, edizione limitata',
                en: 'Square bottle, limited edition',
                de: 'Eckige Flasche, limitierte Edition',
                fr: 'Bouteille carrée, édition limitée',
            },
            tagline: { it: 'La più scelta', en: 'Most popular', de: 'Am beliebtesten', fr: 'La préférée' },
            title: {
                it: 'King Quadra, olio EVO siciliano bio',
                en: 'King Quadra organic Sicilian olive oil',
                de: 'King Quadra: Bio-Olivenöl aus Sizilien',
                fr: 'King Quadra, huile d\'olive bio de Sicile',
            },
            intro: {
                it: 'Il nostro olio extravergine biologico e vegano nell\'esclusiva bottiglia squadrata King Quadra, in 250 e 500 ml: un regalo elegante, o un piacere per sé.',
                en: 'Our organic, vegan extra virgin olive oil in the exclusive square King Quadra bottle, 250 or 500 ml: an elegant gift, or a treat for yourself.',
                de: 'Unser natives Bio-Olivenöl extra, vegan, in der exklusiven eckigen King-Quadra-Flasche mit 250 oder 500 ml: ein edles Geschenk oder ein Genuss für sich.',
                fr: 'Notre huile d\'olive vierge extra bio et vegan dans l\'exclusive bouteille carrée King Quadra, 250 ou 500 ml : un cadeau élégant, ou un plaisir à soi.',
            },
            pack: { it: 'Bottiglia squadrata in vetro', en: 'Square glass bottle', de: 'Eckige Glasflasche', fr: 'Bouteille carrée en verre' },
            faq: {
                q1: { it: 'Cosa rende unica la King Quadra?', en: 'What makes the King Quadra special?', de: 'Was macht die King Quadra besonders?', fr: 'Qu\'a de particulier la King Quadra ?' },
                a1: {
                    it: 'La forma squadrata ed elegante, che ne fa un regalo di classe.',
                    en: 'Its elegant square shape, which makes it a stylish gift.',
                    de: 'Ihre elegante eckige Form – ein stilvolles Geschenk.',
                    fr: 'Sa forme carrée et élégante, qui en fait un cadeau raffiné.',
                },
                q2: { it: 'È un olio monovarietale?', en: 'Is it a single-variety oil?', de: 'Ist es ein sortenreines Öl?', fr: 'Est-ce une huile monovariétale ?' },
                a2: {
                    it: 'È un blend delle migliori olive del nostro territorio, scelte per un gusto equilibrato e intenso.',
                    en: 'It is a blend of the best olives from our land, chosen for a balanced, intense flavour.',
                    de: 'Es ist eine Cuvée der besten Oliven unserer Gegend, ausgewählt für einen ausgewogenen, intensiven Geschmack.',
                    fr: 'C\'est un assemblage des meilleures olives de notre terroir, choisies pour un goût équilibré et intense.',
                },
                q3: { it: 'Dove si trova l\'azienda?', en: 'Where is the farm?', de: 'Wo liegt der Betrieb?', fr: 'Où se trouve l\'exploitation ?' },
                a3: {
                    it: 'Le nostre terre sono a San Biagio Platani, in provincia di Agrigento.',
                    en: 'Our land is in San Biagio Platani, in the province of Agrigento.',
                    de: 'Unser Land liegt in San Biagio Platani in der Provinz Agrigent.',
                    fr: 'Nos terres se trouvent à San Biagio Platani, dans la province d\'Agrigente.',
                },
            },
        },

        'king-rotonda': {
            card: {
                it: 'Bottiglia dalle linee morbide',
                en: 'Bottle with soft, rounded lines',
                de: 'Flasche mit weichen Rundungen',
                fr: 'Bouteille aux lignes arrondies',
            },
            tagline: { it: 'Raffinata', en: 'Refined', de: 'Elegant', fr: 'Raffinée' },
            title: {
                it: 'King Rotonda, olio EVO siciliano bio',
                en: 'King Rotonda organic Sicilian olive oil',
                de: 'King Rotonda: Bio-Olivenöl aus Sizilien',
                fr: 'King Rotonda : huile d\'olive bio, Sicile',
            },
            intro: {
                it: 'Olio extravergine di oliva biologico e vegano nella raffinata bottiglia King Rotonda: linee morbide che la rendono un pezzo da mettere in tavola.',
                en: 'Organic, vegan extra virgin olive oil in the refined King Rotonda bottle, whose soft curves make it a piece worth putting on the table.',
                de: 'Natives Bio-Olivenöl extra, vegan, in der eleganten King-Rotonda-Flasche – mit ihren weichen Rundungen ein Blickfang auf jedem Tisch.',
                fr: 'Huile d\'olive vierge extra bio et vegan dans la raffinée bouteille King Rotonda : ses courbes douces en font une pièce à poser sur la table.',
            },
            pack: { it: 'Bottiglia tonda in vetro', en: 'Round glass bottle', de: 'Runde Glasflasche', fr: 'Bouteille ronde en verre' },
            faq: {
                q1: { it: 'Che differenza c\'è con la King Quadra?', en: 'How is it different from the King Quadra?', de: 'Was unterscheidet sie von der King Quadra?', fr: 'Quelle différence avec la King Quadra ?' },
                a1: {
                    it: 'La King Rotonda ha forme morbide e sinuose, la King Quadra è squadrata e decisa.',
                    en: 'The King Rotonda has soft, flowing curves; the King Quadra is square and bold.',
                    de: 'Die King Rotonda hat weiche, fließende Formen, die King Quadra ist eckig und markant.',
                    fr: 'La King Rotonda a des formes douces et sinueuses, la King Quadra est carrée et affirmée.',
                },
                q2: { it: 'L\'olio è lo stesso?', en: 'Is the oil the same?', de: 'Ist es dasselbe Öl?', fr: 'Est-ce la même huile ?' },
                a2: {
                    it: 'Sì, entrambe contengono il nostro olio extravergine biologico.',
                    en: 'Yes, both hold our organic extra virgin olive oil.',
                    de: 'Ja, beide enthalten unser natives Bio-Olivenöl extra.',
                    fr: 'Oui, les deux contiennent notre huile d\'olive vierge extra bio.',
                },
                q3: { it: 'È un prodotto artigianale?', en: 'Is it an artisan product?', de: 'Ist es ein handwerkliches Produkt?', fr: 'Est-ce un produit artisanal ?' },
                a3: {
                    it: 'Sì, curiamo noi ogni fase, dalla raccolta a mano all\'imbottigliamento.',
                    en: 'Yes, we look after every stage ourselves, from hand-picking to bottling.',
                    de: 'Ja, wir kümmern uns selbst um jeden Schritt, von der Handernte bis zur Abfüllung.',
                    fr: 'Oui, nous suivons nous-mêmes chaque étape, de la récolte à la main à la mise en bouteille.',
                },
            },
        },

        olea: {
            card: {
                it: 'Bottiglia dal design moderno',
                en: 'Bottle with a modern design',
                de: 'Flasche im modernen Design',
                fr: 'Bouteille au design moderne',
            },
            tagline: { it: 'Design moderno', en: 'Modern design', de: 'Modernes Design', fr: 'Design moderne' },
            title: {
                it: 'Olea, olio EVO siciliano biologico',
                en: 'Olea organic Sicilian olive oil',
                de: 'Olea: Bio-Olivenöl aus Sizilien',
                fr: 'Olea, huile d\'olive bio de Sicile',
            },
            intro: {
                it: 'Olio extravergine di oliva biologico e vegano nella bottiglia Olea dal design moderno: un\'estetica contemporanea con il gusto di sempre.',
                en: 'Organic, vegan extra virgin olive oil in the modern Olea bottle: a contemporary look with the flavour of tradition, in 250 or 500 ml.',
                de: 'Natives Bio-Olivenöl extra, vegan, in der modernen Olea-Flasche: zeitgemäßes Design mit dem vertrauten Geschmack, in 250 oder 500 ml.',
                fr: 'Huile d\'olive vierge extra bio et vegan dans la bouteille Olea au design moderne : une allure contemporaine et le goût de toujours.',
            },
            pack: { it: 'Bottiglia in vetro dal design moderno', en: 'Modern glass bottle', de: 'Moderne Glasflasche', fr: 'Bouteille en verre au design moderne' },
            faq: {
                q1: { it: 'La bottiglia Olea è adatta come regalo?', en: 'Does the Olea make a good gift?', de: 'Eignet sich die Olea als Geschenk?', fr: 'L\'Olea est-elle une bonne idée cadeau ?' },
                a1: {
                    it: 'Certo: il design moderno la rende ideale per bomboniere e regali aziendali.',
                    en: 'Definitely: its modern design makes it ideal for wedding favours and corporate gifts.',
                    de: 'Auf jeden Fall: Dank des modernen Designs ideal als Gastgeschenk oder Firmenpräsent.',
                    fr: 'Tout à fait : son design moderne la rend idéale pour les dragées de mariage et les cadeaux d\'entreprise.',
                },
                q2: { it: 'Di che qualità è l\'olio?', en: 'What grade is the oil?', de: 'Welche Güteklasse hat das Öl?', fr: 'Quelle est la qualité de l\'huile ?' },
                a2: {
                    it: 'Olio extravergine di oliva di categoria superiore, ottenuto direttamente dalle olive.',
                    en: 'Extra virgin olive oil of superior category, obtained directly from olives.',
                    de: 'Natives Olivenöl extra der höchsten Güteklasse, direkt aus Oliven gewonnen.',
                    fr: 'Huile d\'olive vierge extra de catégorie supérieure, obtenue directement à partir d\'olives.',
                },
                q3: { it: 'Da dove viene l\'olio?', en: 'Where does the oil come from?', de: 'Woher kommt das Öl?', fr: 'D\'où vient l\'huile ?' },
                a3: {
                    it: 'Da San Biagio Platani, in Sicilia, dove coltiviamo i nostri ulivi.',
                    en: 'From San Biagio Platani in Sicily, where we grow our olive trees.',
                    de: 'Aus San Biagio Platani auf Sizilien, wo wir unsere Olivenbäume pflegen.',
                    fr: 'De San Biagio Platani, en Sicile, où nous cultivons nos oliviers.',
                },
            },
        },

        spallata: {
            card: {
                it: 'Edizione limitata da 500 ml',
                en: '500 ml limited edition',
                de: 'Limitierte Edition, 500 ml',
                fr: 'Édition limitée de 500 ml',
            },
            tagline: { it: 'Edizione limitata', en: 'Limited edition', de: 'Limitierte Edition', fr: 'Édition limitée' },
            title: {
                it: 'Spallata 500 ml, olio EVO siciliano bio',
                en: 'Spallata: organic Sicilian olive oil',
                de: 'Spallata 500 ml: Bio-Olivenöl, Sizilien',
                fr: 'Spallata 500 ml, huile d\'olive bio',
            },
            intro: {
                it: 'Olio extravergine di oliva siciliano, biologico e vegano, nell\'elegante bottiglia Spallata, che lo ripara dalla luce e ne conserva profumi e proprietà.',
                en: 'Organic, vegan Sicilian extra virgin olive oil in the elegant Spallata bottle, which keeps out the light and preserves its aroma and qualities.',
                de: 'Sizilianisches natives Bio-Olivenöl extra, vegan, in der eleganten Spallata-Flasche, die es vor Licht schützt und Aroma und Qualität bewahrt.',
                fr: 'Huile d\'olive vierge extra sicilienne, bio et vegan, dans l\'élégante bouteille Spallata, qui la protège de la lumière et préserve ses arômes.',
            },
            pack: { it: 'Bottiglia Spallata in vetro', en: 'Spallata glass bottle', de: 'Spallata-Glasflasche', fr: 'Bouteille Spallata en verre' },
            faq: {
                q1: { it: 'Per chi è pensata la Spallata?', en: 'Who is the Spallata for?', de: 'Für wen ist die Spallata gedacht?', fr: 'À qui s\'adresse la Spallata ?' },
                a1: {
                    it: 'Il formato da 500 ml è perfetto per l\'uso quotidiano in famiglia.',
                    en: 'The 500 ml size is just right for everyday family cooking.',
                    de: 'Die 500-ml-Flasche ist ideal für den täglichen Gebrauch in der Familie.',
                    fr: 'Le format de 500 ml est parfait pour la cuisine de tous les jours en famille.',
                },
                q2: { it: 'Come si conserva al meglio l\'olio?', en: 'How should I store the oil?', de: 'Wie lagere ich das Öl am besten?', fr: 'Comment conserver l\'huile ?' },
                a2: {
                    it: 'In un luogo fresco e asciutto, lontano da fonti di calore e dalla luce diretta.',
                    en: 'In a cool, dry place, away from heat and direct light.',
                    de: 'Kühl und trocken, fern von Wärmequellen und direktem Licht.',
                    fr: 'Dans un endroit frais et sec, à l\'abri de la chaleur et de la lumière directe.',
                },
                q3: { it: 'Si può usare per cucinare?', en: 'Can I cook with it?', de: 'Kann ich damit kochen?', fr: 'Peut-on cuisiner avec ?' },
                a3: {
                    it: 'Sì, è ottimo a crudo e anche nelle cotture delicate.',
                    en: 'Yes, it is excellent raw and in gentle cooking too.',
                    de: 'Ja, es ist roh hervorragend und auch für schonendes Garen geeignet.',
                    fr: 'Oui, elle est excellente crue comme dans les cuissons douces.',
                },
            },
        },

        'testa-di-moro-f': {
            card: {
                it: 'Bottiglia in ceramica, la fanciulla',
                en: 'Ceramic bottle, the maiden',
                de: 'Keramikflasche, die junge Frau',
                fr: 'Bouteille en céramique, la jeune fille',
            },
            tagline: { it: 'Ceramica siciliana', en: 'Sicilian ceramics', de: 'Sizilianische Keramik', fr: 'Céramique sicilienne' },
            title: {
                it: 'Testa di Moro femmina, ceramica con olio',
                en: 'Testa di Moro maiden, ceramic olive oil',
                de: 'Testa di Moro (Frau): Öl in Keramik',
                fr: 'Testa di Moro femme : huile en céramique',
            },
            intro: {
                it: 'Olio extravergine siciliano in una bottiglia di ceramica ispirata alla leggenda della Testa di Moro: la versione femminile raffigura la giovane siciliana.',
                en: 'Sicilian extra virgin olive oil in a ceramic bottle inspired by the legend of the Testa di Moro; this one portrays the young Sicilian maiden of the story.',
                de: 'Sizilianisches natives Olivenöl extra in einer Keramikflasche nach der Legende der Testa di Moro; diese zeigt die junge Sizilianerin der Geschichte.',
                fr: 'Huile d\'olive vierge extra sicilienne dans une bouteille en céramique inspirée de la légende de la Testa di Moro : ici, la jeune Sicilienne.',
            },
            pack: { it: 'Bottiglia in ceramica artigianale', en: 'Handmade ceramic bottle', de: 'Handgefertigte Keramikflasche', fr: 'Bouteille en céramique artisanale' },
            faq: {
                q1: { it: 'Cos\'è la Testa di Moro?', en: 'What is the Testa di Moro?', de: 'Was ist die Testa di Moro?', fr: 'Qu\'est-ce que la Testa di Moro ?' },
                a1: {
                    it: 'Una bottiglia in ceramica artigianale ispirata alla celebre leggenda d\'amore siciliana.',
                    en: 'A handmade ceramic bottle inspired by Sicily\'s famous love legend.',
                    de: 'Eine handgefertigte Keramikflasche nach der berühmten sizilianischen Liebeslegende.',
                    fr: 'Une bouteille en céramique artisanale inspirée de la célèbre légende d\'amour sicilienne.',
                },
                q2: { it: 'La bottiglia si può riutilizzare?', en: 'Can the bottle be reused?', de: 'Kann man die Flasche wiederverwenden?', fr: 'La bouteille est-elle réutilisable ?' },
                a2: {
                    it: 'Sì, finito l\'olio diventa un bell\'oggetto decorativo.',
                    en: 'Yes, once the oil is finished it becomes a lovely decorative piece.',
                    de: 'Ja, ist das Öl aufgebraucht, wird sie zu einem schönen Dekorationsstück.',
                    fr: 'Oui, une fois l\'huile terminée, elle devient un bel objet de décoration.',
                },
                q3: { it: 'Che differenza c\'è tra maschio e femmina?', en: 'What is the difference between the man and the maiden?', de: 'Was unterscheidet Mann und Frau?', fr: 'Quelle différence entre l\'homme et la femme ?' },
                a3: {
                    it: 'La femmina raffigura la giovane siciliana, il maschio il cavaliere moresco della leggenda. L\'olio è lo stesso.',
                    en: 'The maiden portrays the young Sicilian woman, the man the Moorish knight of the legend. The oil is the same.',
                    de: 'Die Frau zeigt die junge Sizilianerin, der Mann den maurischen Ritter der Legende. Das Öl ist dasselbe.',
                    fr: 'La femme représente la jeune Sicilienne, l\'homme le chevalier maure de la légende. L\'huile est la même.',
                },
            },
        },

        'testa-di-moro-m': {
            card: {
                it: 'Bottiglia in ceramica, il cavaliere',
                en: 'Ceramic bottle, the knight',
                de: 'Keramikflasche, der Ritter',
                fr: 'Bouteille en céramique, le chevalier',
            },
            tagline: { it: 'Ceramica siciliana', en: 'Sicilian ceramics', de: 'Sizilianische Keramik', fr: 'Céramique sicilienne' },
            title: {
                it: 'Testa di Moro maschio, ceramica con olio',
                en: 'Testa di Moro knight, ceramic olive oil',
                de: 'Testa di Moro (Mann): Öl in Keramik',
                fr: 'Testa di Moro homme : huile en céramique',
            },
            intro: {
                it: 'Olio extravergine siciliano in una preziosa bottiglia di ceramica che celebra la leggenda della Testa di Moro: tradizione, cultura e il nostro olio bio.',
                en: 'Sicilian extra virgin olive oil in a precious ceramic bottle that celebrates the Testa di Moro legend: tradition, culture and our organic oil.',
                de: 'Sizilianisches natives Olivenöl extra in einer edlen Keramikflasche, die die Legende der Testa di Moro feiert: Tradition, Kultur und unser Bio-Öl.',
                fr: 'Huile d\'olive vierge extra sicilienne dans une précieuse bouteille en céramique célébrant la légende de la Testa di Moro et notre huile bio.',
            },
            pack: { it: 'Bottiglia in ceramica artigianale', en: 'Handmade ceramic bottle', de: 'Handgefertigte Keramikflasche', fr: 'Bouteille en céramique artisanale' },
            faq: {
                q1: { it: 'Perché la Testa di Moro è speciale?', en: 'Why is the Testa di Moro special?', de: 'Was macht die Testa di Moro besonders?', fr: 'Pourquoi la Testa di Moro est-elle spéciale ?' },
                a1: {
                    it: 'È una bottiglia in ceramica artigianale ispirata alla leggenda siciliana: ogni pezzo è unico e contiene il nostro olio biologico.',
                    en: 'It is a handmade ceramic bottle inspired by the Sicilian legend: each piece is unique and holds our organic oil.',
                    de: 'Es ist eine handgefertigte Keramikflasche nach der sizilianischen Legende: Jedes Stück ist ein Unikat und enthält unser Bio-Öl.',
                    fr: 'C\'est une bouteille en céramique artisanale inspirée de la légende sicilienne : chaque pièce est unique et contient notre huile bio.',
                },
                q2: { it: 'Si può riutilizzare la bottiglia?', en: 'Can the bottle be reused?', de: 'Kann man die Flasche wiederverwenden?', fr: 'La bouteille est-elle réutilisable ?' },
                a2: {
                    it: 'Certo: finito l\'olio può diventare un vaso, un portacandela o un oggetto decorativo.',
                    en: 'Of course: once empty it can become a vase, a candle holder or a decorative piece.',
                    de: 'Natürlich: Leer wird sie zur Vase, zum Kerzenhalter oder zum Dekorationsstück.',
                    fr: 'Bien sûr : une fois vide, elle devient un vase, un bougeoir ou un objet de décoration.',
                },
                q3: { it: 'Che differenza c\'è tra maschio e femmina?', en: 'What is the difference between the knight and the maiden?', de: 'Was unterscheidet Mann und Frau?', fr: 'Quelle différence entre l\'homme et la femme ?' },
                a3: {
                    it: 'Il maschio raffigura il cavaliere moresco, la femmina la giovane siciliana. Contengono lo stesso olio.',
                    en: 'The man portrays the Moorish knight, the maiden the young Sicilian woman. Both hold the same oil.',
                    de: 'Der Mann zeigt den maurischen Ritter, die Frau die junge Sizilianerin. Beide enthalten dasselbe Öl.',
                    fr: 'L\'homme représente le chevalier maure, la femme la jeune Sicilienne. Elles contiennent la même huile.',
                },
            },
        },

        latta: {
            card: {
                it: 'Latta da 3 o 5 litri, al riparo dalla luce',
                en: '3 or 5-litre tin, kept from the light',
                de: '3- oder 5-Liter-Kanister, lichtgeschützt',
                fr: 'Bidon de 3 ou 5 litres, à l\'abri de la lumière',
            },
            tagline: { it: 'Formato risparmio', en: 'Best value', de: 'Sparformat', fr: 'Format économique' },
            title: {
                it: 'Latta 3-5 litri, olio EVO siciliano bio',
                en: 'Organic olive oil in 3 and 5-litre tins',
                de: 'Bio-Olivenöl im 3- und 5-Liter-Kanister',
                fr: 'Huile d\'olive bio en bidon de 3 ou 5 L',
            },
            intro: {
                it: 'Olio extravergine biologico e vegano in latta da 3 o 5 litri: la scorta ideale per la famiglia, al riparo da luce e aria.',
                en: 'Organic, vegan extra virgin olive oil in a 3 or 5-litre tin: the ideal family supply, fully protected from light and air.',
                de: 'Natives Bio-Olivenöl extra, vegan, im 3- oder 5-Liter-Kanister: der ideale Vorrat für die Familie, geschützt vor Licht und Luft.',
                fr: 'Huile d\'olive vierge extra bio et vegan en bidon de 3 ou 5 litres : la réserve idéale pour la famille, à l\'abri de la lumière et de l\'air.',
            },
            pack: { it: 'Latta con tappo versatore', en: 'Tin with a pouring spout', de: 'Kanister mit Ausgießer', fr: 'Bidon avec bec verseur' },
            faq: {
                q1: { it: 'Quanto dura l\'olio in latta?', en: 'How long does the oil keep in the tin?', de: 'Wie lange hält das Öl im Kanister?', fr: 'Combien de temps l\'huile se conserve-t-elle ?' },
                a1: {
                    it: 'Mantiene le sue proprietà per oltre 18 mesi, se conservato in un luogo fresco e buio.',
                    en: 'It keeps its qualities for more than 18 months if stored somewhere cool and dark.',
                    de: 'Es behält seine Eigenschaften über 18 Monate, wenn es kühl und dunkel gelagert wird.',
                    fr: 'Elle garde ses qualités plus de 18 mois si elle est conservée au frais et à l\'abri de la lumière.',
                },
                q2: { it: 'È facile versare l\'olio dalla latta?', en: 'Is it easy to pour from the tin?', de: 'Lässt sich das Öl leicht ausgießen?', fr: 'Est-il facile de verser l\'huile ?' },
                a2: {
                    it: 'Sì, la latta ha un comodo tappo versatore.',
                    en: 'Yes, the tin has a handy pouring spout.',
                    de: 'Ja, der Kanister hat einen praktischen Ausgießer.',
                    fr: 'Oui, le bidon est équipé d\'un bec verseur pratique.',
                },
                q3: { it: 'Vendete anche ai ristoranti?', en: 'Do you supply restaurants?', de: 'Beliefern Sie auch Restaurants?', fr: 'Fournissez-vous les restaurants ?' },
                a3: {
                    it: 'Sì, molti ristoranti scelgono il nostro olio nel formato in latta.',
                    en: 'Yes, many restaurants choose our oil in the tin size.',
                    de: 'Ja, viele Restaurants wählen unser Öl im Kanister.',
                    fr: 'Oui, de nombreux restaurants choisissent notre huile en bidon.',
                },
            },
        },

        lattina: {
            card: {
                it: 'Lattina da 250 ml, bianca o nera',
                en: '250 ml can, white or black',
                de: '250-ml-Dose, weiß oder schwarz',
                fr: 'Canette de 250 ml, blanche ou noire',
            },
            tagline: { it: 'Edizione design', en: 'Design edition', de: 'Design-Edition', fr: 'Édition design' },
            title: {
                it: 'Lattina 250 ml di olio EVO siciliano bio',
                en: 'Organic Sicilian olive oil, 250 ml can',
                de: 'Bio-Olivenöl aus Sizilien, 250-ml-Dose',
                fr: 'Huile d\'olive bio en canette de 250 ml',
            },
            intro: {
                it: 'Olio extravergine biologico e vegano nell\'elegante lattina da 250 ml, nella versione minimal bianca o nera: gusto e design in poco spazio.',
                en: 'Organic, vegan extra virgin olive oil in an elegant 250 ml can, minimal black or white: flavour and design in a small format.',
                de: 'Natives Bio-Olivenöl extra, vegan, in der eleganten 250-ml-Dose in minimalistischem Schwarz oder Weiß: Geschmack und Design im kleinen Format.',
                fr: 'Huile d\'olive vierge extra bio et vegan dans une élégante canette de 250 ml, noire ou blanche : le goût et le design en petit format.',
            },
            pack: { it: 'Lattina in alluminio, bianca o nera', en: 'Aluminium can, white or black', de: 'Aluminiumdose, weiß oder schwarz', fr: 'Canette en aluminium, blanche ou noire' },
            faq: {
                q1: { it: 'La lattina conserva bene l\'olio?', en: 'Does the can keep the oil well?', de: 'Schützt die Dose das Öl gut?', fr: 'La canette conserve-t-elle bien l\'huile ?' },
                a1: {
                    it: 'Sì, l\'alluminio protegge l\'olio completamente dalla luce.',
                    en: 'Yes, aluminium shields the oil completely from light.',
                    de: 'Ja, Aluminium schützt das Öl vollständig vor Licht.',
                    fr: 'Oui, l\'aluminium protège totalement l\'huile de la lumière.',
                },
                q2: { it: 'Posso scegliere il colore?', en: 'Can I choose the colour?', de: 'Kann ich die Farbe wählen?', fr: 'Puis-je choisir la couleur ?' },
                a2: {
                    it: 'Sì, scrivilo nelle note dell\'ordine: è disponibile bianca o nera.',
                    en: 'Yes, just say so in the order notes: it comes in white or black.',
                    de: 'Ja, geben Sie es in den Bestellnotizen an: Es gibt sie in Weiß oder Schwarz.',
                    fr: 'Oui, indiquez-le dans les notes de la commande : blanche ou noire.',
                },
                q3: { it: 'È adatta come bomboniera?', en: 'Does it work as a party favour?', de: 'Eignet sie sich als Gastgeschenk?', fr: 'Convient-elle comme cadeau d\'invités ?' },
                a3: {
                    it: 'Moltissimo: è tra i prodotti più scelti per eventi e ricorrenze.',
                    en: 'Very much so: it is one of our most popular choices for events and celebrations.',
                    de: 'Sehr gut: Sie gehört zu unseren beliebtesten Produkten für Feiern und Anlässe.',
                    fr: 'Tout à fait : c\'est l\'un de nos produits les plus choisis pour les fêtes et les événements.',
                },
            },
        },

        spray: {
            card: {
                it: 'Spray da 100 ml, dosi precise',
                en: '100 ml spray, precise portions',
                de: '100-ml-Spray, genau dosiert',
                fr: 'Spray de 100 ml, dosage précis',
            },
            tagline: { it: 'Pratico', en: 'Handy', de: 'Praktisch', fr: 'Pratique' },
            title: {
                it: 'Olio EVO siciliano bio spray 100 ml',
                en: 'Organic Sicilian olive oil spray, 100 ml',
                de: 'Bio-Olivenöl-Spray aus Sizilien, 100 ml',
                fr: 'Huile d\'olive bio en spray, 100 ml',
            },
            intro: {
                it: 'Olio extravergine biologico e vegano in pratico spray da 100 ml: per ungere le teglie, condire l\'insalata o rifinire i piatti, senza sprechi.',
                en: 'Organic, vegan extra virgin olive oil in a handy 100 ml spray: for greasing trays, dressing salads or finishing dishes, with nothing wasted.',
                de: 'Natives Bio-Olivenöl extra, vegan, als praktisches 100-ml-Spray: zum Einfetten von Blechen, für Salate oder den letzten Schliff – ohne Verschwendung.',
                fr: 'Huile d\'olive vierge extra bio et vegan en spray pratique de 100 ml : pour huiler les plats, assaisonner la salade ou finir un plat, sans gaspiller.',
            },
            pack: { it: 'Flacone spray senza gas propellenti', en: 'Spray bottle, no propellant gas', de: 'Sprühflasche ohne Treibgas', fr: 'Flacon spray sans gaz propulseur' },
            faq: {
                q1: { it: 'Come funziona lo spray?', en: 'How does the spray work?', de: 'Wie funktioniert das Spray?', fr: 'Comment fonctionne le spray ?' },
                a1: {
                    it: 'Un sistema a pressione nebulizza finemente l\'olio, senza gas propellenti.',
                    en: 'A pressure system releases a fine mist of oil, with no propellant gas.',
                    de: 'Ein Drucksystem zerstäubt das Öl fein, ganz ohne Treibgas.',
                    fr: 'Un système à pression diffuse finement l\'huile, sans gaz propulseur.',
                },
                q2: { it: 'Si può ricaricare?', en: 'Can it be refilled?', de: 'Kann man es nachfüllen?', fr: 'Peut-on le recharger ?' },
                a2: {
                    it: 'No, il flacone è sigillato per garantire igiene e qualità costante.',
                    en: 'No, the bottle is sealed to guarantee hygiene and consistent quality.',
                    de: 'Nein, die Flasche ist versiegelt, um Hygiene und gleichbleibende Qualität zu sichern.',
                    fr: 'Non, le flacon est scellé pour garantir l\'hygiène et une qualité constante.',
                },
                q3: { it: 'È utile per chi sta a dieta?', en: 'Is it useful if I am watching my diet?', de: 'Hilft es beim bewussten Essen?', fr: 'Est-ce utile pour surveiller sa ligne ?' },
                a3: {
                    it: 'Sì, permette di dosare con precisione quanto olio si usa.',
                    en: 'Yes, it lets you measure exactly how much oil you use.',
                    de: 'Ja, Sie dosieren genau, wie viel Öl Sie verwenden.',
                    fr: 'Oui, il permet de doser précisément la quantité d\'huile utilisée.',
                },
            },
        },

        'confezione-regalo': {
            card: {
                it: 'Fino a 4 bottiglie in una scatola elegante',
                en: 'Up to 4 bottles in an elegant box',
                de: 'Bis zu 4 Flaschen in edler Box',
                fr: 'Jusqu\'à 4 bouteilles dans un bel écrin',
            },
        },
    },
};
