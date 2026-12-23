// --- Travelpayouts Affiliate Config ---
// Aviasales uses ?marker= directly (TP's own product, no p= needed)
// Other TP programs: find p= at TP Dashboard → Programs → program → Get Link → p=XXXX in URL
const TP = {
    marker: '714578',  // account marker — who gets paid
    project: '512833', // project ID — tracks clicks from Radiusfly specifically
    programs: {
        aviasales: 4114,   // ✅ confirmed
        klook: 4110,       // ✅ confirmed
    }
};

// Direct affiliate IDs (no TP wrapper needed)
const AFFILIATE = {
    traveloka: 'NHADESIGN',  // promocode — register at partner.traveloka.com
    kiwi: 'nhadesign',        // affilid — register at partners.kiwi.com
    tiket: 'NHADESIGN',       // ref — register at affiliate.tiket.com
};

function buildTPLink(destUrl, programId) {
    if (!programId) return destUrl;
    return `https://tp.media/r?marker=${TP.marker}&trs=${TP.project}&p=${programId}&u=${encodeURIComponent(destUrl)}`;
}

function buildAviasalesLink(origin, dest, date) {
    // Aviasales format: /search/ORIGMMDDDES1?marker=MARKER
    const mmdd = date && date.length === 10 ? date.slice(5).replace('-', '') : '';
    const path = mmdd ? `${origin}${mmdd}${dest}1` : `${origin}${dest}`;
    return `https://www.aviasales.com/search/${path}?marker=${TP.marker}&trs=${TP.project}`;
}

function buildTravelokaLink(origin, dest, date) {
    const safeDate = date ? date.replace(/[^0-9-]/g, '') : '';
    return `https://www.traveloka.com/en-id/flight/${origin}/to/${dest}/${safeDate}/1/ECONOMY?promocode=${AFFILIATE.traveloka}`;
}

function buildKiwiLink(origin, dest, date) {
    return `https://www.kiwi.com/en/search/results/${origin}/${dest}/${date}?affilid=${AFFILIATE.kiwi}`;
}

// --- 1. Data & Config ---
const NO_PHOTO = "images/no-photo.svg";

