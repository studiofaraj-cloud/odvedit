// Text of "Contatti" (/contatti.html and its translations): the contact form, details, visits, newsletter.
// form.* messages are read by js/contact-form.js from the page (#contact-messages).

export default {
    contact: {
        meta: {
            title: {
                it: 'Contatti: scrivici o chiamaci | l\'Olio di Valeria',
                en: 'Contact us: write or call | l\'Olio di Valeria',
                de: 'Kontakt: schreiben oder anrufen | l\'Olio di Valeria',
                fr: 'Contact : écrivez-nous ou appelez | l\'Olio di Valeria',
            },
            description: {
                it: 'Domande sui nostri oli, ordini, ingrosso o visite in azienda? Scrivici o chiamaci: rispondiamo entro 24 ore. San Biagio Platani (AG), Sicilia.',
                en: 'Questions about our oils, orders, wholesale or farm visits? Write or call us: we reply within 24 hours. San Biagio Platani (AG), Sicily.',
                de: 'Fragen zu unseren Ölen, Bestellungen, Großhandel oder Hofbesuchen? Schreiben oder rufen Sie uns an: Antwort binnen 24 Stunden. Sizilien.',
                fr: 'Des questions sur nos huiles, les commandes, la vente en gros ou les visites ? Écrivez-nous ou appelez : réponse sous 24 heures. Sicile.',
            },
        },
        title: { it: 'Contattaci', en: 'Contact us', de: 'Kontakt', fr: 'Nous contacter' },
        lead: {
            it: 'Domande sui nostri oli, sulla nostra storia o su una collaborazione? Saremo felici di sentirti.',
            en: 'Questions about our oils, our story or working together? We would love to hear from you.',
            de: 'Fragen zu unseren Ölen, unserer Geschichte oder einer Zusammenarbeit? Wir freuen uns auf Ihre Nachricht.',
            fr: 'Des questions sur nos huiles, notre histoire ou une collaboration ? Nous serons ravis de vous lire.',
        },
        form: {
            title: { it: 'Scrivici', en: 'Write to us', de: 'Schreiben Sie uns', fr: 'Écrivez-nous' },
            lead: {
                it: 'Compila il modulo: ti risponderemo il prima possibile, di solito entro 24 ore.',
                en: 'Fill in the form and we will get back to you soon, usually within 24 hours.',
                de: 'Füllen Sie das Formular aus; wir antworten so bald wie möglich, meist innerhalb von 24 Stunden.',
                fr: 'Remplissez le formulaire : nous vous répondrons au plus vite, généralement sous 24 heures.',
            },
            required: { it: 'I campi con * sono obbligatori.', en: 'Fields marked * are required.', de: 'Mit * gekennzeichnete Felder sind Pflichtfelder.', fr: 'Les champs marqués d\'un * sont obligatoires.' },
            name: { it: 'Nome e cognome', en: 'Full name', de: 'Vor- und Nachname', fr: 'Nom et prénom' },
            email: { it: 'Email', en: 'Email', de: 'E-Mail', fr: 'E-mail' },
            phone: { it: 'Telefono', en: 'Phone', de: 'Telefon', fr: 'Téléphone' },
            inquiry: { it: 'Tipo di richiesta', en: 'Type of enquiry', de: 'Art der Anfrage', fr: 'Type de demande' },
            inquiries: {
                general: { it: 'Informazioni generali', en: 'General information', de: 'Allgemeine Informationen', fr: 'Informations générales' },
                orders: { it: 'Ordini e spedizioni', en: 'Orders and shipping', de: 'Bestellungen und Versand', fr: 'Commandes et livraisons' },
                wholesale: { it: 'Collaborazioni e ingrosso', en: 'Partnerships and wholesale', de: 'Kooperationen und Großhandel', fr: 'Partenariats et vente en gros' },
                visits: { it: 'Visite in azienda', en: 'Farm visits', de: 'Hofbesuche', fr: 'Visites de l\'exploitation' },
                other: { it: 'Altro', en: 'Other', de: 'Sonstiges', fr: 'Autre' },
            },
            message: { it: 'Messaggio', en: 'Message', de: 'Nachricht', fr: 'Message' },
            privacy: {
                it: 'Usiamo i tuoi dati solo per risponderti, come spiegato nella <a href="/cookie-e-privacy-policy.html">privacy policy</a>.',
                en: 'We use your details only to reply to you, as explained in our <a href="/cookie-e-privacy-policy.html">privacy policy</a>.',
                de: 'Wir verwenden Ihre Daten nur für die Antwort, wie in der <a href="/cookie-e-privacy-policy.html">Datenschutzerklärung</a> beschrieben.',
                fr: 'Nous utilisons vos données uniquement pour vous répondre, comme expliqué dans la <a href="/cookie-e-privacy-policy.html">politique de confidentialité</a>.',
            },
            send: { it: 'Invia il messaggio', en: 'Send message', de: 'Nachricht senden', fr: 'Envoyer le message' },
            sending: { it: 'Invio in corso…', en: 'Sending…', de: 'Wird gesendet …', fr: 'Envoi en cours…' },
            sent: {
                it: 'Grazie! Il tuo messaggio è arrivato: ti risponderemo presto.',
                en: 'Thank you! Your message has arrived and we will reply soon.',
                de: 'Vielen Dank! Ihre Nachricht ist angekommen, wir antworten bald.',
                fr: 'Merci ! Votre message est bien arrivé, nous vous répondrons bientôt.',
            },
            errors: {
                fix: { it: 'Controlla i campi evidenziati.', en: 'Please check the highlighted fields.', de: 'Bitte prüfen Sie die markierten Felder.', fr: 'Vérifiez les champs signalés.' },
                name: { it: 'Scrivi il tuo nome (almeno 2 lettere).', en: 'Please enter your name (at least 2 letters).', de: 'Bitte geben Sie Ihren Namen ein (mindestens 2 Buchstaben).', fr: 'Indiquez votre nom (au moins 2 lettres).' },
                email: { it: 'Scrivi un indirizzo email valido, ad esempio nome@esempio.it.', en: 'Please enter a valid email address, e.g. name@example.com.', de: 'Bitte geben Sie eine gültige E-Mail-Adresse ein, z. B. name@beispiel.de.', fr: 'Indiquez une adresse e-mail valide, par exemple nom@exemple.fr.' },
                phone: { it: 'Scrivi un numero di telefono valido (almeno 6 cifre).', en: 'Please enter a valid phone number (at least 6 digits).', de: 'Bitte geben Sie eine gültige Telefonnummer ein (mindestens 6 Ziffern).', fr: 'Indiquez un numéro de téléphone valide (au moins 6 chiffres).' },
                message: { it: 'Scrivi il messaggio (almeno 10 caratteri).', en: 'Please write your message (at least 10 characters).', de: 'Bitte schreiben Sie Ihre Nachricht (mindestens 10 Zeichen).', fr: 'Écrivez votre message (au moins 10 caractères).' },
                send: {
                    it: 'Non siamo riusciti a inviare il messaggio. Riprova tra poco, oppure scrivici a info@oliodivaleria.it.',
                    en: 'We could not send your message. Please try again shortly, or email us at info@oliodivaleria.it.',
                    de: 'Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es gleich noch einmal oder schreiben Sie an info@oliodivaleria.it.',
                    fr: 'Votre message n\'a pas pu être envoyé. Réessayez dans un instant ou écrivez-nous à info@oliodivaleria.it.',
                },
                rate: {
                    it: 'Hai inviato troppi messaggi in poco tempo. Riprova tra qualche minuto.',
                    en: 'Too many messages in a short time. Please try again in a few minutes.',
                    de: 'Zu viele Nachrichten in kurzer Zeit. Bitte versuchen Sie es in einigen Minuten erneut.',
                    fr: 'Trop de messages en peu de temps. Réessayez dans quelques minutes.',
                },
            },
        },
        details: {
            email: { it: 'Email', en: 'Email', de: 'E-Mail', fr: 'E-mail' },
            emailNote: { it: 'Rispondiamo entro 24 ore', en: 'We reply within 24 hours', de: 'Antwort binnen 24 Stunden', fr: 'Réponse sous 24 heures' },
            phone: { it: 'Telefono e WhatsApp', en: 'Phone and WhatsApp', de: 'Telefon und WhatsApp', fr: 'Téléphone et WhatsApp' },
            hours: { it: 'Orari', en: 'Opening hours', de: 'Öffnungszeiten', fr: 'Horaires' },
            weekdays: { it: 'Lunedì–venerdì', en: 'Monday–Friday', de: 'Montag–Freitag', fr: 'Lundi–vendredi' },
            saturday: { it: 'Sabato', en: 'Saturday', de: 'Samstag', fr: 'Samedi' },
            sunday: { it: 'Domenica', en: 'Sunday', de: 'Sonntag', fr: 'Dimanche' },
            closed: { it: 'chiuso', en: 'closed', de: 'geschlossen', fr: 'fermé' },
            whatsapp: { it: 'Scrivici su WhatsApp', en: 'Message us on WhatsApp', de: 'Schreiben Sie uns auf WhatsApp', fr: 'Écrivez-nous sur WhatsApp' },
        },
        visit: {
            title: { it: 'Vieni a trovarci', en: 'Come and visit', de: 'Besuchen Sie uns', fr: 'Venez nous voir' },
            text: {
                it: 'L\'azienda è nelle campagne di San Biagio Platani, in provincia di Agrigento, tra colline e uliveti secolari dove produciamo il nostro olio seguendo le tradizioni di famiglia.',
                en: 'The farm lies in the countryside of San Biagio Platani, near Agrigento, among hills and centuries-old olive groves where we make our oil the family way.',
                de: 'Der Betrieb liegt in der Landschaft von San Biagio Platani bei Agrigent, zwischen Hügeln und jahrhundertealten Olivenhainen, wo wir unser Öl nach Familientradition herstellen.',
                fr: 'L\'exploitation se trouve dans la campagne de San Biagio Platani, près d\'Agrigente, parmi les collines et les oliveraies centenaires où nous faisons notre huile selon la tradition familiale.',
            },
            tours: {
                it: '<strong>Visite in azienda:</strong> organizziamo visite guidate per mostrarti come nasce il nostro olio e farti assaggiare i nostri oli. Contattaci per prenotare.',
                en: '<strong>Farm visits:</strong> we offer guided visits to show you how our oil is made and let you taste it. Get in touch to book.',
                de: '<strong>Hofbesuche:</strong> Wir bieten Führungen an, zeigen Ihnen, wie unser Öl entsteht, und lassen Sie es verkosten. Melden Sie sich zur Buchung.',
                fr: '<strong>Visites :</strong> nous organisons des visites guidées pour vous montrer comment naît notre huile et vous la faire goûter. Contactez-nous pour réserver.',
            },
            directions: { it: 'Come raggiungerci', en: 'How to get here', de: 'Anfahrt', fr: 'Comment venir' },
        },
        newsletter: {
            title: { it: 'Resta aggiornato', en: 'Stay in touch', de: 'Bleiben Sie auf dem Laufenden', fr: 'Restez informé' },
            text: {
                it: 'Ricette siciliane, consigli sull\'olio e novità dall\'azienda, direttamente nella tua casella email.',
                en: 'Sicilian recipes, olive oil tips and news from the farm, straight to your inbox.',
                de: 'Sizilianische Rezepte, Tipps rund ums Olivenöl und Neuigkeiten vom Hof – direkt in Ihr Postfach.',
                fr: 'Recettes siciliennes, conseils sur l\'huile et nouvelles de l\'exploitation, directement dans votre boîte mail.',
            },
            label: { it: 'Il tuo indirizzo email', en: 'Your email address', de: 'Ihre E-Mail-Adresse', fr: 'Votre adresse e-mail' },
            subscribe: { it: 'Iscriviti', en: 'Subscribe', de: 'Abonnieren', fr: 'S\'inscrire' },
            done: {
                it: 'Grazie per l\'iscrizione alla newsletter!',
                en: 'Thank you for subscribing to our newsletter!',
                de: 'Vielen Dank für Ihre Anmeldung zum Newsletter!',
                fr: 'Merci pour votre inscription à notre newsletter !',
            },
            follow: { it: 'Seguici anche sui social', en: 'Follow us on social media', de: 'Folgen Sie uns in den sozialen Medien', fr: 'Suivez-nous sur les réseaux sociaux' },
        },
    },
};
