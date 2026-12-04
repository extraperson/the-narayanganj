/* ==========================================================================
   THE NARAYANGANJ - INTERACTIVE EXPLORE & UPAZILA MAP MODULE (OFFLINE-FIRST)
   ========================================================================== */

const NARAYANGANJ_REGIONS = {
  'সব এলাকা': {
    title: 'সমগ্র নারায়ণগঞ্জ জেলা',
    badge: '৫টি উপজেলা ও সিটি কর্পোরেশন',
    desc: 'শীতলক্ষ্যা, মেঘনা ও ব্রহ্মপুত্র বিধৌত ঐতিহ্যবাহী শিল্প ও বন্দরনগরী। প্রাচ্যের ডান্ডি খ্যাত এই জেলায় ঐতিহাসিক সোনারগাঁও, পাট ও নিটওয়্যার শিল্প এবং আধুনিক নাগরিক সেবার সমন্বয় রয়েছে।',
    stats: 'আয়তন: ৬৮৪.৩৭ বর্গ কিমি • ৫টি উপজেলা'
  },
  'চাষাড়া': {
    title: 'চাষাড়া ও নারায়ণগঞ্জ সদর',
    badge: 'প্রাণকেন্দ্র ও বাণিজ্যিক অঞ্চল',
    desc: 'নারায়ণগঞ্জ শহরের মূল কেন্দ্রবিন্দু। জেলা প্রশাসন, প্রধান হাসপাতাল ও ডায়াগনস্টিক সেন্টার, ব্যাংক, শিক্ষা প্রতিষ্ঠান এবং রেল ও বাস টার্মিনাল এই অঞ্চলে অবস্থিত।',
    stats: 'প্রধান কেন্দ্র: চাষাড়া, নিতাইগঞ্জ, ২নং রেলগেট'
  },
  'সিদ্ধিরগঞ্জ': {
    title: 'সিদ্ধিরগঞ্জ অঞ্চল (নাসিক)',
    badge: 'শিল্প ও বিদ্যুৎ কেন্দ্র',
    desc: 'নারায়ণগঞ্জ সিটি কর্পোরেশনের (নাসিক ১–১০ নং ওয়ার্ড) অন্তর্ভুক্ত গুরুত্বপূর্ণ শিল্পাঞ্চল। আদমজী ইপিজেড, সিদ্ধিরগঞ্জ বিদ্যুৎ কেন্দ্র এবং ঢাকা-চট্টগ্রাম মহাসড়কের সংযোগস্থল এখানে অবস্থিত।',
    stats: 'অন্তর্ভুক্ত: আদমজী, শিমরাইল, সাইনবোর্ড, চিটাগাং রোড'
  },
  'ফতুল্লা': {
    title: 'ফতুল্লা থানা (সদর উপজেলা)',
    badge: 'নিটওয়্যার ও আবাসিক এলাকা',
    desc: 'বাংলাদেশের অন্যতম বৃহৎ নিটওয়্যার গার্মেন্টস ও শিল্পাঞ্চল। বুড়িগঙ্গা নদীর তীরে অবস্থিত এই অঞ্চলে বিসিক শিল্পনগরী, শহীদ রিয়াজ উদ্দিন স্টেডিয়াম ও ঘনবসতিপূর্ণ আবাসিক এলাকা রয়েছে।',
    stats: 'অন্তর্ভুক্ত: পঞ্চবটি, বিসিক, পাগলা, কাশিপুর, কুতুবপুর'
  },
  'বন্দর': {
    title: 'বন্দর উপজেলা',
    badge: 'ঐতিহাসিক দুর্গ ও নৌবন্দর',
    desc: 'শীতলক্ষ্যা নদীর পূর্ব তীরে অবস্থিত ঐতিহাসিক উপজেলা। এখানে সোনাকান্দা দুর্গ, কদম রসুল দরগাহ, মদনগঞ্জ ঘাট এবং নাসিক-এর ১৯ থেকে ২৭ নং ওয়ার্ড অবস্থিত।',
    stats: 'অন্তর্ভুক্ত: বন্দর বাজার, মদনপুর, নবীগঞ্জ, কলাগাছিয়া'
  },
  'সোনারগাঁও': {
    title: 'সোনারগাঁও উপজেলা',
    badge: 'প্রাচীন রাজধানী ও পর্যটন',
    desc: 'বাংলার প্রাচীন রাজধানী। ঐতিহাসিক পানাম নগর, বাংলাদেশ লোক ও কারুশিল্প ফাউন্ডেশন (জাদুঘর), গিয়াসউদ্দিন আযম শাহের মাজার এবং মেঘনা ঘাট শিল্পাঞ্চল এই উপজেলায় অবস্থিত।',
    stats: 'অন্তর্ভুক্ত: মোগড়াপাড়া, পানাম, কাঁচপুর, মেঘনাঘাট'
  },
  'রূপগঞ্জ': {
    title: 'রূপগঞ্জ উপজেলা',
    badge: 'পূর্বাচল ও জামদানি পল্লী',
    desc: 'ঐতিহ্যবাহী জামদানি শাড়ির মূল উৎপাদন কেন্দ্র ও আধুনিক পূর্বাচল নতুন শহর প্রকল্পের এলাকা। শীতলক্ষ্যা নদীর তীরে মুড়াপাড়া জমিদার বাড়ি ও অসংখ্য শিল্পকারখানা এখানে অবস্থিত।',
    stats: 'অন্তর্ভুক্ত: ভুলতা, গাউছিয়া, তারাব, কাঞ্চন, পূর্বাচল'
  },
  'আড়াইহাজার': {
    title: 'আড়াইহাজার উপজেলা',
    badge: 'তাঁতশিল্প ও অর্থনৈতিক অঞ্চল',
    desc: 'মেঘনা নদীর তীরবর্তী ঐতিহ্যবাহী তাঁত ও বস্ত্রশিল্প সমৃদ্ধ উপজেলা। এখানে বাংলাদেশ স্পেশাল ইকোনমিক জোন (জাপানি অর্থনৈতিক অঞ্চল) ও বিশনন্দী ফেরিঘাট অবস্থিত।',
    stats: 'অন্তর্ভুক্ত: আড়াইহাজার বাজার, গোপালদী, দুপ্তারা, বিশনন্দী'
  }
};

