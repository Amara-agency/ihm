// JavaScript للتحكم في فتح وإغلاق القائمة على الهواتف
const menuToggle = document.getElementById('menuToggle'); // الحصول على زر القائمة
const navLinks = document.querySelector('.nav-links'); // الحصول على عنصر قائمة الروابط
const navbar = document.querySelector('.navbar'); // الحصول على عنصر الشريط العلوي



// إضافة مستمع حدث للنقر على زر القائمة
menuToggle.addEventListener('click', function (e) {
    e.stopPropagation(); // منع انتشار الحدث إلى العناصر الأم
    navLinks.classList.toggle('active'); // تبديل class active للقائمة
    menuToggle.classList.toggle('active'); // تبديل class active للزر
});

// إغلاق القائمة عند النقر على أي رابط
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active'); // إزالة class active للقائمة
        menuToggle.classList.remove('active'); // إزالة class active للزر
    });
});

// إغلاق القائمة عند النقر خارجها
document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) { // إذا كان النقر خارج الشريط العلوي
        navLinks.classList.remove('active'); // إزالة class active للقائمة
        menuToggle.classList.remove('active'); // إزالة class active للزر
    }
});

// منع إغلاق القائمة عند النقر عليها
navLinks.addEventListener('click', (e) => {
    e.stopPropagation(); // منع انتشار الحدث إلى العناصر الأم
});


