// Text of the FAQ page (/faq.html and its translations). {italy}, {free}, {europe} and {world} are the
// shipping rates of public/js/shipping.js, filled in by page.mjs.

export default {
    faqPage: {
        meta: {
            title: {
                it: 'FAQ: ordini, spedizioni e conservazione | l\'Olio di Valeria',
                en: 'FAQ: orders, shipping and storage | l\'Olio di Valeria',
                de: 'FAQ: Bestellung, Versand und Lagerung | l\'Olio di Valeria',
                fr: 'FAQ : commande, livraison, conservation | l\'Olio di Valeria',
            },
            description: {
                it: 'Risposte su spedizioni in Italia, Europa e nel mondo, tempi di consegna, pagamenti, conservazione dell\'olio extravergine e visite all\'azienda.',
                en: 'Answers on shipping to Italy, Europe and worldwide, delivery times, payment, storing extra virgin olive oil and visiting our farm in Sicily.',
                de: 'Antworten zu Versand nach Italien, Europa und weltweit, Lieferzeiten, Zahlung, Lagerung von nativem Olivenöl extra und Besuchen im Betrieb.',
                fr: 'Réponses sur la livraison en Italie, en Europe et dans le monde, les délais, le paiement, la conservation de l\'huile d\'olive vierge extra et les visites.',
            },
        },
        title: { it: 'Domande frequenti', en: 'Frequently asked questions', de: 'Häufige Fragen', fr: 'Questions fréquentes' },
        lead: {
            it: 'Spedizioni, pagamenti, conservazione dell\'olio e visite in azienda: qui trovi le risposte alle domande che ci fate più spesso.',
            en: 'Shipping, payment, storing your oil and visiting the farm: here are the answers to the questions we\'re asked most often.',
            de: 'Versand, Zahlung, Lagerung des Öls und Besuche im Betrieb: Hier finden Sie Antworten auf die Fragen, die uns am häufigsten gestellt werden.',
            fr: 'Livraison, paiement, conservation de l\'huile et visites de l\'exploitation : voici les réponses aux questions que l\'on nous pose le plus souvent.',
        },
        orders: {
            title: { it: 'Ordini e spedizioni', en: 'Orders and shipping', de: 'Bestellung und Versand', fr: 'Commandes et livraison' },
            note: {
                it: 'Le tariffe di spedizione valgono per ordine, non per bottiglia.',
                en: 'Shipping rates are per order, not per bottle.',
                de: 'Die Versandkosten gelten pro Bestellung, nicht pro Flasche.',
                fr: 'Les frais de livraison s\'entendent par commande, et non par bouteille.',
            },
            more: { it: 'Vai allo shop', en: 'Go to the shop', de: 'Zum Shop', fr: 'Voir la boutique' },
            shipping: {
                q: {
                    it: 'Quanto costa la spedizione e dove spedite?',
                    en: 'How much is shipping, and where do you deliver?',
                    de: 'Was kostet der Versand und wohin liefern Sie?',
                    fr: 'Combien coûte la livraison et où livrez-vous ?',
                },
                a: {
                    it: 'Spediamo in tutta Italia a {italy}, gratis per ordini da {free}, in Europa a {europe} e nel resto del mondo a {world}. Per i paesi fuori dall\'Unione Europea possono essere applicati dazi doganali.',
                    en: 'We ship throughout Italy for {italy}, free on orders of {free} or more, to the rest of Europe for {europe} and to the rest of the world for {world}. Customs duties may apply in countries outside the European Union.',
                    de: 'Innerhalb Italiens kostet der Versand {italy} und ist ab {free} Bestellwert kostenlos; ins übrige Europa zahlen Sie {europe}, in den Rest der Welt {world}. In Ländern außerhalb der Europäischen Union können Zölle anfallen.',
                    fr: 'En Italie, la livraison coûte {italy} et elle est offerte dès {free} d\'achat ; vers le reste de l\'Europe, elle coûte {europe}, et {world} pour le reste du monde. Des droits de douane peuvent s\'appliquer hors de l\'Union européenne.',
                },
            },
            delivery: {
                q: {
                    it: 'Quando riceverò il mio ordine?',
                    en: 'When will my order arrive?',
                    de: 'Wann kommt meine Bestellung an?',
                    fr: 'Quand vais-je recevoir ma commande ?',
                },
                a: {
                    it: 'Prepariamo gli ordini entro 1–2 giorni lavorativi; in Italia la consegna richiede di solito 3–5 giorni lavorativi. Se paghi con bonifico, l\'ordine parte quando riceviamo il pagamento.',
                    en: 'We prepare orders within 1–2 working days, and delivery within Italy usually takes 3–5 working days. If you pay by bank transfer, your order ships once we receive the payment.',
                    de: 'Wir bereiten Bestellungen innerhalb von 1–2 Werktagen vor; innerhalb Italiens dauert die Zustellung in der Regel 3–5 Werktage. Bei Zahlung per Überweisung versenden wir, sobald Ihre Zahlung eingegangen ist.',
                    fr: 'Nous préparons les commandes sous 1 à 2 jours ouvrés ; en Italie, la livraison prend généralement 3 à 5 jours ouvrés. Si vous payez par virement, la commande part dès réception du paiement.',
                },
            },
            payment: {
                q: { it: 'Come posso pagare?', en: 'How can I pay?', de: 'Wie kann ich bezahlen?', fr: 'Comment puis-je payer ?' },
                a: {
                    it: 'Con carta tramite Stripe oppure con bonifico bancario: scegli il metodo al checkout. Se paghi con bonifico, indica il numero d\'ordine nella causale.',
                    en: 'By card through Stripe or by bank transfer: you choose at checkout. If you pay by transfer, please put your order number in the payment reference.',
                    de: 'Per Karte über Stripe oder per Banküberweisung – Sie wählen an der Kasse. Bei einer Überweisung geben Sie bitte Ihre Bestellnummer als Verwendungszweck an.',
                    fr: 'Par carte via Stripe ou par virement bancaire : vous choisissez au moment de payer. Pour un virement, indiquez votre numéro de commande dans le libellé.',
                },
            },
            damaged: {
                q: {
                    it: 'L\'ordine è arrivato danneggiato: cosa faccio?',
                    en: 'My order arrived damaged. What should I do?',
                    de: 'Meine Bestellung ist beschädigt angekommen. Was tun?',
                    fr: 'Ma commande est arrivée abîmée : que faire ?',
                },
                a: {
                    it: '<a href="/contatti.html">Contattaci</a> subito e mandaci le foto del danno: sostituiremo gratuitamente il prodotto nel più breve tempo possibile.',
                    en: '<a href="/contatti.html">Contact us</a> straight away and send us photos of the damage: we\'ll replace the product free of charge as quickly as we can.',
                    de: '<a href="/contatti.html">Melden Sie sich</a> bitte sofort bei uns und schicken Sie uns Fotos des Schadens: Wir ersetzen das Produkt kostenlos und so schnell wie möglich.',
                    fr: '<a href="/contatti.html">Contactez-nous</a> tout de suite en nous envoyant des photos des dégâts : nous remplacerons le produit gratuitement, dans les meilleurs délais.',
                },
            },
            forgot: {
                q: {
                    it: 'Ho dimenticato un prodotto: posso aggiungerlo all\'ordine?',
                    en: 'I forgot something. Can I add it to my order?',
                    de: 'Ich habe etwas vergessen. Kann ich es noch hinzufügen?',
                    fr: 'J\'ai oublié un produit : puis-je l\'ajouter à ma commande ?',
                },
                a: {
                    it: 'Sì, se l\'ordine non è ancora partito: scrivici o chiamaci e lo aggiungiamo. Se è già stato spedito, serve un nuovo ordine.',
                    en: 'Yes, as long as it hasn\'t shipped yet: write or call us and we\'ll add it. Once the order has shipped, you\'ll need to place a new one.',
                    de: 'Ja, solange die Bestellung noch nicht verschickt ist: Schreiben Sie uns oder rufen Sie an, dann ergänzen wir sie. Ist sie bereits unterwegs, geben Sie bitte eine neue Bestellung auf.',
                    fr: 'Oui, tant qu\'elle n\'est pas encore partie : écrivez-nous ou appelez-nous et nous l\'ajoutons. Si elle a déjà été expédiée, il faudra passer une nouvelle commande.',
                },
            },
            gift: {
                q: {
                    it: 'Posso regalare il vostro olio?',
                    en: 'Can I send your oil as a gift?',
                    de: 'Kann ich Ihr Öl verschenken?',
                    fr: 'Puis-je offrir votre huile ?',
                },
                a: {
                    it: 'Certo: nella pagina <a href="/prodotto-confezione-regalo.html">Confezione regalo</a> componi la tua scatola con fino a quattro bottiglie. Per un biglietto d\'auguri, scrivi il messaggio nel campo «Note ordine» al checkout e lo mettiamo nel pacco.',
                    en: 'Of course. On the <a href="/prodotto-confezione-regalo.html">gift box</a> page you can fill a box with up to four bottles. For a greeting card, write your message in the “Order notes” field at checkout and we\'ll put it in the parcel.',
                    de: 'Gern. Auf der Seite <a href="/prodotto-confezione-regalo.html">Geschenkbox</a> stellen Sie eine Box mit bis zu vier Flaschen zusammen. Für eine Grußkarte schreiben Sie Ihre Nachricht an der Kasse in das Feld „Bestellnotizen“ – wir legen sie dem Paket bei.',
                    fr: 'Bien sûr. Sur la page <a href="/prodotto-confezione-regalo.html">Coffret cadeau</a>, composez un coffret de quatre bouteilles maximum. Pour un mot d\'accompagnement, écrivez votre message dans le champ « Notes de commande » au moment de payer : nous le glisserons dans le colis.',
                },
            },
        },
        products: {
            title: { it: 'L\'olio e la sua conservazione', en: 'The oil and how to store it', de: 'Das Öl und seine Lagerung', fr: 'L\'huile et sa conservation' },
            more: { it: 'Come nasce il nostro olio', en: 'How our oil is made', de: 'So entsteht unser Öl', fr: 'Comment naît notre huile' },
            shelfLife: {
                q: {
                    it: 'L\'olio extravergine scade?',
                    en: 'Does extra virgin olive oil go off?',
                    de: 'Wie lange ist natives Olivenöl extra haltbar?',
                    fr: 'L\'huile d\'olive vierge extra se périme-t-elle ?',
                },
                a: {
                    it: 'Non ha una vera data di scadenza ma un termine minimo di conservazione: conservato bene, il nostro extravergine dà il meglio di sé per 18 mesi dalla produzione. La data «da consumarsi preferibilmente entro» è sempre riportata in etichetta.',
                    en: 'It has no use-by date, only a best-before date: stored well, our extra virgin olive oil is at its best for 18 months from production. The best-before date is always printed on the label.',
                    de: 'Es hat kein Verbrauchsdatum, sondern ein Mindesthaltbarkeitsdatum: Richtig gelagert, schmeckt unser natives Olivenöl extra 18 Monate ab Herstellung am besten. Das Datum steht immer auf dem Etikett.',
                    fr: 'Elle n\'a pas de date limite de consommation, mais une date de durabilité minimale : bien conservée, notre huile d\'olive vierge extra est à son meilleur pendant 18 mois après la production. La mention « à consommer de préférence avant » figure toujours sur l\'étiquette.',
                },
            },
            storage: {
                q: { it: 'Come si conserva l\'olio?', en: 'How should I store the oil?', de: 'Wie lagere ich das Öl richtig?', fr: 'Comment conserver l\'huile ?' },
                a: {
                    it: 'In un luogo fresco e asciutto, al riparo dalla luce diretta, con il tappo ben chiuso. La temperatura ideale è tra 14 e 18 °C: tienilo lontano da fonti di calore e fuori dal frigorifero.',
                    en: 'In a cool, dry place out of direct light, with the cap tightly closed. The ideal temperature is 14–18 °C: keep it away from heat and out of the fridge.',
                    de: 'Kühl und trocken, vor direktem Licht geschützt und gut verschlossen. Ideal sind 14 bis 18 °C: Halten Sie es von Wärmequellen fern und stellen Sie es nicht in den Kühlschrank.',
                    fr: 'Dans un endroit frais et sec, à l\'abri de la lumière directe, bouchon bien fermé. La température idéale se situe entre 14 et 18 °C : évitez les sources de chaleur et le réfrigérateur.',
                },
            },
            organic: {
                q: { it: 'Il vostro olio è biologico?', en: 'Is your olive oil organic?', de: 'Ist Ihr Olivenöl bio?', fr: 'Votre huile est-elle bio ?' },
                a: {
                    it: 'Sì. Il nostro olio extravergine è biologico certificato secondo le norme dell\'Unione Europea, è certificato vegano e la filiera è tracciata con certificazione CSQA. Trovi i dettagli nella pagina <a href="/qualita.html">Qualità</a>.',
                    en: 'Yes. Our extra virgin olive oil is certified organic under EU rules and certified vegan, and its supply chain is traced under CSQA certification. There\'s more on our <a href="/qualita.html">quality</a> page.',
                    de: 'Ja. Unser natives Olivenöl extra ist nach EU-Recht bio-zertifiziert und vegan zertifiziert, und die Lieferkette ist durch CSQA zertifiziert rückverfolgbar. Mehr dazu auf unserer Seite <a href="/qualita.html">Qualität</a>.',
                    fr: 'Oui. Notre huile d\'olive vierge extra est certifiée bio selon la réglementation européenne et certifiée vegan, et toute la filière est tracée grâce à la certification CSQA. Pour en savoir plus, voyez notre page <a href="/qualita.html">Qualité</a>.',
                },
            },
        },
        visits: {
            title: { it: 'Visite e contatti', en: 'Visits and contact', de: 'Besuch und Kontakt', fr: 'Visites et contact' },
            more: { it: 'Come raggiungerci', en: 'How to find us', de: 'So finden Sie uns', fr: 'Comment venir' },
            contact: {
                q: {
                    it: 'Qualcosa non va con il mio ordine: come vi contatto?',
                    en: 'Something\'s wrong with my order. How do I reach you?',
                    de: 'Mit meiner Bestellung stimmt etwas nicht. Wie erreiche ich Sie?',
                    fr: 'Un problème avec ma commande : comment vous joindre ?',
                },
                a: {
                    it: 'Scrivici a info@oliodivaleria.it, chiamaci o mandaci un messaggio su WhatsApp al +39 327 309 8513, oppure usa il modulo della pagina <a href="/contatti.html">Contatti</a>. Ti risponderemo il prima possibile.',
                    en: 'Email us at info@oliodivaleria.it, call or WhatsApp us on +39 327 309 8513, or use the form on our <a href="/contatti.html">contact</a> page. We\'ll get back to you as soon as we can.',
                    de: 'Schreiben Sie uns an info@oliodivaleria.it, rufen Sie an oder schreiben Sie per WhatsApp an +39 327 309 8513 – oder nutzen Sie das Formular auf unserer <a href="/contatti.html">Kontaktseite</a>. Wir antworten so schnell wie möglich.',
                    fr: 'Écrivez-nous à info@oliodivaleria.it, appelez-nous ou envoyez un message WhatsApp au +39 327 309 8513, ou utilisez le formulaire de notre page <a href="/contatti.html">Contact</a>. Nous vous répondrons dans les meilleurs délais.',
                },
            },
            visit: {
                q: {
                    it: 'Posso visitare l\'azienda o acquistare di persona?',
                    en: 'Can I visit the farm or buy in person?',
                    de: 'Kann ich den Betrieb besuchen oder vor Ort kaufen?',
                    fr: 'Puis-je visiter l\'exploitation ou acheter sur place ?',
                },
                a: {
                    it: 'Sì, siamo a San Biagio Platani (AG), nella Valle del Platani. Scrivici su WhatsApp o chiamaci al +39 327 309 8513 per organizzare la visita; le indicazioni sono nella pagina <a href="/dovesiamo.html">Dove siamo</a>.',
                    en: 'Yes. We\'re in San Biagio Platani, in the Platani Valley in the province of Agrigento. Message us on WhatsApp or call +39 327 309 8513 to arrange your visit; directions are on our <a href="/dovesiamo.html">find us</a> page.',
                    de: 'Ja. Sie finden uns in San Biagio Platani im Platani-Tal (Provinz Agrigent). Schreiben Sie uns per WhatsApp oder rufen Sie +39 327 309 8513 an, um Ihren Besuch zu vereinbaren; die Anfahrt finden Sie auf der Seite <a href="/dovesiamo.html">Anfahrt</a>.',
                    fr: 'Oui. Nous sommes à San Biagio Platani, dans la vallée du Platani (province d\'Agrigente). Écrivez-nous sur WhatsApp ou appelez le +39 327 309 8513 pour organiser votre visite ; l\'itinéraire est sur notre page <a href="/dovesiamo.html">Nous trouver</a>.',
                },
            },
            trade: {
                q: {
                    it: 'Fornite ristoranti e negozi?',
                    en: 'Do you supply restaurants and shops?',
                    de: 'Beliefern Sie Restaurants und Geschäfte?',
                    fr: 'Fournissez-vous les restaurants et les commerces ?',
                },
                a: {
                    it: 'Sì. Ristoranti, negozi e rivenditori possono scriverci a info@oliodivaleria.it, oppure scegliere «Collaborazioni e ingrosso» nel modulo della pagina <a href="/contatti.html">Contatti</a>.',
                    en: 'Yes. Restaurants, shops and resellers can email us at info@oliodivaleria.it or choose “Partnerships and wholesale” in the form on our <a href="/contatti.html">contact</a> page.',
                    de: 'Ja. Restaurants, Geschäfte und Wiederverkäufer schreiben uns an info@oliodivaleria.it oder wählen im Formular auf unserer <a href="/contatti.html">Kontaktseite</a> „Kooperationen und Großhandel“.',
                    fr: 'Oui. Restaurants, commerces et revendeurs peuvent nous écrire à info@oliodivaleria.it ou choisir « Partenariats et vente en gros » dans le formulaire de notre page <a href="/contatti.html">Contact</a>.',
                },
            },
        },
        cta: {
            title: { it: 'Non hai trovato la risposta?', en: 'Didn\'t find your answer?', de: 'Keine passende Antwort gefunden?', fr: 'Vous n\'avez pas trouvé votre réponse ?' },
            text: {
                it: 'Scrivici o chiamaci: saremo felici di aiutarti.',
                en: 'Write or call us: we\'ll be glad to help.',
                de: 'Schreiben Sie uns oder rufen Sie an – wir helfen gern.',
                fr: 'Écrivez-nous ou appelez-nous : nous vous aiderons avec plaisir.',
            },
            contact: { it: 'Contattaci', en: 'Contact us', de: 'Kontakt aufnehmen', fr: 'Nous contacter' },
        },
    },
};
