document.addEventListener("DOMContentLoaded", () => {
    // Lấy tất cả các thẻ thành viên
    const cards = document.querySelectorAll('.profile-card');

    // ==========================================
    // 1. HIỆU ỨNG HIỆN LẦN LƯỢT KHI MỞ WEB
    // ==========================================
    cards.forEach((card, index) => {
        // Cài đặt trạng thái ban đầu: mờ tịt và tụt xuống dưới 30px
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

        // Hẹn giờ hiện lên (mỗi thẻ cách nhau 150 mili-giây)
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 150 + 100);
    });

    // ==========================================
    // 2. SỰ KIỆN CLICK CHUỘT VÀO THẺ
    // ==========================================
    cards.forEach(card => {
        card.addEventListener('click', () => {
            // Lấy tên và chức vụ từ trong thẻ HTML
            const name = card.querySelector('h3').innerText;
            const role = card.querySelector('.role-desc').innerText;

            // Hiện bảng thông báo
            alert(`👋 Xin chào!\nMình là ${name}\nNhiệm vụ trong nhóm: ${role}\nChúc bạn học IELTS vui vẻ nhé!`);
        });
    });
});