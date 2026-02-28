// ===== Language Translations =====
const translations = {
    cn: {
        nav: {
            home: '首页',
            advantages: '核心优势',
            factories: '厂房房源',
            location: '区位政策',
            services: '园区服务',
            contact: '联系我们'
        },
        hero: {
            subtitle: '海南澄迈老城科技新城',
            title1: '立足海南自贸港',
            title2: '智造未来',
            desc: '永凯工业园高标准工业厂房招租 | 零关税·低税率·简税制',
            viewBtn: '查看房源',
            consultBtn: '联系我们'
        },
        advantages: {
            title: '核心优势',
            subtitle: '依托海南自贸港政策高地，打造永凯工业园高标准工业空间',
            location: { title: '区位交通', desc: '距马村港仅9公里，海口火车站15公里，美兰机场45公里' },
            policy: { title: '自贸港红利', desc: '零关税、低税率、简税制，企业所得税最高优惠至15%' },
            factory: { title: '高标厂房', desc: '层高6-10米，承重2-3吨/㎡，配备卸货平台和智能消防' },
            industry: { title: '产业集聚', desc: '紧邻海南生态软件园，汇聚高新企业，共享产业生态' }
        },
        factories: {
            title: '精选厂房',
            subtitle: '多规格厂房满足不同企业需求，可定制化装修',
            area: '面积',
            height: '层高',
            load: '承重',
            price: '租金',
            available: '招租中',
            rented: '已出租',
            consult: '立即咨询',
            more: '查看更多房源'
        },
        location: {
            title: '永凯工业园',
            desc: '永凯工业园是海南省重点产业园区之一，依托海南自由贸易港政策优势，重点发展高端制造、现代物流、科技创新等产业。园区基础设施完善，产业配套成熟，是企业投资海南的理想选择。',
            policyTitle: '海南自贸港核心政策',
            policies: [
                { title: '零关税', desc: '进口货物免征关税' },
                { title: '低税率', desc: '企业所得税最高15%' },
                { title: '简税制', desc: '简化为增值税和消费税' },
                { title: '自由便利', desc: '贸易自由便利化' }
            ],
            partnersTitle: '知名入驻企业',
            partners: ['海南生态软件园', '京东物流', '海航科技', '中海油'],
            mapTitle: '园区位置',
            address: '海南省澄迈县老城镇南一环路61号'
        },
        services: {
            title: '园区服务',
            subtitle: '一站式企业服务，助力企业专注核心业务发展',
            property: {
                title: '物业管理',
                services: ['24小时安保巡逻', '专业环卫绿化', '公共设施维护', '快递代收代发']
            },
            production: {
                title: '生产配套',
                services: ['充足配电保障', '工业蒸汽供应', '污水处理系统', '危废处理服务']
            },
            value: {
                title: '增值服务',
                services: ['工商注册协助', '环评咨询代办', '政策申报辅导', '融资对接服务']
            }
        },
        contact: {
            title: '联系我们',
            desc: '欢迎各界企业家前来考察洽谈，我们将为您提供专业的厂房租赁咨询服务和投资政策解读',
            addressLabel: '地址',
            address: '海南省澄迈县老城镇南一环路61号',
            phoneLabel: '电话',
            emailLabel: '邮箱',
            wechatTitle: '扫码添加微信咨询',
            wechatDesc: '扫描二维码添加好友，获取最新厂房信息',
            wechatId: '海南永凯工业园',
            formTitle: '在线留言',
            companyName: '企业名称',
            companyPlaceholder: '请输入企业名称',
            contactName: '联系人',
            contactPlaceholder: '请输入联系人姓名',
            phoneLabel2: '联系电话',
            phonePlaceholder: '请输入联系电话',
            industryLabel: '所属行业',
            industryDefault: '请选择行业',
            industries: ['制造业', '物流仓储', '高新技术企业', '电子商务', '其他行业'],
            areaLabel: '需求面积',
            areas: ['1000㎡以下', '1000-2000㎡', '2000㎡以上'],
            messageLabel: '留言内容',
            messagePlaceholder: '请描述您的需求，如厂房规格、租期等',
            submit: '提交咨询',
            submitNote: '提交后，专员将在24小时内与您联系'
        },
        footer: {
            company: '海南永凯工业园',
            desc: '海南永凯工业园高标准工业厂房租赁服务商，依托自贸港政策优势，为企业提供优质厂房和专业服务。',
            linksTitle: '快速链接',
            contactTitle: '联系方式',
            rights: 'All rights reserved.'
        },
        factoryNames: ['A1栋 500㎡ 办公室', 'B1栋 1000㎡ 厂房', 'C1栋 1500㎡ 厂房', 'D1栋 2000㎡ 厂房'],
        factoryFeatures: [
            ['高标厂房', '分割出租', '环评达标'],
            ['消防达标', '配电充足', '配备蒸汽'],
            ['高标厂房', '环评达标', '配备蒸汽'],
            ['分割出租', '消防达标', '配电充足']
        ]
    },
    en: {
        nav: {
            home: 'Home',
            advantages: 'Advantages',
            factories: 'Factories',
            location: 'Location',
            services: 'Services',
            contact: 'Contact'
        },
        hero: {
            subtitle: 'Chengmai Laocheng Tech New City, Hainan',
            title1: 'Building the Future',
            title2: 'in Hainan FTP',
            desc: 'Yongkai Industrial Park | Standard Factory Leasing | Zero Tariff · Low Tax · Simple Tax',
            viewBtn: 'View Listings',
            consultBtn: 'Contact us'
        },
        advantages: {
            title: 'Core Advantages',
            subtitle: 'Creating high-standard industrial spaces in Yongkai Industrial Park, backed by Hainan Free Trade Port policy advantages',
            location: { title: 'Location & Transport', desc: '9km to Mazhou Port, 15km to Haikou Railway Station, 45km to Meilan Airport' },
            policy: { title: 'FTP Benefits', desc: 'Zero tariff, low tax rate, simple tax system, corporate income tax as low as 15%' },
            factory: { title: 'Standard Factories', desc: 'Clear height 6-10m, load capacity 2-3 tons/㎡, loading platforms and smart fire protection' },
            industry: { title: 'Industry Cluster', desc: 'Adjacent to Hainan Software Park, gathering high-tech enterprises' }
        },
        factories: {
            title: 'Featured Factories',
            subtitle: 'Various specifications to meet different business needs, customizable renovation available',
            area: 'Area',
            height: 'Height',
            load: 'Load',
            price: 'Rent',
            available: 'Available',
            rented: 'Rented',
            consult: 'Inquire Now',
            more: 'View More'
        },
        location: {
            title: 'Yongkai Industrial Park',
            desc: 'Yongkai Industrial Park is one of the key industrial parks in Hainan Province. Supported by Hainan Free Trade Port policy advantages, it focuses on high-end manufacturing, modern logistics, and technology innovation. The park has complete infrastructure and mature industrial support, making it an ideal choice for enterprises investing in Hainan.',
            policyTitle: 'Hainan FTP Core Policies',
            policies: [
                { title: 'Zero Tariff', desc: 'Import goods exempt from customs duties' },
                { title: 'Low Tax Rate', desc: 'Corporate income tax as low as 15%' },
                { title: 'Simple Tax', desc: 'Simplified to VAT and consumption tax' },
                { title: 'Free & Convenient', desc: 'Trade freedom and facilitation' }
            ],
            partnersTitle: 'Key Tenants',
            partners: ['Hainan Software Park', 'JD Logistics', 'HNA Tech', 'CNOOC'],
            mapTitle: 'Park Location',
            address: 'No. 61 South Ring Road, Laocheng Town, Chengmai County, Hainan'
        },
        services: {
            title: 'Park Services',
            subtitle: 'One-stop enterprise services to help businesses focus on core growth',
            property: {
                title: 'Property Management',
                services: ['24/7 Security Patrol', 'Professional Landscaping', 'Public Facility Maintenance', 'Parcel Service']
            },
            production: {
                title: 'Production Support',
                services: ['Adequate Power Supply', 'Industrial Steam', 'Sewage Treatment', 'Hazardous Waste Management']
            },
            value: {
                title: 'Value-Added Services',
                services: ['Business Registration Assistance', 'EIA Consultation', 'Policy Application Aid', 'Financing Matchmaking']
            }
        },
        contact: {
            title: 'Contact Us',
            desc: 'Welcome entrepreneurs for site visits and negotiations. We provide professional factory leasing consultation and investment policy interpretation.',
            addressLabel: 'Address',
            address: 'No. 61 South Ring Road, Laocheng Town, Chengmai County, Hainan',
            phoneLabel: 'Phone',
            emailLabel: 'Email',
            wechatTitle: 'WeChat Consultation',
            wechatDesc: 'Scan to add friend for latest factory information',
            wechatId: 'Yongkai Industrial Park',
            formTitle: 'Online Inquiry',
            companyName: 'Company Name',
            companyPlaceholder: 'Enter company name',
            contactName: 'Contact Person',
            contactPlaceholder: 'Enter contact name',
            phoneLabel2: 'Phone Number',
            phonePlaceholder: 'Enter phone number',
            industryLabel: 'Industry',
            industryDefault: 'Select industry',
            industries: ['Manufacturing', 'Logistics & Warehousing', 'High-Tech', 'E-Commerce', 'Other'],
            areaLabel: 'Required Area',
            areas: ['Under 1000㎡', '1000-2000㎡', 'Over 2000㎡'],
            messageLabel: 'Message',
            messagePlaceholder: 'Describe your needs, such as factory specifications, lease term, etc.',
            submit: 'Submit Inquiry',
            submitNote: 'Our specialist will contact you within 24 hours'
        },
        footer: {
            company: 'Hainan Yongkai Industrial Park',
            desc: 'Hainan Yongkai Industrial Park - Professional factory leasing service provider, committed to providing quality factories and professional services for enterprises.',
            linksTitle: 'Quick Links',
            contactTitle: 'Contact Information',
            rights: 'All rights reserved.'
        },
        factoryNames: ['Building A1 500㎡ Office', 'Building B1 1000㎡ Factory', 'Building C1 1500㎡ Factory', 'Building D1 2000㎡ Factory'],
        factoryFeatures: [
            ['High Standard', 'Divisible', 'EIA Compliant'],
            ['Fire Compliant', 'Adequate Power', 'Steam Available'],
            ['High Standard', 'EIA Compliant', 'Steam Available'],
            ['Divisible', 'Fire Compliant', 'Adequate Power']
        ]
    }
};

