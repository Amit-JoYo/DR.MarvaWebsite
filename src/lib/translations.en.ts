import type { Translations } from "./types";

export const en: Translations = {
  dir: "ltr",
  brand: { full: "Dr. Marva Revivo", short: "Dr. Marva" },
  meta: {
    title: "Dr. Marva Revivo | Aesthetic Medicine with a Natural Approach",
    description:
      "Dr. Marva Revivo aesthetic medicine — facial balancing, PRP, hyaluronic acid and botulinum toxin treatments with a precise, understated clinical approach. Hadera, Tel Aviv and Jerusalem, by appointment.",
    locale: "en_US",
  },
  nav: [
    { href: "#about", label: "About" },
    { href: "#treatments", label: "Treatments" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
  ],
  header: {
    langToggleLabel: "עב | EN",
    langSwitchAria: "מעבר לעברית",
    menuLabel: "Menu",
    cta: "Book a consultation",
  },
  a11y: {
    skipToContent: "Skip to main content",
    mainNavLabel: "Main navigation",
    toolbar: {
      open: "Accessibility menu",
      title: "Accessibility tools",
      close: "Close accessibility menu",
      textSize: "Text size",
      textSizeLevels: ["Default", "Large", "Larger", "Largest"],
      contrast: "High contrast",
      grayscale: "Grayscale",
      links: "Highlight links",
      readableFont: "Readable font",
      pauseMotion: "Stop animations",
      reset: "Reset settings",
      statement: "Accessibility statement",
    },
  },
  stickyBar: {
    label: "Quick contact",
    whatsapp: "Book a consultation",
    call: "Call",
  },
  hero: {
    eyebrow: "Clinical Aesthetic Medicine",
    headline: "Aesthetic Medicine with a Natural Approach",
    philosophyTitle: "My Philosophy",
    philosophy: [
      "True beauty rests on anatomical balance, not exaggeration. Every treatment begins with a deep understanding of facial structure and tissue vitality.",
      "I choose restraint: measured quantities, approved materials only, and a result that still looks like you — refreshed, balanced and well maintained.",
      "The goal is never to change your face, but to preserve its natural expression and nurture the health of your skin over time.",
    ],
    portraitAlt: "Dr. Marva Revivo, physician in aesthetic medicine",
    signature: "Dr. Marva Revivo",
    cta: "Book a consultation",
    secondaryCta: "See results",
    note: "A natural look and a gentle touch. If people can see that you've had something done, it wasn't done right.",
    byline: "Dr. Marva Revivo · MD, Tel Aviv University",
  },
  clinic: {
    heading: "In the clinic",
    subtext:
      "Real treatments, photographed with the patients' written consent. These show the work in progress, not results. Results are shown above.",
    enlargeLabel: "Enlarge photo",
    items: [
      { id: "lips", label: "Lips", alt: "Lip treatment in progress" },
      { id: "jawline", label: "Jawline", alt: "Jawline treatment in progress" },
      { id: "chin", label: "Chin", alt: "Chin treatment in progress" },
      { id: "cheekbones", label: "Cheekbones", alt: "Cheekbone treatment in progress" },
      { id: "neck", label: "Neck & Décolleté", alt: "Neck and décolleté treatment in progress" },
      { id: "prp", label: "PRP for hair", alt: "PRP treatment for hair in progress" },
    ],
  },
  about: {
    heading: "About Dr. Marva",
    story: [
      "I chose aesthetic medicine to make a sense of wholeness and self-confidence available to everyone.",
      "My focus is a natural look and a gentle touch, so that you leave looking like the best version of yourself.",
    ],
    credentialsTitle: "Training and background",
    credentials: [
      {
        title: "Medical degree (MD)",
        detail: "Sackler Faculty of Medicine, Tel Aviv University, four-year program",
      },
      {
        title: "Bachelor's degree in Psychology",
        detail: "University of Haifa",
      },
      {
        title: "Surgery residency",
        detail: "Currently a resident in surgery at Hadassah Ein Kerem Medical Center, Jerusalem",
      },
    ],
    brandsTitle: "Approved brands",
    brandsText: "Trained in, and works with, the brands listed on this site: Dysport, Xeomin, Stylage and Restylane.",
    placesTitle: "Where I see patients",
    places: ["Hadera", "Tel Aviv", "Jerusalem"],
    placesNote: "By prior appointment only.",
  },
  visit: {
    heading: "Your first visit",
    subtext: "No pressure and no surprises. Here is what to expect, from the first conversation to the final result.",
    steps: [
      {
        title: "A conversation",
        body: "We talk about what bothers you and what you would like to change, and look at your face and skin together.",
      },
      {
        title: "A personal plan",
        body: "You get an honest recommendation, including what we advise against, and a clear explanation of your options.",
      },
      {
        title: "Treatment",
        body: "Only when you feel comfortable. It is done gently, in small steps, and we check the result together as we go.",
      },
      {
        title: "Follow-up",
        body: "We explain aftercare, you can ask us anything afterwards, and we plan any follow-up together.",
      },
    ],
  },
  faq: {
    heading: "Questions people often ask",
    subtext: "Straight answers to the things most people want to know before booking.",
    items: [
      {
        question: "Does it hurt?",
        answer:
          "Most people feel only a small pinch or some pressure. Where it helps we use numbing cream, and many fillers contain a numbing ingredient. We go gently and stop if you need a break.",
      },
      {
        question: "Will I look \"done\"?",
        answer:
          "No. The aim is for you to look like yourself, rested and balanced. We work in small amounts, and you can always add a little more later.",
      },
      {
        question: "How much does it cost?",
        answer:
          "The price depends on the treatment and how much is needed. You get a clear price at the consultation, before anything is done.",
      },
      {
        question: "How long do the results last?",
        answer:
          "It depends on the treatment. Botulinum toxin usually lasts about 3 to 4 months, fillers from several months to a year or more, and skin treatments build up over a series of sessions.",
      },
      {
        question: "Is there downtime?",
        answer:
          "Usually very little. Some people have mild redness, swelling or small marks for a few days. We explain what to expect for your specific treatment.",
      },
      {
        question: "Is it safe?",
        answer:
          "Treatments are done by a licensed physician using approved products. Like any medical treatment they carry some risks, which we go through with you at the consultation. In some situations, such as pregnancy, it is best to wait.",
      },
      {
        question: "What if I don't like the result?",
        answer:
          "Hyaluronic acid filler can be dissolved if needed, and botulinum toxin wears off on its own. Tell us as soon as you have a concern and we will look at it together.",
      },
      {
        question: "How do I prepare?",
        answer:
          "Come with clean skin and tell us about any medicines or supplements you take. Before some treatments we ask you to avoid alcohol and certain supplements. We give you specific instructions when you book.",
      },
      {
        question: "How do I book?",
        answer:
          "Message us on WhatsApp, fill in the short form below, or call. We will find a time for your consultation.",
      },
    ],
  },
  results: {
    heading: "Clinical Results",
    subtext:
      "Every tissue responds differently. Each plan is tailored to age, facial structure and skin quality, and the images represent a possible range of outcomes — not a guarantee of an identical result.",
    compareHint: "Hover over an image to see the result, or click to enlarge.",
    beforeLabel: "Before",
    afterLabel: "After",
    enlargeLabel: "Enlarge image",
    pauseLabel: "Pause motion",
    playLabel: "Play motion",
    items: [
      {
        id: "jawline",
        imageAlt: "Jawline treatment result",
        badge: "Jawline",
        title: "Jawline",
        description: "Refining the lower facial contour for a balanced, defined profile.",
      },
      {
        id: "lips",
        imageAlt: "Natural lip sculpting result",
        badge: "Lip Sculpting",
        title: "Natural Lip Sculpting",
        description: "Subtle volume and border definition that preserves the mouth's proportions.",
      },
      {
        id: "wrinkles",
        imageAlt: "Expression line smoothing result",
        badge: "Line Smoothing",
        title: "Expression Line Smoothing",
        description: "Softening forehead, glabellar and crow's feet lines while preserving natural expression.",
      },
      {
        id: "prp",
        imageAlt: "PRP hair treatment result",
        badge: "PRP for Hair",
        title: "Hair Loss Prevention & Regrowth",
        description: "Using the body's own growth factors to slow hair loss and improve hair density.",
      },
      {
        id: "skin-texture",
        imageAlt: "Skin texture improvement result",
        badge: "Skin Texture",
        title: "Skin Texture & Wrinkle Improvement",
        description: "More even, supple and radiant skin through personalized medical treatments.",
      },
    ],
  },
  treatments: {
    heading: "Treatments",
    subtext: "Every treatment is built on a clinical indication and tailored to you. Select a treatment for more details.",
    quickLabels: { session: "Session", downtime: "Downtime", results: "Results" },
    items: [
      {
        icon: "botulinum",
        title: "Botulinum Treatments",
        description: "Softens expression lines on the forehead, between the brows and around the eyes.",
        quick: { session: "15–20 min", downtime: "None", results: "3–4 months" },
        details: {
          overview:
            "A very small amount of botulinum toxin (the same type of treatment many people know as \"Botox\") is placed in specific muscles so they move a little less. When those muscles relax, the lines they cause soften and new lines form more slowly. You can still smile and show expression.",
          howItWorks: [
            "We watch how your face moves when you frown, raise your brows and smile.",
            "A few tiny injections are placed with a very fine needle in the chosen spots.",
            "Most people are done in about 15 minutes, usually without needing numbing.",
          ],
          goodToKnow: [
            "It takes a few days to start working and up to about two weeks to reach its full effect.",
            "For the first few hours, avoid rubbing the area, and skip intense exercise for the rest of the day.",
            "It isn't suitable during pregnancy or breastfeeding, or with certain muscle conditions.",
          ],
          goodFor: ["Forehead lines", "Lines between the brows", "Crow's feet around the eyes"],
          facts: [
            { label: "Session length", value: "About 15 to 20 minutes" },
            { label: "Recovery", value: "No significant downtime; small marks at the injection points fade quickly" },
            { label: "Duration of results", value: "Appear gradually within about a week and usually last around 3 to 4 months" },
          ],
        },
      },
      {
        icon: "cheekbones",
        title: "Cheekbones",
        description: "Restoring support and gentle definition to the middle of the face.",
        quick: { session: "30–45 min", downtime: "A few days", results: "About a year or more" },
        details: {
          overview:
            "The cheekbones give the face its lift and structure. Over time the cheeks can lose volume, and the face can look flatter or more tired. A small amount of hyaluronic acid filler is placed to restore support and lift gently, so the whole face looks fresher and not simply \"filled\".",
          howItWorks: [
            "We look at your face from the front and from the side to see where a little support would help.",
            "Filler is placed in small, precise amounts with a fine needle or a thin, blunt-tipped tube (a cannula).",
            "We check the result together and adjust before finishing.",
          ],
          goodToKnow: [
            "Because the cheeks support the face above and below, a small change here can make the whole face look more rested.",
            "Swelling settles within a few days, and the final look is clearest after about two weeks.",
            "Too much filler looks unnatural, so we go slowly. You can always add a little more later.",
          ],
          goodFor: ["Flat or hollow cheeks", "A tired or drooping mid-face", "Loss of facial contour with age"],
          facts: [
            { label: "Session length", value: "About 30 to 45 minutes" },
            { label: "Recovery", value: "Mild swelling or tenderness for a few days" },
            { label: "Duration of results", value: "Usually about a year or more, depending on the material and the person" },
          ],
        },
      },
      {
        icon: "lips",
        title: "Lips",
        description: "Subtle shape, softness and definition that still looks like you.",
        quick: { session: "30–45 min", downtime: "A few days", results: "Several months" },
        details: {
          overview:
            "A small amount of hyaluronic acid, a soft gel made from a substance your body already produces, is placed in the lips to add softness, shape or definition. The goal is lips that look like yours, only a little fuller or more balanced, never obviously \"done\".",
          howItWorks: [
            "We talk about what you'd like and look at the shape and balance of your lips and face.",
            "The area is numbed, and many fillers also contain a numbing ingredient.",
            "The gel is placed slowly in small amounts and shaped as we go, so you can see the result in a mirror.",
          ],
          goodToKnow: [
            "Lips are often a little swollen for the first days, so the final look appears after about two weeks.",
            "Small bruises can happen. We'll tell you what to avoid beforehand, such as alcohol and certain supplements.",
            "If you ever don't like the result, hyaluronic acid can be dissolved.",
          ],
          goodFor: ["Lips that have lost volume", "Asymmetry", "An undefined lip border"],
          facts: [
            { label: "Session length", value: "About 30 to 45 minutes" },
            { label: "Recovery", value: "Mild swelling and temporary marks in the first days" },
            { label: "Duration of results", value: "Usually several months, depending on the material and the patient" },
          ],
        },
      },
      {
        icon: "jawline",
        title: "Jawline",
        description: "Defining and balancing the lower face, including the chin.",
        quick: { session: "30–60 min", downtime: "A few days", results: "Months to a year or more" },
        details: {
          overview:
            "Small amounts of filler are placed along the jaw and chin to make the lower face look more defined and balanced, from the front and from the side. The aim is to work with your own bone structure, not to change who you are.",
          howItWorks: [
            "We look at your face from the front and the side to see where a little support would help.",
            "Filler is placed along the jaw and chin in small, precise amounts.",
            "We check the shape together as we go and adjust before finishing.",
          ],
          goodToKnow: [
            "Swelling and tenderness settle within a few days, and the final shape is clearest after about two weeks.",
            "Results depend on your bone structure and skin. Sometimes a different treatment suits you better, and we'll tell you honestly.",
            "You can usually return to normal activities the same day, but skip hard exercise for a day or so.",
          ],
          goodFor: ["An undefined jawline", "A receding chin", "Profile imbalance"],
          facts: [
            { label: "Session length", value: "About 30 to 60 minutes" },
            { label: "Recovery", value: "Mild swelling or tenderness for a few days" },
            { label: "Duration of results", value: "From several months to a year or more, depending on the material and area" },
          ],
        },
      },
      {
        icon: "neck",
        title: "Neck & Décolleté",
        description: "Refreshing the thin, delicate skin of the neck and chest.",
        quick: { session: "30–45 min", downtime: "1–2 days", results: "Builds over a few sessions" },
        details: {
          overview:
            "The skin of the neck and chest is thin, and it shows age and sun early, with fine lines, a crepey texture and a dull look. Fine injections place hydrating or collagen-stimulating products into the skin to improve how smooth and healthy it looks. We choose the product to suit your skin.",
          howItWorks: [
            "We look at your skin and decide which areas and which product suit you best.",
            "Numbing cream is applied, then many small injections are placed across the area.",
            "You get simple aftercare and sun-protection advice, and we plan any follow-up sessions.",
          ],
          goodToKnow: [
            "The change is gradual, and a short series of sessions usually gives the best result.",
            "Small bumps or marks from the injections usually fade within a day or two.",
            "Deep neck bands or loose skin may need a different approach, and we'll tell you honestly what to expect.",
          ],
          goodFor: ["Fine lines and a crepey look on the neck", "Dull or dry skin on the chest", "Skin that has lost firmness"],
          facts: [
            { label: "Session length", value: "About 30 to 45 minutes" },
            { label: "Recovery", value: "Small marks that usually fade within a day or two" },
            { label: "Treatment course", value: "Usually a few sessions at set intervals" },
          ],
        },
      },
      {
        icon: "texture",
        title: "Skin Texture & Wrinkle Improvement",
        description: "Smoother, more even, fresher-looking skin, and softer fine lines.",
        quick: { session: "30–45 min", downtime: "Mild and short", results: "Gradual, over sessions" },
        details: {
          overview:
            "This is about making your skin smoother, more even and fresher-looking, and softening fine lines and wrinkles. Depending on your skin, we may combine gentle treatments such as skin boosters, peels or PRP into a plan made for you, rather than offering one treatment for everyone.",
          howItWorks: [
            "We look closely at your skin: texture, tone, dryness, lines, pores and sensitivity.",
            "We build a plan with one or a few treatments, spread over several weeks.",
            "Between visits you get simple skin-care and sun-protection advice to help the results last.",
          ],
          goodToKnow: [
            "Real skin improvement is gradual. Most people notice a change after a few sessions.",
            "Sun protection matters a lot, both during and after treatment.",
            "Some treatments cause a few days of redness or peeling, so we plan them around events in your calendar.",
          ],
          goodFor: ["Fine lines and wrinkles", "Uneven skin texture", "Dull or less elastic skin"],
          facts: [
            { label: "Session length", value: "About 30 to 45 minutes" },
            { label: "Recovery", value: "Depends on the treatment; usually mild, short-lived redness" },
            { label: "Treatment course", value: "Results improve gradually over a series of sessions" },
          ],
        },
      },
      {
        icon: "peel",
        title: "Medical Peel",
        description: "Medical-grade skin renewal for smoother, brighter, more even skin.",
        quick: { session: "About 30 min", downtime: "A few days of peeling", results: "Smoother skin as it renews" },
        details: {
          overview:
            "A medical peel is a carefully chosen solution applied to the skin that gently loosens and removes the dull top layer. As the skin renews, it can look smoother, more even in colour and brighter. Peels range from light ones to deeper ones, and we choose the strength to suit your skin.",
          howItWorks: [
            "The skin is cleaned and the peel solution is applied for a set amount of time.",
            "You may feel warmth or tingling while it works, and then it is neutralised or removed.",
            "Over the next days the skin may flake or feel tight as new skin appears.",
          ],
          goodToKnow: [
            "Sun protection is essential, because new skin is sensitive. We'll recommend a daily sunscreen.",
            "Don't pick at flaking skin. Let it come off on its own.",
            "Peels aren't suitable for everyone, for example if your skin is very sensitive or you have recently taken certain acne medicines. We check this first.",
          ],
          goodFor: ["Uneven skin tone", "Rough texture", "Dull skin"],
          facts: [
            { label: "Session length", value: "About 30 minutes" },
            { label: "Recovery", value: "Peeling or redness for a few days, depending on peel depth" },
            { label: "Sun protection", value: "Careful sun protection is required during recovery" },
          ],
        },
      },
      {
        icon: "pigmentation",
        title: "Pigmentation",
        description: "Evening out dark spots and uneven skin tone.",
        quick: { session: "30–45 min", downtime: "A few days of redness", results: "A series, plus home care" },
        details: {
          overview:
            "Pigmentation means patches or spots of darker skin, caused by sun, hormones, past acne or skin irritation. Different kinds of pigment need different treatment, so we first look at which kind you have and then choose a plan. It can include medical peels, treatments that improve the skin, and daily sun protection.",
          howItWorks: [
            "We examine your skin and ask about its history and any medicines you take.",
            "We build a plan for the type of pigment you have, usually as a series of treatments.",
            "You get a home-care routine, including sun protection, to help the results last.",
          ],
          goodToKnow: [
            "Daily sun protection is the most important part. Without it, pigmentation tends to come back.",
            "Some types, such as melasma, are persistent and may need ongoing care rather than a one-time fix.",
            "Some treatments are not suitable in summer or on tanned skin, so timing matters.",
          ],
          goodFor: ["Sun spots or age spots", "Dark marks left after acne", "Uneven skin tone"],
          facts: [
            { label: "Session length", value: "About 30 to 45 minutes" },
            { label: "Recovery", value: "Depends on the treatment; redness or flaking for a few days is common" },
            { label: "Treatment course", value: "Usually a series of sessions, with care at home in between" },
          ],
        },
      },
      {
        icon: "hyperhidrosis",
        title: "Hyperhidrosis (Excessive Sweating)",
        description: "Reducing heavy sweating with botulinum toxin.",
        quick: { session: "20–30 min", downtime: "None", results: "Several months" },
        details: {
          overview:
            "Hyperhidrosis means sweating much more than the body needs for cooling, which can affect clothes, confidence and daily life. Tiny injections of botulinum toxin into the skin of the area, most often the underarms, block the signal that tells the sweat glands to work, so sweating drops noticeably.",
          howItWorks: [
            "We confirm the area to treat and mark where you sweat the most.",
            "Many tiny injections are placed just under the skin across the area, usually after numbing cream.",
            "Sweating starts to drop within a few days and settles over about two weeks.",
          ],
          goodToKnow: [
            "The effect lasts for several months, and the treatment can be repeated when it fades.",
            "Treating the palms can be more uncomfortable, and we go gently and talk it through with you first.",
            "It isn't suitable during pregnancy or breastfeeding, or with certain muscle conditions.",
          ],
          goodFor: ["Heavy underarm sweating", "Sweat marks that affect your clothes", "Sweating that regular products don't control"],
          facts: [
            { label: "Session length", value: "About 20 to 30 minutes" },
            { label: "Recovery", value: "No significant downtime; small marks fade quickly" },
            { label: "Duration of results", value: "Usually several months, often around 4 to 6 or more" },
          ],
        },
      },
      {
        icon: "prp",
        title: "PRP – Hair Loss Prevention & Hair Growth Stimulation",
        description: "Your own plasma, to slow hair loss and encourage regrowth.",
        quick: { session: "45–60 min", downtime: "A day or two", results: "A series, then upkeep" },
        details: {
          overview:
            "PRP uses your own blood to help your hair follicles work better. A small blood sample is taken and spun to concentrate the part that is rich in natural growth factors, and that is then placed into the scalp. Because it comes from you, it is a gentle, natural approach to slowing hair loss and encouraging growth.",
          howItWorks: [
            "A small blood sample is taken, just like a routine blood test.",
            "The sample is spun in a machine to separate the golden, platelet-rich plasma.",
            "The plasma is placed into the scalp with very fine needles, usually after numbing cream.",
          ],
          goodToKnow: [
            "Hair grows slowly, so it usually takes a series of sessions and a few months before you see a change.",
            "It works best early, while the follicles are still active. It can't bring back hair in areas that are completely bald.",
            "It isn't right for everyone, for example with certain blood conditions or an infection of the scalp, so we check this at your consultation.",
          ],
          goodFor: ["Thinning hair", "Hair loss that is just starting", "Weak or fine hair"],
          facts: [
            { label: "Session length", value: "About 45 to 60 minutes" },
            { label: "Recovery", value: "Mild tenderness or redness for a day or two" },
            { label: "Treatment course", value: "Usually a series of sessions, then maintenance, based on individual assessment" },
          ],
        },
      },
    ],
  },
  materials: {
    heading: "Medical Materials & Certified Brands",
    subtext: "We work exclusively with leading, approved brands. Select a material for more details.",
    items: [
      {
        icon: "toxin",
        title: "Botulinum Toxin",
        description: "Smooths expression lines safely, with precise dosing.",
        brands: ["Dysport", "Xeomin"],
        details: {
          overview:
            "Botulinum toxin is a purified protein that, in tiny doses, tells a muscle to relax for a few months. It is one of the most studied treatments in aesthetic medicine. Placed in the right spots, it softens the lines caused by frowning, squinting and raising the brows.",
          howItWorks: [
            "It blocks the signal that tells a small muscle to contract, so the muscle moves a little less.",
            "The skin above is no longer creased all day, so lines soften.",
            "The effect wears off on its own over a few months and the muscle returns to normal.",
          ],
          goodToKnow: [
            "Dysport and Xeomin work in a similar way. Dysport often starts working a little sooner, while Xeomin is a \"pure\" form without added proteins. We choose what suits you.",
            "The dose is set individually, so your face still moves naturally.",
            "It isn't recommended during pregnancy or breastfeeding, or with certain muscle conditions.",
          ],
          goodFor: ["Forehead and between-the-brow lines", "Crow's feet", "Reducing the deepening of expression lines"],
          facts: [
            { label: "Brands", value: "Dysport, Xeomin" },
            { label: "Onset of results", value: "A few days up to a week" },
            { label: "Duration of results", value: "Usually about 3 to 4 months" },
          ],
        },
      },
      {
        icon: "ha",
        title: "Hyaluronic Acid",
        description: "Volume restoration and contour definition with a natural, balanced approach.",
        brands: ["Stylage", "Restylane"],
        details: {
          overview:
            "Hyaluronic acid is a clear gel made of a substance your body naturally produces. It holds water, which is why it adds volume and softness. Fillers use a specially processed version that lasts for months, and it is used to shape the lips, cheekbones and jawline.",
          howItWorks: [
            "The gel is placed under the skin with a fine needle or a thin, blunt-tipped tube.",
            "It fills the area, supports the tissue and attracts water to keep it soft.",
            "Over the months your body slowly absorbs it, so the result is not permanent.",
          ],
          goodToKnow: [
            "Stylage and Restylane are well-known brands, made in different firmness levels: softer gels for the lips, firmer ones for the cheekbones, chin and jawline.",
            "It can be dissolved with a special enzyme if needed, which makes it a forgiving option.",
            "Small bruises or swelling are common and usually settle within days.",
          ],
          goodFor: ["Lips", "Cheekbones", "Jawline and chin"],
          facts: [
            { label: "Brands", value: "Stylage, Restylane" },
            { label: "Duration of results", value: "From several months to a year or more, depending on the product and area" },
            { label: "Reversibility", value: "Can be dissolved with a dedicated enzyme" },
          ],
        },
      },
      {
        icon: "booster",
        title: "Skin Boosters",
        description: "Injectable skin conditioning for hydration, elasticity and radiance from within.",
        brands: [],
        details: {
          overview:
            "Skin boosters are tiny injections of a very fluid, hyaluronic-acid-type gel placed within the skin itself, not under it. They don't change your shape. Instead they give the skin deep hydration, so it looks plumper, smoother and fresher, like a long drink of water from the inside.",
          howItWorks: [
            "Many tiny drops are placed just beneath the surface of the skin, usually after numbing cream.",
            "The gel holds water and keeps the skin moisturised from within.",
            "A short series of sessions builds the effect, followed by occasional maintenance.",
          ],
          goodToKnow: [
            "The tiny bumps from the injections usually settle within a day or two.",
            "You won't look different, just fresher. This is a \"glow\" treatment, not a filler.",
            "It works well alongside other treatments and good sun protection.",
          ],
          goodFor: ["Dry or tired skin", "A lack of glow", "Fine superficial lines"],
          facts: [
            { label: "Treatment course", value: "Usually a few sessions at set intervals" },
            { label: "Recovery", value: "Small injection marks that usually fade within a day or two" },
          ],
        },
      },
      {
        icon: "biostimulator",
        title: "Bio-Stimulators",
        description: "Stimulating natural collagen production to improve skin quality and structure over time.",
        brands: [],
        details: {
          overview:
            "Bio-stimulators are materials that give your skin a gentle push to make more of its own collagen, the protein that keeps skin firm and supple. Instead of adding volume right away, they work slowly, building quality and firmness over the weeks after treatment.",
          howItWorks: [
            "The product is placed in or under the skin, in the area we want to strengthen.",
            "Over the following weeks, your skin responds by producing new collagen.",
            "Results appear gradually, so the change looks natural.",
          ],
          goodToKnow: [
            "Patience is needed. The full effect can take a few months and often needs more than one session.",
            "Aftercare steps, such as massage in some cases, will be explained for your specific treatment.",
            "They usually last longer than fillers, but they aren't permanent and aren't right for everyone.",
          ],
          goodFor: ["Reduced elasticity and firmness", "Mild skin laxity", "Improving skin structure over time"],
          facts: [
            { label: "Onset of results", value: "Gradual, over several weeks" },
            { label: "Duration of results", value: "Usually long-lasting, depending on the material and the patient" },
          ],
        },
      },
      {
        icon: "peel",
        title: "Medical Peels",
        description: "Medical-grade skin renewal to improve texture, tone and clarity.",
        brands: [],
        details: {
          overview:
            "A medical peel is a carefully chosen solution applied to the skin that gently loosens and removes the dull top layer. As the skin renews, it can look smoother, more even in colour and brighter. Peels range from light ones to deeper ones, and we choose the strength to suit your skin.",
          howItWorks: [
            "The skin is cleaned and the peel solution is applied for a set amount of time.",
            "You may feel warmth or tingling while it works, and then it is neutralised or removed.",
            "Over the next days the skin may flake or feel tight as new skin appears.",
          ],
          goodToKnow: [
            "Sun protection is essential, because new skin is sensitive. We'll recommend a daily sunscreen.",
            "Don't pick at flaking skin. Let it come off on its own.",
            "Peels aren't suitable for everyone, for example if your skin is very sensitive or you have recently taken certain acne medicines. We check this first.",
          ],
          goodFor: ["Uneven skin tone", "Rough texture", "Dull skin"],
          facts: [
            { label: "Session length", value: "About 30 minutes" },
            { label: "Recovery", value: "Peeling or redness for a few days, depending on peel depth" },
            { label: "Sun protection", value: "Careful sun protection is required during recovery" },
          ],
        },
      },
    ],
  },
  details: {
    learnMore: "Learn more",
    howItWorksTitle: "How it works",
    goodForTitle: "Who it's for",
    expectTitle: "What to expect",
    goodToKnowTitle: "Good to know",
    brandsTitle: "Brands",
    note: "This information is general only and is not personal medical advice. Suitability for treatment is determined at an individual consultation.",
    bookCta: "Book a consultation on WhatsApp",
    bookMessage: "Hello Dr. Marva, I'd like more details about: ",
    close: "Close",
  },
  contact: {
    heading: "Get in Touch",
    subtext: "For questions or to book a consultation, message us on WhatsApp or give us a call.",
    whatsappTitle: "Fast-Track on WhatsApp",
    whatsappText: "Message us directly and we'll get back to you shortly.",
    whatsappCta: "Message Us on WhatsApp",
    whatsappMessage: "Hello Dr. Marva, I'd like to book a consultation.",
    detailsTitle: "Clinic Details",
    phoneLabel: "Phone",
    form: {
      title: "Send us a message",
      text: "Fill in a few details and WhatsApp opens with your message ready to send.",
      nameLabel: "Your name",
      phoneLabel: "Phone number",
      treatmentLabel: "Treatment you're interested in",
      treatmentUnsure: "Not sure yet",
      noteLabel: "Anything you'd like us to know",
      optional: "optional",
      submit: "Continue on WhatsApp",
      privacy: "Nothing is sent until you press send in WhatsApp.",
      messageIntro: "Hello Dr. Marva, I'd like to book a consultation.",
    },
  },
  footer: {
    license: "Licensed Physician No. XXXXX",
    hoursTitle: "Appointments",
    hours: ["By prior appointment only"],
    locationTitle: "Where I see patients",
    location: "Hadera · Tel Aviv · Jerusalem",
    disclaimerTitle: "Medical Disclaimer",
    disclaimer:
      "Information on this site is for general informational purposes only and does not constitute personal medical advice. Every aesthetic treatment is subject to examination and consultation with a licensed physician.",
    accessibilityLink: "Accessibility Statement",
    rights: "All rights reserved",
  },
  accessibility: {
    title: "Accessibility Statement",
    updated: "Last updated: [date]",
    intro:
      "Dr. Marva Revivo places great importance on making this website accessible to everyone, including people with disabilities, and works to align it with the international accessibility guidelines (WCAG) and Israeli Standard 5568.",
    sections: [
      {
        title: "Accessibility features",
        body: [
          "Keyboard navigation, including a link to skip to the main content.",
          "An accessibility menu to enlarge text, enable high contrast or grayscale, highlight links, switch to a readable font and stop animations.",
          "Semantic heading structure and screen reader support.",
          "Suitable color contrast and clear focus indicators.",
          "Support for Hebrew (right-to-left) and English (left-to-right).",
          "The option to pause the motion in the results gallery, and respect for the device's reduced-motion preference.",
        ],
      },
      {
        title: "Known limitations",
        body: ["Some parts of the site may not yet be fully accessible. We continue to test and improve."],
      },
      {
        title: "Accessibility inquiries",
        body: [
          "Ran into a difficulty? We'll gladly help and fix it. You can reach us by phone or WhatsApp: 054-216-7787.",
          "Accessibility coordinator: [name] | [email address]",
        ],
      },
    ],
    backHome: "Back to home page",
  },
};