// প্রতিটি উপজেলার অধীনস্থ পরিচিত এলাকার কিওয়ার্ড (ডেটা ম্যাচিং নির্ভুল করার জন্য)
const REGION_KEYWORDS = {
  'চাষাড়া': ['চাষাড়া', 'চাষাড়া', 'সদর', 'নিতাইগঞ্জ', 'রেলগেট', 'খানপুর', 'মন্ডলপাড়া', 'আমলাপাড়া', 'গলাচিপা', 'জামতলা', 'কলেজ রোড', 'কালীর বাজার', 'টানবাজার', 'মিশনপাড়া'],
  'সিদ্ধিরগঞ্জ': ['সিদ্ধিরগঞ্জ', 'আদমজী', 'শিমরাইল', 'সাইনবোর্ড', 'চিটাগাং রোড', 'চট্টগ্রাম রোড', 'মৌচাক', 'সানারপাড়', 'গোদনাইল', 'জালকুড়ি'],
  'ফতুল্লা': ['ফতুল্লা', 'পঞ্চবটি', 'বিসিক', 'পাগলা', 'কাশিপুর', 'কুতুবপুর', 'দাপা', 'শিবু মার্কেট', 'ভুইগড়', 'ভূঁইগড়', 'রঘুনাথপুর'],
  'বন্দর': ['বন্দর', 'মদনপুর', 'নবীগঞ্জ', 'কলাগাছিয়া', 'মদনগঞ্জ', 'ধামগড়', 'সোনাকান্দা', 'লক্ষ্মণখোলা'],
  'সোনারগাঁও': ['সোনারগাঁও', 'সোনারগাঁ', 'মোগড়াপাড়া', 'পানাম', 'কাঁচপুর', 'মেঘনাঘাট', 'মেঘনা ঘাট', 'বৈদ্যেরবাজার', 'জামপুর'],
  'রূপগঞ্জ': ['রূপগঞ্জ', 'ভুলতা', 'গাউছিয়া', 'তারাব', 'তারাবো', 'কাঞ্চন', 'পূর্বাচল', 'মুড়াপাড়া', 'বরপা'],
  'আড়াইহাজার': ['আড়াইহাজার', 'আড়াইহাজার', 'গোপালদী', 'দুপ্তারা', 'বিশনন্দী', 'ব্রাহ্মন্দী', 'ফতেপুর']
};

