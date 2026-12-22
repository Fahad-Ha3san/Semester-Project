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

    document.addEventListener('DOMContentLoaded', () => {
        initCatalogPage();
    });
})();
