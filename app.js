// MedDevice Insights Blog - Complete Functional JavaScript

document.addEventListener('DOMContentLoaded', function() {

    // Article data
    const articles = [
        {
            title: "FDA Approves Revolutionary AI-Powered Diagnostic Device",
            category: "regulation",
            excerpt: "The FDA has granted breakthrough device designation to a new AI-powered diagnostic tool that promises to transform early disease detection...",
            author: "Dr. Sarah Chen",
            date: "2025-08-25",
            readTime: "5 min read",
            tags: ["FDA", "AI", "Diagnostics", "Breakthrough"],
            content: `
                <p>The Food and Drug Administration (FDA) has made a groundbreaking decision by granting breakthrough device designation to an innovative AI-powered diagnostic tool. This revolutionary technology promises to transform early disease detection across multiple medical specialties.</p>
                <p>The AI diagnostic system utilizes advanced machine learning algorithms to analyze medical imaging data with unprecedented accuracy. Clinical trials have shown a 95% accuracy rate in detecting early-stage diseases, significantly outperforming traditional diagnostic methods.</p>
                <p>This approval represents a major milestone in the integration of artificial intelligence within regulated medical device frameworks. Healthcare providers can now leverage this cutting-edge technology to improve patient outcomes through earlier, more accurate diagnoses.</p>
                <h4>Key Benefits:</h4>
                <ul>
                    <li>95% diagnostic accuracy rate</li>
                    <li>Reduced time to diagnosis by 60%</li>
                    <li>Lower healthcare costs through early detection</li>
                    <li>Improved patient outcomes and survival rates</li>
                </ul>
            `
        },
        {
            title: "ISO 13485:2016 Implementation Best Practices",
            category: "iso-standards",
            excerpt: "A comprehensive guide to implementing the latest ISO 13485 standard for medical device quality management systems...",
            author: "Michael Rodriguez",
            date: "2025-08-24",
            readTime: "8 min read",
            tags: ["ISO 13485", "QMS", "Implementation", "Best Practices"],
            content: `
                <p>The ISO 13485:2016 standard represents the gold standard for medical device quality management systems. This comprehensive guide outlines the critical steps for successful implementation within your organization.</p>
                <p>Implementation requires a systematic approach, beginning with gap analysis and stakeholder alignment. Organizations must establish clear documentation procedures, risk management protocols, and continuous improvement processes.</p>
                <h4>Implementation Phases:</h4>
                <ul>
                    <li>Gap analysis and current state assessment</li>
                    <li>Documentation and procedure development</li>
                    <li>Training and change management</li>
                    <li>Internal auditing and continuous improvement</li>
                </ul>
                <p>Success depends on leadership commitment, adequate resource allocation, and a culture of quality throughout the organization.</p>
            `
        },
        {
            title: "Global Medical Device Market Reaches $595 Billion",
            category: "industry-data",
            excerpt: "Latest market analysis reveals unprecedented growth in the global medical device sector, driven by aging populations and technological innovation...",
            author: "Jennifer Walsh",
            date: "2025-08-23",
            readTime: "6 min read",
            tags: ["Market Analysis", "Growth", "Statistics", "Global"],
            content: `
                <p>The global medical device market has reached a historic milestone of $595 billion, representing a compound annual growth rate of 8.2% over the past five years. This unprecedented expansion is driven by multiple converging factors.</p>
                <p>Demographic shifts, including aging populations in developed countries, are creating increased demand for medical devices across all categories. Simultaneously, technological innovations in AI, IoT, and miniaturization are enabling new therapeutic possibilities.</p>
                <h4>Market Drivers:</h4>
                <ul>
                    <li>Aging global population requiring more medical interventions</li>
                    <li>Technological advancement enabling new treatment modalities</li>
                    <li>Increased healthcare spending in emerging markets</li>
                    <li>Growing prevalence of chronic diseases</li>
                </ul>
                <p>The market is expected to continue this growth trajectory, with projections indicating a potential $750 billion market by 2028.</p>
            `
        },
        {
            title: "3D Printing Revolutionizes Orthopedic Implants",
            category: "innovation",
            excerpt: "Advanced 3D printing technologies are enabling personalized orthopedic implants with improved patient outcomes and reduced surgery times...",
            author: "Dr. Robert Kim",
            date: "2025-08-22",
            readTime: "7 min read",
            tags: ["3D Printing", "Orthopedics", "Implants", "Innovation"],
            content: `
                <p>Three-dimensional printing technology is revolutionizing orthopedic implant manufacturing, enabling unprecedented levels of personalization and precision. This technological advancement is transforming patient care across multiple orthopedic specialties.</p>
                <p>Custom-designed implants, created from patient-specific imaging data, offer superior fit and functionality compared to traditional off-the-shelf solutions. Surgical planning is enhanced through the ability to create exact anatomical models for pre-operative preparation.</p>
                <h4>Technology Benefits:</h4>
                <ul>
                    <li>Patient-specific implant design and manufacturing</li>
                    <li>Reduced surgical time and complexity</li>
                    <li>Improved implant longevity and performance</li>
                    <li>Enhanced surgical planning and training capabilities</li>
                </ul>
                <p>Leading medical institutions are reporting significant improvements in patient satisfaction and clinical outcomes with 3D-printed orthopedic solutions.</p>
            `
        },
        {
            title: "Post-Market Surveillance: Navigating New Requirements",
            category: "surveillance",
            excerpt: "Understanding the evolving landscape of post-market surveillance requirements and how to build effective monitoring systems...",
            author: "Amanda Foster",
            date: "2025-08-21",
            readTime: "9 min read",
            tags: ["PMS", "Surveillance", "Compliance", "Monitoring"],
            content: `
                <p>Post-market surveillance (PMS) requirements continue to evolve, placing increased responsibility on manufacturers to monitor device performance throughout the product lifecycle. Recent regulatory updates have introduced more stringent documentation and reporting requirements.</p>
                <p>Effective PMS systems require integration of multiple data sources, including clinical feedback, adverse event reports, and real-world evidence. Manufacturers must establish robust processes for data collection, analysis, and regulatory reporting.</p>
                <h4>Key Components of Effective PMS:</h4>
                <ul>
                    <li>Systematic data collection from multiple sources</li>
                    <li>Risk-based analysis and trending capabilities</li>
                    <li>Proactive communication with healthcare providers</li>
                    <li>Timely regulatory reporting and corrective actions</li>
                </ul>
                <p>Organizations investing in comprehensive PMS capabilities are better positioned to identify potential issues early and maintain market access across global jurisdictions.</p>
            `
        },
        {
            title: "Major Recall: Cardiac Device Safety Alert",
            category: "recalls",
            excerpt: "FDA issues Class II recall for popular cardiac monitoring device due to potential battery failure issues affecting 50,000 units...",
            author: "Safety Team",
            date: "2025-08-20",
            readTime: "3 min read",
            tags: ["Recall", "Cardiac", "Safety", "FDA Alert"],
            content: `
                <p>The FDA has issued a Class II recall for the CardioMonitor Pro series due to potential battery failure that could result in device malfunction. This recall affects approximately 50,000 units distributed worldwide over the past 18 months.</p>
                <p>Affected devices may experience premature battery depletion, potentially leading to missed arrhythmia detection or false alarms. While no patient deaths have been reported, several serious injuries have been documented.</p>
                <h4>Immediate Actions Required:</h4>
                <ul>
                    <li>Identify all affected devices in your facility</li>
                    <li>Contact patients with implanted devices immediately</li>
                    <li>Schedule device interrogation and potential replacement</li>
                    <li>Report any adverse events to the FDA and manufacturer</li>
                </ul>
                <p>The manufacturer is providing free device replacement and covering all associated medical costs. Healthcare providers should contact the technical support hotline for immediate assistance.</p>
            `
        }
    ];

    // Initialize the application
    const app = new MedDeviceBlogApp(articles);
    app.init();
});