let selectedExploreArea = 'সব এলাকা';
let selectedExploreCat = 'সব';

function openExplorePage(push = true) {
  const page = document.getElementById('explorePage');
  if (!page) return;

  renderExploreInfoBox();
  renderExploreListings();

  page.classList.add('open');
  page.scrollTop = 0;

  if (typeof setActiveNav === 'function') {
    setActiveNav('nav-explore');
  }

  if (push) {
    window.history.pushState({ page: 'explore' }, '', '#explore');
  }
}

function closeExplorePage() {
  if (typeof closeSlide === 'function') {
    closeSlide('explorePage');
  } else {
    const page = document.getElementById('explorePage');
    if (page) page.classList.remove('open');
  }
  if (typeof clearHashIfMatches === 'function') {
    clearHashIfMatches('#explore');
  }
}

function selectExploreArea(areaKey) {
  selectedExploreArea = areaKey;
  const svg = document.getElementById('ngSvgMap');
  const resetBtn = document.getElementById('resetMapZoomBtn');

  if (resetBtn) {
    resetBtn.style.display = (areaKey === 'সব এলাকা') ? 'none' : 'inline-flex';
  }

  // ১. SVG ম্যাপ জুম-ইন ফোকাস ও অন্যান্য উপজেলা হাইড করার অ্যানিমেশন
  document.querySelectorAll('#ngSvgMap .map-region').forEach(el => {
    const regionName = el.getAttribute('data-area');
    const shape = el.querySelector('.region-shape');

    if (areaKey === 'সব এলাকা') {
      el.style.opacity = '1';
      el.style.pointerEvents = 'auto';
      el.style.transform = 'translate(0px, 0px) scale(1)';
      if (shape) shape.style.strokeWidth = '1.5';
    } else if (regionName === areaKey) {
      // সিলেক্ট করা উপজেলাকে মাঝখানে (180, 135) এনে বড় করা
      const cx = parseFloat(el.getAttribute('data-cx') || '180');
      const cy = parseFloat(el.getAttribute('data-cy') || '135');
      const scale = 1.65;
      const tx = 180 - cx * scale;
      const ty = 135 - cy * scale;

      if (svg) svg.appendChild(el); // সবার উপরে নিয়ে আসা
      el.style.opacity = '1';
      el.style.pointerEvents = 'auto';
      el.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
      if (shape) shape.style.strokeWidth = '2.5';
    } else {
      // বাকি উপজেলাগুলো পেছন থেকে হাইড হয়ে যাবে
      el.style.opacity = '0.08';
      el.style.pointerEvents = 'none';
      el.style.transform = 'scale(0.92)';
    }
  });

  // ২. উপজেলা চিপস হাইলাইট আপডেট
  const chipBar = document.getElementById('exploreAreaChips');
  if (chipBar) {
    chipBar.querySelectorAll('.area-chip').forEach(chip => {
      chip.classList.toggle('active', chip.getAttribute('data-area') === areaKey);
    });
  }

  renderExploreInfoBox();
  renderExploreListings();
}

function setExploreCategory(catValue) {
  selectedExploreCat = catValue;
  renderExploreListings();
}

function renderExploreInfoBox() {
  const info = NARAYANGANJ_REGIONS[selectedExploreArea] || NARAYANGANJ_REGIONS['সব এলাকা'];
  const titleEl = document.getElementById('expRegionTitle');
  const badgeEl = document.getElementById('expRegionBadge');
  const descEl = document.getElementById('expRegionDesc');
  const statsEl = document.getElementById('expRegionStats');

  if (titleEl) titleEl.innerText = info.title;
  if (badgeEl) badgeEl.innerText = info.badge;
  if (descEl) descEl.innerText = info.desc;
  if (statsEl) statsEl.innerText = info.stats;
}

