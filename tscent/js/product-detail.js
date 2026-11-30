const searchPanel = document.querySelector('#search');
const searchToggle = document.querySelector('#searchPanel');
const searchClose = document.querySelector('#closeSearch');
const productSearch = document.querySelector('#product-search');
const mobileSearchToggle = document.querySelector('#mobile-searchPanel');

function toggleSearch(open) {
    if (!searchPanel) return;
    const isOpen = typeof open === 'boolean' ? open : searchPanel.style.display !== 'flex';
    searchPanel.style.display = isOpen ? 'flex' : 'none';
    searchToggle?.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) productSearch?.focus();
}
searchToggle?.addEventListener('click', () => toggleSearch());
searchClose?.addEventListener('click', () => toggleSearch(false));
mobileSearchToggle?.addEventListener('click', () => {
    document.querySelector('#mobile-menu')?.classList.remove('isOpen');
    toggleSearch(true);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') toggleSearch(false);
});

const thumbSwiper = new Swiper('.product-thumb-swiper', {
    slidesPerView: 4,
    spaceBetween: 12,
    watchSlidesProgress: true,
    breakpoints: { 0: { spaceBetween: 8 }, 641: { spaceBetween: 12 } }
});
new Swiper('.product-main-swiper', {
    slidesPerView: 1,
    spaceBetween: 0,
    navigation: { nextEl: '.product-main-swiper .swiper-button-next', prevEl: '.product-main-swiper .swiper-button-prev' },
    thumbs: { swiper: thumbSwiper }
});

const quantityInput = document.querySelector('#productQuantity');
const priceOutput = document.querySelector('#productPrice');
const totalOutput = document.querySelector('#productTotal');
const weightDescription = document.querySelector('#weightDescription');
const cartFeedback = document.querySelector('#cartFeedback');
const maxQuantity = 10;

function selectedPrice() {
    return Number(document.querySelector('input[name="packaging"]:checked')?.dataset.price || 37000);
}
function updateProductTotal() {
    const quantity = Math.min(maxQuantity, Math.max(1, Number.parseInt(quantityInput.value, 10) || 1));
    quantityInput.value = quantity;
    const unitPrice = selectedPrice();
    priceOutput.textContent = '₩' + unitPrice.toLocaleString('ko-KR');
    totalOutput.textContent = '₩' + (unitPrice * quantity).toLocaleString('ko-KR');
}
document.querySelectorAll('input[name="packaging"]').forEach(input => {
    input.addEventListener('change', updateProductTotal);
});
document.querySelectorAll('input[name="weight"]').forEach(input => {
    input.addEventListener('change', () => {
        weightDescription.textContent = input.value === '15g'
            ? '15g · 파우치, 차 설명이 기재된 종이 포장지'
            : '50g · 종이상자, 파우치, 차 설명 리플릿, 오감명상 리플릿';
        cartFeedback.textContent = '';
    });
});
document.querySelector('#quantityMinus')?.addEventListener('click', () => {
    quantityInput.value = Math.max(1, Number(quantityInput.value) - 1);
    updateProductTotal();
});
document.querySelector('#quantityPlus')?.addEventListener('click', () => {
    quantityInput.value = Math.min(maxQuantity, Number(quantityInput.value) + 1);
    updateProductTotal();
});
quantityInput?.addEventListener('change', updateProductTotal);

document.querySelector('#addToCart')?.addEventListener('click', () => {
    const weight = document.querySelector('input[name="weight"]:checked')?.value;
    const packaging = document.querySelector('input[name="packaging"]:checked')?.value === 'bag' ? '차 + 쇼핑백' : '차';
    const quantity = quantityInput.value;
    cartFeedback.textContent = weight + ' / ' + packaging + ' / ' + quantity + '개 선택했어요. 장바구니 연동은 실제 쇼핑몰 기능 연결 후 사용할 수 있습니다.';
});

updateProductTotal();