class MedDeviceBlogApp {
    constructor(articles) {
        this.articles = articles;
        this.filteredArticles = [...articles];
        this.displayedArticles = 6;
        this.currentFilter = 'all';
        this.searchTerm = '';

        // DOM elements
        this.articlesGrid = document.getElementById('articlesGrid');
        this.loadMoreBtn = document.getElementById('loadMoreBtn');
        this.searchInput = document.getElementById('searchInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.consultationButtons = document.querySelectorAll('.consultation-btn');
        this.consultationModal = document.getElementById('consultationModal');
        this.modalClose = document.getElementById('modalClose');
        this.consultationForm = document.getElementById('consultationForm');
        this.mobileMenuToggle = document.getElementById('mobileMenuToggle');
        this.mainNav = document.getElementById('mainNav');
    }

    init() {
        this.renderArticles();
        this.setupEventListeners();
        this.setupMobileMenu();
    }

    setupEventListeners() {
        // Filter buttons
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleFilterClick(e.target.dataset.category);
            });
        });

        // Search functionality
        this.searchBtn.addEventListener('click', () => {
            this.handleSearch();
        });

        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch();
            }
        });

        // Load more button
        this.loadMoreBtn.addEventListener('click', () => {
            this.loadMoreArticles();
        });

        // Consultation modal
        this.consultationButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.openConsultationModal();
            });
        });

        this.modalClose.addEventListener('click', () => {
            this.closeConsultationModal();
        });

        this.consultationModal.addEventListener('click', (e) => {
            if (e.target === this.consultationModal) {
                this.closeConsultationModal();
            }
        });

        // Consultation form
        this.consultationForm.addEventListener('submit', (e) => {
            this.handleConsultationSubmit(e);
        });

        // Newsletter form
        const newsletterForm = document.querySelector('.newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                this.handleNewsletterSubmit(e);
            });
        }

        // Article clicks
        this.articlesGrid.addEventListener('click', (e) => {
            const articleCard = e.target.closest('.article-card');
            if (articleCard) {
                const articleIndex = parseInt(articleCard.dataset.index);
                this.showArticleDetail(articleIndex);
            }
        });
    }

    setupMobileMenu() {
        this.mobileMenuToggle.addEventListener('click', () => {
            this.mobileMenuToggle.classList.toggle('active');
            this.mainNav.classList.toggle('active');
        });

        // Close mobile menu when clicking on nav links
        const navLinks = document.querySelectorAll('.nav__link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.mobileMenuToggle.classList.remove('active');
                this.mainNav.classList.remove('active');
            });
        });
    }

    handleFilterClick(category) {
        this.currentFilter = category;
        this.displayedArticles = 6;

        // Update active filter button
        this.filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.category === category) {
                btn.classList.add('active');
            }
        });

        this.filterArticles();
        this.renderArticles();
    }

    handleSearch() {
        this.searchTerm = this.searchInput.value.trim().toLowerCase();
        this.displayedArticles = 6;
        this.filterArticles();
        this.renderArticles();
    }

    filterArticles() {
        this.filteredArticles = this.articles.filter(article => {
            const matchesCategory = this.currentFilter === 'all' || article.category === this.currentFilter;
            const matchesSearch = this.searchTerm === '' || 
                article.title.toLowerCase().includes(this.searchTerm) ||
                article.excerpt.toLowerCase().includes(this.searchTerm) ||
                article.tags.some(tag => tag.toLowerCase().includes(this.searchTerm));

            return matchesCategory && matchesSearch;
        });
    }

    renderArticles() {
        const articlesToShow = this.filteredArticles.slice(0, this.displayedArticles);

        this.articlesGrid.innerHTML = articlesToShow.map((article, index) => `
            <article class="article-card" data-index="${this.articles.findIndex(a => a === article)}">
                <div class="article-card__image">
                    <div class="image-placeholder">${this.getArticleIcon(article.category)}</div>
                </div>
                <div class="article-card__content">
                    <span class="article-category article-category--${article.category}">${this.getCategoryName(article.category)}</span>
                    <h3>${article.title}</h3>
                    <p>${article.excerpt}</p>
                    <div class="article-meta">
                        <span class="article-author">By ${article.author}</span>
                        <span class="article-date">${this.formatDate(article.date)}</span>
                        <span class="article-read-time">${article.readTime}</span>
                    </div>
                </div>
            </article>
        `).join('');

        // Update load more button visibility
        if (this.displayedArticles >= this.filteredArticles.length) {
            this.loadMoreBtn.style.display = 'none';
        } else {
            this.loadMoreBtn.style.display = 'block';
        }
    }

    loadMoreArticles() {
        this.displayedArticles += 6;
        this.renderArticles();
    }

    showArticleDetail(index) {
        const article = this.articles[index];
        const articleDetailHTML = `
            <div class="article-detail">
                <div class="article-detail__header">
                    <span class="article-category article-category--${article.category}">${this.getCategoryName(article.category)}</span>
                    <h1 class="article-detail__title">${article.title}</h1>
                    <div class="article-detail__meta">
                        <span class="article-author">By ${article.author}</span>
                        <span class="article-date">${this.formatDate(article.date)}</span>
                        <span class="article-read-time">${article.readTime}</span>
                    </div>
                </div>
                <div class="article-detail__image">
                    ${this.getArticleIcon(article.category)}
                </div>
                <div class="article-detail__content">
                    ${article.content}
                </div>
                <div class="article-tags">
                    ${article.tags.map(tag => `<span class="article-tag">${tag}</span>`).join('')}
                </div>
                <div class="share-buttons">
                    <button class="share-btn share-btn--linkedin" onclick="window.open('https://linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(window.location.href))">Share on LinkedIn</button>
                    <button class="share-btn share-btn--twitter" onclick="window.open('https://twitter.com/intent/tweet?url=' + encodeURIComponent(window.location.href) + '&text=' + encodeURIComponent('${article.title}'))">Share on Twitter</button>
                    <button class="share-btn share-btn--email" onclick="window.location.href='mailto:?subject=${encodeURIComponent(article.title)}&body=' + encodeURIComponent(window.location.href)">Share via Email</button>
                </div>
            </div>
        `;

        // Replace articles grid with article detail
        const mainSection = document.querySelector('.articles-section');
        mainSection.innerHTML = `
            <button class="btn btn--secondary" onclick="location.reload()" style="margin-bottom: 2rem;">← Back to Articles</button>
            ${articleDetailHTML}
        `;
    }

    openConsultationModal() {
        this.consultationModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeConsultationModal() {
        this.consultationModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    handleConsultationSubmit(e) {
        e.preventDefault();

        // Show loading state
        const submitBtn = this.consultationForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Simulate form submission
        setTimeout(() => {
            // Show success message
            const successMessage = document.createElement('div');
            successMessage.className = 'message message--success';
            successMessage.textContent = 'Thank you! Your consultation request has been submitted. We will contact you within 24 hours.';

            this.consultationForm.insertBefore(successMessage, this.consultationForm.firstChild);

            // Reset form
            this.consultationForm.reset();

            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;

            // Close modal after delay
            setTimeout(() => {
                this.closeConsultationModal();
                successMessage.remove();
            }, 3000);
        }, 1500);
    }

    handleNewsletterSubmit(e) {
        e.preventDefault();

        const email = e.target.querySelector('input[type="email"]').value;
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        submitBtn.textContent = 'Subscribing...';
        submitBtn.disabled = true;

        // Simulate subscription
        setTimeout(() => {
            // Show success message
            const widget = e.target.closest('.widget');
            widget.innerHTML = `
                <h3>Thank You!</h3>
                <div class="message message--success">
                    You've been successfully subscribed to our newsletter. Welcome to MedDevice Insights!
                </div>
            `;
        }, 1500);
    }

    getArticleIcon(category) {
        const icons = {
            'regulation': '⚖️📋',
            'innovation': '🚀💡',
            'industry-data': '📊📈',
            'iso-standards': '🏆📜',
            'surveillance': '🔍👁️',
            'recalls': '⚠️🔔',
            'safety': '🛡️✅',
            'manufacturing': '🏭⚙️',
            'business': '💼📊',
            'investments': '💰📈',
            'global': '🌐🌍',
            'infrastructure': '🏗️🔧'
        };
        return icons[category] || '📄💼';
    }

    getCategoryName(category) {
        const names = {
            'regulation': 'Regulation & Compliance',
            'innovation': 'Innovation & Technology',
            'industry-data': 'Industry Data Points',
            'iso-standards': 'ISO Standards',
            'surveillance': 'Post Market Surveillance',
            'recalls': 'Recalls & Alerts',
            'safety': 'Safety & Quality',
            'manufacturing': 'Manufacturing Process',
            'business': 'Business Intelligence',
            'investments': 'Investments & M&A',
            'global': 'Global Framework',
            'infrastructure': 'Infrastructure Development'
        };
        return names[category] || category;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    }
}

// Smooth scrolling for anchor links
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

// Add scroll-based header behavior
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
    }
});