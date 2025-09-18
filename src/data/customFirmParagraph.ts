// Custom firm paragraph template
// Replace "Your Law Firm Name" with your actual law firm name
// Replace attorney names and profile links as needed

export const customFirmParagraph = `At [Your Law Firm Name], we can provide the one-on-one legal representation you need. Our dedicated attorneys will be your ally throughout your case. When you hire us, you will work directly with our experienced legal team, compassionate advocates who care about their clients. We will ensure that you understand what's entailed and that your side of the story is heard. Meticulously preparing for your case, we are ready to do everything possible to pursue a just result on your behalf.`;

// Attorney data for clickable links
export const attorneyData = [
  { name: 'Ava Patel', link: '/attorneys/attorney1' },
  { name: 'Maya Lee', link: '/attorneys/attorney2' },
  { name: 'Sophia Martinez', link: '/attorneys/attorney3' },
];

// Function to generate attorney links string
export const generateAttorneyLinks = (attorneys: typeof attorneyData) => {
  return attorneys.map((attorney, index) => {
    const separator = index < attorneys.length - 2 ? ', ' : index < attorneys.length - 1 ? ', and ' : '';
    return `<a href="${attorney.link}" style="color: #4A148C; text-decoration: none; font-weight: 500;">${attorney.name}</a>${separator}`;
  }).join('');
};

// HTML string version with clickable attorney links
export const htmlParagraph = `At Law Firm Template, we can provide the one-on-one legal representation you need. Our dedicated attorneys will be your ally throughout your case. When you hire us, you will work directly with our experienced legal team, including ${generateAttorneyLinks(attorneyData)} compassionate advocates who care about their clients. We will ensure that you understand what's entailed and that your side of the story is heard. Meticulously preparing for your case, we are ready to do everything possible to pursue a just result on your behalf.`;

// Plain text version with attorney names
export const plainTextParagraph = `At Law Firm Template, we can provide the one-on-one legal representation you need. Our dedicated attorneys, including Ava Patel, Maya Lee, and Sophia Martinez, will be your ally throughout your case. When you hire us, you will work directly with our experienced legal team, compassionate advocates who care about their clients. We will ensure that you understand what's entailed and that your side of the story is heard. Meticulously preparing for your case, we are ready to do everything possible to pursue a just result on your behalf.`;
