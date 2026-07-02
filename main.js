

document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.mobile-btn .hamburger');
    const mobileNav = document.querySelector('.mobile-nav');
    const closeBtns = document.querySelectorAll('.modal-close');
    const mnInner = document.querySelector('.mn-inner');

    // 1. 햄버거 버튼 누르면 모바일 메뉴 열기
    hamburger?.addEventListener('click', (e) => {
        e.stopPropagation(); // 클릭 이벤트가 위로 퍼지는 것 방지
        mobileNav?.classList.add('on');
        document.body.style.overflow = 'hidden'; // 뒷배경 스크롤 고정
    });

    // 2. X 버튼(닫기) 누르면 모바일 메뉴 닫기
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            mobileNav?.classList.remove('on');
            document.body.style.overflow = ''; // 뒷배경 스크롤 해제
        });
    });

    // 3. 모바일 메뉴 바깥(반투명 배경) 누르면 닫히기
    mobileNav?.addEventListener('click', function(e) {
        if (e.target === this) {
            mobileNav.classList.remove('on');
            document.body.style.overflow = '';
        }
    });

    // 4. [가장 중요] 내부 메뉴 영역을 누를 때는 닫히는 오류 방지 (버블링 차단)
    mnInner?.addEventListener('click', (e) => {
        e.stopPropagation();
    });
});


