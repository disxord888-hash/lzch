document.addEventListener('DOMContentLoaded', () => {
    // Accordion functionality
    const accordions = document.querySelectorAll('.accordion');

    accordions.forEach(acc => {
        const header = acc.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            // Optional: Close other accordions
            accordions.forEach(otherAcc => {
                if (otherAcc !== acc && otherAcc.classList.contains('active')) {
                    otherAcc.classList.remove('active');
                }
            });

            acc.classList.toggle('active');
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add fade-in class to elements and observe them
    const animatedElements = document.querySelectorAll('.card, .warning-box, .help-box, .accordion, .alert-box, .video-container');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Fetch Discord member count
    const inviteCode = 'fuqRVmC9X3';
    fetch(`https://discord.com/api/v10/invites/${inviteCode}?with_counts=true`)
        .then(response => response.json())
        .then(data => {
            if (data && data.approximate_member_count !== undefined) {
                const count = data.approximate_member_count - 30;
                // マイナスにならないように0を下限にする
                const displayCount = count > 0 ? count : 0;
                const countEl = document.getElementById('member-count');
                if (countEl) {
                    countEl.innerText = displayCount;
                }
            } else {
                const countEl = document.getElementById('member-count');
                if (countEl) {
                    countEl.innerText = '取得失敗';
                }
            }
        })
        .catch(err => {
            console.error('Error fetching member count:', err);
            const countEl = document.getElementById('member-count');
            if (countEl) {
                countEl.innerText = '取得失敗';
            }
        });
});