const MOCK_DATA = [
    { id: 101, city: "Bali", airport: "DPS", country: "Indonesia", img: "images/bali.jpg", price_one: 850000, price_round: 1600000, airline: "Super Air Jet", stops: 0, coords: [-8.748, 115.167], cheapestMonth: "March", cheapestPrice: 1400000, hotelPrice: 500000, historicalAvg: 1800000 },
    { id: 102, city: "Yogyakarta", airport: "YIA", country: "Indonesia", img: "https://images.unsplash.com/photo-1584810359583-96fc3448beaa?q=80&w=800&auto=format&fit=crop", price_one: 550000, price_round: 1000000, airline: "Lion Air", stops: 0, coords: [-7.975, 110.429], cheapestMonth: "February", cheapestPrice: 900000, hotelPrice: 300000, historicalAvg: 1200000 },
    { id: 103, city: "Singapore", airport: "SIN", country: "Singapore", img: "https://images.unsplash.com/photo-1565967511849-76a60a516170?q=80&w=800&auto=format&fit=crop", price_one: 950000, price_round: 2100000, airline: "JetStar", stops: 0, coords: [1.364, 103.991], cheapestMonth: "April", cheapestPrice: 1800000, hotelPrice: 1500000, historicalAvg: 2500000 },
    { id: 104, city: "Kuala Lumpur", airport: "KUL", country: "Malaysia", img: "images/kl.jpg", price_one: 700000, price_round: 1300000, airline: "AirAsia", stops: 0, coords: [2.745, 101.707], cheapestMonth: "March", cheapestPrice: 1100000, hotelPrice: 400000, historicalAvg: 1500000 },
    { id: 105, city: "Bangkok", airport: "DMK", country: "Thailand", img: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=800&auto=format&fit=crop", price_one: 1800000, price_round: 3200000, airline: "AirAsia", stops: 1, coords: [13.913, 100.607], cheapestMonth: "May", cheapestPrice: 2000000, hotelPrice: 600000, historicalAvg: 3000000 },
    { id: 106, city: "Labuan Bajo", airport: "LBJ", country: "Indonesia", img: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=800&auto=format&fit=crop", price_one: 1900000, price_round: 3500000, airline: "Batik Air", stops: 0, coords: [-8.485, 119.883], cheapestMonth: "November", cheapestPrice: 2800000, hotelPrice: 1000000, historicalAvg: 4000000 },
    { id: 107, city: "Tokyo", airport: "NRT", country: "Japan", img: "images/tokyo.jpg", price_one: 4500000, price_round: 8500000, airline: "Scoot", stops: 1, coords: [35.772, 140.393], cheapestMonth: "June", cheapestPrice: 7500000, hotelPrice: 1500000, historicalAvg: 9000000 },
    { id: 108, city: "Lombok", airport: "LOP", country: "Indonesia", img: "https://images.unsplash.com/photo-1573790387438-4da905039392?q=80&w=800&auto=format&fit=crop", price_one: 900000, price_round: 1750000, airline: "Super Air Jet", stops: 0, coords: [-8.762, 116.273], cheapestMonth: "February", cheapestPrice: 1500000, hotelPrice: 600000, historicalAvg: 2000000 },
    { id: 109, city: "Johor Bahru", airport: "JHB", country: "Malaysia", img: NO_PHOTO, price_one: 500000, price_round: 950000, airline: "AirAsia", stops: 0, coords: [1.636, 103.666], isHiddenGem: true, relatedTo: "Singapore", cheapestMonth: "March", cheapestPrice: 800000, hotelPrice: 350000, historicalAvg: 1100000 },
    { id: 110, city: "Banyuwangi", airport: "BWX", country: "Indonesia", img: NO_PHOTO, price_one: 650000, price_round: 1200000, airline: "Citilink", stops: 0, coords: [-8.307, 114.3], isHiddenGem: true, relatedTo: "Bali", cheapestMonth: "April", cheapestPrice: 1000000, hotelPrice: 250000, historicalAvg: 1400000 }
];

// Database for mapping real API results to images/cities
const AIRPORT_DB = {
    "DPS": { city: "Bali", country: "Indonesia", img: "images/bali.jpg", coords: [-8.748, 115.167] },
    "YIA": { city: "Yogyakarta", country: "Indonesia", img: "https://images.unsplash.com/photo-1584810359583-96fc3448beaa?q=80&w=800", coords: [-7.975, 110.429] },
    "JOG": { city: "Yogyakarta", country: "Indonesia", img: "https://images.unsplash.com/photo-1584810359583-96fc3448beaa?q=80&w=800", coords: [-7.788, 110.432] },
    "SUB": { city: "Surabaya", country: "Indonesia", img: "https://images.unsplash.com/photo-1555899434-94d1368aa7af?q=80&w=800", coords: [-7.380, 112.787] },
    "KNO": { city: "Medan", country: "Indonesia", img: "https://images.unsplash.com/photo-1605640840605-14ac1855827b?q=80&w=800", coords: [3.644, 98.885] },
    "PLM": { city: "Palembang", country: "Indonesia", img: NO_PHOTO, coords: [-2.898, 104.700] },
    "BPN": { city: "Balikpapan", country: "Indonesia", img: NO_PHOTO, coords: [1.268, 116.894] },
    "MDC": { city: "Manado", country: "Indonesia", img: NO_PHOTO, coords: [1.549, 124.926] },
    "UPG": { city: "Makassar", country: "Indonesia", img: "https://images.unsplash.com/photo-1597211684565-dca64d72bdfe?q=80&w=800", coords: [-5.061, 119.554] },
    "LBJ": { city: "Labuan Bajo", country: "Indonesia", img: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=800", coords: [-8.485, 119.883] },
    "LOP": { city: "Lombok", country: "Indonesia", img: "https://images.unsplash.com/photo-1573790387438-4da905039392?q=80&w=800", coords: [-8.762, 116.273] },
    "SIN": { city: "Singapore", country: "Singapore", img: "https://images.unsplash.com/photo-1565967511849-76a60a516170?q=80&w=800", coords: [1.364, 103.991] },
    "KUL": { city: "Kuala Lumpur", country: "Malaysia", img: "images/kl.jpg", coords: [2.745, 101.707] },
    "DMK": { city: "Bangkok", country: "Thailand", img: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=800", coords: [13.913, 100.607] },
    "BKK": { city: "Bangkok", country: "Thailand", img: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=800", coords: [13.690, 100.750] },
    "NRT": { city: "Tokyo", country: "Japan", img: "images/tokyo.jpg", coords: [35.772, 140.393] },
    "HND": { city: "Tokyo", country: "Japan", img: "images/tokyo.jpg", coords: [35.549, 139.779] },
    "ICN": { city: "Seoul", country: "South Korea", img: "https://images.unsplash.com/photo-1538485399081-7191377e8241?q=80&w=800", coords: [37.460, 126.440] },
    "HKG": { city: "Hong Kong", country: "Hong Kong", img: "https://images.unsplash.com/photo-1506318164473-2dfd3ede3623?q=80&w=800", coords: [22.308, 113.918] },
    "SGN": { city: "Ho Chi Minh City", country: "Vietnam", img: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=800", coords: [10.818, 106.651] },
    "MNL": { city: "Manila", country: "Philippines", img: "https://images.unsplash.com/photo-1518518873111-6ca469aa4560?q=80&w=800", coords: [14.508, 121.019] },
    "SYD": { city: "Sydney", country: "Australia", img: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=800", coords: [-33.939, 151.175] },
    "MEL": { city: "Melbourne", country: "Australia", img: "https://images.unsplash.com/photo-1514395462725-fb4566210144?q=80&w=800", coords: [-37.669, 144.841] },
    "DXB": { city: "Dubai", country: "UAE", img: NO_PHOTO, coords: [25.253, 55.365] },
    "LHR": { city: "London", country: "UK", img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800", coords: [51.470, -0.454] },
    "JFK": { city: "New York", country: "USA", img: NO_PHOTO, coords: [40.641, -73.778] },
    "CDG": { city: "Paris", country: "France", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800", coords: [49.009, 2.556] },
    "AMS": { city: "Amsterdam", country: "Netherlands", img: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?q=80&w=800", coords: [52.310, 4.768] },
    "JHB": { city: "Johor Bahru", country: "Malaysia", img: NO_PHOTO, coords: [1.636, 103.666] },
    "TJQ": { city: "Belitung", country: "Indonesia", img: NO_PHOTO, coords: [-2.745, 107.755] },
    "DJB": { city: "Jambi", country: "Indonesia", img: NO_PHOTO, coords: [-1.638, 103.644] },
    "PNK": { city: "Pontianak", country: "Indonesia", img: NO_PHOTO, coords: [-0.151, 109.404] },
    "BKS": { city: "Bengkulu", country: "Indonesia", img: NO_PHOTO, coords: [-3.864, 102.339] },
    "SOC": { city: "Solo", country: "Indonesia", img: NO_PHOTO, coords: [-7.516, 110.757] },
    "PDG": { city: "Padang", country: "Indonesia", img: NO_PHOTO, coords: [-0.787, 100.281] },
    "BTH": { city: "Batam", country: "Indonesia", img: NO_PHOTO, coords: [1.121, 104.119] },
    "PKU": { city: "Pekanbaru", country: "Indonesia", img: NO_PHOTO, coords: [0.461, 101.445] },
    "BDJ": { city: "Banjarmasin", country: "Indonesia", img: NO_PHOTO, coords: [-3.442, 114.763] },
    "SRG": { city: "Semarang", country: "Indonesia", img: NO_PHOTO, coords: [-6.973, 110.375] },
    "MLG": { city: "Malang", country: "Indonesia", img: NO_PHOTO, coords: [-7.926, 112.715] },
    "KOE": { city: "Kupang", country: "Indonesia", img: NO_PHOTO, coords: [-10.171, 123.671] },
    "BDO": { city: "Bandung", country: "Indonesia", img: NO_PHOTO, coords: [-6.901, 107.576] },
    "CGK": { city: "Jakarta", country: "Indonesia", img: NO_PHOTO, coords: [-6.126, 106.656] },
    "BWX": { city: "Banyuwangi", country: "Indonesia", img: NO_PHOTO, coords: [-8.307, 114.3] },
    "HLP": { city: "Jakarta (Halim)", country: "Indonesia", img: NO_PHOTO, coords: [-6.266, 106.891] },
    "AMQ": { city: "Ambon", country: "Indonesia", img: NO_PHOTO, coords: [-3.71, 128.089] },
    "BEJ": { city: "Berau", country: "Indonesia", img: NO_PHOTO, coords: [2.155, 117.432] },
    "BIK": { city: "Biak", country: "Indonesia", img: NO_PHOTO, coords: [-1.19, 136.108] },
    "BMU": { city: "Bima", country: "Indonesia", img: NO_PHOTO, coords: [-8.54, 118.687] },
    "BUW": { city: "Baubau", country: "Indonesia", img: NO_PHOTO, coords: [-5.486, 122.569] },
    "DJJ": { city: "Jayapura", country: "Indonesia", img: NO_PHOTO, coords: [-2.577, 140.516] },
    "ENE": { city: "Ende", country: "Indonesia", img: NO_PHOTO, coords: [-8.849, 121.661] },
    "GLX": { city: "Galela", country: "Indonesia", img: NO_PHOTO, coords: [1.836, 127.786] },
    "GTO": { city: "Gorontalo", country: "Indonesia", img: NO_PHOTO, coords: [0.637, 122.85] },
    "KAZ": { city: "Kao, Halmahera", country: "Indonesia", img: NO_PHOTO, coords: [1.185, 127.896] },
    "KDI": { city: "Kendari", country: "Indonesia", img: NO_PHOTO, coords: [-4.082, 122.418] },
    "KJT": { city: "Majalengka", country: "Indonesia", img: NO_PHOTO, coords: [-6.648, 108.167] },
    "KTG": { city: "Ketapang", country: "Indonesia", img: NO_PHOTO, coords: [-1.817, 109.963] },
    "LAH": { city: "Labuha", country: "Indonesia", img: NO_PHOTO, coords: [-0.636, 127.502] },
    "LUV": { city: "Tual", country: "Indonesia", img: NO_PHOTO, coords: [-5.661, 132.731] },
    "LUW": { city: "Luwuk", country: "Indonesia", img: NO_PHOTO, coords: [-1.039, 122.772] },
    "MKQ": { city: "Merauke", country: "Indonesia", img: NO_PHOTO, coords: [-8.52, 140.418] },
    "MKW": { city: "Manokwari", country: "Indonesia", img: NO_PHOTO, coords: [-0.892, 134.049] },
    "MOF": { city: "Maumere", country: "Indonesia", img: NO_PHOTO, coords: [-8.641, 122.237] },
    "NAM": { city: "Namlea", country: "Indonesia", img: NO_PHOTO, coords: [-3.236, 127.1] },
    "NBX": { city: "Nabire", country: "Indonesia", img: NO_PHOTO, coords: [-3.368, 135.496] },
    "NRE": { city: "Namrole", country: "Indonesia", img: NO_PHOTO, coords: [-3.855, 126.701] },
    "OTI": { city: "Morotai", country: "Indonesia", img: NO_PHOTO, coords: [2.046, 128.325] },
    "PGK": { city: "Pangkal Pinang", country: "Indonesia", img: NO_PHOTO, coords: [-2.162, 106.139] },
    "PKN": { city: "Pangkalan Bun", country: "Indonesia", img: NO_PHOTO, coords: [-2.705, 111.673] },
    "PKY": { city: "Palangka Raya", country: "Indonesia", img: NO_PHOTO, coords: [-2.225, 113.943] },
    "PLW": { city: "Palu", country: "Indonesia", img: NO_PHOTO, coords: [-0.919, 119.91] },
    "PSU": { city: "Putussibau", country: "Indonesia", img: NO_PHOTO, coords: [0.836, 112.937] },
    "RTG": { city: "Ruteng", country: "Indonesia", img: NO_PHOTO, coords: [-8.597, 120.477] },
    "SMQ": { city: "Sampit", country: "Indonesia", img: NO_PHOTO, coords: [-2.499, 112.975] },
    "SOQ": { city: "Sorong", country: "Indonesia", img: NO_PHOTO, coords: [-0.926, 131.121] },
    "SQN": { city: "Sanana", country: "Indonesia", img: NO_PHOTO, coords: [-2.08, 125.967] },
    "SWQ": { city: "Sumbawa Besar", country: "Indonesia", img: NO_PHOTO, coords: [-8.489, 117.412] },
    "SXK": { city: "Saumlaki", country: "Indonesia", img: NO_PHOTO, coords: [-7.988, 131.306] },
    "TIM": { city: "Timika", country: "Indonesia", img: NO_PHOTO, coords: [-4.528, 136.887] },
    "TMC": { city: "Tambolaka", country: "Indonesia", img: NO_PHOTO, coords: [-9.41, 119.244] },
    "TRK": { city: "Tarakan", country: "Indonesia", img: NO_PHOTO, coords: [3.327, 117.566] },
    "TTE": { city: "Ternate", country: "Indonesia", img: NO_PHOTO, coords: [0.831, 127.381] },
    "WBA": { city: "Wahai, Seram", country: "Indonesia", img: NO_PHOTO, coords: [-2.814, 129.484] },
    "WGP": { city: "Waingapu", country: "Indonesia", img: NO_PHOTO, coords: [-9.669, 120.302] },
    "WMX": { city: "Wamena", country: "Indonesia", img: NO_PHOTO, coords: [-4.102, 138.957] },
    "ZRI": { city: "Serui", country: "Indonesia", img: NO_PHOTO, coords: [-1.876, 136.228] },
    "DIL": { city: "Dili", country: "Timor-Leste", img: NO_PHOTO, coords: [-8.547, 125.525] },
    "BKI": { city: "Kota Kinabalu", country: "Malaysia", img: NO_PHOTO, coords: [5.937, 116.051] },
    "KCH": { city: "Kuching", country: "Malaysia", img: NO_PHOTO, coords: [1.485, 110.347] },
    "LGK": { city: "Langkawi", country: "Malaysia", img: NO_PHOTO, coords: [6.33, 99.729] },
    "PEN": { city: "Penang", country: "Malaysia", img: NO_PHOTO, coords: [5.297, 100.277] },
    "BWN": { city: "Bandar Seri Begawan", country: "Brunei", img: NO_PHOTO, coords: [4.944, 114.928] },
    "CNX": { city: "Chiang Mai", country: "Thailand", img: NO_PHOTO, coords: [18.767, 98.963] },
    "HKT": { city: "Phuket", country: "Thailand", img: NO_PHOTO, coords: [8.113, 98.317] },
    "DAD": { city: "Da Nang", country: "Vietnam", img: NO_PHOTO, coords: [16.044, 108.199] },
    "HAN": { city: "Hanoi", country: "Vietnam", img: NO_PHOTO, coords: [21.221, 105.807] },
    "CAN": { city: "Guangzhou", country: "China", img: NO_PHOTO, coords: [23.392, 113.299] },
    "PEK": { city: "Beijing", country: "China", img: NO_PHOTO, coords: [40.08, 116.585] },
    "PVG": { city: "Shanghai", country: "China", img: NO_PHOTO, coords: [31.144, 121.808] },
    "TPE": { city: "Taipei", country: "Taiwan", img: NO_PHOTO, coords: [25.08, 121.233] },
    "KIX": { city: "Osaka", country: "Japan", img: NO_PHOTO, coords: [34.427, 135.244] },
    "BOM": { city: "Mumbai", country: "India", img: NO_PHOTO, coords: [19.09, 72.866] },
    "DEL": { city: "Delhi", country: "India", img: NO_PHOTO, coords: [28.556, 77.1] },
    "CMB": { city: "Colombo", country: "Sri Lanka", img: NO_PHOTO, coords: [7.181, 79.884] },
    "DAC": { city: "Dhaka", country: "Bangladesh", img: NO_PHOTO, coords: [23.843, 90.398] },
    "KTM": { city: "Kathmandu", country: "Nepal", img: NO_PHOTO, coords: [27.697, 85.359] },
    "MLE": { city: "Malé", country: "Maldives", img: NO_PHOTO, coords: [4.192, 73.529] },
    "AUH": { city: "Abu Dhabi", country: "UAE", img: NO_PHOTO, coords: [24.433, 54.651] },
    "DOH": { city: "Doha", country: "Qatar", img: NO_PHOTO, coords: [25.273, 51.608] },
    "MCT": { city: "Muscat", country: "Oman", img: NO_PHOTO, coords: [23.593, 58.284] },
    "JED": { city: "Jeddah", country: "Saudi Arabia", img: NO_PHOTO, coords: [21.68, 39.157] },
    "RUH": { city: "Riyadh", country: "Saudi Arabia", img: NO_PHOTO, coords: [24.958, 46.699] },
    "IST": { city: "Istanbul", country: "Türkiye", img: NO_PHOTO, coords: [41.275, 28.752] },
    "CAI": { city: "Cairo", country: "Egypt", img: NO_PHOTO, coords: [30.122, 31.406] },
    "ADD": { city: "Addis Ababa", country: "Ethiopia", img: NO_PHOTO, coords: [8.978, 38.799] },
    "NBO": { city: "Nairobi", country: "Kenya", img: NO_PHOTO, coords: [-1.319, 36.928] },
    "JNB": { city: "Johannesburg", country: "South Africa", img: NO_PHOTO, coords: [-26.139, 28.246] },
    "MRU": { city: "Mauritius", country: "Mauritius", img: NO_PHOTO, coords: [-20.43, 57.683] },
    "PER": { city: "Perth", country: "Australia", img: NO_PHOTO, coords: [-31.94, 115.967] },
    "AKL": { city: "Auckland", country: "New Zealand", img: NO_PHOTO, coords: [-37.008, 174.792] },
    "FRA": { city: "Frankfurt", country: "Germany", img: NO_PHOTO, coords: [50.038, 8.562] },
    "FCO": { city: "Rome", country: "Italy", img: NO_PHOTO, coords: [41.8, 12.239] },
    "MAD": { city: "Madrid", country: "Spain", img: NO_PHOTO, coords: [40.472, -3.561] },
    "ZRH": { city: "Zurich", country: "Switzerland", img: NO_PHOTO, coords: [47.458, 8.548] },
    "LAX": { city: "Los Angeles", country: "USA", img: NO_PHOTO, coords: [33.942, -118.408] },
    "SFO": { city: "San Francisco", country: "USA", img: NO_PHOTO, coords: [37.621, -122.379] },
    "YYZ": { city: "Toronto", country: "Canada", img: NO_PHOTO, coords: [43.677, -79.625] }
};

// --- Advanced Features State ---
let userProfile = null;
let searchHistory = JSON.parse(localStorage.getItem('radiusHistory') || '[]');
const IS_DARK_MODE = localStorage.getItem('darkMode') === 'true';

if (IS_DARK_MODE) document.body.classList.add('dark');

// --- 2. Utils & View Logic ---

// Utility: Sanitize text for innerHTML safety
const sanitize = (str) => {
    if (!str) return "";
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
};

const formatCurrency = (val) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
};

const showToast = (message, type = 'success') => {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    const color = type === 'success' ? 'bg-emerald-700' : 'bg-slate-800';
    toast.className = `${color} text-white px-6 py-3 rounded-full shadow-lg text-sm font-medium toast pointer-events-auto flex items-center gap-2`;
    // Toast messages are static in this app, but sanitizing is good practice
    const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : '•';
    toast.innerHTML = `<span class="font-bold">${icon}</span> ${sanitize(message)}`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

function togglePriceAlert() {
    const modal = document.getElementById('alert-modal');
    modal.classList.remove('hidden');
    modal.setAttribute('aria-modal', 'true');
    setTimeout(() => document.getElementById('alert-email').focus(), 50);
}

function closeAlertModal() {
    document.getElementById('alert-modal').classList.add('hidden');
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('alert-modal');
        if (!modal.classList.contains('hidden')) closeAlertModal();
    }
});

async function submitPriceAlert() {
    const email = document.getElementById('alert-email').value.trim();
    const origin = document.getElementById('origin').value;
    const budget = document.getElementById('budget').value;

    const emailInput = document.getElementById('alert-email');
    if (!email || !emailInput.validity.valid) {
        showToast('Masukkan email yang valid', 'error');
        return;
    }

    const btn = document.getElementById('alert-submit-btn');
    btn.disabled = true;
    btn.textContent = 'Menyimpan...';

    try {
        const res = await fetch('/api/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, origin, maxPrice: budget })
        });
        if (res.ok) {
            showToast('Price alert aktif! Cek email kamu.', 'success');
            closeAlertModal();
        } else {
            showToast('Gagal menyimpan, coba lagi', 'error');
        }
    } catch {
        showToast('Gagal menyimpan, coba lagi', 'error');
    } finally {
        btn.disabled = false;
        btn.textContent = 'Aktifkan Alert';
    }
}

// --- Dark Mode ---
function toggleDarkMode() {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('darkMode', isDark);

    // Update Icons
    const themeIcon = document.getElementById('theme-icon-nav');
    if (themeIcon) {
        themeIcon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    drawPins();
    showToast(`${isDark ? 'Night Flight' : 'Standard View'} activated`, 'info');
}

// --- Search History ---
function saveSearch(searchData) {
    const history = JSON.parse(localStorage.getItem('radiusHistory') || '[]');

    // Create a unique key for comparison
    const searchKey = s => `${s.origin}-${s.geoScope}-${s.budget}`;
    const newKey = searchKey(searchData);

    // Filter out if already exists, then add to front
    const updatedHistory = [
        searchData,
        ...history.filter(h => searchKey(h) !== newKey)
    ].slice(0, 5);

    localStorage.setItem('radiusHistory', JSON.stringify(updatedHistory));
    renderRecentSearches();
}

function renderRecentSearches() {
    const history = JSON.parse(localStorage.getItem('radiusHistory') || '[]');
    const container = document.getElementById('recent-searches-container');
    const list = document.getElementById('recent-searches-list');

    if (history.length === 0) {
        container.classList.add('hidden');
        return;
    }

    container.classList.remove('hidden');
    list.innerHTML = history.map(h => `
        <button type="button" class="search-chip" onclick="applyHistorySearch(${JSON.stringify(h.origin)}, ${JSON.stringify(String(h.budget))}, ${JSON.stringify(h.tripType)}, ${JSON.stringify(h.geoScope)}, ${JSON.stringify(h.datePref)})">
            ${sanitize(h.origin)} \u2192 ${h.geoScope === 'domestic' ? 'Indonesia' : 'World'} (Rp ${parseInt(h.budget).toLocaleString('id-ID')})
        </button>
    `).join('');
}

function applyHistorySearch(origin, budget, tripType, geoScope, datePref) {
    document.getElementById('origin').value = origin;
    document.getElementById('budget').value = budget;
    document.getElementById('tripType').value = tripType;
    document.getElementById('geoScope').value = geoScope;
    document.getElementById('datePref').value = datePref;
    fitAllMadLibs();
    handleSearch();
}

// --- Google Sign-in ---
let gsiLoading = null;

function loadGoogleSignIn() {
    if (window.google?.accounts?.id) return Promise.resolve(true);
    if (!window.GOOGLE_CLIENT_ID) return Promise.resolve(false);
    if (!gsiLoading) {
        gsiLoading = new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://accounts.google.com/gsi/client';
            script.async = true;
            script.onload = () => {
                google.accounts.id.initialize({
                    client_id: window.GOOGLE_CLIENT_ID,
                    callback: handleCredentialResponse
                });
                resolve(true);
            };
            script.onerror = () => resolve(false);
            document.head.appendChild(script);
        });
    }
    return gsiLoading;
}

async function triggerGoogleSignIn() {
    showToast("Opening Google sign-in...", "info");
    const ready = await loadGoogleSignIn();
    if (ready) {
        google.accounts.id.prompt();
    } else if (window.Auth) {
        window.Auth.signInWithGoogle();
    } else {
        showToast('Sign-in is not available right now', 'error');
    }
}

function handleCredentialResponse(response) {
    // Decoding JWT payload
    const responsePayload = decodeJwtResponse(response.credential);
    userProfile = {
        name: responsePayload.name,
        picture: responsePayload.picture
    };
    updateUIWithUser();
    showToast(`Welcome back, ${userProfile.name}!`, 'success');
}

function decodeJwtResponse(token) {
    let base64Url = token.split('.')[1];
    let base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    let jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
}

function updateUIWithUser() {
    if (!userProfile) return;
    document.getElementById('account-link').classList.add('hidden');
    const profile = document.getElementById('user-profile');
    profile.classList.remove('hidden');
    document.getElementById('user-avatar').src = userProfile.picture;
    document.getElementById('user-name').innerText = userProfile.name;
}

let map = null;
let markers = [];
let currentView = 'list';

function showMapUnavailable() {
    const mapContainer = document.getElementById('map-container');
    if (!mapContainer) return;
    if (map) {
        try {
            map.remove();
        } catch (err) {
            void err;
        }
    }
    map = null;
    mapContainer.innerHTML = '<div class="flex h-full w-full items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-600">Map unavailable</div>';
}

function switchView(view) {
    const listBtn = document.getElementById('view-list');
    const mapBtn = document.getElementById('view-map');
    const grid = document.getElementById('results-grid');
    const mapContainer = document.getElementById('map-container');

    currentView = view;

    if (view === 'list') {
        listBtn.classList.remove('text-slate-600');
        listBtn.classList.add('bg-white', 'text-slate-900');
        listBtn.setAttribute('aria-selected', 'true');

        mapBtn.classList.remove('bg-white', 'text-slate-900');
        mapBtn.classList.add('text-slate-600');
        mapBtn.setAttribute('aria-selected', 'false');

        grid.classList.remove('hidden');
        mapContainer.classList.add('hidden');
    } else {
        mapBtn.classList.remove('text-slate-600');
        mapBtn.classList.add('bg-white', 'text-slate-900');
        mapBtn.setAttribute('aria-selected', 'true');

        listBtn.classList.remove('bg-white', 'text-slate-900');
        listBtn.classList.add('text-slate-600');
        listBtn.setAttribute('aria-selected', 'false');

        grid.classList.add('hidden');
        mapContainer.classList.remove('hidden');

        if (!map) {
            try {
                initMap();
            } catch (err) {
                void err;
                showMapUnavailable();
            }
        } else {
            setTimeout(() => { map.invalidateSize(); drawPins(); }, 200);
        }
    }
}

function initMap() {
    try {
        map = L.map('map-container').setView([2.3, 110], 4);
        const tileLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19
        }).addTo(map);
        tileLayer.once('tileerror', showMapUnavailable);
        map.on('zoomend', spreadPins);
        drawPins();
    } catch (err) {
        void err;
        showMapUnavailable();
    }
}

// --- 3. Search Logic ---
const LIVE_TIMEOUT_MS = 30000;
const LIVE_WAIT_MS = 8000;
function setStatus(kind, message, action) {
    const note = document.getElementById('status-note');
    if (!note) return;
    if (!kind) {
        note.classList.add('hidden');
        note.textContent = '';
        return;
    }
    note.dataset.kind = kind;
    note.classList.remove('hidden');
    note.textContent = '';
    if (kind === 'loading') {
        const spin = document.createElement('span');
        spin.className = 'status-spin';
        spin.setAttribute('aria-hidden', 'true');
        note.appendChild(spin);
    }
    note.appendChild(document.createTextNode(message));
    if (action) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = action.quiet ? 'status-link' : 'status-action';
        btn.textContent = action.label;
        btn.addEventListener('click', action.run);
        note.appendChild(btn);
    }
}

function renderSkeleton(grid, rows) {
    grid.innerHTML = '';
    for (let i = 0; i < rows; i++) {
        const row = document.createElement('div');
        row.className = 'pass pass-skeleton';
        row.setAttribute('aria-hidden', 'true');
        row.innerHTML = '<span class="sk sk-code"></span><span class="sk sk-dest"></span><span class="sk sk-info"></span><span class="sk sk-fare"></span>';
        grid.appendChild(row);
    }
}

function formatFareDate(iso, datePref) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return '';
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    const text = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
    const weekend = [0, 5, 6].includes(d.getUTCDay());
    return datePref === 'any' && !weekend ? `cheapest date ${text}` : text;
}

let searchSeq = 0;

async function handleSearch(skipGridAnimation = false) {
    const budget = parseInt(document.getElementById('budget').value);
    const tripType = document.getElementById('tripType').value;
    const geoScope = document.getElementById('geoScope').value;
    const originSelect = document.getElementById('origin');
    // Amadeus needs 3 letter code
    const ORIGIN_MAP = {
        'Jakarta': 'CGK', 'Bali': 'DPS', 'Surabaya': 'SUB',
        'Yogyakarta': 'YIA', 'Medan': 'KNO', 'Makassar': 'UPG'
    };
    const originCode = ORIGIN_MAP[originSelect.value] || 'CGK';

    // UI Elements
    const grid = document.getElementById('results-grid');
    const countLabel = document.getElementById('result-count');
    const activeFilter = document.getElementById('active-filter');
    const budgetDisplay = document.getElementById('budget-display');

    if (!skipGridAnimation) document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });

    const seq = ++searchSeq;
    const matches = (f) => {
        const cost = tripType === 'round' ? f.price_round : f.price_one;
        const matchesGeo = geoScope === 'domestic' ? f.country === 'Indonesia' : true;
        return cost <= budget && matchesGeo;
    };
    const mockFiltered = MOCK_DATA.filter(matches);
    const showSample = () => renderResults(mockFiltered, tripType, originCode, budget, grid, countLabel, activeFilter, budgetDisplay, false);

    // Live fares usually land within a few seconds. Hold the list until then, so it is drawn once.
    countLabel.innerText = 'Checking live fares, usually about 20 seconds\u2026';
    renderSkeleton(grid, 4);
    setStatus('loading', 'Checking live fares for this budget\u2026');
    let sampleShown = false;
    const sampleTimer = setTimeout(() => {
        if (seq !== searchSeq) return;
        sampleShown = true;
        showSample();
        setStatus('loading', 'Sample fares below while live fares load.');
    }, LIVE_WAIT_MS);

    let results = [];
    let isLive = false;
    const controller = new AbortController();
    const liveTimer = setTimeout(() => controller.abort(), LIVE_TIMEOUT_MS);

    try {

        const response = await fetch(`/api/search?origin=${originCode}&maxPrice=${budget}&datePref=${document.getElementById('datePref').value}`, { signal: controller.signal });
        if (response.ok) {
            const apiData = await response.json();

            // Map API data to our App Data Structure
            results = apiData.map((flight, idx) => {
                const destCode = flight.destination;
                const meta = AIRPORT_DB[destCode];
                if (!meta) return null;

                const cost = parseFloat(flight.price.total);

                return {
                    id: `api-${idx}`,
                    city: meta.city,
                    airport: destCode,
                    country: meta.country,
                    img: meta.img,
                    price_one: cost,
                    price_round: cost * 1.8,
                    airline: flight.airline || "Partner Airline",
                    stops: 0,
                    coords: meta.coords,
                    cheapestMonth: "Soon",
                    historicalAvg: cost * 1.2,
                    hotelPrice: cost * 0.5,
                    departureDate: flight.departureDate
                };
            }).filter(Boolean);
            isLive = results.length > 0;
        } else {
            throw new Error("Server not reachable");
        }
    } catch (err) {
        void err;
    } finally {
        clearTimeout(liveTimer);
        clearTimeout(sampleTimer);
    }

    if (seq === searchSeq) {
        const liveFiltered = isLive ? results.filter(matches) : [];
        const showLive = () => {
            renderResults(liveFiltered, tripType, originCode, budget, grid, countLabel, activeFilter, budgetDisplay, true);
            setStatus(null);
        };
        if (isLive && liveFiltered.length > 0) {
            showLive();
            const n = liveFiltered.length;
            const fares = `${n} live ${n === 1 ? 'fare' : 'fares'}`;
            setStatus('ready', sampleShown ? `${fares} replaced the sample.` : `${fares} found.`);
        } else {
            if (!sampleShown) showSample();
            if (isLive) {
                setStatus('sample', 'Sample fares. No live fare fits this budget right now.');
            } else {
                setStatus('sample', 'Sample fares, live check failed.', { label: 'Try again', quiet: true, run: () => handleSearch(true) });
            }
        }
    }

    saveSearch({ origin: originSelect.value, budget, tripType, geoScope, datePref: document.getElementById('datePref').value });
}

