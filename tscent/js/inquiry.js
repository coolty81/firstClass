const searchPanel = document.querySelector('#searchPanel');
const mobileSearchPanel = document.querySelector('#mobile-searchPanel');
const search = document.querySelector('#search');
const closeSearch = document.querySelector('#closeSearch');
const siteSearchInput = document.querySelector('#site-search');

function setSearchOpen(isOpen) {
    if (!search) return;
    search.style.display = isOpen ? 'flex' : 'none';
    searchPanel?.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) siteSearchInput?.focus();
}

searchPanel?.addEventListener('click', () => {
    setSearchOpen(search.style.display !== 'flex');
});
mobileSearchPanel?.addEventListener('click', () => {
    setSearchOpen(true);
    document.querySelector('#mobile-menu')?.classList.remove('isOpen');
});
closeSearch?.addEventListener('click', () => setSearchOpen(false));
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setSearchOpen(false);
});

// FAQ category and keyword filtering
const faqSearch = document.querySelector('#faqSearch');
const faqFilters = document.querySelectorAll('.inquiry-faq-filters button');
const faqItems = [...document.querySelectorAll('.inquiry-faq-item')];
const faqEmpty = document.querySelector('#faqEmpty');
let activeCategory = 'all';

function filterFaq() {
    const keyword = faqSearch?.value.trim().toLocaleLowerCase('ko') || '';
    let visibleCount = 0;

    faqItems.forEach((item) => {
        const categoryMatch = activeCategory === 'all' || item.dataset.category === activeCategory;
        const keywordMatch = !keyword || item.textContent.toLocaleLowerCase('ko').includes(keyword);
        const visible = categoryMatch && keywordMatch;
        item.hidden = !visible;
        if (!visible) item.open = false;
        if (visible) visibleCount += 1;
    });

    if (faqEmpty) faqEmpty.hidden = visibleCount > 0;
}

faqFilters.forEach((button) => {
    button.addEventListener('click', () => {
        activeCategory = button.dataset.filter;
        faqFilters.forEach((filter) => {
            const selected = filter === button;
            filter.classList.toggle('is-active', selected);
            filter.setAttribute('aria-pressed', String(selected));
        });
        filterFaq();
    });
});

faqSearch?.addEventListener('input', filterFaq);
