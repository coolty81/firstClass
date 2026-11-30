const searchPanel = document.querySelector('#searchPanel');
const mobileSearchPanel = document.querySelector('#mobile-searchPanel');
const search = document.querySelector('#search');
const closeSearch = document.querySelector('#closeSearch');
const searchInput = document.querySelector('#site-search');

function setSearchOpen(isOpen) {
    if (!search) return;
    search.style.display = isOpen ? 'flex' : 'none';
    searchPanel?.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) searchInput?.focus();
}
searchPanel?.addEventListener('click', () => setSearchOpen(search.style.display !== 'flex'));
mobileSearchPanel?.addEventListener('click', () => {
    setSearchOpen(true);
    document.querySelector('#mobile-menu')?.classList.remove('isOpen');
});
closeSearch?.addEventListener('click', () => setSearchOpen(false));
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setSearchOpen(false);
});

const categoryButtons = document.querySelectorAll('.faq-category');
const questionItems = [...document.querySelectorAll('.faq-question')];
const faqSearch = document.querySelector('#faq-search');
const noResult = document.querySelector('#faq-no-result');
let activeCategory = 'all';

function filterQuestions() {
    const keyword = faqSearch.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    questionItems.forEach((item) => {
        const matchesCategory = activeCategory === 'all' || item.dataset.category === activeCategory;
        const matchesKeyword = item.textContent.toLocaleLowerCase().includes(keyword);
        const visible = matchesCategory && matchesKeyword;
        item.hidden = !visible;
        if (!visible) item.querySelector('details')?.removeAttribute('open');
        if (visible) visibleCount += 1;
    });

    noResult.hidden = visibleCount !== 0;
}

categoryButtons.forEach((button) => {
    button.addEventListener('click', () => {
        activeCategory = button.dataset.filter;
        categoryButtons.forEach((item) => {
            const selected = item === button;
            item.classList.toggle('is-active', selected);
            item.setAttribute('aria-pressed', String(selected));
        });
        filterQuestions();
    });
});
faqSearch?.addEventListener('input', filterQuestions);

document.querySelectorAll('.faq-question details').forEach((detail) => {
    detail.addEventListener('toggle', () => {
        if (!detail.open) return;
        document.querySelectorAll('.faq-question details[open]').forEach((other) => {
            if (other !== detail) other.removeAttribute('open');
        });
    });
});