const costOf = (f, tripType) => tripType === 'round' ? f.price_round : f.price_one;

function cityTile(city) {
    const letter = (city || '?').trim().charAt(0).toUpperCase();
    return `<span class="pass-thumb pass-tile" aria-hidden="true">${sanitize(letter)}</span>`;
}

let lastPins = null;
const BAND_COLORS = ['#10b981', '#f59e0b', '#ef4444'];

function shortRupiah(value) {
    if (value >= 1000000) return `Rp ${(Math.round(value / 100000) / 10).toLocaleString('id-ID')}M`;
    return `Rp ${Math.round(value / 1000).toLocaleString('id-ID')}k`;
}

function bandFor(cost, budget) {
    if (cost < budget * 0.5) return 0;
    if (cost <= budget * 0.8) return 1;
    return 2;
}

function updateLegend(budget) {
    const labels = [
        `Under ${shortRupiah(budget * 0.5)}`,
        `${shortRupiah(budget * 0.5)} to ${shortRupiah(budget * 0.8)}`,
        `${shortRupiah(budget * 0.8)} to ${shortRupiah(budget)}`
    ];
    labels.forEach((text, i) => {
        const node = document.getElementById(`legend-band-${i}`);
        if (node) node.textContent = text;
    });
}

function drawPins() {
    if (!map || !lastPins) return;
    const { filtered, tripType, originCode, budget } = lastPins;
    markers.forEach(m => map.removeLayer(m));
    markers = [];

    const origin = AIRPORT_DB[originCode];
    if (origin && origin.coords[0] !== 0) {
        const dark = document.body.classList.contains('dark');
        const home = L.circleMarker(origin.coords, {
            radius: 9, fillColor: dark ? '#f1f5f9' : '#0f172a', color: dark ? '#0f172a' : '#ffffff', weight: 3, opacity: 1, fillOpacity: 1
        }).addTo(map);
        home.bindTooltip(`${sanitize(origin.city)} (${sanitize(originCode)})`, { permanent: true, direction: 'top', offset: [0, -10], className: 'origin-tip' });
        markers.push(home);
    }

    const bounds = [];
    const bandCounts = [0, 0, 0];
    filtered.forEach(f => {
        if (!f.coords || f.coords[0] === 0) return;
        const cost = costOf(f, tripType);
        bandCounts[bandFor(cost, budget)] += 1;
        const circle = L.circleMarker(f.coords, {
            radius: 8, fillColor: BAND_COLORS[bandFor(cost, budget)], color: '#ffffff', weight: 2, opacity: 1, fillOpacity: 0.9
        }).addTo(map);

        const safePopupImg = f.img !== NO_PHOTO && /^(https:\/\/|images\/)/.test(f.img) ? f.img : '';
        circle.bindPopup(`
            <div class="p-3">
                ${safePopupImg ? `<img src="${safePopupImg}" width="200" height="96" class="w-full h-24 object-cover rounded-lg mb-2" loading="lazy" alt="${sanitize(f.city)}">` : ''}
                <h4 class="font-bold text-slate-900">${sanitize(f.city)}</h4>
                <p class="text-xs text-slate-500 mb-2">${sanitize(f.airport)}</p>
                <p class="text-sm font-semibold text-sky-700">${formatCurrency(cost)}</p>
            </div>
        `);
        circle.homeLatLng = L.latLng(f.coords);
        markers.push(circle);
        bounds.push(f.coords);
    });
    bandCounts.forEach((n, i) => {
        const row = document.getElementById(`legend-band-${i}`)?.parentElement;
        if (row) row.classList.toggle('hidden', n === 0);
    });
    if (bounds.length && origin) {
        bounds.push(origin.coords);
        map.fitBounds(bounds, { padding: [40, 40], maxZoom: 6 });
    }
    spreadPins();
}

