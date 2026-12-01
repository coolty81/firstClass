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

/* const quantityInput = document.querySelector('#productQuantity');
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

updateProductTotal(); */

const products = {
    1: {
        name: "대만 아리산 고산오룡",
        hanja_name: "阿里山高山烏龍",
        series: "香山 · 향산",
        price: 26000,
        description: "대만 가의현 아리산 해발 1,600m 고산지대에서 자라 짙은 운무와 일교차 속에서 성분을 축적한 차로, 청량한 풀꽃 향과 윤기 있는 단맛이 어우러집니다.",
        img: "tea_image01.webp"
    },

    2: {
        name: "대만 아리산 탄배오룡",
        hanja_name: "阿里山炭焙烏龍",
        series: "香山 · 향산",
        price: 37000,
        description: "대만 가의현 아리산의 높은 산지에서 자란 찻잎을 전통 숯 배화 방식으로 천천히 로스팅했습니다. 꽃향이 감도는 짙은 과일 향과 단맛, 고소한 풍미가 조화롭게 이어집니다.",
        img: "tea_image02.webp"
    },

    3: {
        name: "2018 봄, 망지 고수생차",
        hanja_name: "2018 春，莽枝古樹生茶",
        series: "香寂 · 향적",
        price: 118000,
        description: "중국 운남성 서쌍판납 망지차산 해발 1,400m 청정 지대의 200년 이상 고차수 찻잎으로 맑은 단맛과 농밀한 꿀향이 조화롭게 이어집니다.",
        img: "tea_image03.webp"
    },

    4: {
        name: "2018 봄, 유락산 고수숙차",
        hanja_name: "2018 春，攸樂山古樹熟茶",
        series: "香寂 · 향적",
        price: 46000,
        description: "중국 운남성 서쌍판납 유락차산 해발 1,300m에서 자란 찻잎이 발효·숙성을 거치며 부드러운 기운과 농후한 단맛, 깊은 우드향의 묵직한 풍미를 전합니다.",
        img: "tea_image04.webp"
    },

    5: {
        name: "2023 봄, 진년 월광백",
        hanja_name: "2023 春，陳年月光白",
        series: "香遊 · 향유",
        price: 51000,
        description: "운남 경곡 미디산에서 자란 찻잎을 달빛 아래 건조해 깊은 단맛과 꽃·꿀향을 지니며 숙성될수록 부드러운 여운이 깊어집니다.",
        img: "tea_image05.webp"
    },

    6: {
        name: "하동 화개 녹차",
        hanja_name: "河東花開綠茶",
        series: "香谷 · 향곡",
        price: 28000,
        description: "지리산 맑은 물과 섬진강 안개 속에서 자란 하동 화개 녹차로 절제된 단맛 위에 산뜻한 풋향과 콩을 닮은 고소함이 이어지며 청아한 향미가 마음을 차분히 가라앉힙니다.",
        img: "tea_image06.webp"
    },

    7: {
        name: "제주 프리미엄 말차",
        hanja_name: "濟州高級抹茶",
        series: "香谷 · 향곡",
        price: 34000,
        description: "제주의 바다 안개와 한라산의 바람, 화산 토양에서 자란 찻잎으로 만든 말차로 부드러운 단맛과 향긋한 감칠맛, 크리미한 질감이 이어집니다.",
        img: "tea_image07.webp"
    },

    8: {
        name: "하동 화개 백차",
        hanja_name: "河東花開白茶",
        series: "香谷 · 향곡",
        price: 25000,
        description: "지리산 자락의 안개와 햇살 아래 자란 찻잎을 덖지 않고 말려 들꽃 향과 맑고 고요한 단맛이 부드럽게 이어지는 백차입니다.",
        img: "tea_image08.webp"
    },

    9: {
        name: "제주 거문오름 호지차",
        hanja_name: "濟州巨文岳焙じ茶",
        series: "香谷 · 향곡",
        price: 17000,
        description: "제주의 바람 아래 자란 찻잎을 정성스럽게 덖어 고소한 곡물 향과 은은한 볶은 향이 어우러지며 따뜻한 온기로 마음을 편안히 감쌉니다.",
        img: "tea_image09.webp"
    },

    10: {
        name: "목련호지차",
        hanja_name: "木蓮焙じ茶",
        series: "香味 · 향미",
        price: 16000,
        description: "한라산 자락에서 자란 호지차에 이른 봄 피어나는 목련꽃잎을 더해 완성한 세련된 블렌디드 차입니다.",
        img: "tea_image10.webp"
    },

    11: {
        name: "유자홍차",
        hanja_name: "柚子紅茶",
        series: "香味 · 향미",
        price: 25000,
        description: "남해의 햇살 아래 자란 유자에 부드러운 홍차를 채워 숙성시킨 유자홍차는 상큼한 향과 달콤한 맛이 조화롭게 어우러지는 블렌디드 차입니다.",
        img: "tea_image11.webp"
    },

    12: {
        name: "돌배계피차",
        hanja_name: "野梨桂皮茶",
        series: "香味 · 향미",
        price: 16000,
        description: "은은한 단맛의 돌배와 따뜻한 계피 향이 부드럽게 어우러져 풍성하면서도 깔끔한 여운을 주는 블렌디드 차입니다.",
        img: "tea_image12.webp"
    }
}

const product_name = document.querySelectorAll('.product-name');
const product_hanja = document.querySelector('.product-hanja');
const product_price = document.querySelector('.product-price');
const product_intro = document.querySelector('.product-intro');
const product_series = document.querySelector('.product-series');
const product_image = document.querySelector('.product-image-placeholder img');
const productNo = Number(new URLSearchParams(location.search).get('no'));

product_name.forEach((name) => {
    name.innerText = products[productNo].name;
});

function formattedPrice(price) {
    const newPrice = price.toLocaleString("ko-KR", {
        style: "currency",
        currency: "KRW"
    });
    
    return newPrice;
}

product_hanja.innerText = products[productNo].hanja_name;
product_price.innerText = formattedPrice(Number(products[productNo].price));
product_intro.innerText = products[productNo].description;
product_series.innerText = products[productNo].series;
product_image.classList.remove('sr-only');
product_image.src = "img/tea_image/"+products[productNo].img;
document.title = products[productNo].name+" | TSCENT";
