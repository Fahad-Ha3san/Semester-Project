(() => {
  'use strict';

  function initCatalogPage() {
    const tbody = document.getElementById('catalog-tbody');
    if (!tbody) return;

    const searchInput = document.getElementById('search-input');
    const categorySelect = document.getElementById('category-select');
    const sortSelect = document.getElementById('sort-select');
    const countEl = document.getElementById('inventory-count');
    const emptyEl = document.getElementById('empty-state');
    const rows = Array.from(tbody.querySelectorAll('tr'));

    function updateCatalog() {
      const query = searchInput.value.trim().toLowerCase();
      const cat = categorySelect.value;
      const sortMode = sortSelect.value;

      const sorted = rows.slice().sort((a, b) => {
        if (sortMode === 'asc') return Number(a.dataset.price) - Number(b.dataset.price);
        if (sortMode === 'desc') return Number(b.dataset.price) - Number(a.dataset.price);
        return Number(a.dataset.index) - Number(b.dataset.index);
      });

      let visibleCount = 0;
      sorted.forEach((row) => {
        tbody.appendChild(row);
        const matchesQuery = !query || row.textContent.toLowerCase().includes(query);
        const matchesCat = cat === 'all' || row.dataset.category === cat;
        const visible = matchesQuery && matchesCat;
        row.hidden = !visible;
        if (visible) visibleCount++;
      });

      countEl.textContent = `${String(visibleCount).padStart(2, '0')} LISTINGS VERIFIED`;
      emptyEl.hidden = visibleCount > 0;
    }

    searchInput.addEventListener('input', updateCatalog);
    categorySelect.addEventListener('change', updateCatalog);
    sortSelect.addEventListener('change', updateCatalog);
  }

  function initOrderPage() {
    const form = document.getElementById('listing-form');
    if (!form) return;

    const tabPost = document.getElementById('tab-post');
    const tabOrder = document.getElementById('tab-order');
    const submitBtn = document.getElementById('submit-btn');
    const resetBtn = document.getElementById('reset-btn');
    const banner = document.getElementById('submit-banner');
    const errorBanner = document.getElementById('form-error');

    const itemName = document.getElementById('item-name');
    const itemCategory = document.getElementById('item-category');
    const itemCondition = document.getElementById('item-condition');
    const itemPrice = document.getElementById('item-price');
    const pickupZone = document.getElementById('pickup-zone');
    const studentName = document.getElementById('student-name');
    const studentEmail = document.getElementById('student-email');
    const rollNumber = document.getElementById('roll-number');
    const userAlias = document.getElementById('user-alias');
    const itemNotes = document.getElementById('item-notes');

    const previewModeTag = document.getElementById('preview-mode-tag');
    const previewCategory = document.getElementById('preview-category');
    const previewPrice = document.getElementById('preview-price');
    const previewTitle = document.getElementById('preview-title');
    const previewName = document.getElementById('preview-name');
    const previewEmail = document.getElementById('preview-email');
    const previewCondition = document.getElementById('preview-condition');
    const previewZone = document.getElementById('preview-zone');
    const previewAlias = document.getElementById('preview-alias');
    const previewRoll = document.getElementById('preview-roll');
    const previewNotes = document.getElementById('preview-notes');

    function syncPreview() {
      const price = parseInt(itemPrice.value, 10);
      previewTitle.textContent = itemName.value.trim() || 'Untitled Item';
      previewCategory.textContent = itemCategory.value.toUpperCase();
      previewName.textContent = studentName.value.trim() || 'Student';
      previewEmail.textContent = studentEmail.value.trim() || 'student@ist.edu.pk';
      previewCondition.textContent = itemCondition.value;
      previewPrice.textContent = isNaN(price) || price < 0 ? 'Rs. 0' : `Rs. ${price.toLocaleString('en-US')}`;
      previewZone.textContent = pickupZone.value;
      previewAlias.textContent = userAlias.value.trim() || '@student';
      previewRoll.textContent = rollNumber.value.trim() || '260401000';
      previewNotes.textContent = itemNotes.value.trim() || 'No additional notes provided.';
    }

    function validateForm() {
      const errors = [];
      let firstInvalid = null;

      function fail(input, message) {
        errors.push(message);
        if (!firstInvalid) firstInvalid = input;
      }

      if (!itemName.value.trim()) fail(itemName, 'Item name is required.');

      const priceVal = itemPrice.value.trim();
      if (priceVal === '' || isNaN(Number(priceVal)) || Number(priceVal) < 0) {
        fail(itemPrice, 'Enter a valid price (0 or higher).');
      }

      if (!studentName.value.trim()) fail(studentName, 'Student name is required.');

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(studentEmail.value.trim())) {
        fail(studentEmail, 'Enter a valid email address.');
      }

      if (!rollNumber.value.trim()) fail(rollNumber, 'IST roll number is required.');

      if (firstInvalid) firstInvalid.focus();
      return errors;
    }

    function setMode(mode) {
      const isPost = mode === 'post';
      tabPost.classList.toggle('mode-btn-active', isPost);
      tabOrder.classList.toggle('mode-btn-active', !isPost);
      tabPost.setAttribute('aria-selected', String(isPost));
      tabOrder.setAttribute('aria-selected', String(!isPost));
      previewModeTag.textContent = isPost ? 'FOR SALE' : 'WANTED / ORDER';
      submitBtn.textContent = isPost ? 'Publish to Catalog' : 'Submit Item Request';
      banner.hidden = true;
      errorBanner.hidden = true;
    }

    tabPost.addEventListener('click', () => setMode('post'));
    tabOrder.addEventListener('click', () => setMode('order'));

    [itemName, itemCategory, itemCondition, itemPrice, pickupZone, studentName, studentEmail, rollNumber, userAlias, itemNotes].forEach((el) => {
      el.addEventListener('input', syncPreview);
      el.addEventListener('change', syncPreview);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const errors = validateForm();
      if (errors.length > 0) {
        banner.hidden = true;
        errorBanner.textContent = errors.join(' ');
        errorBanner.hidden = false;
        return;
      }
      errorBanner.hidden = true;
      banner.textContent = `Confirmed for ${studentName.value.trim()} (${studentEmail.value.trim()}). Entry queued for IST Fall 2026 verification.`;
      banner.hidden = false;
    });

    resetBtn.addEventListener('click', () => {
      form.reset();
      banner.hidden = true;
      errorBanner.hidden = true;
      syncPreview();
    });

    syncPreview();
  }

  function initDropsPage() {
    const cards = document.querySelectorAll('.zone-card');
    if (!cards.length) return;

    const ZONES = {
      'DZ-01': {
        name: 'Library Steps',
        hours: '08:30 – 17:30 (Mon–Fri)',
        peak: '13:00 – 14:00',
        count: '14 Items',
        wait: '~5 Minutes',
        landmark: 'Meet at the north concrete steps under the Central Library awning. Security cameras cover the main walkway; test calculators and inspect past-paper bundles on the bench before paying.'
      },
      'DZ-02': {
        name: 'Block A Foyer',
        hours: '08:00 – 16:30 (Mon–Fri)',
        peak: '11:00 – 11:30',
        count: '9 Items',
        wait: '~10 Minutes',
        landmark: 'Ground-floor noticeboard bench beside the Aerospace & Avionics corridor. Best suited for lab coats, drafting instruments, and electronics kits between lab sessions.'
      },
      'DZ-03': {
        name: 'Main Cafeteria',
        hours: '09:00 – 20:00 (Mon–Sat)',
        peak: '13:15 – 14:15',
        count: '11 Items',
        wait: '~5 Minutes',
        landmark: 'Outdoor shaded tables facing the tuck shop counter. High student footfall makes it ideal for quick textbook swaps and daytime electronics handoffs.'
      },
      'DZ-04': {
        name: 'Hostel Gate',
        hours: '18:00 – 23:30 (Daily)',
        peak: '21:00 – 22:30',
        count: '6 Items',
        wait: '~10 Minutes',
        landmark: 'Well-lit security checkpost bench near the hostel turnaround. Dedicated evening drop-zone for sealed late-night snacks, chargers, and last-minute exam notes.'
      }
    };

    const tabs = document.querySelectorAll('.filter-tab');
    const detailCode = document.getElementById('detail-code');
    const detailName = document.getElementById('detail-name');
    const detailHours = document.getElementById('detail-hours');
    const detailPeak = document.getElementById('detail-peak');
    const detailCount = document.getElementById('detail-count');
    const detailWait = document.getElementById('detail-wait');
    const detailLandmark = document.getElementById('detail-landmark');

    function selectZone(code) {
      const data = ZONES[code];
      if (!data) return;
      cards.forEach((c) => c.classList.toggle('zone-card-active', c.dataset.zone === code));
      detailCode.textContent = code;
      detailName.textContent = data.name;
      detailHours.textContent = data.hours;
      detailPeak.textContent = data.peak;
      detailCount.textContent = data.count;
      detailWait.textContent = data.wait;
      detailLandmark.textContent = data.landmark;
    }

    cards.forEach((card) => {
      card.addEventListener('click', () => selectZone(card.dataset.zone));
    });

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.dataset.filter;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('filter-tab-active', active);
          t.setAttribute('aria-selected', String(active));
        });

        let firstVisible = null;
        cards.forEach((card) => {
          const show = filter === 'all' || card.dataset.shift === filter;
          card.hidden = !show;
          if (show && !firstVisible) firstVisible = card;
        });
        if (firstVisible) selectZone(firstVisible.dataset.zone);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initCatalogPage();
    initOrderPage();
    initDropsPage();
  });
})();
