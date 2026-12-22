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
      previewPrice.textContent = isNaN(price) || price < 0 ? 'Rs. 0' : Rs. ${price.toLocaleString('en-US')};
      previewZone.textContent = pickupZone.value;
      previewAlias.textContent = userAlias.value.trim() || '@student';
      previewRoll.textContent = rollNumber.value.trim() || '260401000';
      previewNotes.textContent = itemNotes.value.trim() || 'No additional notes provided.';
    }

    function setMode(mode) {
      const isPost = mode === 'post';
      tabPost.classList.toggle('mode-btn-active', isPost);
      tabOrder.classList.toggle('mode-btn-active', !isPost);
      tabPost.setAttribute('aria-selected', String(isPost));
      tabOrder.setAttribute('aria-selected', String(!isPost));
      previewModeTag.textContent = isPost ? 'FOR SALE' : 'WANTED / ORDER';
      submitBtn.textContent = isPost ? 'Publish to Catalog' : 'Submit Item Request';
    }

    tabPost.addEventListener('click', () => setMode('post'));
    tabOrder.addEventListener('click', () => setMode('order'));

    [itemName, itemCategory, itemCondition, itemPrice, pickupZone, studentName, studentEmail, rollNumber, userAlias, itemNotes].forEach((el) => {
      el.addEventListener('input', syncPreview);
      el.addEventListener('change', syncPreview);
    });

    syncPreview();
  }
js
  document.addEventListener('DOMContentLoaded', () => {
    initCatalogPage();
    initOrderPage();
    initDropsPage();
  });

    document.addEventListener('DOMContentLoaded', () => {
        initCatalogPage();
    });
})();
