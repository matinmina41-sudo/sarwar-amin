// ئەو بەشەی تۆ لەسەری بیت active بکات
document.querySelectorAll('nav a').forEach(link => {
    if (link.href === window.location.href) {
        link.classList.add('active');
    }
});