
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

// Mobile navigation menu
menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');

    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? '✕' : '☰';
});

// Close menu after clicking a navigation link
navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = '☰';
    });
});

// Automatically update copyright year
document.getElementById('year').textContent =
    new Date().getFullYear();

// Back to top button
const backTop = document.getElementById('backTop');

window.addEventListener('scroll', () => {
    backTop.style.display =
        window.scrollY > 450 ? 'grid' : 'none';
});

backTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Scroll reveal animations
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

// CV application form
document.getElementById('cvForm').addEventListener('submit', e => {
    e.preventDefault();

    const file = document.getElementById('appCv').files[0];
    const notice = document.getElementById('cvNotice');

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
        notice.style.display = 'block';
        notice.textContent =
            'Please choose a CV smaller than 5 MB.';
        return;
    }

    notice.style.display = 'block';
    notice.textContent =
        'Your form is working in preview mode, but no CV has been sent or stored. A secure application server must be connected before accepting submissions.';
});

// General quotation form
document.getElementById('quoteForm').addEventListener('submit', e => {
    e.preventDefault();

    const name = document.getElementById('clientName').value;
    const email = document.getElementById('clientEmail').value;
    const phone = document.getElementById('clientPhone').value;
    const service = document.getElementById('clientService').value;
    const message = document.getElementById('clientMessage').value;

    const subject = encodeURIComponent(
        'Website enquiry - ' + service
    );

    const body = encodeURIComponent(
        'Name: ' + name +
        '\nEmail: ' + email +
        '\nPhone: ' + phone +
        '\nService: ' + service +
        '\n\nMessage:\n' + message
    );

    window.location.href =
        'mailto:bakwenabamogapi@gmail.com?subject=' +
        subject + '&body=' + body;
});

// Online service request form
document.getElementById('serviceRequestForm')
    .addEventListener('submit', e => {

    e.preventDefault();

    const notice =
        document.getElementById('serviceRequestNotice');

    const data = {
        name: document.getElementById('requestName').value,
        email: document.getElementById('requestEmail').value,
        phone: document.getElementById('requestPhone').value,
        client: document.getElementById('clientType').value,
        category: document.getElementById('serviceCategory').value,
        service: document.getElementById('specificService').value,
        location: document.getElementById('serviceLocation').value,
        start: document.getElementById('serviceStart').value,
        duration: document.getElementById('serviceDuration').value,
        quantity: document.getElementById('peopleCount').value,
        details: document.getElementById('serviceDetails').value
    };

    const subject = encodeURIComponent(
        'Service request - ' + data.service
    );

    const body = encodeURIComponent(
        'SERVICE REQUEST (subject to company confirmation)\n\n' +
        'Name / organisation: ' + data.name +
        '\nEmail: ' + data.email +
        '\nPhone: ' + data.phone +
        '\nClient type: ' + data.client +
        '\nCategory: ' + data.category +
        '\nService: ' + data.service +
        '\nLocation: ' + data.location +
        '\nPreferred start: ' + (data.start || 'Not specified') +
        '\nDuration: ' + data.duration +
        '\nPersonnel / units: ' + (data.quantity || 'Not specified') +
        '\n\nDetails:\n' + data.details +
        '\n\nNote: This is an enquiry only. Please confirm availability, scope, price and next steps.'
    );

    notice.style.display = 'block';
    notice.textContent =
        'Your email app will open with the service request prepared. The request is not booked or dispatched until the company confirms it.';

    window.location.href =
        'mailto:tsprotection1@gmail.com?subject=' +
        subject + '&body=' + body;
});
