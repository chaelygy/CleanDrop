// ===== CleanDrop Laundry - Main Application =====

// ===== Data Store with LocalStorage Persistence =====
function getOrders() {
    const list = localStorage.getItem('cleandrop_orders');
    if (!list) {
        const now = new Date();
        const demoList = [
            {
                ticketNumber: 'CD-260713001',
                name: 'Budi Santoso',
                phone: '081234567890',
                address: 'Jl. Melati No. 12, Jakarta',
                service: 'reguler',
                weight: '4',
                date: now.toISOString().split('T')[0],
                time: '09:00-11:00',
                payment: 'qris',
                paymentStatus: 'paid',
                notes: 'Pakai pewangi ekstra bergamot',
                total: 28000,
                status: 'washing',
                createdAt: new Date(now - 1000 * 60 * 60 * 2).toISOString(),
                timeline: [
                    { status: 'Pesanan Dibuat', time: '13/07/2026, 17:15', icon: 'fa-clipboard-check', completed: true },
                    { status: 'Dijemput Kurir', time: '13/07/2026, 18:00', icon: 'fa-truck', completed: true },
                    { status: 'Proses Pencucian', time: '13/07/2026, 19:00', icon: 'fa-shirt', active: true },
                    { status: 'Selesai & Siap Antar', time: 'Menunggu...', icon: 'fa-box-check', pending: true },
                    { status: 'Dalam Pengiriman', time: 'Menunggu...', icon: 'fa-truck-fast', pending: true },
                    { status: 'Diterima Pelanggan', time: 'Menunggu...', icon: 'fa-circle-check', pending: true }
                ]
            },
            {
                ticketNumber: 'CD-260713002',
                name: 'Dewi Lestari',
                phone: '089876543210',
                address: 'Sudirman Mansions Apt 15B, Jakarta Selatan',
                service: 'dryclean',
                weight: '2',
                date: now.toISOString().split('T')[0],
                time: '13:00-15:00',
                payment: 'va_bca',
                paymentStatus: 'paid',
                notes: 'Gaun pesta bahan berenda, harapkan penanganan luar biasa lembut',
                total: 50000,
                status: 'new',
                createdAt: new Date(now - 1000 * 60 * 30).toISOString(),
                timeline: [
                    { status: 'Pesanan Dibuat', time: '13/07/2026, 18:45', icon: 'fa-clipboard-check', completed: true },
                    { status: 'Menunggu Penjemputan', time: 'Estimasi: 13/07/2026 13:00-15:00', icon: 'fa-truck', active: true },
                    { status: 'Proses Pencucian', time: 'Menunggu...', icon: 'fa-shirt', pending: true },
                    { status: 'Selesai & Siap Antar', time: 'Menunggu...', icon: 'fa-box-check', pending: true },
                    { status: 'Dalam Pengiriman', time: 'Menunggu...', icon: 'fa-truck-fast', pending: true },
                    { status: 'Diterima Pelanggan', time: 'Menunggu...', icon: 'fa-circle-check', pending: true }
                ]
            }
        ];
        localStorage.setItem('cleandrop_orders', JSON.stringify(demoList));
        return demoList;
    }
    return JSON.parse(list);
}

function saveOrders(ordersList) {
    localStorage.setItem('cleandrop_orders', JSON.stringify(ordersList));
}

// Service price data
const serviceData = {
    reguler: { name: 'Cuci Reguler', price: 7000, unit: 'kg', time: '2-3 hari' },
    express: { name: 'Cuci Express', price: 12000, unit: 'kg', time: '6 jam' },
    dryclean: { name: 'Dry Cleaning', price: 25000, unit: 'pcs', time: '3-4 hari' },
    setrika: { name: 'Setrika Saja', price: 5000, unit: 'kg', time: '1 hari' },
    bedcover: { name: 'Cuci Bed Cover', price: 35000, unit: 'pcs', time: '3-4 hari' },
    sepatu: { name: 'Cuci Sepatu', price: 30000, unit: 'pasang', time: '2-3 hari' }
};

const paymentLabels = {
    cash: 'Tunai (COD)',
    qris: 'QRIS',
    va_bca: 'Bank BCA VA',
    va_mandiri: 'Bank Mandiri VA',
    ewallet: 'E-Wallet'
};

