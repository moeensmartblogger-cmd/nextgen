document.addEventListener("DOMContentLoaded", () => {

    // 1. Mouse Blob Tracking Effect
    const blob = document.getElementById("blob");

    if (blob) {
        window.onpointermove = event => {
            const { clientX, clientY } = event;
            blob.animate({
                left: `${clientX}px`,
                top: `${clientY}px`
            }, { duration: 3000, fill: "forwards" });
        }
    }

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // 3. Fade-in Animation on Scroll
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("appear");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll(
        ".section-header, .feature-card, .product-card, .cta-card"
    );

    animatedElements.forEach(el => {
        el.classList.add("fade-in");
        observer.observe(el);
    });

    // 4. Parallax Effect for Visual Cards in Hero
    const heroSection = document.querySelector('.hero');
    const floatCards = document.querySelectorAll('.visual-card:not(.main-card)');
    const mainCard = document.querySelector('.main-card');

    if (heroSection && floatCards.length > 0) {
        heroSection.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.pageX) / 25;
            const y = (window.innerHeight / 2 - e.pageY) / 25;

            floatCards.forEach((card, index) => {
                const speed = index + 1;
                card.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });

            if (mainCard) {
                mainCard.style.transform = `translate(-50%, -50%) rotateY(${-15 + (x / 2)}deg) rotateX(${10 - (y / 2)}deg)`;
            }
        });

        heroSection.addEventListener('mouseleave', () => {
            floatCards.forEach((card) => {
                card.style.transform = `translate(0px, 0px)`;
                card.style.transition = 'transform 0.5s ease-out';
            });
            setTimeout(() => {
                floatCards.forEach(card => card.style.transition = '');
            }, 500);

            if (mainCard) {
                mainCard.style.transform = `translate(-50%, -50%) rotateY(-15deg) rotateX(10deg)`;
                mainCard.style.transition = 'transform 0.5s ease-out';
                setTimeout(() => {
                    mainCard.style.transition = '';
                }, 500);
            }
        });
    }

    // 6. Category Filtering System & Dynamic Products
    const defaultProducts = [
        {
            id: 1,
            title: "Fintech Dashboard Kit",
            category: "ui-kit",
            categoryLabel: "UI/UX Design",
            rating: "4.9",
            desc: "300 سے زیادہ سکرینز اور کمپوننٹس پر مشتمل ایک مکمل فنانس ڈیش بورڈ کٹ۔",
            price: "$49",
            imgClass: "img-gradient-1",
            badge: "Top Rated"
        },
        {
            id: 2,
            title: "Saas landing Pro (React)",
            category: "template",
            categoryLabel: "Web Template",
            rating: "4.8",
            desc: "جدید ترین ساس کمپنیوں کے لیے تیار کردہ ری ایکٹ لینڈنگ پیج، مکمل اینیمیشنز کے ساتھ۔",
            price: "$39",
            imgClass: "img-gradient-2",
            badge: null
        },
        {
            id: 3,
            title: "Advanced Frontend Course",
            category: "course",
            categoryLabel: "Masterclass",
            rating: "5.0",
            desc: "ماڈرن جاوا سکرپٹ اور سی ایس ایس اینیمیشنز میں مہارت حاصل کرنے کے لیے بہترین کورس۔",
            price: "$120",
            imgClass: "img-gradient-3",
            badge: "Bestseller"
        },
        {
            id: 4,
            title: "Urdu Voice-to-Text Pro",
            category: "extension",
            categoryLabel: "Chrome Extension",
            rating: "4.9",
            desc: "اپنی آواز کو اردو ٹیکسٹ میں تبدیل کرنے کے لیے ایک شاندار اور تیز ترین کروم ایکسٹینشن۔",
            price: "$15",
            imgClass: "img-gradient-1",
            badge: "New"
        },
        {
            id: 5,
            title: "Screen Recorder Ultra",
            category: "extension",
            categoryLabel: "Chrome Extension",
            rating: "4.7",
            desc: "ونڈو اور براؤزر ٹیب کی ریکارڈنگ کے لیے ایک بہترین ٹول، آڈیو اور ویڈیو کے ساتھ۔",
            price: "$25",
            imgClass: "img-gradient-2",
            badge: null
        }
    ];

    let productsData = JSON.parse(localStorage.getItem('nexgen_products'));
    if (!productsData || productsData.length === 0) {
        productsData = defaultProducts;
        localStorage.setItem('nexgen_products', JSON.stringify(productsData));
    }

    let isEditMode = false;
    let currentFilter = "all";

    const productsContainer = document.getElementById("products-container");
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderProducts() {
        if (!productsContainer) return;

        productsContainer.innerHTML = ''; // Clear container

        const filteredProducts = productsData.filter(p => currentFilter === "all" || p.category === currentFilter);

        filteredProducts.forEach(product => {
            const badgeHTML = product.badge ? `<div class="product-badge">${product.badge}</div>` : '';
            const deleteBtnHTML = isEditMode ? `<button class="delete-btn" onclick="window.deleteProduct(${product.id})"><i class="ph ph-trash"></i></button>` : '';

            const cardHTML = `
                <div class="product-card glass-card fade-in appear ${isEditMode ? 'edit-mode' : ''}">
                    ${deleteBtnHTML}
                    <div class="product-img-wrapper">
                        <div class="product-img ${product.imgClass}"></div>
                        ${badgeHTML}
                    </div>
                    <div class="product-content">
                        <div class="product-meta">
                            <span>${product.categoryLabel}</span>
                            <div class="rating"><i class="ph-fill ph-star"></i> ${product.rating}</div>
                        </div>
                        <h3>${product.title}</h3>
                        <p class="urdu-text" dir="rtl">${product.desc}</p>
                        <div class="product-footer">
                            <span class="price">${product.price}</span>
                            <button class="btn btn-primary btn-sm urdu-text" onclick="alert('خریداری کے لیے شکریہ!')"><i class="ph ph-shopping-cart"></i> خریدیں</button>
                        </div>
                    </div>
                </div>
            `;
            productsContainer.insertAdjacentHTML('beforeend', cardHTML);
        });

        // Re-initialize 3D hover effect for new cards
        init3DHoverEffect();
    }

    // Initial render
    renderProducts();

    // Filtering logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            currentFilter = btn.getAttribute('data-filter');

            // Add slight delay for animation effect
            productsContainer.style.opacity = '0';
            setTimeout(() => {
                renderProducts();
                productsContainer.style.opacity = '1';
            }, 300);
        });
    });

    // 6.5 Manage Products Logic 
    const manageBtn = document.getElementById('manage-products-btn');
    const addProductBtn = document.getElementById('add-product-btn');
    const modal = document.getElementById('add-product-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const addForm = document.getElementById('add-product-form');

    if (manageBtn) {
        manageBtn.addEventListener('click', () => {
            isEditMode = !isEditMode;
            if (isEditMode) {
                manageBtn.classList.remove('btn-outline');
                manageBtn.classList.add('btn-primary');
                manageBtn.innerHTML = '<i class="ph ph-check"></i> تبدیلیاں محفوظ کریں';
                addProductBtn.style.display = 'inline-flex';
            } else {
                manageBtn.classList.remove('btn-primary');
                manageBtn.classList.add('btn-outline');
                manageBtn.innerHTML = '<i class="ph ph-gear"></i> پروڈکٹس منظم کریں';
                addProductBtn.style.display = 'none';
            }
            renderProducts();
        });
    }

    if (addProductBtn) {
        addProductBtn.addEventListener('click', () => {
            modal.classList.add('active');
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    if (addForm) {
        addForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const title = document.getElementById('p-title').value;
            const category = document.getElementById('p-category').value;
            const desc = document.getElementById('p-desc').value;
            const price = document.getElementById('p-price').value;

            const selectOptions = document.getElementById('p-category').options;
            const categoryLabel = selectOptions[document.getElementById('p-category').selectedIndex].text;

            const newProduct = {
                id: Date.now(),
                title: title,
                category: category,
                categoryLabel: categoryLabel,
                rating: "5.0",
                desc: desc,
                price: price,
                imgClass: `img-gradient-${Math.floor(Math.random() * 3) + 1}`, // Randomize gradient
                badge: "New"
            };

            productsData.push(newProduct);
            localStorage.setItem('nexgen_products', JSON.stringify(productsData));

            renderProducts();

            modal.classList.remove('active');
            addForm.reset();
        });
    }

    // Global delete function
    window.deleteProduct = function (id) {
        if (confirm('کیا آپ واقعی اس پروڈکٹ کو حذف کرنا چاہتے ہیں؟')) {
            productsData = productsData.filter(p => p.id !== id);
            localStorage.setItem('nexgen_products', JSON.stringify(productsData));
            renderProducts();
        }
    };

    // Function to re-initialize 3D effects on dynamically created cards
    function init3DHoverEffect() {
        const productCards = document.querySelectorAll('.product-card');

        productCards.forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -10;
                const rotateY = ((x - centerX) / centerX) * 10;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
                card.style.transition = 'transform 0.5s ease';
                setTimeout(() => {
                    card.style.transition = 'var(--transition)';
                }, 500);
            });
        });
    }

    productsContainer && Object.assign(productsContainer.style, { transition: 'opacity 0.3s ease' });

    // 7. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
