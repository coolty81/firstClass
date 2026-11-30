const signupForm = document.querySelector('#signupForm');
const signupId = document.querySelector('#signupId');
const signupPassword = document.querySelector('#signupPassword');
const signupPasswordConfirm = document.querySelector('#signupPasswordConfirm');
const duplicateCheck = document.querySelector('#duplicateCheck');
const idError = document.querySelector('#idError');
const passwordError = document.querySelector('#passwordError');
const confirmError = document.querySelector('#confirmError');
const signupFeedback = document.querySelector('#signupFeedback');

let checkedId = '';

function setError(input, target, message) {
    target.textContent = message;
    input.setAttribute('aria-invalid', String(Boolean(message)));
}

duplicateCheck?.addEventListener('click', () => {
    const value = signupId.value.trim();
    setError(signupId, idError, '');

    if (!value) {
        setError(signupId, idError, '아이디를 먼저 입력해 주세요.');
        signupId.focus();
        return;
    }

    if (!/^[a-zA-Z0-9_]{4,20}$/.test(value)) {
        setError(signupId, idError, '아이디는 영문, 숫자, 밑줄을 사용해 4~20자로 입력해 주세요.');
        signupId.focus();
        return;
    }

    checkedId = '';
    signupFeedback.textContent = '중복 확인은 실제 회원 데이터 서버 연결 후 사용할 수 있습니다.';
});

signupId?.addEventListener('input', () => {
    if (signupId.value.trim() !== checkedId) checkedId = '';
    setError(signupId, idError, '');
    signupFeedback.textContent = '';
});

signupPassword?.addEventListener('input', () => {
    setError(signupPassword, passwordError, '');
    if (signupPasswordConfirm.value && signupPassword.value !== signupPasswordConfirm.value) {
        setError(signupPasswordConfirm, confirmError, '비밀번호가 일치하지 않습니다.');
    } else {
        setError(signupPasswordConfirm, confirmError, '');
    }
});

signupPasswordConfirm?.addEventListener('input', () => {
    const mismatch = signupPasswordConfirm.value && signupPassword.value !== signupPasswordConfirm.value;
    setError(signupPasswordConfirm, confirmError, mismatch ? '비밀번호가 일치하지 않습니다.' : '');
});

signupForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const id = signupId.value.trim();
    const password = signupPassword.value;
    const confirmation = signupPasswordConfirm.value;
    let hasError = false;

    if (!id) {
        setError(signupId, idError, '아이디를 입력해 주세요.');
        hasError = true;
    } else if (!/^[a-zA-Z0-9_]{4,20}$/.test(id)) {
        setError(signupId, idError, '아이디는 영문, 숫자, 밑줄을 사용해 4~20자로 입력해 주세요.');
        hasError = true;
    }

    if (!password) {
        setError(signupPassword, passwordError, '비밀번호를 입력해 주세요.');
        hasError = true;
    } else if (password.length < 8) {
        setError(signupPassword, passwordError, '비밀번호는 8자 이상 입력해 주세요.');
        hasError = true;
    }

    if (!confirmation) {
        setError(signupPasswordConfirm, confirmError, '비밀번호를 다시 입력해 주세요.');
        hasError = true;
    } else if (password !== confirmation) {
        setError(signupPasswordConfirm, confirmError, '비밀번호가 일치하지 않습니다.');
        hasError = true;
    }

    if (hasError) {
        const firstInvalid = signupForm.querySelector('[aria-invalid="true"]');
        firstInvalid?.focus();
        signupFeedback.textContent = '';
        return;
    }

    signupFeedback.textContent = '회원가입 기능은 화면 시안입니다. 실제 계정 생성과 아이디 중복 확인은 서버 연결 후 가능합니다.';
});

// Do not transmit or persist credentials in this front-end prototype.