// Outlet locations
const outlets = [
    {
        name: 'CleanDrop Outlet Pusat',
        lat: -6.2088,
        lng: 106.8456,
        address: 'Jl. Sudirman No. 123, Jakarta Selatan',
        phone: '(021) 1234-5678',
        hours: '07:00 - 21:00 WIB'
    },
    {
        name: 'CleanDrop Cabang Kemang',
        lat: -6.2614,
        lng: 106.8135,
        address: 'Jl. Kemang Raya No. 45, Jakarta Selatan',
        phone: '(021) 8765-4321',
        hours: '07:00 - 21:00 WIB'
    },
    {
        name: 'CleanDrop Cabang Senopati',
        lat: -6.2278,
        lng: 106.8095,
        address: 'Jl. Senopati No. 78, Jakarta Selatan',
        phone: '(021) 5678-1234',
        hours: '08:00 - 22:00 WIB'
    }
];

// ===== Navbar =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

// Scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Active nav link based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 150;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-link[href="#${id}"]`);

        if (link) {
            if (scrollPos >= top && scrollPos < top + height) {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        }
    });
});

// Mobile toggle
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ===== Stat Counter Animation =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-count'));
        const isDecimal = target % 1 !== 0;
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = target * eased;

            if (isDecimal) {
                counter.textContent = current.toFixed(1);
            } else {
                counter.textContent = Math.floor(current).toLocaleString();
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    });
}

// Intersection Observer for counters
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.hero-stats');
if (statsSection) heroObserver.observe(statsSection);

// ===== Scroll animations for cards =====
const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.service-card, .pricing-card, .location-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    animObserver.observe(el);
});

// ===== Map Initialization =====
let mainMap, orderMap, pickupMarker;