function spreadPins() {
    if (!map) return;
    const pins = markers.filter(m => m.homeLatLng);
    const points = pins.map(m => map.latLngToContainerPoint(m.homeLatLng));
    const gap = 20;
    for (let pass = 0; pass < 8; pass++) {
        let moved = false;
        for (let i = 0; i < points.length; i++) {
            for (let j = i + 1; j < points.length; j++) {
                const dx = points[j].x - points[i].x;
                const dy = points[j].y - points[i].y;
                const dist = Math.hypot(dx, dy);
                if (dist >= gap) continue;
                const ux = dist > 0.5 ? dx / dist : 1;
                const uy = dist > 0.5 ? dy / dist : 0;
                const push = (gap - dist) / 2;
                points[i] = L.point(points[i].x - ux * push, points[i].y - uy * push);
                points[j] = L.point(points[j].x + ux * push, points[j].y + uy * push);
                moved = true;
            }
        }
        if (!moved) break;
    }
    pins.forEach((m, i) => m.setLatLng(map.containerPointToLatLng(points[i])));
}

const UNCONFIRMED_AIRLINES = /^(iberworld|partner airline)/i;

function renderResults(filtered, tripType, originCode, budget, grid, countLabel, activeFilter, budgetDisplay, isLive) {
    filtered = filtered.filter(f => costOf(f, tripType) <= budget).sort((a, b) => costOf(a, tripType) - costOf(b, tripType));
    activeFilter.classList.remove('hidden');
    const legendTitle = document.getElementById('legend-title');
    if (legendTitle) legendTitle.textContent = tripType === 'round' ? 'Round-trip cost' : 'One-way cost';
    const sortNote = document.getElementById('sort-note');
    if (sortNote) sortNote.classList.toggle('hidden', filtered.length < 2);
    budgetDisplay.innerText = formatCurrency(budget);

    lastPins = { filtered, tripType, originCode, budget };
    updateLegend(budget);
    drawPins();

    grid.innerHTML = '';

    if (filtered.length === 0) {
        const template = document.getElementById('zero-state-template');
        const clone = template.content.cloneNode(true);
        const p = clone.querySelector('p');
        if (p && isLive) {
            p.innerText += " (Live data check performed)";
        }
        grid.appendChild(clone);
        countLabel.innerText = "No flights found.";
        if (typeof lucide !== 'undefined') lucide.createIcons();
        return;
    }

    countLabel.innerText = `Found ${filtered.length} ${filtered.length === 1 ? 'destination' : 'destinations'}${isLive ? ' (Live)' : ' (Sample)'}`;

    const costs = filtered.map(x => tripType === 'round' ? x.price_round : x.price_one).sort((a, b) => a - b);
    const repeatCount = new Map();
    costs.forEach((c) => repeatCount.set(c, (repeatCount.get(c) || 0) + 1));
    const medianCost = costs[Math.floor(costs.length / 2)] || 1;
    const rate = (cost) => {
        const ratio = cost / medianCost;
        if (ratio < 0.8) return { label: 'Great value', hint: 'Book now', cls: 'rate-great' };
        if (ratio > 1.1) return { label: 'Above typical', hint: 'Better to wait', cls: 'rate-high' };
        return { label: 'Fair price', hint: 'No rush', cls: 'rate-fair' };
    };
    const faresClose = costs.length > 1 && costs[costs.length - 1] <= costs[0] * 1.1;

    filtered.forEach((f, index) => {
        const cost = tripType === 'round' ? f.price_round : f.price_one;
        const rating = rate(cost);
        let ratingCell = `<span class="pass-rate ${rating.cls}">${rating.label}<span class="pass-rate-hint">${rating.hint}</span></span>`;
        if (!isLive) ratingCell = '<span class="pass-estimate">Sample, not a live fare</span>';
        else if (faresClose) ratingCell = '<span class="pass-estimate">Close to the other fares</span>';

        const INDONESIAN_AIRPORTS = ['DPS','SUB','KNO','LBJ','LOP','JOG','BPN','PLM','MDC','UPG','YIA','CGK','HLP','BDJ','BDO','BEJ','BIK','BKS','BMU','BTH','BUW','DJB','DJJ','ENE','GLX','GTO','KAZ','KDI','KJT','KOE','KTG','LAH','LUW','MKQ','MKW','MLG','MOF','NAM','NBX','NRE','OTI','PDG','PGK','PKN','PKU','PKY','PLW','PNK','PSU','RTG','SMQ','SOC','SOQ','SQN','SRG','SWQ','SXK','TIM','TJQ','TMC','TRK','TTE','WBA','WGP','WMX','ZRI','AMQ'];
        const isIndonesian = INDONESIAN_AIRPORTS.includes(f.airport);
        const safeOrigin = /^[A-Z]{3}$/.test(originCode) ? originCode : 'CGK';
        const safeAirport = /^[A-Z]{3}$/.test(f.airport) ? f.airport : '';
        const safeDate = f.departureDate ? f.departureDate.replace(/[^0-9-]/g, '') : '';
        // Affiliate links
        const travelokaLink = buildTravelokaLink(safeOrigin, safeAirport, safeDate);
        const kiwiLink = isIndonesian ? null : buildKiwiLink(safeOrigin, safeAirport, f.departureDate || '');
        const aviasalesLink = buildAviasalesLink(safeOrigin, safeAirport, f.departureDate);
        
        const primaryLink = isIndonesian ? travelokaLink : aviasalesLink;
        const primaryLabel = isIndonesian ? 'Traveloka' : 'Aviasales';
        const secondaryLink = isIndonesian ? null : kiwiLink;
        const secondaryLabel = 'Kiwi.com';

        const card = document.createElement('article');
        card.className = "pass flight-card";
        card.setAttribute('role', 'listitem');
        card.style.animationDelay = `${Math.min(index, 12) * 0.05}s`;

        const safeImg = typeof f.img === 'string' && (f.img.startsWith('https://') || /^images\/[\w-]+\.(jpg|png|webp|svg)$/.test(f.img)) ? f.img : NO_PHOTO;
        const hasPhoto = safeImg !== NO_PHOTO;
        const stopsLabel = f.stops > 0 ? `${f.stops} stop` : 'Direct';
        const tripText = tripType === 'one' ? 'One-way' : 'Round trip';
        const dateText = formatFareDate(safeDate, document.getElementById('datePref')?.value);
        const estimate = repeatCount.get(cost) > 1;
        const fareNote = dateText ? `${tripText} \u00b7 ${dateText}` : tripText;

        card.innerHTML = `
            <div class="pass-code num" title="${sanitize(f.airport)}">${sanitize(f.airport)}</div>
            <div class="pass-dest">
                ${hasPhoto ? `<img src="${safeImg}"
                     alt=""
                     width="56" height="56"
                     loading="lazy"
                     onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'pass-thumb pass-tile',textContent:this.dataset.l}));"
                     data-l="${sanitize((f.city || '?').charAt(0).toUpperCase())}"
                     class="pass-thumb">` : cityTile(f.city)}
                <div>
                    <h3 class="pass-city">${sanitize(f.city)}</h3>
                    <p class="pass-meta">${sanitize(f.country)}</p>
                </div>
            </div>
            <dl class="pass-info num">
                <div><dt>Route</dt><dd>${sanitize(safeOrigin)} &rarr; ${sanitize(f.airport)}</dd></div>
                <div><dt>Flight</dt><dd>${stopsLabel}</dd></div>
                <div><dt>Airline</dt><dd>${sanitize(f.airline || '')}${isLive && UNCONFIRMED_AIRLINES.test(f.airline || '') ? '<span class="pass-estimate pass-airline-check">Check airline on booking site</span>' : ''}</dd></div>
                <div><dt>Rating</dt><dd>${ratingCell}</dd></div>
            </dl>
            <div class="pass-fare">
                <span class="pass-price num">${formatCurrency(cost)}</span>
                <span class="pass-fare-note num">${sanitize(fareNote)}</span>
                ${!isLive ? '<span class="pass-fare-note pass-sample">Sample</span>' : ''}
                ${isLive && estimate ? '<span class="pass-fare-note pass-estimate" title="The same fare shows on more than one route. Confirm it on the booking site.">Estimated price</span>' : ''}
            </div>
            <div class="pass-actions">
                <a href="${primaryLink}" target="_blank" rel="noopener" class="pass-btn pass-btn-primary affiliate-link" data-destination="${f.airport}" data-origin="${originCode}" data-provider="${primaryLabel.toLowerCase()}" data-price="${cost}">${primaryLabel}</a>
                ${secondaryLink ? '<a href="' + secondaryLink + '" target="_blank" rel="noopener" class="pass-btn pass-btn-ghost affiliate-link" data-destination="' + f.airport + '" data-origin="' + originCode + '" data-provider="kiwi" data-price="' + cost + '">' + secondaryLabel + '</a>' : ''}
                <button class="share-btn" data-destination="${f.airport}" data-origin="${originCode}" data-price="${cost}" data-city="${sanitize(f.city)}" aria-label="Share this deal" title="Share">
                    <i data-lucide="share-2" class="w-4 h-4"></i>
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function fitMadLib(sel) {
    const cs = getComputedStyle(sel);
    const probe = document.createElement('span');
    probe.style.cssText = `position:absolute;visibility:hidden;white-space:pre;font-family:${cs.fontFamily};font-size:${cs.fontSize};font-style:${cs.fontStyle};font-weight:${cs.fontWeight};font-variant-numeric:${cs.fontVariantNumeric};letter-spacing:${cs.letterSpacing}`;
    probe.textContent = sel.options[sel.selectedIndex]?.text || '';
    document.body.appendChild(probe);
    const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    sel.style.width = `${Math.ceil(probe.getBoundingClientRect().width + pad + 6)}px`;
    probe.remove();
}

function fitAllMadLibs() {
    document.querySelectorAll('.mad-lib-select').forEach(fitMadLib);
}

document.addEventListener('change', (e) => {
    if (e.target.classList && e.target.classList.contains('mad-lib-select')) fitMadLib(e.target);
});
window.addEventListener('resize', fitAllMadLibs);

function syncNav() {
    const nav = document.querySelector('.site-nav');
    if (nav) nav.classList.toggle('is-stuck', window.scrollY > 8);
}
window.addEventListener('scroll', syncNav, { passive: true });
document.addEventListener('DOMContentLoaded', syncNav);

document.addEventListener("DOMContentLoaded", function () {
    fitAllMadLibs();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAllMadLibs);
    if (typeof lucide !== 'undefined') lucide.createIcons();
    renderRecentSearches();

    // Set initial mode status text
    const isDark = document.body.classList.contains('dark');
    const themeIcon = document.getElementById('theme-icon-nav');
    if (themeIcon) {
        themeIcon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    const revealElements = document.querySelectorAll('.reveal-text');
    revealElements.forEach(element => {
        if (element.tagName === 'SELECT' || element.tagName === 'BUTTON') return;
        const text = element.innerText;
        if (!text.trim()) return;
        if (element.children.length === 0) {
            const words = text.split(' ').map(word => `<span class="word-wrapper"><span class="word-inner">${word}&nbsp;</span></span>`).join('');
            element.innerHTML = words;
        } else {
            element.classList.add('opacity-0', 'translate-y-4', 'transition-all', 'duration-700');
        }
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove('opacity-0', 'translate-y-4');
                entry.target.classList.add('reveal-active');
                const innerWords = entry.target.querySelectorAll('.word-inner');
                innerWords.forEach((word, index) => {
                    word.style.transitionDelay = `${index * 0.03}s`;
                    word.classList.add('reveal-active');
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    revealElements.forEach(el => observer.observe(el));
});

function toggleMenu() {
    const menu = document.getElementById('fullscreen-menu');
    const opening = menu.classList.toggle('menu-open');
    menu.classList.toggle('menu-closed');
    menu.setAttribute('aria-hidden', opening ? 'false' : 'true');
}

document.addEventListener('click', (e) => {
    const link = e.target.closest('.affiliate-link');
    if (link) {
        const dest = link.dataset.destination;
        const origin = link.dataset.origin;
        const provider = link.dataset.provider;
        const price = link.dataset.price || '';
        
        // Google Analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'affiliate_click', { 
                destination: dest, 
                origin: origin, 
                provider: provider,
                price: price,
                event_category: 'affiliate',
                event_label: provider + '_' + origin + '_' + dest
            });
        }
        
        // Vercel Analytics
        if (typeof window.va !== 'undefined') {
            window.va('event', 'affiliate_click', {
                destination: dest,
                origin: origin,
                provider: provider,
                price: price
            });
        }
        
        // Travelpayouts handled automatically by emrld script
        console.log('[Radius] affiliate_click', { destination: dest, origin: origin, provider: provider, price: price });
    }
    
    // Share button handler
    const shareBtn = e.target.closest('.share-btn');
    if (shareBtn) {
        e.preventDefault();
        const dest = shareBtn.dataset.destination;
        const origin = shareBtn.dataset.origin;
        const price = shareBtn.dataset.price;
        const city = shareBtn.dataset.city;
        const text = `${city} (${dest}) from ${origin} — Rp ${parseInt(price).toLocaleString('id-ID')}\n\nCari penerbangan murah berdasarkan budget di Radius →`;
        const url = `https://radiusfly.vercel.app/?origin=${origin}&budget=${price}`;
        
        if (navigator.share) {
            navigator.share({ title: 'Radius Flight Deal', text: text, url: url }).catch(() => {});
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(`${text} ${url}`).then(() => {
                showToast('Link copied! Share it anywhere.');
            }).catch(() => {});
        }
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'share', { method: 'result_card', destination: dest });
        }
        if (typeof window.va !== 'undefined') {
            window.va('event', 'share', { destination: dest });
        }
    }
});
