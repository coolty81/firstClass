const loginForm = document.querySelector('#loginForm');
const loginId = document.querySelector('#loginId');
const loginPassword = document.querySelector('#loginPassword');
const idError = document.querySelector('#idError');
const passwordError = document.querySelector('#passwordError');
const loginFeedback = document.querySelector('#loginFeedback');

function setFieldError(input, target, message) {
    target.textContent = message;
    input.setAttribute('aria-invalid', String(Boolean(message)));
}

loginForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const idMissing = !loginId.value.trim();
    const passwordMissing = !loginPassword.value;

    setFieldError(loginId, idError, idMissing ? '아이디를 입력해 주세요.' : '');
    setFieldError(loginPassword, passwordError, passwordMissing ? '비밀번호를 입력해 주세요.' : '');

    if (idMissing) {
        loginId.focus();
        loginFeedback.textContent = '';
        return;
    }

    if (passwordMissing) {
        loginPassword.focus();
        loginFeedback.textContent = '';
        return;
    }

    // Portfolio prototype: credentials are not sent, stored, or authenticated.
    loginFeedback.textContent = '로그인 기능은 화면 시안입니다. 실제 계정 인증은 연결되어 있지 않습니다.';
});

[loginId, loginPassword].forEach((input) => {
    input?.addEventListener('input', () => {
        const target = input === loginId ? idError : passwordError;
        if (input.value.trim()) setFieldError(input, target, '');
    });
});

document.querySelectorAll('[data-prototype-link]').forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        loginFeedback.textContent = '계정 찾기와 회원가입 기능은 추후 연결할 예정입니다.';
    });
});