function initMaps() {
    // Main location map
    mainMap = L.map('map', {
        scrollWheelZoom: false
    }).setView([-6.2350, 106.8250], 13);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
        maxZoom: 19
    }).addTo(mainMap);

    // Custom marker icon
    const outletIcon = L.divIcon({
        html: '<div style="background: linear-gradient(135deg, #4facfe, #00f2fe); width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 15px rgba(79,172,254,0.5); border: 3px solid #fff;"><i class="fas fa-store" style="color:#fff; font-size:14px;"></i></div>',
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        className: ''
    });

    // Add outlet markers and coverage circles
    outlets.forEach((outlet, index) => {
        const marker = L.marker([outlet.lat, outlet.lng], { icon: outletIcon }).addTo(mainMap);
        marker.bindPopup(`
            <h4>${outlet.name}</h4>
            <p style="margin:4px 0; font-size:0.82rem;"><i class="fas fa-map-marker-alt" style="color:#4facfe; margin-right:4px;"></i> ${outlet.address}</p>
            <p style="margin:4px 0; font-size:0.82rem;"><i class="fas fa-phone" style="color:#4facfe; margin-right:4px;"></i> ${outlet.phone}</p>
            <p style="margin:4px 0; font-size:0.82rem;"><i class="fas fa-clock" style="color:#4facfe; margin-right:4px;"></i> ${outlet.hours}</p>
        `);

        // Coverage circle (5km radius)
        L.circle([outlet.lat, outlet.lng], {
            radius: 5000,
            color: '#4facfe',
            fillColor: '#4facfe',
            fillOpacity: 0.06,
            weight: 1.5,
            opacity: 0.3,
            dashArray: '8, 8'
        }).addTo(mainMap);
    });

    // Fit bounds to show all outlets
    const group = L.featureGroup(outlets.map(o => L.marker([o.lat, o.lng])));
    mainMap.fitBounds(group.getBounds().pad(0.3));

    // Order map
    orderMap = L.map('orderMap', {
        scrollWheelZoom: true
    }).setView([-6.2350, 106.8250], 13);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OSM &copy; CARTO',
        maxZoom: 19
    }).addTo(orderMap);

    // Add outlet markers to order map too
    outlets.forEach(outlet => {
        const marker = L.marker([outlet.lat, outlet.lng], { icon: outletIcon }).addTo(orderMap);
        marker.bindPopup(`<h4>${outlet.name}</h4><p style="font-size:0.82rem;">${outlet.address}</p>`);
    });

    // Click to set pickup location
    const pickupIcon = L.divIcon({
        html: '<div style="background: linear-gradient(135deg, #fa709a, #fee140); width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 15px rgba(250,112,154,0.5); border: 3px solid #fff;"><i class="fas fa-location-dot" style="color:#fff; font-size:14px;"></i></div>',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        className: ''
    });

    orderMap.on('click', function (e) {
        const { lat, lng } = e.latlng;

        if (pickupMarker) {
            pickupMarker.setLatLng([lat, lng]);
        } else {
            pickupMarker = L.marker([lat, lng], { icon: pickupIcon }).addTo(orderMap);
        }

        document.getElementById('pickupLat').value = lat.toFixed(6);
        document.getElementById('pickupLng').value = lng.toFixed(6);

        const hint = document.getElementById('mapHint');
        hint.textContent = `📍 Lokasi dipilih: ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
        hint.classList.add('selected');
    });
}

// Location card click to fly to outlet
document.querySelectorAll('.location-card').forEach((card, index) => {
    card.addEventListener('click', () => {
        if (mainMap && outlets[index]) {
            mainMap.flyTo([outlets[index].lat, outlets[index].lng], 15, { duration: 1.5 });
        }
    });
});

// ===== Order Form Multi-Step =====
let currentStep = 1;

function nextStep(step) {
    // Validate current step
    if (step === 2) {
        const name = document.getElementById('customerName').value.trim();
        const phone = document.getElementById('customerPhone').value.trim();
        const address = document.getElementById('customerAddress').value.trim();
        if (!name || !phone || !address) {
            showToast('Mohon lengkapi semua data diri terlebih dahulu', 'warning');
            return;
        }
    }

    if (step === 4) {
        const date = document.getElementById('pickupDate').value;
        const time = document.getElementById('pickupTime').value;
        if (!date || !time) {
            showToast('Mohon pilih tanggal dan waktu penjemputan', 'warning');
            return;
        }
        updateOrderSummary();
    }

    // Update steps
    document.querySelectorAll('.form-panel').forEach(p => p.classList.remove('active'));
    document.getElementById(`step${step}`).classList.add('active');

    document.querySelectorAll('.form-steps .step').forEach((s, i) => {
        s.classList.remove('active', 'completed');
        if (i + 1 < step) s.classList.add('completed');
        if (i + 1 === step) s.classList.add('active');
    });

    currentStep = step;

    // Refresh order map when step 1 is shown
    if (step === 1 && orderMap) {
        setTimeout(() => orderMap.invalidateSize(), 100);
    }
}

function prevStep(step) {
    nextStep(step);
}

function updateOrderSummary() {
    const name = document.getElementById('customerName').value;
    const phone = document.getElementById('customerPhone').value;
    const address = document.getElementById('customerAddress').value;
    const service = document.querySelector('input[name="service"]:checked').value;
    const weight = document.getElementById('estimateWeight').value || 3;
    const date = document.getElementById('pickupDate').value;
    const time = document.getElementById('pickupTime').value;
    const payment = document.querySelector('input[name="payment"]:checked').value;
    const notes = document.getElementById('specialNotes').value;

    const svc = serviceData[service];
    const total = svc.price * parseInt(weight);

    const summary = document.getElementById('orderSummary');
    summary.innerHTML = `
        <div class="summary-row">
            <span class="label">Nama</span>
            <span class="value">${name}</span>
        </div>
        <div class="summary-row">
            <span class="label">No. HP</span>
            <span class="value">${phone}</span>
        </div>
        <div class="summary-row">
            <span class="label">Alamat</span>
            <span class="value">${address}</span>
        </div>
        <div class="summary-row">
            <span class="label">Layanan</span>
            <span class="value">${svc.name}</span>
        </div>
        <div class="summary-row">
            <span class="label">Estimasi</span>
            <span class="value">${weight} ${svc.unit}</span>
        </div>
        <div class="summary-row">
            <span class="label">Harga Satuan</span>
            <span class="value">Rp ${svc.price.toLocaleString('id-ID')}/${svc.unit}</span>
        </div>
        <div class="summary-row">
            <span class="label">Waktu Pengerjaan</span>
            <span class="value">${svc.time}</span>
        </div>
        <div class="summary-row">
            <span class="label">Tanggal Jemput</span>
            <span class="value">${formatDate(date)}</span>
        </div>
        <div class="summary-row">
            <span class="label">Waktu Jemput</span>
            <span class="value">${time}</span>
        </div>
        <div class="summary-row">
            <span class="label">Pembayaran</span>
            <span class="value">${paymentLabels[payment]}</span>
        </div>
        ${notes ? `<div class="summary-row">
            <span class="label">Catatan</span>
            <span class="value">${notes}</span>
        </div>` : ''}
        <div class="summary-row total">
            <span class="label">Estimasi Total</span>
            <span class="value">Rp ${total.toLocaleString('id-ID')}</span>
        </div>
    `;
}

// ===== Submit Order =====
document.getElementById('orderForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('customerName').value;
    const phone = document.getElementById('customerPhone').value;
    const address = document.getElementById('customerAddress').value;
    const service = document.querySelector('input[name="service"]:checked').value;
    const weight = document.getElementById('estimateWeight').value || 3;
    const date = document.getElementById('pickupDate').value;
    const time = document.getElementById('pickupTime').value;
    const payment = document.querySelector('input[name="payment"]:checked').value;
    const notes = document.getElementById('specialNotes').value;
    const lat = document.getElementById('pickupLat').value;
    const lng = document.getElementById('pickupLng').value;

    const svc = serviceData[service];
    const total = svc.price * parseInt(weight);

    const now = new Date();
    const orderList = getOrders();
    // Generate ticket number format CD-YYMMDDXXX
    const ticketNum = `CD-${now.getFullYear().toString().slice(2)}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}${String(orderList.length + 1).padStart(3, '0')}`;

    const order = {
        ticketNumber: ticketNum,
        name, phone, address, service, weight, date, time, payment, notes, lat, lng,
        total,
        status: 'new',
        paymentStatus: payment === 'cash' ? 'unpaid' : 'unpaid', // Will set to paid after payment simulation
        createdAt: now.toISOString(),
        timeline: [
            { status: 'Pesanan Dibuat', time: now.toLocaleString('id-ID'), icon: 'fa-clipboard-check', completed: true },
            { status: 'Menunggu Penjemputan', time: `Estimasi: ${formatDate(date)} ${time}`, icon: 'fa-truck', active: true },
            { status: 'Proses Pencucian', time: 'Menunggu...', icon: 'fa-shirt', pending: true },
            { status: 'Selesai & Siap Antar', time: 'Menunggu...', icon: 'fa-box-check', pending: true },
            { status: 'Dalam Pengiriman', time: 'Menunggu...', icon: 'fa-truck-fast', pending: true },
            { status: 'Diterima Pelanggan', time: 'Menunggu...', icon: 'fa-circle-check', pending: true }
        ]
    };

    const finalizeOrder = () => {
        const list = getOrders();
        list.push(order);
        saveOrders(list);

        // Show ticket
        showTicket(order);

        // Reset form
        document.getElementById('orderForm').reset();
        nextStep(1);
        if (pickupMarker) {
            orderMap.removeLayer(pickupMarker);
            pickupMarker = null;
        }
        document.getElementById('mapHint').textContent = '📍 Klik pada peta untuk menandai lokasi penjemputan Anda';
        document.getElementById('mapHint').classList.remove('selected');
    };

    if (payment === 'cash') {
        finalizeOrder();
    } else {
        initiatePayment(order, finalizeOrder);
    }
});

// ===== Payment Simulation Logic =====
function initiatePayment(order, callback) {
    const paymentModal = document.getElementById('paymentModal');
    const orderInfo = document.getElementById('paymentOrderInfo');
    const instructions = document.getElementById('paymentInstructions');
    const statusText = document.getElementById('paymentStatusText');
    const spinner = document.getElementById('paymentSpinner');
    const actions = document.getElementById('paymentActions');
    const closeBtn = document.getElementById('closePaymentModal');

    // Display modal
    paymentModal.classList.add('active');
    
    // Set basic info
    orderInfo.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px;">
            <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 5px;">Nomor Tiket: <strong style="color: var(--primary);">${order.ticketNumber}</strong></p>
            <h2 style="font-size: 2rem; font-weight: 800; background: var(--gradient-primary); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin: 5px 0;">Rp ${order.total.toLocaleString('id-ID')}</h2>
            <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 5px;">Metode: <strong>${paymentLabels[order.payment]}</strong></p>
        </div>
    `;

    spinner.style.display = 'block';
    statusText.textContent = 'Menunggu pembayaran...';
    statusText.style.color = 'var(--text-secondary)';
    actions.innerHTML = '';

    const closeHandler = () => {
        paymentModal.classList.remove('active');
        closeBtn.removeEventListener('click', closeHandler);
    };
    closeBtn.addEventListener('click', closeHandler);

    if (order.payment === 'qris') {
        const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=CleanDrop-${order.ticketNumber}-${order.total}`;
        instructions.innerHTML = `
            <div style="text-align: center; margin-bottom: 20px;">
                <p style="margin-bottom: 12px; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;">Scan kode QRIS CleanDrop di bawah menggunakan dompet digital Anda (GoPay, OVO, Dana, LinkAja) atau Mobile Banking:</p>
                <div style="background: #fff; padding: 12px; display: inline-block; border-radius: var(--radius-md); box-shadow: var(--shadow-md); margin-bottom: 8px;">
                    <img src="${qrUrl}" alt="QRIS Code" style="width: 160px; height: 160px; display: block;" onerror="this.src='https://placehold.co/160x160/png?text=QRIS+CleanDrop'">
                </div>
                <p style="font-size: 0.72rem; color: var(--text-muted);">ID QRIS: CleanDrop-00982-A0</p>
            </div>
        `;

        actions.innerHTML = `
            <button type="button" class="btn btn-primary" id="btnSimulatePay" style="width: 100%;">
                <i class="fas fa-circle-check"></i> Simulasikan Bayar Sukses
            </button>
        `;

        // Automatically simulate payment success after 5 seconds OR when button is clicked
        let timer = setTimeout(() => {
            completePaymentFlow();
        }, 5000);

        document.getElementById('btnSimulatePay').addEventListener('click', () => {
            clearTimeout(timer);
            completePaymentFlow();
        });

    } else if (order.payment.startsWith('va_')) {
        const bankName = order.payment === 'va_bca' ? 'BCA' : 'Mandiri';
        const bankCode = order.payment === 'va_bca' ? '125' : '88998';
        const phoneDigits = order.phone.replace(/\D/g, '').substring(2, 12);
        const vaNumber = `${bankCode}08${phoneDigits}`;
        instructions.innerHTML = `
            <div style="margin-bottom: 20px;">
                <p style="font-size: 0.85rem; margin-bottom: 12px; text-align: center; color: var(--text-secondary);">Salin nomor Virtual Account di bawah ini untuk transaksi M-Banking/ATM Anda.</p>
                <div style="background: var(--bg-surface); border: 1.5px solid var(--border-color); padding: 16px; border-radius: var(--radius-md); text-align: center; margin-bottom: 16px;">
                    <span style="display: block; font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase; font-weight:700;">Nomor Virtual Account ${bankName}</span>
                    <strong id="vaNumStatic" style="font-size: 1.4rem; letter-spacing: 1px; color: var(--text-primary); display: block; margin: 8px 0;">${vaNumber}</strong>
                    <button type="button" class="btn btn-outline" id="btnCopyVA" style="padding: 6px 12px; font-size: 0.78rem; border-radius: 4px; display: inline-flex; gap: 4px; margin: 4px auto 0;">
                        <i class="fas fa-copy"></i> Salin Nomor VA
                    </button>
                </div>
                <div style="font-size: 0.8rem; color: var(--text-secondary); line-height: 1.5; background: var(--bg-surface); padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
                    <strong>Langkah Pembayaran Fast-Pay:</strong>
                    <ol style="padding-left: 16px; margin-top: 4px;">
                        <li>Pilih Menu <strong>Transfer > Virtual Account</strong></li>
                        <li>Masukkan nomor VA: <strong>${vaNumber}</strong></li>
                        <li>Konfirmasi nominal <strong>Rp ${order.total.toLocaleString('id-ID')}</strong></li>
                        <li>Ikuti petunjuk di layar, lalu selesaikan pembayaran</li>
                    </ol>
                </div>
            </div>
        `;

        actions.innerHTML = `
            <button type="button" class="btn btn-primary" id="btnSimulatePay" style="width: 100%;">
                <i class="fas fa-circle-check"></i> Simulasikan Bayar Sukses
            </button>
        `;

        document.getElementById('btnCopyVA').addEventListener('click', () => {
            navigator.clipboard.writeText(vaNumber);
            showToast('Nomor VA disalin!', 'success');
        });

        document.getElementById('btnSimulatePay').addEventListener('click', () => {
            completePaymentFlow();
        });

    } else if (order.payment === 'ewallet') {
        instructions.innerHTML = `
            <div style="text-align: center; margin-bottom: 20px;">
                <p style="font-size: 0.85rem; margin-bottom: 12px; color: var(--text-secondary);">Kami telah mengirimkan notifikasi konfirmasi pembayaran ke dompet digital nomor <strong>${order.phone}</strong>.</p>
                <div style="background: rgba(79, 172, 254, 0.05); border: 1.5px dashed var(--primary); padding: 20px; border-radius: var(--radius-md); margin-bottom: 16px;">
                    <i class="fas fa-mobile-screen-button" style="font-size: 2.2rem; color: var(--primary); margin-bottom: 10px;"></i>
                    <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.4;">Harap buka aplikasi e-wallet Anda (OVO/GoPay/Dana) dan konfirmasi tagihan CleanDrop sebesar Rp ${order.total.toLocaleString('id-ID')}.</p>
                </div>
            </div>
        `;

        actions.innerHTML = `
            <button type="button" class="btn btn-primary" id="btnSimulatePay" style="width: 100%;">
                <i class="fas fa-circle-check"></i> Simulasikan Konfirmasi HP Sukses
            </button>
        `;

        document.getElementById('btnSimulatePay').addEventListener('click', () => {
            completePaymentFlow();
        });
    }

    function completePaymentFlow() {
        spinner.style.display = 'none';
        statusText.innerHTML = '<i class="fas fa-check-circle" style="color: var(--secondary); margin-right: 6px;"></i> Pembayaran Berhasil!';
        statusText.style.color = 'var(--secondary)';
        actions.innerHTML = '';
        
        // Sound chime simulator
        try {
            const context = new (window.AudioContext || window.webkitAudioContext)();
            const osc = context.createOscillator();
            const gain = context.createGain();
            osc.connect(gain);
            gain.connect(context.destination);
            osc.frequency.setValueAtTime(880, context.currentTime); // Sound frequency A5
            gain.gain.setValueAtTime(0.08, context.currentTime);
            osc.start();
            osc.stop(context.currentTime + 0.15);
        } catch(e) {}

        setTimeout(() => {
            paymentModal.classList.remove('active');
            order.paymentStatus = 'paid';
            callback();
        }, 1500);
    }
}

// ===== Ticket Display =====
function showTicket(order) {
    const svc = serviceData[order.service];

    document.getElementById('ticketNumber').textContent = order.ticketNumber;
    document.getElementById('ticketDate').textContent = `Dibuat: ${new Date(order.createdAt).toLocaleString('id-ID')}`;

    const details = document.getElementById('ticketDetails');
    details.innerHTML = `
        <div class="ticket-detail-row">
            <span class="td-label">Pelanggan</span>
            <span class="td-value">${order.name}</span>
        </div>
        <div class="ticket-detail-row">
            <span class="td-label">Telepon</span>
            <span class="td-value">${order.phone}</span>
        </div>
        <div class="ticket-detail-row">
            <span class="td-label">Layanan</span>
            <span class="td-value">${svc.name}</span>
        </div>
        <div class="ticket-detail-row">
            <span class="td-label">Estimasi</span>
            <span class="td-value">${order.weight} ${svc.unit}</span>
        </div>
        <div class="ticket-detail-row">
            <span class="td-label">Jemput</span>
            <span class="td-value">${formatDate(order.date)}, ${order.time}</span>
        </div>
        <div class="ticket-detail-row">
            <span class="td-label">Pembayaran</span>
            <span class="td-value">${paymentLabels[order.payment]} (${order.paymentStatus === 'paid' ? 'Lunas' : 'Belum Bayar'})</span>
        </div>
        <div class="ticket-detail-row" style="border-top: 1px solid var(--border-color); margin-top: 8px; padding-top: 12px; font-weight: 700;">
            <span class="td-label" style="font-size: 1rem;">Total</span>
            <span class="td-value" style="font-size: 1.1rem; background: var(--gradient-primary); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Rp ${order.total.toLocaleString('id-ID')}</span>
        </div>
    `;

    // Generate simple QR placeholder (visual only)
    const qr = document.getElementById('ticketQR');
    qr.innerHTML = generateQRPattern(order.ticketNumber);

    const modal = document.getElementById('ticketModal');
    modal.classList.add('active');
}

// Simple visual QR pattern generator (decorative)
function generateQRPattern(text) {
    const size = 7;
    let html = '<div style="display: grid; grid-template-columns: repeat(' + size + ', 1fr); gap: 2px; width: 90px; height: 90px; margin: 0 auto;">';
    const hash = text.split('').reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0);
    for (let i = 0; i < size * size; i++) {
        const filled = ((hash >> (i % 31)) & 1) || (i < 3 || i % size < 1);
        html += `<div style="background: ${filled ? 'var(--text-primary)' : 'transparent'}; border-radius: 1px;"></div>`;
    }
    html += '</div>';
    return html;
}

// Close modal
document.getElementById('closeModal').addEventListener('click', () => {
    document.getElementById('ticketModal').classList.remove('active');
});

document.getElementById('ticketModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
        document.getElementById('ticketModal').classList.remove('active');
    }
});

// Print ticket
function printTicket() {
    const content = document.getElementById('ticketContent').innerHTML;
    const win = window.open('', '_blank');
    win.document.write(`
        <html>
        <head>
            <title>Tiket CleanDrop</title>
            <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body { font-family: 'Plus Jakarta Sans', sans-serif; padding: 20px; background: #fff; color: #111; }
                h2, h3 { color: #111; }
                .ticket-header { display: flex; justify-content: space-between; margin-bottom: 16px; }
                .ticket-logo { display: flex; align-items: center; gap: 8px; font-size: 1.2rem; font-weight: 800; }
                .ticket-number { text-align: center; margin: 16px 0; }
                .ticket-number h2 { font-size: 1.5rem; letter-spacing: 2px; color: #2d8fe0; }
                .ticket-number span { font-size: 0.8rem; color: #888; text-transform: uppercase; }
                .ticket-divider { border-top: 2px dashed #ddd; margin: 16px 0; }
                .ticket-detail-row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 0.9rem; }
                .td-label { color: #888; }
                .td-value { font-weight: 600; }
                .ticket-qr { text-align: center; padding: 16px 0; }
                .ticket-footer { text-align: center; font-size: 0.8rem; color: #888; margin-top: 12px; }
                .status-badge { padding: 4px 12px; border-radius: 50px; font-size: 0.72rem; font-weight: 700; background: #e3f2fd; color: #2d8fe0; }
                .ticket-notch { display: none; }
                .ticket-dashed { border-top: 2px dashed #ddd; }
                @media print { body { padding: 0; } }
            </style>
        </head>
        <body>
            ${content}
            <script>window.print();window.close();<\/script>
        </body>
        </html>
    `);
}

// Copy ticket number
function saveTicketNumber() {
    const num = document.getElementById('ticketNumber').textContent;
    navigator.clipboard.writeText(num).then(() => {
        showToast(`Nomor tiket ${num} berhasil disalin!`, 'success');
    }).catch(() => {
        // Fallback
        const input = document.createElement('input');
        input.value = num;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        showToast(`Nomor tiket ${num} berhasil disalin!`, 'success');
    });
}

// ===== Order Tracking =====
function trackOrder() {
    const input = document.getElementById('trackingInput').value.trim().toUpperCase();
    const resultDiv = document.getElementById('trackingResult');

    if (!input) {
        showToast('Masukkan nomor tiket terlebih dahulu', 'warning');
        return;
    }

    // Search in localStorage orders
    const ordersList = getOrders();
    let order = ordersList.find(o => o.ticketNumber === input);

    // Save demo data to localStorage the first time it is rendered
    if (!order) {
        if (input.startsWith('CD-')) {
            order = createDemoOrder(input);
            // Save it to localStorage so it behaves like a real persistent database item!
            ordersList.push(order);
            saveOrders(ordersList);
        } else {
            showToast('Nomor tiket tidak ditemukan. Pastikan format: CD-XXXXXX', 'warning');
            resultDiv.style.display = 'none';
            return;
        }
    }

    // Display tracking result
    const statusLabels = {
        new: { text: 'Pesanan Baru', class: 'status-processing' },
        pickup: { text: 'Dijemput Kurir', class: 'status-processing' },
        washing: { text: 'Sedang Dicuci', class: 'status-washing' },
        done: { text: 'Selesai & Siap Antar', class: 'status-done' },
        delivery: { text: 'Dalam Pengiriman', class: 'status-delivery' },
        completed: { text: 'Diterima Pelanggan', class: 'status-done' }
    };

    const status = statusLabels[order.status] || statusLabels.new;

    document.getElementById('trackingHeader').innerHTML = `
        <div class="tracking-ticket-info">
            <h3>${order.ticketNumber}</h3>
            <p>${serviceData[order.service]?.name || 'Cuci Reguler'} • ${order.name}</p>
        </div>
        <span class="tracking-status ${status.class}">${status.text}</span>
    `;

    let timelineHTML = '';
    order.timeline.forEach(item => {
        let stateClass = '';
        if (item.completed) stateClass = 'completed';
        else if (item.active) stateClass = 'active';

        timelineHTML += `
            <div class="timeline-item ${stateClass}">
                <div class="timeline-dot">
                    <i class="fas ${item.icon}"></i>
                </div>
                <div class="timeline-content">
                    <h4>${item.status}</h4>
                    <p>${item.time}</p>
                </div>
            </div>
        `;
    });

    document.getElementById('trackingTimeline').innerHTML = timelineHTML;
    resultDiv.style.display = 'block';
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function createDemoOrder(ticketNum) {
    const names = ['Asep Sunandar', 'Euis Kartini', 'Ujang Hermanto', 'Dewi Sartika'];
    const services = ['reguler', 'express', 'dryclean', 'setrika'];
    const statuses = ['new', 'pickup', 'washing', 'done', 'delivery', 'completed'];

    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomService = services[Math.floor(Math.random() * services.length)];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

    const statusIndex = statuses.indexOf(randomStatus);
    const now = new Date();

    const timeline = [
        { status: 'Pesanan Dibuat', time: now.toLocaleString('id-ID'), icon: 'fa-clipboard-check' },
        { status: 'Dijemput Kurir', time: now.toLocaleString('id-ID'), icon: 'fa-truck' },
        { status: 'Proses Pencucian', time: now.toLocaleString('id-ID'), icon: 'fa-shirt' },
        { status: 'Selesai & Siap Antar', time: now.toLocaleString('id-ID'), icon: 'fa-box-check' },
        { status: 'Dalam Pengiriman', time: now.toLocaleString('id-ID'), icon: 'fa-truck-fast' },
        { status: 'Diterima Pelanggan', time: now.toLocaleString('id-ID'), icon: 'fa-circle-check' }
    ].map((item, i) => ({
        ...item,
        completed: i < statusIndex,
        active: i === statusIndex,
        pending: i > statusIndex
    }));

    return {
        ticketNumber: ticketNum,
        name: randomName,
        phone: '0812' + Math.floor(10000000 + Math.random() * 90000000),
        address: 'Bandung Indah Residence, Bandung',
        service: randomService,
        weight: Math.floor(2 + Math.random() * 6).toString(),
        date: now.toISOString().split('T')[0],
        time: '09:00-11:00',
        payment: 'qris',
        paymentStatus: 'paid',
        total: serviceData[randomService].price * 4,
        status: randomStatus,
        createdAt: now.toISOString(),
        timeline
    };
}

// Allow Enter key to trigger tracking
document.getElementById('trackingInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') trackOrder();
});

// ===== Utility Functions =====
function formatDate(dateStr) {
    if (!dateStr) return '-';
    const d = new Date(dateStr);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function showToast(message, type = 'success') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-circle-check' : 'fa-triangle-exclamation'}"></i>
        <p>${message}</p>
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.3s ease reverse forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== Set minimum date for pickup =====
function setMinDate() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    document.getElementById('pickupDate').min = `${yyyy}-${mm}-${dd}`;
    document.getElementById('pickupDate').value = `${yyyy}-${mm}-${dd}`;
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
    initMaps();
    setMinDate();
    getOrders();

    // Check if URL query contains track query and perform automatic tracking check
    const urlParams = new URLSearchParams(window.location.search);
    const trackTicketNum = urlParams.get('track');
    if (trackTicketNum) {
        document.getElementById('trackingInput').value = trackTicketNum;
        // Smooth scroll to tracking section first
        const trackSection = document.getElementById('tracking');
        if (trackSection) {
            trackSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setTimeout(() => {
            trackOrder();
        }, 600);
    }
});
