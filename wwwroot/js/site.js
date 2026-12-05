document.addEventListener("DOMContentLoaded", () => {
    const htmlEl = document.documentElement;

    // ==========================================
    // 1. نظام الثيم التدريجي السلس
    // ==========================================
    const themeToggle = document.getElementById("theme-toggle");
    const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
    htmlEl.setAttribute("data-theme", savedTheme);

    themeToggle.addEventListener("click", () => {
        const currentTheme = htmlEl.getAttribute("data-theme");
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        htmlEl.setAttribute("data-theme", nextTheme);
        localStorage.setItem("portfolio-theme", nextTheme);
    });

    // ==========================================
    // 2. خلفية التموجات المعدنية السائلة (Liquid Metallic Waves)
    // ==========================================
    const canvas = document.getElementById("luxury-canvas");
    const ctx = canvas.getContext("2d");
    let width, height, time = 0;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    function drawSilkWaves() {
        ctx.clearRect(0, 0, width, height);
        const isDark = htmlEl.getAttribute("data-theme") === "dark";

        // ألوان الأمواج تتغير بسلاسة مع الثيم
        const strokePrimary = isDark ? "rgba(0, 240, 255, 0.14)" : "rgba(2, 132, 199, 0.14)";
        const strokeSecondary = isDark ? "rgba(30, 64, 175, 0.22)" : "rgba(56, 189, 248, 0.18)";

        const waveCount = 6;
        for (let w = 0; w < waveCount; w++) {
            ctx.beginPath();
            ctx.lineWidth = w % 2 === 0 ? 1.5 : 0.8;
            ctx.strokeStyle = w % 2 === 0 ? strokePrimary : strokeSecondary;

            for (let x = 0; x <= width; x += 15) {
                const y = height * 0.5
                    + Math.sin(x * 0.0022 + time + w * 0.6) * (90 + w * 18)
                    + Math.cos(x * 0.0012 - time * 0.8) * 50;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
        }

        time += 0.008;
        requestAnimationFrame(drawSilkWaves);
    }
    drawSilkWaves();

    // ==========================================
    // 3. هالة الماوس وانعكاس الضوء على البطاقات
    // ==========================================
    const cursorGlow = document.getElementById("cursor-glow");

    window.addEventListener("mousemove", (e) => {
        if (cursorGlow) {
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
        }
    });

    document.querySelectorAll(".spotlight-card").forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // تحديث إحداثيات بقعة الضوء المعدنية
            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);

            // إمالة 3D فاخرة وخفيفة
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.015)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
        });
    });

    // ==========================================
    // 4. حركات الـ Scroll (ظهور واختفاء + شريط التقدم)
    // ==========================================
    const revealElements = document.querySelectorAll(".scroll-reveal");
    const progressBar = document.getElementById("scroll-progress");

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            } else {
                entry.target.classList.remove("active");
            }
        });
    }, { threshold: 0.14 });

    revealElements.forEach(el => scrollObserver.observe(el));

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (progressBar) {
            progressBar.style.width = `${scrollPercent}%`;
        }
    });

    // ==========================================
    // 5. نظام الترجمة الفوري (AR <-> EN)
    // ==========================================
    const translations = {
        ar: {
            brand: "PORTFOLIO",
            nav_home: "الرئيسية",
            nav_expertise: "الخبرات",
            nav_projects: "الأعمال",
            nav_contact: "التواصل",
            hero_badge: "هندسة برمجية • أمن سيبراني • تصميم أنظمة",
            hero_title: "نصنع المعايير الجديدة في عالم البرمجيات",
            hero_desc: "تطوير أنظمة متكاملة ببنية تحتية محصّنة، وأداء فائق السرعة، وتجربة بصرية مصممة بأدق تفاصيل الفخامة الرقمية.",
            hero_cta: "استعراض الأعمال",
            exp_eyebrow: "القدرات التقنية",
            exp_title: "دقة الهندسة وقوة الحماية",
            exp1_title: "هندسة الأنظمة والبرمجيات",
            exp1_desc: "بناء تطبيقات ويب عالية الاعتمادية باستخدام ASP.NET Core بمعمارية نظيفة وقابلة للتوسع دون قيود.",
            exp2_title: "الأمن السيبراني والتحصين",
            exp2_desc: "تأمين البيانات، تحليل الثغرات، وتطبيق بروتوكولات الحماية المتقدمة لضمان استمرارية وسلامة الأنظمة.",
            exp3_title: "تجربة المستخدم الفاخرة",
            exp3_desc: "تصميم واجهات تفاعلية متجاوبة تجمع بين الانسيابية البصرية، التباين المدروس، وسرعة الاستجابة.",
            proj_eyebrow: "نماذج مختارة",
            projects_title: "أبرز المشاريع",
            proj1_title: "منظومة الرصد والتحليل المتقدم",
            proj1_desc: "منصة مركزية لمراقبة الأداء وتحليل البيانات اللحظية بواجهة تحكم فائقة الدقة.",
            proj2_title: "بوابة الحماية والتشفير المؤسسي",
            proj2_desc: "حل أمني متكامل لإدارة الصلاحيات وحماية واجهات البرمجة من الاختراقات.",
            proj3_title: "منصة الإدارة السحابية الذكية",
            proj3_desc: "نظام إداري متكامل مبني بأحدث تقنيات الويب لتسريع العمليات واتخاذ القرار.",
            contact_eyebrow: "تواصل مباشر",
            contact_title: "هل لديك مشروع يتطلب التميز؟",
            contact_desc: "متاح للاستشارات التقنية، تطوير الأنظمة الخاصة، وبناء المنصات الرقمية رفيعة المستوى.",
            contact_btn: "إرسال رسالة إلكترونية"
        },
        en: {
            brand: "PORTFOLIO",
            nav_home: "Home",
            nav_expertise: "Expertise",
            nav_projects: "Projects",
            nav_contact: "Contact",
            hero_badge: "SOFTWARE ENGINEERING • CYBERSECURITY • ARCHITECTURE",
            hero_title: "Setting New Standards in Digital Engineering",
            hero_desc: "Architecting fortified systems with ultra-fast performance and visual experiences crafted with pure metallic luxury.",
            hero_cta: "Explore Work",
            exp_eyebrow: "CORE CAPABILITIES",
            exp_title: "Engineering Precision & Cyber Defense",
            exp1_title: "Systems & Software Architecture",
            exp1_desc: "Building high-reliability web applications with ASP.NET Core using clean, scalable architecture.",
            exp2_title: "Cybersecurity & Hardening",
            exp2_desc: "Data protection, vulnerability assessment, and advanced security protocols ensuring system integrity.",
            exp3_title: "Luxury User Experience",
            exp3_desc: "Designing responsive interfaces combining fluid motion, refined contrast, and instant feedback.",
            proj_eyebrow: "SELECTED WORKS",
            projects_title: "Featured Projects",
            proj1_title: "Advanced Telemetry & Analytics Suite",
            proj1_desc: "Centralized platform for real-time performance monitoring and high-precision data analysis.",
            proj2_title: "Enterprise Security & Encryption Gateway",
            proj2_desc: "Comprehensive access control and API protection framework built against modern threats.",
            proj3_title: "Intelligent Cloud Management Platform",
            proj3_desc: "Integrated management system engineered with modern web technologies to accelerate operations.",
            contact_eyebrow: "DIRECT INQUIRY",
            contact_title: "Have a Project That Demands Excellence?",
            contact_desc: "Available for technical consulting, custom system architecture, and high-end digital platforms.",
            contact_btn: "Send Direct Email"
        }
    };

    const langToggle = document.getElementById("lang-toggle");
    const langLabel = document.getElementById("lang-label");
    let currentLang = localStorage.getItem("portfolio-lang") || "ar";

    function applyLanguage(lang) {
        htmlEl.setAttribute("lang", lang);
        htmlEl.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
        langLabel.textContent = lang === "ar" ? "EN" : "عربي";

        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
        localStorage.setItem("portfolio-lang", lang);
    }

    applyLanguage(currentLang);

    langToggle.addEventListener("click", () => {
        currentLang = currentLang === "ar" ? "en" : "ar";
        applyLanguage(currentLang);
    });
});