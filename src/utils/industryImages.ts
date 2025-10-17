export const getIndustryImage = (industryName: string): string => {
  const imageMap: Record<string, string> = {
    "oil-gas": new URL(
      "../assets/Rawdah-Labs-Photo-Oil And Gas.avif",
      import.meta.url
    ).href,
    "electric-utilities": new URL(
      "../assets/Rawdah-Labs-Photo-Electric Utilities.avif",
      import.meta.url
    ).href,
    "water-systems": new URL(
      "../assets/Rawdah-Labs-Phote-Water Systems.avif",
      import.meta.url
    ).href,
    "government-defense": new URL(
      "../assets/Rawdah-Labs-Photo-Governament And Defense.avif",
      import.meta.url
    ).href,
    manufacturing: new URL(
      "../assets/Rawdah-Labs-Photo-Manufacturing.jpeg",
      import.meta.url
    ).href,
    transportation: new URL(
      "../assets/Rawdah-Labs-Photo-Transportation.jpg",
      import.meta.url
    ).href,
    // By display name
    "Oil & Gas": new URL(
      "../assets/Rawdah-Labs-Photo-Oil And Gas.avif",
      import.meta.url
    ).href,
    "Electric Utilities": new URL(
      "../assets/Rawdah-Labs-Photo-Electric Utilities.avif",
      import.meta.url
    ).href,
    "Water & Wastewater": new URL(
      "../assets/Rawdah-Labs-Phote-Water Systems.avif",
      import.meta.url
    ).href,
    "Government & Defense": new URL(
      "../assets/Rawdah-Labs-Photo-Governament And Defense.avif",
      import.meta.url
    ).href,
    Manufacturing: new URL(
      "../assets/Rawdah-Labs-Photo-Manufacturing.jpeg",
      import.meta.url
    ).href,
    "Transportation & Logistics": new URL(
      "../assets/Rawdah-Labs-Photo-Transportation.jpg",
      import.meta.url
    ).href,
  };
  return imageMap[industryName] || "";
};
