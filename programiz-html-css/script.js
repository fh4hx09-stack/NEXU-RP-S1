console.log("from script file");
// تأثير بسيط عند الضغط على الزر
document.getElementById('btn-status').addEventListener('click', function() {
    const statusText = document.getElementById('status-text');
    statusText.innerText = "جاري الفحص...";
    statusText.style.color = "yellow";
    
    setTimeout(() => {
        statusText.innerText = "Server Soon!";
        statusText.style.color = "white";
        alert("السيرفر قيد التطوير، انتظروا المفاجأة الكبيرة!");
    }, 2000);
});

// إضافة تأثير عند مرور الماوس على البطاقات
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mouseover', () => {
        card.style.backgroundColor = "#1a0000";
    });
    card.addEventListener('mouseout', () => {
        card.style.backgroundColor = "#111";
    });
});