// ===== Random Tags =====
const allTags = {
    cn: ['高标厂房', '分割出租', '环评达标', '消防达标', '配电充足', '配备蒸汽'],
    en: ['High Standard', 'Divisible', 'EIA Compliant', 'Fire Compliant', 'Adequate Power', 'Steam Available']
};

function getRandomTags(lang, count = 3) {
    const tags = allTags[lang].slice();
    const shuffled = tags.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

function applyRandomTags() {
    const lang = currentLang;
    for (let i = 1; i <= 4; i++) {
        const tagsContainer = document.getElementById(`tags-${i}`);
        if (tagsContainer) {
            const randomTags = getRandomTags(lang, 3);
            const tagSpans = tagsContainer.querySelectorAll('.tag');
            tagSpans.forEach((span, idx) => {
                if (randomTags[idx]) {
                    span.textContent = randomTags[idx];
                }
            });
        }
    }
}

// ===== State =====
let currentLang = 'cn';

// ===== DOM Elements =====
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const langSwitch = document.getElementById('lang-switch');
const langText = document.getElementById('lang-text');
const mobileLangSwitch = document.getElementById('mobile-lang-switch');
const mobileLangText = document.getElementById('mobile-lang-text');

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initMobileMenu();
    initSmoothScroll();
    initLanguageSwitch();
    updateLanguage('cn');
    applyRandomTags();
});