function getExploreCachedData() {
  let combined = [];

  // ডাক্তারদের ব্যক্তিগত চেম্বার (doctorsData) বাদ দিয়ে বাকি সব প্রাতিষ্ঠানিক ডেটা নেওয়া হচ্ছে
  if (typeof placesData !== 'undefined' && Array.isArray(placesData)) {
    combined = [
      ...placesData,
      ...(typeof healthData !== 'undefined' ? healthData : []),
      ...(typeof educationData !== 'undefined' ? educationData : []),
      ...(typeof restaurantsData !== 'undefined' ? restaurantsData : []),
      ...(typeof bankingData !== 'undefined' ? bankingData : []),
      ...(typeof transportData !== 'undefined' ? transportData : []),
      ...(typeof adminData !== 'undefined' ? adminData : []),
      ...(typeof telecomData !== 'undefined' ? telecomData : [])
    ];
  }

  // মেমোরি খালি থাকলে সরাসরি অফলাইন ক্যাশ থেকে পড়া হবে
  if (combined.length === 0) {
    try {
      const rawCache = localStorage.getItem('the_narayanganj_offline_cache');
      if (rawCache) {
        const parsed = JSON.parse(rawCache);
        combined = [
          ...(parsed.places || []),
          ...(parsed.health || []),
          ...(parsed.education || []),
          ...(parsed.restaurants || []),
          ...(parsed.banking || []),
          ...(parsed.transport || []),
          ...(parsed.admin || []),
          ...(parsed.telecom || [])
        ];
      }
    } catch (e) {}
  }

  return combined;
}

function matchExploreUpazila(item, selectedArea) {
  if (selectedArea === 'সব এলাকা') return true;

  // সব সম্ভাব্য লোকেশন ফিল্ড একত্রিত করা (শিক্ষা প্রতিষ্ঠানের upazila ও পরিবহনের boarding_point সহ)
  const searchableLocation = [
    item.area || '',
    item.upazila || '',
    item.address || '',
    item.territory || '',
    item.boarding_point || '',
    item.destination || ''
  ].join(' ').toLowerCase();

  const keywords = REGION_KEYWORDS[selectedArea] || [selectedArea.toLowerCase()];
  return keywords.some(kw => searchableLocation.includes(kw.toLowerCase()));
}

function matchExploreCategory(item, filterCat) {
  if (filterCat === 'সব') return true;
  const cat = (item.category || '').toLowerCase();

  if (filterCat === 'স্বাস্থ্য') {
    return cat.includes('হাসপাতাল') || cat.includes('কনসাল্টেশন') || cat.includes('ডায়াগনস্টিক') || cat.includes('ডেন্টাল') || cat.includes('চক্ষু') || cat.includes('ব্লাড') || cat.includes('ফার্মেসী') || cat.includes('ক্লিনিক');
  }
  if (filterCat === 'ব্যাংক') {
    return cat.includes('ব্যাংক') || cat.includes('উপশাখা') || cat.includes('এজেন্ট') || cat.includes('এটিএম') || cat.includes('মোবাইল ব্যাংকিং');
  }
  if (filterCat === 'শিক্ষা') {
    return cat.includes('শিক্ষা') || cat.includes('স্কুল') || cat.includes('কলেজ') || cat.includes('মাদরাসা') || cat.includes('বিশ্ববিদ্যালয়');
  }
  if (filterCat === 'রেস্টুরেন্ট') {
    return cat.includes('রেস্টুরেন্ট') || cat.includes('রেস্তোরাঁ') || cat.includes('ক্যাফে') || cat.includes('খাবার');
  }
  if (filterCat === 'পরিবহন') {
    return cat.includes('পরিবহন') || cat.includes('বাস') || cat.includes('ট্রেন') || cat.includes('লঞ্চ') || Boolean(item.destination);
  }
  if (filterCat === 'প্রশাসন') {
    return cat.includes('প্রশাসন') || cat.includes('সংসদ') || cat.includes('সিটি কর্পোরেশন') || cat.includes('উপজেলা') || cat.includes('পৌরসভা') || cat.includes('ইউনিয়ন') || cat.includes('জরুরি') || cat.includes('থানা');
  }
  return cat.includes(filterCat.toLowerCase());
}

