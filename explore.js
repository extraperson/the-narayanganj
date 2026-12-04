/* ==========================================================================
   THE NARAYANGANJ - INTERACTIVE EXPLORE & OFFLINE GEOJSON MAP MODULE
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

const REGION_KEYWORDS = {
  'চাষাড়া': ['চাষাড়া', 'চাষাড়া', 'সদর', 'নিতাইগঞ্জ', 'রেলগেট', 'খানপুর', 'মন্ডলপাড়া', 'আমলাপাড়া', 'গলাচিপা', 'জামতলা', 'কলেজ রোড', 'কালীর বাজার', 'টানবাজার', 'মিশনপাড়া'],
  'সিদ্ধিরগঞ্জ': ['সিদ্ধিরগঞ্জ', 'আদমজী', 'শিমরাইল', 'সাইনবোর্ড', 'চিটাগাং রোড', 'চট্টগ্রাম রোড', 'মৌচাক', 'সানারপাড়', 'গোদনাইল', 'জালকুড়ি'],
  'ফতুল্লা': ['ফতুল্লা', 'পঞ্চবটি', 'বিসিক', 'পাগলা', 'কাশিপুর', 'কুতুবপুর', 'দাপা', 'শিবু মার্কেট', 'ভুইগড়', 'ভূঁইগড়', 'রঘুনাথপুর'],
  'বন্দর': ['বন্দর', 'মদনপুর', 'নবীগঞ্জ', 'কলাগাছিয়া', 'মদনগঞ্জ', 'ধামগড়', 'সোনাকান্দা', 'লক্ষ্মণখোলা'],
  'সোনারগাঁও': ['সোনারগাঁও', 'সোনারগাঁ', 'মোগড়াপাড়া', 'পানাম', 'কাঁচপুর', 'মেঘনাঘাট', 'মেঘনা ঘাট', 'বৈদ্যেরবাজার', 'জামপুর'],
  'রূপগঞ্জ': ['রূপগঞ্জ', 'ভুলতা', 'গাউছিয়া', 'তারাব', 'তারাবো', 'কাঞ্চন', 'পূর্বাচল', 'মুড়াপাড়া', 'বরপা'],
  'আড়াইহাজার': ['আড়াইহাজার', 'আড়াইহাজার', 'গোপালদী', 'দুপ্তারা', 'বিশনন্দী', 'ব্রাহ্মন্দী', 'ফতেপুর']
};

const UPAZILA_COLORS = {
  'রূপগঞ্জ': { fill: '#FDE68A', stroke: '#D97706', text: '#78350F' },
  'আড়াইহাজার': { fill: '#DDD6FE', stroke: '#7C3AED', text: '#4C1D95' },
  'সিদ্ধিরগঞ্জ': { fill: '#BAE6FD', stroke: '#0284C7', text: '#0C4A6E' },
  'সোনারগাঁও': { fill: '#FED7AA', stroke: '#EA580C', text: '#7C2D12' },
  'ফতুল্লা': { fill: '#FBCFE8', stroke: '#DB2777', text: '#831843' },
  'চাষাড়া': { fill: '#BBF7D0', stroke: '#16A34A', text: '#064E3B' },
  'বন্দর': { fill: '#A5F3FC', stroke: '#0891B2', text: '#164E63' }
};

let selectedExploreArea = 'সব এলাকা';
let selectedExploreCat = 'সব';
let geoMapInitialized = false;
let mapProjectionBounds = null;

function detectUpazilaFromProps(props) {
  const raw = JSON.stringify(props || {}).toLowerCase();
  if (raw.includes('rupgonj') || raw.includes('rupganj') || raw.includes('রূপগঞ্জ')) return 'রূপগঞ্জ';
  if (raw.includes('araihazar') || raw.includes('আড়াইহাজার') || raw.includes('আড়াইহাজার')) return 'আড়াইহাজার';
  if (raw.includes('siddhirganj') || raw.includes('সিদ্ধিরগঞ্জ')) return 'সিদ্ধিরগঞ্জ';
  if (raw.includes('sonargaon') || raw.includes('সোনারগাঁও') || raw.includes('সোনারগাঁ')) return 'সোনারগাঁও';
  if (raw.includes('fatullah') || raw.includes('ফতুল্লা')) return 'ফতুল্লা';
  if (raw.includes('bandar') || raw.includes('বন্দর')) return 'বন্দর';
  if (raw.includes('sadar') || raw.includes('narayanganj') || raw.includes('সদর') || raw.includes('চাষাড়া')) return 'চাষাড়া';
  return 'চাষাড়া';
}

function projectCoord(lon, lat, bounds, width = 360, height = 320, pad = 18) {
  const scaleX = (width - pad * 2) / (bounds.maxLon - bounds.minLon || 1);
  const scaleY = (height - pad * 2) / (bounds.maxLat - bounds.minLat || 1);
  const scale = Math.min(scaleX, scaleY);

  const offsetX = (width - (bounds.maxLon - bounds.minLon) * scale) / 2;
  const offsetY = (height - (bounds.maxLat - bounds.minLat) * scale) / 2;

  const x = offsetX + (lon - bounds.minLon) * scale;
  const y = height - (offsetY + (lat - bounds.minLat) * scale);
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function extractBoundsFromGeoJSON(geojson) {
  let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
  function scanCoords(coords) {
    if (typeof coords[0] === 'number') {
      if (coords[0] < minLon) minLon = coords[0];
      if (coords[0] > maxLon) maxLon = coords[0];
      if (coords[1] < minLat) minLat = coords[1];
      if (coords[1] > maxLat) maxLat = coords[1];
    } else {
      coords.forEach(scanCoords);
    }
  }
  (geojson.features || []).forEach(f => {
    if (f.geometry && f.geometry.coordinates) scanCoords(f.geometry.coordinates);
  });
  return { minLon, maxLon, minLat, maxLat };
}

function geometryToSvgPath(geometry, bounds) {
  if (!geometry || !geometry.coordinates) return '';
  const type = geometry.type;
  const coords = geometry.coordinates;

  function ringToPath(ring) {
    return ring.map((pt, idx) => {
      const [x, y] = projectCoord(pt[0], pt[1], bounds);
      return `${idx === 0 ? 'M' : 'L'}${x},${y}`;
    }).join(' ');
  }

  if (type === 'Polygon') return coords.map(ring => ringToPath(ring) + ' Z').join(' ');
  if (type === 'MultiPolygon') return coords.map(poly => poly.map(ring => ringToPath(ring) + ' Z').join(' ')).join(' ');
  if (type === 'LineString') return ringToPath(coords);
  if (type === 'MultiLineString') return coords.map(line => ringToPath(line)).join(' ');
  return '';
}

async function initOfflineGeoMap() {
  if (geoMapInitialized) return;
  const svg = document.getElementById('ngSvgMap');
  const statusBadge = document.getElementById('mapDataStatusBadge');
  if (!svg) return;

  try {
    const adminRes = await fetch('narayanganj_admin.geojson');
    if (!adminRes.ok) throw new Error('GeoJSON not found');
    const adminData = await adminRes.json();

    mapProjectionBounds = extractBoundsFromGeoJSON(adminData);
    svg.innerHTML = '';

    // ১. নদ-নদী ও রাস্তাঘাট লেয়ার
    let roadsLayerHtml = '';
    try {
      const roadsRes = await fetch('narayanganj_roads.geojson');
      if (roadsRes.ok) {
        const roadsData = await roadsRes.json();
        (roadsData.features || []).forEach(f => {
          const p = f.properties || {};
          const d = geometryToSvgPath(f.geometry, mapProjectionBounds);
          if (!d) return;

          if (p.waterway) {
            roadsLayerHtml += `<path d="${d}" fill="none" stroke="#60A5FA" stroke-width="3.5" stroke-linecap="round" opacity="0.8" />`;
          } else if (p.highway === 'motorway' || p.highway === 'trunk' || p.highway === 'primary') {
            roadsLayerHtml += `<path d="${d}" fill="none" stroke="#EF4444" stroke-width="1.6" stroke-linecap="round" opacity="0.85" />`;
          } else if (p.highway === 'secondary' || p.highway === 'tertiary') {
            roadsLayerHtml += `<path d="${d}" fill="none" stroke="#F97316" stroke-width="1" opacity="0.75" />`;
          }
        });
      }
    } catch (e) {}

    // ২. উপজেলার আসল সীমানা রেন্ডার
    const regionGroups = {};
    (adminData.features || []).forEach(f => {
      const upazila = detectUpazilaFromProps(f.properties);
      const d = geometryToSvgPath(f.geometry, mapProjectionBounds);
      if (!d) return;
      if (!regionGroups[upazila]) regionGroups[upazila] = [];
      regionGroups[upazila].push(d);
    });

    Object.keys(regionGroups).forEach(upazila => {
      const colors = UPAZILA_COLORS[upazila] || UPAZILA_COLORS['চাষাড়া'];
      const combinedPath = regionGroups[upazila].join(' ');
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'map-region');
      g.setAttribute('data-area', upazila);
      g.style.cursor = 'pointer';
      g.style.transition = 'opacity 0.35s ease, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
      g.onclick = () => selectExploreArea(upazila);

      g.innerHTML = `<path class="region-shape" d="${combinedPath}" fill="${colors.fill}" stroke="${colors.stroke}" stroke-width="1.2" stroke-linejoin="round" />`;
      svg.appendChild(g);

      const bbox = g.getBBox();
      const cx = (bbox.x + bbox.width / 2).toFixed(1);
      const cy = (bbox.y + bbox.height / 2).toFixed(1);
      g.setAttribute('data-cx', cx);
      g.setAttribute('data-cy', cy);

      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.setAttribute('x', cx);
      label.setAttribute('y', cy);
      label.setAttribute('text-anchor', 'middle');
      label.setAttribute('dominant-baseline', 'middle');
      label.setAttribute('font-size', '11');
      label.setAttribute('font-weight', '800');
      label.setAttribute('fill', colors.text);
      label.style.pointerEvents = 'none';
      label.textContent = upazila === 'চাষাড়া' ? 'সদর / চাষাড়া' : upazila;
      g.appendChild(label);
    });

    // ৩. রাস্তাঘাট ও নদীর ওভারলে
    if (roadsLayerHtml) {
      const roadGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      roadGroup.setAttribute('id', 'geoRoadsOverlay');
      roadGroup.style.pointerEvents = 'none';
      roadGroup.innerHTML = roadsLayerHtml;
      svg.appendChild(roadGroup);
    }

    if (statusBadge) {
      statusBadge.innerText = 'GeoJSON অফলাইন ম্যাপ';
      statusBadge.style.background = '#DCFCE7';
      statusBadge.style.color = '#166534';
    }
    geoMapInitialized = true;
  } catch (err) {
    if (statusBadge) {
      statusBadge.innerText = 'GeoJSON লোড ত্রুটি (লাইভ সার্ভারে দেখুন)';
      statusBadge.style.background = '#FEF3C7';
      statusBadge.style.color = '#92400E';
    }
  }
}

function openExplorePage(push = true) {
  const page = document.getElementById('explorePage');
  if (!page) return;

  initOfflineGeoMap();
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
  const roadsOverlay = document.getElementById('geoRoadsOverlay');

  if (resetBtn) {
    resetBtn.style.display = (areaKey === 'সব এলাকা') ? 'none' : 'inline-flex';
  }

  // সিলেক্ট করা উপজেলার অধীনস্থ অঞ্চল (সিদ্ধিরগঞ্জ ও ফতুল্লা গ্যাডম ম্যাপে সদরের ভেতর থাকে)
  const mapTargetArea = (areaKey === 'সিদ্ধিরগঞ্জ' || areaKey === 'ফতুল্লা') ? 'চাষাড়া' : areaKey;

  document.querySelectorAll('#ngSvgMap .map-region').forEach(el => {
    const regionName = el.getAttribute('data-area');
    const shape = el.querySelector('.region-shape');

    if (areaKey === 'সব এলাকা') {
      el.style.opacity = '1';
      el.style.pointerEvents = 'auto';
      el.style.transform = 'translate(0px, 0px) scale(1)';
      if (shape) shape.style.strokeWidth = '1.2';
    } else if (regionName === mapTargetArea) {
      const cx = parseFloat(el.getAttribute('data-cx') || '180');
      const cy = parseFloat(el.getAttribute('data-cy') || '160');
      const scale = 1.65;
      const tx = 180 - cx * scale;
      const ty = 160 - cy * scale;

      if (svg) svg.appendChild(el);
      if (roadsOverlay && svg) svg.appendChild(roadsOverlay);

      el.style.opacity = '1';
      el.style.pointerEvents = 'auto';
      el.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
      if (shape) shape.style.strokeWidth = '2';

      if (roadsOverlay) {
        roadsOverlay.style.transition = 'opacity 0.35s ease, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
        roadsOverlay.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
        roadsOverlay.style.opacity = '0.9';
      }
    } else {
      el.style.opacity = '0.08';
      el.style.pointerEvents = 'none';
      el.style.transform = 'scale(0.92)';
    }
  });

  if (areaKey === 'সব এলাকা' && roadsOverlay) {
    roadsOverlay.style.transform = 'translate(0px, 0px) scale(1)';
    roadsOverlay.style.opacity = '1';
  }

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