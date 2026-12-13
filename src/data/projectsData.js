// To replace a screenshot, overwrite the file in public/images using the same name.
const shot = (path, caption) => ({ src: `/images/${path}`, alt: caption, caption })

export const projects = [
  {
    name: 'HAIN',
    title: 'HAIN: A Smart Mobile Application for Community Recipe Sharing, Personalized Meal Planning, and Recommendation Using Mistral 7B Instruct Model',
    category: 'Thesis / Mobile Application',
    role: 'Quality Assurance',
    extra: ['UI Design using Figma', 'System Evaluation', 'Front-End Development'],
    awards: ['Most Promising Thesis Project', 'Best Quality Assurance Award', 'Best Use of College Theme', 'Best in Communication', 'Best Overall Exhibit', 'Best Implementation'],
    description: 'HAIN is a smart mobile application designed to support community recipe sharing, personalized meal planning, and AI-assisted food recommendations. The project focuses on helping users discover recipes, manage meal plans, and receive personalized food suggestions.',
    images: [
      shot('hain/hain-feed.jpg', 'HAIN food feed'),
      shot('hain/hain-meals.jpg', 'HAIN meals'),
      shot('hain/hain-meal-plan.jpg', 'HAIN meal plan'),
      shot('hain/hain-pantry.jpg', 'HAIN pantry'),
      shot('hain/hain-grocery.jpg', 'HAIN grocery lists'),
      shot('hain/hain-profile.jpg', 'HAIN user profile'),
    ],
  },
  {
    name: 'AFFOTAKO',
    title: 'AFFOTAKO – POS and Inventory Management System for a Takoyaki Business',
    category: 'Point of Sale and Inventory Management System',
    role: 'System Analyst',
    description: 'AFFOTAKO is an academic project focused on a Point of Sale and Inventory Management System for a takoyaki business.',
    more: 'The system manages ingredients, inventory, sales, and customer orders. Ingredient quantities are automatically deducted when takoyaki is prepared by batch, while sales and orders are calculated and organized to help monitor daily business transactions.',
    logo: true,
    images: [shot('affotako/affotako-logo.png', 'AFFOTAKO shop logo')],
  },
  {
    name: 'BINHI',
    title: 'BINHI – Agricultural Mobile Application Concept',
    category: 'Concept Project / UI/UX Design / Figma Prototype',
    role: 'UI/UX Designer',
    note: 'Figma prototype only. It is not a developed or deployed application.',
    description: 'BINHI is a conceptual mobile application designed to support farmers through crop planning, crop care insights, and opportunities to sell agricultural products.',
    more: 'It helps farmers organize their activities through crop planning, weather updates, crop monitoring, and farming guidance. It also features a marketplace concept where farmers can explore opportunities to sell their products.',
    images: [
      shot('binhi/binhi-crop-planning.png', 'Prototype: crop planning'),
      shot('binhi/binhi-crop-care.png', 'Prototype: crop care'),
      shot('binhi/binhi-marketplace.png', 'Prototype: marketplace'),
      shot('binhi/binhi-weather.png', 'Prototype: weather forecast'),
      shot('binhi/binhi-rice-tasks.png', 'Prototype: rice task plan'),
      shot('binhi/binhi-splash.png', 'Prototype: splash screen'),
    ],
  },
]