function renderExploreTransportCard(item, container) {
  const card = document.createElement('div');
  card.className = 'place-card';
  card.onclick = () => { if (typeof openDetails === 'function') openDetails(item); };

  const routeText = item.destination ? `${item.boarding_point || item.area || 'নারায়ণগঞ্জ'} ➔ ${item.destination}` : (item.area || 'নারায়ণগঞ্জ');
  const fareBadge = item.fare ? `<span style="font-size: 11px; background: #FEF3C7; color: #92400E; padding: 2px 8px; border-radius: 6px; font-weight: 700;">ভাড়া: ${item.fare}</span>` : '';

  card.innerHTML = `
    <div class="place-header" style="align-items: flex-start;">
      <div>
        <div class="place-title">${item.name}</div>
        <div class="place-area" style="margin-top: 3px;"><i class="fa-solid fa-route" style="color: var(--primary);"></i> ${routeText}</div>
      </div>
      ${fareBadge}
    </div>
    ${item.schedule ? `<div style="font-size: 11.5px; color: #475569; margin-top: 6px;"><i class="fa-regular fa-clock"></i> সময়সূচি: ${item.schedule}</div>` : ''}
  `;
  container.appendChild(card);
}

function renderExploreListings() {
  const container = document.getElementById('exploreListings');
  const countBadge = document.getElementById('expResultCount');
  if (!container) return;
  container.innerHTML = '';

  const allItems = getExploreCachedData();

  const filtered = allItems.filter(item => {
    if (!item || !item.name) return false;
    return matchExploreUpazila(item, selectedExploreArea) && matchExploreCategory(item, selectedExploreCat);
  });

  if (countBadge) {
    const bnCount = typeof toBanglaNumber === 'function' ? toBanglaNumber(filtered.length) : filtered.length;
    countBadge.innerText = `${bnCount}টি তথ্য`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="background: #FFFFFF; border: 1px dashed #CBD5E1; border-radius: 14px; padding: 32px 18px; text-align: center; margin-top: 4px;">
        <div style="width: 48px; height: 48px; border-radius: 50%; background: #F1F5F9; color: #64748B; display: flex; align-items: center; justify-content: center; font-size: 20px; margin: 0 auto 10px;">
          <i class="fa-solid fa-map-location-dot"></i>
        </div>
        <div style="font-size: 14.5px; font-weight: 700; color: #1E293B;">এই উপজেলায় বা ক্যাটাগরিতে এখনো তথ্য যুক্ত হয়নি</div>
        <p style="font-size: 12px; color: #64748B; margin-top: 4px; line-height: 1.5;">
          আপনার জানা কোনো প্রতিষ্ঠান বা সেবার তথ্য থাকলে আমাদের পাঠিয়ে দিন।
        </p>
        <button type="button" onclick="openSubmitForm()" class="btn-action btn-call" style="margin: 14px auto 0; padding: 9px 18px; width: fit-content; font-size: 13px; border: none; cursor: pointer;">
          <i class="fa-solid fa-plus-circle"></i> নতুন তথ্য যোগ করুন
        </button>
      </div>
    `;
    return;
  }

  // সর্বাধিক ৫০টি কার্ড রেন্ডার করা হবে যাতে অফলাইন স্ক্রল স্মুথ থাকে
  filtered.slice(0, 50).forEach(item => {
    if (item.destination || (item.category || '').includes('পরিবহন')) {
      renderExploreTransportCard(item, container);
    } else if (typeof renderStandardPlaceCard === 'function') {
      renderStandardPlaceCard(item, container);
    } else {
      const card = document.createElement('div');
      card.className = 'place-card';
      card.onclick = () => { if (typeof openDetails === 'function') openDetails(item); };
      card.innerHTML = `
        <div class="place-header">
          <div>
            <div class="place-title">${item.name}</div>
            <div class="place-area"><i class="fa-solid fa-location-dot"></i> ${item.upazila || item.area || 'নারায়ণগঞ্জ'}</div>
          </div>
          <span style="font-size: 11px; background: #F1F5F9; color: #475569; padding: 2px 8px; border-radius: 6px; font-weight: 600;">${item.category || ''}</span>
        </div>
      `;
      container.appendChild(card);
    }
  });
}