// ===== Navbar Scroll Effect =====
function initNavbar() {
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===== Mobile Menu =====
function initMobileMenu() {
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}

// ===== Smooth Scroll =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// ===== Language Switch =====
function initLanguageSwitch() {
    langSwitch.addEventListener('click', function() {
        currentLang = currentLang === 'cn' ? 'en' : 'cn';
        updateLanguage(currentLang);
        applyRandomTags();
    });

    mobileLangSwitch.addEventListener('click', function() {
        currentLang = currentLang === 'cn' ? 'en' : 'cn';
        updateLanguage(currentLang);
        applyRandomTags();
    });
}

function updateLanguage(lang) {
    const t = translations[lang];

    // Update navigation
    document.getElementById('nav-company-name').textContent = lang === 'cn' ? '永凯工业园' : 'Yongkai Park';
    document.getElementById('nav-company-tagline').textContent = lang === 'cn' ? '工业厂房租赁专家' : 'Industrial Factory Leasing';

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        const key = link.getAttribute('data-key');
        if (key && t.nav[key.replace('nav-', '')]) {
            link.textContent = t.nav[key.replace('nav-', '')];
        }
    });

    // Update mobile nav links
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        const key = link.getAttribute('data-key');
        if (key && t.nav[key.replace('nav-', '')]) {
            link.textContent = t.nav[key.replace('nav-', '')];
        }
    });

    // Update language button text
    langText.textContent = lang === 'cn' ? 'EN' : '中';
    mobileLangText.textContent = lang === 'cn' ? 'English' : '中文';

    // Update hero section
    document.getElementById('hero-subtitle').textContent = t.hero.subtitle;
    document.getElementById('hero-title-1').textContent = t.hero.title1;
    document.getElementById('hero-title-2').textContent = t.hero.title2;
    document.getElementById('hero-desc').textContent = t.hero.desc;
    document.getElementById('btn-view').textContent = t.hero.viewBtn;
    document.getElementById('btn-consult').textContent = t.hero.consultBtn;

    // Update advantages section
    document.getElementById('advantages-title').textContent = t.advantages.title;
    document.getElementById('advantages-subtitle').textContent = t.advantages.subtitle;
    document.getElementById('adv-location-title').textContent = t.advantages.location.title;
    document.getElementById('adv-location-desc').textContent = t.advantages.location.desc;
    document.getElementById('adv-policy-title').textContent = t.advantages.policy.title;
    document.getElementById('adv-policy-desc').textContent = t.advantages.policy.desc;
    document.getElementById('adv-factory-title').textContent = t.advantages.factory.title;
    document.getElementById('adv-factory-desc').textContent = t.advantages.factory.desc;
    document.getElementById('adv-industry-title').textContent = t.advantages.industry.title;
    document.getElementById('adv-industry-desc').textContent = t.advantages.industry.desc;

    // Update factories section
    document.getElementById('factories-title').textContent = t.factories.title;
    document.getElementById('factories-subtitle').textContent = t.factories.subtitle;

    // Update factory names
    for (let i = 1; i <= 4; i++) {
        document.getElementById(`factory-name-${i}`).textContent = t.factoryNames[i - 1];
        document.getElementById(`status-${i}`).textContent = i === 4 ? t.factories.rented : t.factories.available;

        // Update tags
        const tagsContainer = document.querySelectorAll('.factory-tags')[i - 1];
        if (tagsContainer) {
            const tags = tagsContainer.querySelectorAll('.tag');
            t.factoryFeatures[i - 1].forEach((feature, idx) => {
                if (tags[idx]) {
                    tags[idx].textContent = feature;
                }
            });
        }

        // Update buttons
        const btnConsult = document.getElementById(`btn-consult-${i}`);
        if (btnConsult) {
            btnConsult.textContent = i === 4 ? t.factories.rented : t.factories.consult;
            if (i === 4) {
                btnConsult.classList.add('btn-disabled');
                btnConsult.classList.remove('btn-primary');
                btnConsult.setAttribute('disabled', 'disabled');
            }
        }
    }

    document.getElementById('more-factories').textContent = t.factories.more;

    // Update location section
    document.getElementById('location-title').textContent = t.location.title;
    document.getElementById('location-desc').textContent = t.location.desc;
    document.getElementById('policy-title').textContent = t.location.policyTitle;

    for (let i = 1; i <= 4; i++) {
        document.getElementById(`policy-${i}-title`).textContent = t.location.policies[i - 1].title;
        document.getElementById(`policy-${i}-desc`).textContent = t.location.policies[i - 1].desc;
    }

    document.getElementById('partners-title').textContent = t.location.partnersTitle;
    const partnerTags = document.querySelectorAll('.partner-tag');
    t.location.partners.forEach((partner, idx) => {
        if (partnerTags[idx]) {
            partnerTags[idx].textContent = partner;
        }
    });

    document.getElementById('map-title').textContent = t.location.mapTitle;
    document.getElementById('map-address').textContent = t.location.address;

    // Update services section
    document.getElementById('services-title').textContent = t.services.title;
    document.getElementById('services-subtitle').textContent = t.services.subtitle;

    document.getElementById('service-1-title').textContent = t.services.property.title;
    for (let i = 1; i <= 4; i++) {
        document.getElementById(`service-1-${i}`).textContent = t.services.property.services[i - 1];
    }

    document.getElementById('service-2-title').textContent = t.services.production.title;
    for (let i = 1; i <= 4; i++) {
        document.getElementById(`service-2-${i}`).textContent = t.services.production.services[i - 1];
    }

    document.getElementById('service-3-title').textContent = t.services.value.title;
    for (let i = 1; i <= 4; i++) {
        document.getElementById(`service-3-${i}`).textContent = t.services.value.services[i - 1];
    }

    // Update contact section
    document.getElementById('contact-title').textContent = t.contact.title;
    document.getElementById('contact-desc').textContent = t.contact.desc;
    document.getElementById('contact-address-label').textContent = t.contact.addressLabel;
    document.getElementById('contact-address').textContent = t.contact.address;
    document.getElementById('contact-phone-label').textContent = t.contact.phoneLabel;
    document.getElementById('contact-email-label').textContent = t.contact.emailLabel;
    document.getElementById('wechat-title').textContent = t.contact.wechatTitle;
    document.getElementById('wechat-desc').textContent = t.contact.wechatDesc;
    document.getElementById('wechat-id').textContent = t.contact.wechatId;
    document.getElementById('form-title').textContent = t.contact.formTitle;

    // Update form labels
    document.getElementById('label-company').textContent = t.contact.companyName;
    document.querySelector('#contact-form input[type="text"]:first-of-type').placeholder = t.contact.companyPlaceholder;
    document.getElementById('label-contact').textContent = t.contact.contactName;
    document.querySelectorAll('#contact-form input[type="text"]')[1].placeholder = t.contact.contactPlaceholder;
    document.getElementById('label-phone').textContent = t.contact.phoneLabel2;
    document.getElementById('label-industry').textContent = t.contact.industryLabel;
    document.getElementById('option-industry-default').textContent = t.contact.industryDefault;

    const industrySelect = document.getElementById('industry-select');
    for (let i = 0; i < 5; i++) {
        if (industrySelect.options[i + 1]) {
            industrySelect.options[i + 1].textContent = t.contact.industries[i];
        }
    }

    document.getElementById('label-area').textContent = t.contact.areaLabel;
    document.getElementById('area-option-1').textContent = t.contact.areas[0];
    document.getElementById('area-option-2').textContent = t.contact.areas[1];
    document.getElementById('area-option-3').textContent = t.contact.areas[2];
    document.getElementById('label-message').textContent = t.contact.messageLabel;
    document.getElementById('message-placeholder').textContent = t.contact.messagePlaceholder;
    document.getElementById('btn-submit-text').textContent = t.contact.submit;
    document.getElementById('form-note').textContent = t.contact.submitNote;

    // Update footer
    document.getElementById('footer-company').textContent = t.footer.company;
    document.getElementById('footer-desc').textContent = t.footer.desc;
    document.getElementById('footer-links-title').textContent = t.footer.linksTitle;
    document.getElementById('footer-contact-title').textContent = t.footer.contactTitle;
    document.getElementById('footer-address').textContent = t.contact.address;
    document.getElementById('footer-copyright').textContent = t.footer.company;
    document.getElementById('footer-rights').textContent = t.footer.rights;
    document.getElementById('footer-icp').textContent = t.footer.icp;

    // Update footer nav links
    document.querySelectorAll('.footer-links a').forEach((link, idx) => {
        const keys = ['home', 'factories', 'location', 'services', 'contact'];
        if (keys[idx]) {
            link.textContent = t.nav[keys[idx]];
        }
    });

    // Update page lang attribute
    document.documentElement.lang = lang === 'cn' ? 'zh-CN' : 'en';
}

// ===== Form Submission =====
document.getElementById('contact-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    const form = this;
    const submitBtn = document.getElementById('btn-submit');
    const originalText = submitBtn.querySelector('span').textContent;

    submitBtn.querySelector('span').textContent = currentLang === 'cn' ? '提交中...' : 'Submitting...';
    submitBtn.disabled = true;

    try {
        const response = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            alert(currentLang === 'cn' ? '感谢您的咨询！我们的专员将在24小时内与您联系。' : 'Thank you for your inquiry! Our specialist will contact you within 24 hours.');
            form.reset();
        } else {
            alert(currentLang === 'cn' ? '提交失败，请稍后重试。' : 'Submission failed, please try again.');
        }
    } catch (error) {
        alert(currentLang === 'cn' ? '提交失败，请稍后重试。' : 'Submission failed, please try again.');
    }

    submitBtn.querySelector('span').textContent = originalText;
    submitBtn.disabled = false;
});
