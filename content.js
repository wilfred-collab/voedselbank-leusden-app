// =====================================================================
// INHOUD VAN DE INTAKE-APP
// Alle teksten staan in dit bestand. Wil je een vraag aanpassen of een
// taal toevoegen, dan doe je dat hier. De rest van de app hoeft niet te
// veranderen.
//
// LET OP: dit zijn VOORBEELDVRAGEN met CONCEPTVERTALINGEN. Laat elke
// vertaling nalezen door een moedertaalspreker voordat de app echt
// gebruikt wordt.
// =====================================================================

window.CONTENT = {
  // Talen. "speech" is de taalcode voor de voorleesstem van het toestel.
  // "listen" is de taalcode voor de spraakherkenning als de klant spreekt.
  // "dir" is de schrijfrichting: rtl = van rechts naar links (Arabisch).
  languages: [
    { code: "ar", name: "العربية", dutch: "Arabisch", speech: "ar", listen: "ar-SA", dir: "rtl" },
    { code: "tr", name: "Türkçe", dutch: "Turks", speech: "tr-TR", listen: "tr-TR", dir: "ltr" },
    { code: "en", name: "English", dutch: "Engels", speech: "en-GB", listen: "en-GB", dir: "ltr" },
    { code: "fr", name: "Français", dutch: "Frans", speech: "fr-FR", listen: "fr-FR", dir: "ltr" }
  ],

  welcome: {
    nl: "Welkom bij de Voedselbank. Wij stellen u een aantal vragen over uw gezin, uw inkomen en uw vaste lasten. Deze vragen stellen wij aan iedereen. Uw antwoorden blijven vertrouwelijk. Deze app bewaart niets.",
    ar: "مرحباً بكم في بنك الطعام. سنطرح عليكم بعض الأسئلة عن عائلتكم ودخلكم ومصاريفكم الثابتة. نطرح هذه الأسئلة على الجميع. إجاباتكم تبقى سرية. هذا التطبيق لا يحفظ أي شيء.",
    tr: "Gıda Bankası'na hoş geldiniz. Size aileniz, geliriniz ve sabit giderleriniz hakkında bazı sorular soracağız. Bu soruları herkese soruyoruz. Cevaplarınız gizli kalır. Bu uygulama hiçbir şey kaydetmez.",
    en: "Welcome to the Food Bank. We will ask you some questions about your family, your income and your fixed costs. We ask these questions to everyone. Your answers remain confidential. This app does not save anything.",
    fr: "Bienvenue à la Banque alimentaire. Nous allons vous poser quelques questions sur votre famille, vos revenus et vos charges fixes. Nous posons ces questions à tout le monde. Vos réponses restent confidentielles. Cette application n'enregistre rien."
  },

  // Vaste knoppen die de klant zelf kan gebruiken
  ui: {
    yes:        { nl: "Ja", ar: "نعم", tr: "Evet", en: "Yes", fr: "Oui" },
    no:         { nl: "Nee", ar: "لا", tr: "Hayır", en: "No", fr: "Non" },
    dontKnow:   { nl: "Weet ik niet", ar: "لا أعرف", tr: "Bilmiyorum", en: "I don't know", fr: "Je ne sais pas" },
    notClear:   { nl: "Ik begrijp het niet", ar: "لا أفهم", tr: "Anlamadım", en: "I don't understand", fr: "Je ne comprends pas" },
    tell:       { nl: "Vertel het of wijs het aan.", ar: "أخبرونا أو أشيروا إليه.", tr: "Anlatın veya gösterin.", en: "Tell us or point to it.", fr: "Dites-le ou montrez-le." },
    showOrTell: { nl: "Laat het papier zien of vertel het.", ar: "أظهروا الورقة أو أخبرونا.", tr: "Belgeyi gösterin veya anlatın.", en: "Show the paper or tell us.", fr: "Montrez le document ou dites-le-nous." }
  },

  // Onderwerpen met vragen.
  // type: "yesno"  = ja / nee / weet ik niet
  //       "count"  = een aantal van 0 tot 10
  //       "choice" = keuze uit opties
  //       "free"   = klant laat een papier zien of vertelt; de intaker noteert
  //       "open"   = klant vertelt of wijst aan; de intaker noteert
  //       "info"   = mededeling, geen antwoord nodig
  topics: [
    {
      id: "kennismaken",
      title: { nl: "Kennismaken", ar: "التعارف", tr: "Tanışma", en: "Getting to know you", fr: "Faire connaissance" },
      questions: [
        {
          id: "k1", type: "open",
          text: { nl: "Kunt u mij vertellen hoe u heet?", ar: "هل يمكنكم أن تخبروني ما اسمكم؟", tr: "Bana adınızı söyleyebilir misiniz?", en: "Could you tell me your name?", fr: "Pouvez-vous me dire comment vous vous appelez ?" }
        },
        {
          id: "k2", type: "yesno",
          text: { nl: "Heeft u een legitimatie bij u?", ar: "هل معكم إثبات هوية؟", tr: "Yanınızda kimliğiniz var mı?", en: "Do you have an ID with you?", fr: "Avez-vous une pièce d'identité sur vous ?" }
        },
        {
          id: "k3", type: "open",
          text: { nl: "Uit welk land komt u?", ar: "من أي بلد أنتم؟", tr: "Hangi ülkedensiniz?", en: "Which country are you from?", fr: "De quel pays venez-vous ?" }
        }
      ]
    },
    {
      id: "gezin",
      title: { nl: "Gezin", ar: "العائلة", tr: "Aile", en: "Family", fr: "Famille" },
      questions: [
        {
          id: "g1", type: "count",
          text: { nl: "Hoeveel volwassenen wonen er in uw huis?", ar: "كم عدد البالغين الذين يعيشون في منزلكم؟", tr: "Evinizde kaç yetişkin yaşıyor?", en: "How many adults live in your home?", fr: "Combien d'adultes vivent dans votre logement ?" }
        },
        {
          id: "g2", type: "count",
          text: { nl: "Hoeveel kinderen jonger dan 18 jaar wonen er in uw huis?", ar: "كم عدد الأطفال الذين تقل أعمارهم عن 18 عاماً ويعيشون في منزلكم؟", tr: "Evinizde 18 yaşından küçük kaç çocuk yaşıyor?", en: "How many children under 18 live in your home?", fr: "Combien d'enfants de moins de 18 ans vivent dans votre logement ?" }
        },
        {
          id: "g3", type: "choice",
          text: { nl: "Wat is uw gezinssituatie?", ar: "ما هو وضعكم العائلي؟", tr: "Medeni durumunuz nedir?", en: "What is your family situation?", fr: "Quelle est votre situation familiale ?" },
          options: [
            { nl: "Getrouwd", ar: "متزوج/ة", tr: "Evli", en: "Married", fr: "Marié(e)" },
            { nl: "Samenwonend", ar: "أعيش مع شريك", tr: "Partnerle birlikte", en: "Living together", fr: "En couple" },
            { nl: "Alleenstaand", ar: "أعزب/عزباء", tr: "Bekâr", en: "Single", fr: "Célibataire" },
            { nl: "Gescheiden", ar: "مطلق/ة", tr: "Boşanmış", en: "Divorced", fr: "Divorcé(e)" },
            { nl: "Weduwe of weduwnaar", ar: "أرمل/ة", tr: "Dul", en: "Widowed", fr: "Veuf ou veuve" }
          ]
        }
      ]
    },
    {
      id: "wonen",
      title: { nl: "Wonen", ar: "السكن", tr: "Konut", en: "Housing", fr: "Logement" },
      questions: [
        {
          id: "w1", type: "yesno",
          text: { nl: "Huurt u uw huis?", ar: "هل تستأجرون منزلكم؟", tr: "Evinizi kiralıyor musunuz?", en: "Do you rent your home?", fr: "Êtes-vous locataire de votre logement ?" }
        },
        {
          id: "w2", type: "free",
          text: { nl: "Hoeveel huur betaalt u per maand? U mag het papier van de huur laten zien.", ar: "كم تدفعون إيجاراً في الشهر؟ يمكنكم إظهار ورقة الإيجار.", tr: "Ayda ne kadar kira ödüyorsunuz? Kira belgesini gösterebilirsiniz.", en: "How much rent do you pay per month? You may show the rent paper.", fr: "Combien de loyer payez-vous par mois ? Vous pouvez montrer le document du loyer." }
        },
        {
          id: "w3", type: "yesno",
          text: { nl: "Krijgt u huurtoeslag?", ar: "هل تحصلون على إعانة الإيجار (huurtoeslag)؟", tr: "Kira yardımı (huurtoeslag) alıyor musunuz?", en: "Do you receive rent benefit (huurtoeslag)?", fr: "Recevez-vous une allocation logement (huurtoeslag) ?" }
        }
      ]
    },
    {
      id: "inkomen",
      title: { nl: "Inkomen", ar: "الدخل", tr: "Gelir", en: "Income", fr: "Revenus" },
      questions: [
        {
          id: "i1", type: "choice",
          text: { nl: "Waar komt uw inkomen vandaan?", ar: "من أين يأتي دخلكم؟", tr: "Geliriniz nereden geliyor?", en: "Where does your income come from?", fr: "D'où viennent vos revenus ?" },
          options: [
            { nl: "Uitkering", ar: "إعانة اجتماعية (uitkering)", tr: "Sosyal yardım (uitkering)", en: "Benefits (uitkering)", fr: "Allocation (uitkering)" },
            { nl: "Werk", ar: "عمل", tr: "İş", en: "Work", fr: "Travail" },
            { nl: "Geen inkomen", ar: "لا يوجد دخل", tr: "Gelir yok", en: "No income", fr: "Pas de revenus" },
            { nl: "Anders", ar: "أخرى", tr: "Diğer", en: "Other", fr: "Autre" }
          ]
        },
        {
          id: "i2", type: "yesno",
          text: { nl: "Heeft u een bankafschrift van de laatste maand bij u?", ar: "هل معكم كشف حساب بنكي للشهر الأخير؟", tr: "Yanınızda son ayın banka hesap özeti var mı?", en: "Do you have a bank statement from the last month with you?", fr: "Avez-vous sur vous un relevé bancaire du dernier mois ?" }
        },
        {
          id: "i3", type: "yesno",
          text: { nl: "Krijgt u kinderbijslag of kindgebonden budget?", ar: "هل تحصلون على إعانة الأطفال (kinderbijslag) أو الميزانية المرتبطة بالأطفال (kindgebonden budget)؟", tr: "Çocuk parası (kinderbijslag) veya çocuk bütçesi (kindgebonden budget) alıyor musunuz?", en: "Do you receive child benefit (kinderbijslag) or child budget (kindgebonden budget)?", fr: "Recevez-vous des allocations familiales (kinderbijslag) ou le budget enfant (kindgebonden budget) ?" }
        }
      ]
    },
    {
      id: "lasten",
      title: { nl: "Vaste lasten en schulden", ar: "المصاريف الثابتة والديون", tr: "Sabit giderler ve borçlar", en: "Fixed costs and debts", fr: "Charges fixes et dettes" },
      questions: [
        {
          id: "v1", type: "yesno",
          text: { nl: "Heeft u schulden?", ar: "هل عليكم ديون؟", tr: "Borcunuz var mı?", en: "Do you have debts?", fr: "Avez-vous des dettes ?" }
        },
        {
          id: "v2", type: "yesno",
          text: { nl: "Krijgt u hulp bij uw geldzaken, bijvoorbeeld van schuldhulpverlening of VluchtelingenWerk?", ar: "هل تحصلون على مساعدة في أموركم المالية، مثلاً من خدمة مساعدة الديون أو من منظمة VluchtelingenWerk؟", tr: "Para işlerinizde yardım alıyor musunuz, örneğin borç danışmanlığından veya VluchtelingenWerk'ten?", en: "Do you get help with your finances, for example from debt counselling or VluchtelingenWerk?", fr: "Recevez-vous de l'aide pour vos finances, par exemple d'un service d'aide aux dettes ou de VluchtelingenWerk ?" }
        },
        {
          id: "v3", type: "yesno",
          text: { nl: "Heeft u een zorgverzekering?", ar: "هل لديكم تأمين صحي؟", tr: "Sağlık sigortanız var mı?", en: "Do you have health insurance?", fr: "Avez-vous une assurance maladie ?" }
        },
        {
          id: "v4", type: "free",
          text: { nl: "Heeft u nog een vraag voor ons?", ar: "هل لديكم سؤال لنا؟", tr: "Bize sormak istediğiniz bir şey var mı?", en: "Do you have a question for us?", fr: "Avez-vous une question pour nous ?" }
        }
      ]
    },
    {
      id: "eten",
      title: { nl: "Eten en wensen", ar: "الطعام والرغبات", tr: "Yemek ve istekler", en: "Food and wishes", fr: "Nourriture et souhaits" },
      questions: [
        {
          id: "e1", type: "open",
          text: { nl: "Wat vindt u lekker?", ar: "ما هو الطعام الذي تحبونه؟", tr: "Ne yemekten hoşlanırsınız?", en: "What food do you like?", fr: "Qu'est-ce que vous aimez manger ?" }
        },
        {
          id: "e2", type: "open",
          text: { nl: "Wat mag u wel eten en wat niet? Bijvoorbeeld vanwege uw geloof of uw gezondheid.", ar: "ما الذي يُسمح لكم بأكله وما الذي لا يُسمح؟ مثلاً بسبب دينكم أو صحتكم.", tr: "Neleri yiyebilirsiniz, neleri yiyemezsiniz? Örneğin dininiz veya sağlığınız nedeniyle.", en: "What are you allowed to eat and what not? For example because of your religion or your health.", fr: "Qu'est-ce que vous pouvez manger et qu'est-ce que vous ne pouvez pas manger ? Par exemple à cause de votre religion ou de votre santé." }
        },
        {
          id: "e3", type: "yesno",
          text: { nl: "Heeft u of iemand in uw gezin een voedselallergie?", ar: "هل لديكم أو لدى أحد أفراد عائلتكم حساسية من طعام؟", tr: "Sizde veya ailenizden birinde gıda alerjisi var mı?", en: "Do you or someone in your family have a food allergy?", fr: "Vous ou quelqu'un de votre famille avez-vous une allergie alimentaire ?" }
        },
        {
          id: "e4", type: "info",
          text: { nl: "Wilt u iets uit het pakket niet hebben? Dan mag u dat hier achterlaten.", ar: "إذا كان هناك شيء في الطرد لا تريدونه، يمكنكم تركه هنا.", tr: "Paketteki bir şeyi istemiyorsanız, burada bırakabilirsiniz.", en: "If there is something in the package you do not want, you may leave it here.", fr: "Si vous ne voulez pas quelque chose du colis, vous pouvez le laisser ici." }
        }
      ]
    }
  ],

  // =====================================================================
  // BALIE: zinnen voor de uitgifte op vrijdagochtend.
  // Zelfde opbouw als de intake. Extra type: "write" = de klant typt zijn
  // naam in Europese (Latijnse) letters. Die naam wordt nergens bewaard.
  // =====================================================================
  balie: {
    welcome: {
      nl: "Goedemorgen, welkom bij de Voedselbank. Wij helpen u zo. Deze app bewaart niets.",
      ar: "صباح الخير، مرحباً بكم في بنك الطعام. سنساعدكم بعد قليل. هذا التطبيق لا يحفظ أي شيء.",
      tr: "Günaydın, Gıda Bankası'na hoş geldiniz. Birazdan size yardım edeceğiz. Bu uygulama hiçbir şey kaydetmez.",
      en: "Good morning, welcome to the Food Bank. We will help you in a moment. This app does not save anything.",
      fr: "Bonjour, bienvenue à la Banque alimentaire. Nous allons vous aider dans un instant. Cette application n'enregistre rien."
    },
    topics: [
      {
        id: "aanmelden",
        title: { nl: "Aanmelden", ar: "التسجيل", tr: "Kayıt", en: "Check-in", fr: "Accueil" },
        questions: [
          {
            id: "b3", type: "open",
            text: { nl: "Wat is uw naam?", ar: "ما اسمكم؟", tr: "Adınız nedir?", en: "What is your name?", fr: "Comment vous appelez-vous ?" }
          },
          {
            id: "b1", type: "yesno",
            text: { nl: "Heeft u uw legitimatie bij u? Bijvoorbeeld een paspoort, ID-kaart of verblijfspas.", ar: "هل معكم إثبات الهوية؟ مثلاً جواز السفر أو بطاقة الهوية أو بطاقة الإقامة.", tr: "Yanınızda kimliğiniz var mı? Örneğin pasaport, kimlik kartı veya oturma izni kartı.", en: "Do you have your ID with you? For example a passport, ID card or residence permit.", fr: "Avez-vous une pièce d'identité sur vous ? Par exemple un passeport, une carte d'identité ou un titre de séjour." }
          },
          {
            id: "b2", type: "info",
            text: { nl: "Mag ik uw legitimatie even zien?", ar: "هل يمكنني رؤية إثبات هويتكم من فضلكم؟", tr: "Kimliğinize bakabilir miyim lütfen?", en: "May I see your ID, please?", fr: "Puis-je voir votre pièce d'identité, s'il vous plaît ?" }
          },
          {
            id: "b4", type: "write",
            text: { nl: "Wilt u uw naam hier opschrijven in Europese letters? Eerst uw voornaam, dan uw achternaam.", ar: "هل يمكنكم كتابة اسمكم هنا بالحروف اللاتينية؟ أولاً الاسم الأول، ثم اسم العائلة.", tr: "Adınızı buraya Latin harfleriyle yazabilir misiniz? Önce adınızı, sonra soyadınızı.", en: "Could you write your name here in Latin letters? First your first name, then your surname.", fr: "Pouvez-vous écrire votre nom ici en lettres latines ? D'abord votre prénom, puis votre nom de famille." }
          },
          {
            id: "b5", type: "yesno",
            text: { nl: "Is dit uw achternaam?", ar: "هل هذا اسم عائلتكم؟", tr: "Bu sizin soyadınız mı?", en: "Is this your surname?", fr: "Est-ce votre nom de famille ?" }
          },
          {
            id: "b6", type: "count",
            text: { nl: "Voor hoeveel personen haalt u vandaag eten op?", ar: "لكم شخصاً تستلمون الطعام اليوم؟", tr: "Bugün kaç kişi için yiyecek alıyorsunuz?", en: "How many people are you collecting food for today?", fr: "Pour combien de personnes venez-vous chercher de la nourriture aujourd'hui ?" }
          },
          {
            id: "b7", type: "yesno",
            text: { nl: "Haalt u het pakket op voor iemand anders?", ar: "هل تستلمون الطرد لشخص آخر؟", tr: "Paketi başka biri için mi alıyorsunuz?", en: "Are you collecting the package for someone else?", fr: "Venez-vous chercher le colis pour quelqu'un d'autre ?" }
          }
        ]
      },
      {
        id: "ophalen",
        title: { nl: "Ophalen", ar: "الاستلام", tr: "Teslim alma", en: "Collecting", fr: "Retrait" },
        questions: [
          {
            id: "b8", type: "choice",
            text: { nl: "Heeft u de zwarte tas meegenomen of heeft u een eigen tas meegenomen?", ar: "هل أحضرتم الحقيبة السوداء أم أحضرتم حقيبتكم الخاصة؟", tr: "Siyah çantayı mı getirdiniz, yoksa kendi çantanızı mı?", en: "Did you bring the black bag, or did you bring your own bag?", fr: "Avez-vous apporté le sac noir ou avez-vous apporté votre propre sac ?" },
            options: [
              { nl: "Zwarte tas", ar: "الحقيبة السوداء", tr: "Siyah çanta", en: "Black bag", fr: "Sac noir" },
              { nl: "Eigen tas", ar: "حقيبتي الخاصة", tr: "Kendi çantam", en: "My own bag", fr: "Mon propre sac" },
              { nl: "Geen tas", ar: "لا توجد حقيبة", tr: "Çanta yok", en: "No bag", fr: "Pas de sac" }
            ]
          },
          {
            id: "b11", type: "info",
            text: { nl: "U staat vandaag niet op onze lijst. Wij zoeken het voor u uit. Een moment alstublieft.", ar: "اسمكم ليس على قائمتنا اليوم. سنتحقق من الأمر. لحظة من فضلكم.", tr: "Bugün listemizde yoksunuz. Bunu sizin için araştıracağız. Bir dakika lütfen.", en: "You are not on our list today. We will look into it for you. One moment, please.", fr: "Vous n'êtes pas sur notre liste aujourd'hui. Nous allons vérifier pour vous. Un instant, s'il vous plaît." }
          },
          {
            id: "b12", type: "info",
            text: { nl: "Wilt u iets uit het pakket niet hebben? Dan mag u dat hier achterlaten.", ar: "إذا كان هناك شيء في الطرد لا تريدونه، يمكنكم تركه هنا.", tr: "Paketteki bir şeyi istemiyorsanız, burada bırakabilirsiniz.", en: "If there is something in the package you do not want, you may leave it here.", fr: "Si vous ne voulez pas quelque chose du colis, vous pouvez le laisser ici." }
          }
        ]
      },
      {
        id: "afscheid",
        title: { nl: "Afscheid", ar: "الوداع", tr: "Vedalaşma", en: "Goodbye", fr: "Au revoir" },
        questions: [
          {
            id: "b13", type: "yesno", klantVraag: true,
            text: { nl: "Heeft u nog een andere vraag?", ar: "هل لديكم سؤال آخر؟", tr: "Başka bir sorunuz var mı?", en: "Do you have any other questions?", fr: "Avez-vous une autre question ?" }
          },
          {
            id: "b14", type: "info",
            text: { nl: "Volgende week vrijdag bent u weer welkom, tussen 10.00 en 12.30 uur.", ar: "أنتم مرحب بكم مجدداً يوم الجمعة القادم، بين الساعة العاشرة والساعة الثانية عشرة والنصف.", tr: "Gelecek cuma yine bekleriz, saat 10:00 ile 12:30 arasında.", en: "You are welcome again next Friday, between 10:00 and 12:30.", fr: "Vous êtes à nouveau le bienvenu vendredi prochain, entre 10 h et 12 h 30." }
          },
          {
            id: "b15", type: "info",
            text: { nl: "Dank u wel en een fijne dag.", ar: "شكراً لكم، ونتمنى لكم يوماً سعيداً.", tr: "Teşekkürler, iyi günler.", en: "Thank you and have a nice day.", fr: "Merci et bonne journée." }
          }
        ]
      }
    ]
  },

  // Hulpzinnen voor de intaker
  phrases: [
    { nl: "Een moment alstublieft.", ar: "لحظة من فضلكم.", tr: "Bir dakika lütfen.", en: "One moment, please.", fr: "Un instant, s'il vous plaît." },
    { nl: "Begrijpt u de vraag?", ar: "هل فهمتم السؤال؟", tr: "Soruyu anladınız mı?", en: "Do you understand the question?", fr: "Comprenez-vous la question ?" },
    { nl: "Wilt u dit document laten zien?", ar: "هل يمكنكم إظهار هذه الوثيقة؟", tr: "Bu belgeyi gösterebilir misiniz?", en: "Could you show this document?", fr: "Pouvez-vous montrer ce document ?" },
    { nl: "Wilt u iemand bellen die kan helpen vertalen?", ar: "هل تريدون الاتصال بشخص يمكنه المساعدة في الترجمة؟", tr: "Çeviri için yardım edebilecek birini aramak ister misiniz?", en: "Would you like to call someone who can help translate?", fr: "Voulez-vous appeler quelqu'un qui peut aider à traduire ?" },
    { nl: "Dank u wel. We zijn klaar.", ar: "شكراً لكم. انتهينا.", tr: "Teşekkür ederiz. Bitirdik.", en: "Thank you. We are finished.", fr: "Merci. Nous avons terminé." }
  ]
};
