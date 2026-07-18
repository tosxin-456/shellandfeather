// Central content for Shell & Feathers — edit copy here.

export const COMPANY = {
  name: "Shell & Feathers",
  legal: "Shell & Feathers Nig. Ltd",
  slogan: "Quality Feed. Quality Eggs. Everyday Excellence.",
  established: 2008,
  rc: "7142058",
  email: "shellandfeathers@gmail.com",
  whatsapp: [
    { display: "0701 272 2062", link: "https://wa.me/2347012722062" },
    { display: "0703 005 3754", link: "https://wa.me/2347030053754" },
  ],
  phones: [
    { display: "0803 601 6092", tel: "+2348036016092" },
    { display: "0707 589 8078", tel: "+2347075898078" },
    { display: "0701 272 2062", tel: "+2347012722062" },
  ],
  office:
    "Opposite College of Mary Immaculate, Zawan Anguldi, adjacent Dipdat Fueling Station, Jos South, Plateau State, Nigeria.",
  farm: "Gwash, Lamingo, Jos East, Plateau State, Nigeria.",
  socials: [
    { label: "Facebook", handle: "Shell and Feathers Poultry Farm", url: "https://facebook.com" },
    { label: "Instagram", handle: "Shell and Feathers Poultry Farm", url: "https://instagram.com" },
    { label: "TikTok", handle: "Shell and Feathers Farm", url: "https://tiktok.com" },
    { label: "YouTube", handle: "Shell and Feathers Farm", url: "https://youtube.com" },
  ],
};

export const NAV = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export const OPERATIONS = [
  { n: "01", title: "Feed Formulation", text: "Milling high-calcium, nutrient-dense layer feeds that support strong eggshells and optimal hen health." },
  { n: "02", title: "Egg Production", text: "Managing specialised layer flocks in climate-controlled, biosecure facilities for continuous, high-volume harvesting." },
  { n: "03", title: "Quality & Grading", text: "Sorting, washing, grading and packaging fresh eggs daily to meet strict food-safety standards." },
  { n: "04", title: "Supply & Agro-Distribution", text: "Farm-fresh eggs to retailers, bakeries and markets — alongside bulk poultry feed for local farmers." },
];

export const FEEDS = [
  { spec: "20–22%", specLabel: "Protein", title: "Starter Feed", text: "High-protein ration fed to chicks in their first 4–6 weeks to support rapid muscle, bone and feather growth.", meta: ["Chicks", "Weeks 0–6"] },
  { spec: "15–18%", specLabel: "Protein", title: "Grower Feed", text: "Moderate-protein ration given from weeks 6–18 to prepare birds for laying and healthy frame development.", meta: ["Pullets", "Weeks 6–18"] },
  { spec: "16–18%", specLabel: "Protein · 3–4% Ca", title: "Layer Feed", text: "Balanced, high-calcium ration formulated for laying hens to maintain steady egg production and strong shells.", meta: ["Laying hens", "18 wks +"] },
  { spec: "High", specLabel: "Energy", title: "Broiler Feed", text: "Specialised high-energy feed for fast weight gain — split into broiler starter (to 3 weeks) and finisher (4 weeks to market).", meta: ["Broilers", "Starter + Finisher"] },
];

export const SERVICES = [
  { icon: "🏭", title: "Feeds Production", text: "Large-scale milling of premium, stage-specific poultry feed with consistent, traceable quality." },
  { icon: "🥚", title: "Bulk Egg Supply", text: "Supplying supermarkets, hotels, bakeries and restaurants on flexible weekly or monthly contracts." },
  { icon: "🌱", title: "Poultry Waste Monetisation", text: "Processing chicken manure into high-nitrogen organic fertiliser for crop farmers." },
  { icon: "📋", title: "Flock Nutrition Consulting", text: "Our experts visit external farms to analyse bird performance and recommend optimal feed programs." },
  { icon: "🌍", title: "Export Services", text: "Reliable, quality-assured supply of feed and produce beyond borders." },
];

export const GALLERY = [
  { src: "/images/warehouse.jpg", caption: "Feed warehouse & milling facility", cls: "gallery__item--tall" },
  { src: "/images/chickens.jpg", caption: "Layer flock at feeding" },
  { src: "/images/eggs-1.jpg", caption: "Freshly graded egg crates" },
  { src: "/images/farm-2.jpg", caption: "Our farm & housing", cls: "gallery__item--wide" },
  { src: "/images/eggs-2.jpg", caption: "Fresh eggs, sorted & graded" },
  { src: "/images/eggs-bulk.jpg", caption: "Daily egg output" },
  { src: "/images/office.jpg", caption: "Head office" },
  { src: "/images/farm-3.jpg", caption: "On the farm" },
  { src: "/images/poultry-house-1.jpg", caption: "Inside the layer house" },
  { src: "/images/poultry-house-2.jpg", caption: "Thousands of layers under one roof" },
  { src: "/images/facility-exterior.jpg", caption: "Our poultry housing & water towers", cls: "gallery__item--wide" },
  { src: "/images/eggs-stack.jpg", caption: "Eggs crated and ready for market", cls: "gallery__item--tall" },
  { src: "/images/eggs-crates-2.jpg", caption: "Crates of eggs awaiting dispatch" },
];

export const TESTIMONIALS = [
  { text: "Their layer feed transformed our egg output — shells are stronger and production has stayed steady all season. Delivery is always on time.", name: "Customer Name", role: "Poultry Farmer, Jos" },
  { text: "We source eggs in bulk every week for our bakery. Consistent quality, fair pricing and a team that actually picks up the phone.", name: "Customer Name", role: "Bakery Owner, Plateau State" },
  { text: "The nutrition consulting visit paid for itself. They analysed our flock and recommended a feed program that lifted performance within weeks.", name: "Customer Name", role: "Commercial Farm Manager" },
];
