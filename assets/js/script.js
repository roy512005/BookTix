AOS.init({
  duration: 1200,
})


const btn = document.getElementById('customersBtn');
const dropdown = document.getElementById('customersDropdown');

if (btn && dropdown) {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('hidden');
  });

  // Optional: klik di luar untuk menutup
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.add('hidden');
    }
  });
}


// === Modal Help for Mobile Nav with Overlay and Centered ===
document.addEventListener('DOMContentLoaded', function () {
    const btnModalHelp = document.getElementById('btnmodalhelp');
    const modalHelp = document.getElementById('modalHelp');
    const modalHelpOverlay = document.getElementById('modalHelpOverlay');
    const closeModalHelp = document.getElementById('closeModalHelp');
    let modalOpen = false;
    function openModal() {
      if (modalHelp && modalHelpOverlay) {
        modalHelp.classList.remove('hidden', 'opacity-0', 'translate-y-4');
        modalHelp.classList.add('opacity-100');
        modalHelpOverlay.classList.remove('hidden');
        setTimeout(() => {
          modalHelp.classList.remove('opacity-0', 'translate-y-4');
          modalHelp.classList.add('opacity-100');
          modalHelpOverlay.classList.add('bg-opacity-40');
        }, 10);
        modalOpen = true;
      }
    }
    function closeModal() {
      if (modalHelp && modalHelpOverlay) {
        modalHelp.classList.remove('opacity-100');
        modalHelp.classList.add('opacity-0', 'translate-y-4');
        modalHelpOverlay.classList.remove('bg-opacity-40');
        setTimeout(() => {
          modalHelp.classList.add('hidden');
          modalHelpOverlay.classList.add('hidden');
        }, 300);
        modalOpen = false;
      }
    }
    if (btnModalHelp && modalHelp && modalHelpOverlay) {
      btnModalHelp.addEventListener('click', function (e) {
        e.stopPropagation();
        if (modalOpen) {
          closeModal();
        } else {
          openModal();
        }
      });
      // Close modal if click overlay
      modalHelpOverlay.addEventListener('click', function () {
        closeModal();
      });
      // Close modal if click close button
      if (closeModalHelp) {
        closeModalHelp.addEventListener('click', function () {
          closeModal();
        });
      }
      // Close modal on ESC
      document.addEventListener('keydown', function (e) {
        if (modalOpen && (e.key === 'Escape' || e.key === 'Esc')) {
          closeModal();
        }
      });
    }
  });
  
  // Generalized Dropdown Handler (only one active at a time)
  let currentOpenDropdown = null;
  function setupDropdown({
    btnId,
    dropdownId,
    overlayId,
    chevronSelector
  }) {
    const btn = document.getElementById(btnId);
    const dropdown = document.getElementById(dropdownId);
    const overlay = overlayId ? document.getElementById(overlayId) : null;
    const chevron = chevronSelector && btn ? btn.querySelector(chevronSelector) : null;
  
    function closeDropdown() {
      if (dropdown) {
        dropdown.classList.remove('opacity-100');
        dropdown.classList.add('opacity-0');
        dropdown.classList.remove('show-fade');
        dropdown.classList.add('translate-y-4');
        setTimeout(() => {
          dropdown.classList.add('hidden');
        }, 300);
      }
      overlay && overlay.classList.add('hidden');
      chevron && chevron.classList.remove('rotate-180');
      if (currentOpenDropdown === closeDropdown) {
        currentOpenDropdown = null;
      }
    }
  
    if (btn && dropdown && overlay) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (currentOpenDropdown && currentOpenDropdown !== closeDropdown) {
          currentOpenDropdown();
        }
        const isOpen = !dropdown.classList.contains('show-fade');
        if (isOpen) {
          dropdown.classList.remove('hidden');
          setTimeout(() => {
            dropdown.classList.add('show-fade');
            dropdown.classList.remove('opacity-0');
            dropdown.classList.add('opacity-100');
            dropdown.classList.remove('translate-y-4');
          }, 10);
          overlay.classList.remove('hidden');
          chevron && chevron.classList.add('rotate-180');
          currentOpenDropdown = closeDropdown;
        } else {
          closeDropdown();
        }
      });
  
      overlay.addEventListener('click', () => {
        closeDropdown();
      });
  
      document.addEventListener('click', (e) => {
        if (!btn.contains(e.target) && !dropdown.contains(e.target)) {
          closeDropdown();
        }
      });
  
      dropdown.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    }
    return closeDropdown;
  }
  
  // Setup all dropdowns
  const closeCustomersDropdown = setupDropdown({
    btnId: 'customersBtn',
    dropdownId: 'customersDropdown',
    overlayId: 'dropdownOverlay',
    chevronSelector: '.chevron-customers'
  });
  const closeHelpDropdown = setupDropdown({
    btnId: 'helpBtn',
    dropdownId: 'helpDropdown',
    overlayId: 'dropdownHelpOverlay',
    chevronSelector: '.chevron-help'
  });
  const closeAboutusDropdown = setupDropdown({
    btnId: 'aboutusBtn',
    dropdownId: 'aboutusDropdown',
    overlayId: 'dropdownOverlay',
    chevronSelector: '.chevron-aboutus'
  });
  
  // === Mobile Dropdown for Customers in mobile-nav.njk ===
  document.addEventListener('DOMContentLoaded', function () {
    const btn = document.getElementById('dropdownBtn');
    const menu = document.getElementById('dropdownMenu');
    const icon = document.getElementById('dropdownIcon');
    if (btn && menu) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const isOpen = !menu.classList.contains('hidden');
        if (isOpen) {
          menu.classList.add('hidden');
          icon && icon.classList.remove('rotate-180');
        } else {
          menu.classList.remove('hidden');
          icon && icon.classList.add('rotate-180');
        }
      });
      // Close dropdown if click outside
      document.addEventListener('click', function (e) {
        if (!btn.contains(e.target) && !menu.contains(e.target)) {
          menu.classList.add('hidden');
          icon && icon.classList.remove('rotate-180');
        }
      });
    }
  });
  // ===== Testimoni Carousel =====
  document.addEventListener('DOMContentLoaded', function () {
    const testimonies = [
      {
        stars: 5,
        label: 'Dance Studio',
        text: 'Feature rich and <span class="text-[#6158DB]">easy to use</span>. They are super responsive whenever I have a question or request and are always happy to help.',
        name: 'Chris Satola',
        role: 'Events manager',
        org: 'Garfield Heights Center For The Performing Arts / OH',
        avatar: 'assets/image/bg-testimoni.png',
      },
      // Tambahkan testimoni lain di sini jika ada
      {
        stars: 5,
        label: 'Community Theatre',
        text: 'BookTix is <span class="text-[#6158DB]">incredibly helpful</span> and makes ticketing a breeze!',
        name: 'Jane Doe',
        role: 'Director',
        org: 'Community Theatre / NY',
        avatar: 'assets/image/bg-testimoni.png',
      },
      {
        stars: 5,
        label: 'School Theatre',
        text: 'Support is <span class="text-[#6158DB]">top notch</span> and the platform is very intuitive.',
        name: 'John Smith',
        role: 'Teacher',
        org: 'High School / CA',
        avatar: 'assets/image/bg-testimoni.png',
      },
    ];
    let testiIdx = 0;
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    // Bagian utama testimoni
    const testiStars = document.querySelector('.testi-stars');
    const testiLabel = document.querySelector('.testi-label');
    const testiText = document.querySelector('.testi-text');
    const testiName = document.querySelector('.testi-name');
    const testiRole = document.querySelector('.testi-role');
    const testiOrg = document.querySelector('.testi-org');
    const testiAvatar = document.querySelector('.testi-avatar');
    const testiCurrent = document.getElementById('current-slide');
    // Dots (mobile)
    const testiDotsWrapper = document.getElementById('testi-dots');
    let testiDots = [];
    // Generate dots sesuai jumlah testimoni
    function renderDots() {
      if (!testiDotsWrapper) return;
      testiDotsWrapper.innerHTML = '';
      testiDots = [];
      for (let i = 0; i < testimonies.length; i++) {
        const dot = document.createElement('span');
        dot.className = 'testi-dot w-4 h-[5px] rounded-full ' + (i === testiIdx ? 'bg-primary-600' : 'bg-gray-300');
        testiDotsWrapper.appendChild(dot);
        testiDots.push(dot);
      }
    }
    // Total slide
    const testiTotal = document.getElementById('total-slide');
    // SVG prev & next
    const prevSvg = document.getElementById('prev-svg');
    const nextSvg = document.getElementById('next-svg');
    const prevBtnEl = document.getElementById('prev-btn');
    const nextBtnEl = document.getElementById('next-btn');
  
    // Set total slide dan dot di awal
    if (testiTotal) {
      testiTotal.textContent = String(testimonies.length).padStart(2, '0');
    }
    renderDots();
    function renderTestimoni() {
      const t = testimonies[testiIdx];
      if (testiStars) {
        testiStars.innerHTML = '★'.repeat(t.stars);
      }
      if (testiLabel) testiLabel.textContent = t.label;
      if (testiText) testiText.innerHTML = t.text;
      if (testiName) testiName.textContent = t.name;
      if (testiRole) testiRole.textContent = t.role;
      if (testiOrg) testiOrg.textContent = t.org;
      if (testiAvatar) testiAvatar.src = t.avatar;
      if (testiCurrent) testiCurrent.textContent = String(testiIdx + 1).padStart(2, '0');
      if (testiDots && testiDots.length) {
        testiDots.forEach((dot, i) => {
          dot.classList.toggle('bg-primary-600', i === testiIdx);
          dot.classList.toggle('bg-gray-300', i !== testiIdx);
        });
      }
      // Ganti warna prev svg & disable
      if (prevSvg && prevBtnEl) {
        const isFirst = testiIdx === 0;
        prevSvg.querySelector('rect').setAttribute('stroke', isFirst ? '#D1D5DB' : '#0065CC');
        prevSvg.querySelectorAll('path').forEach((el) => {
          el.setAttribute('fill', isFirst ? '#D1D5DB' : '#0065CC');
          el.setAttribute('stroke', isFirst ? '#D1D5DB' : '#0065CC');
        });
        prevBtnEl.disabled = isFirst;
        prevBtnEl.classList.toggle('opacity-50', isFirst);
        prevBtnEl.classList.toggle('cursor-not-allowed', isFirst);
      }
      // Ganti warna next svg & disable
      if (nextSvg && nextBtnEl) {
        const isLast = testiIdx === testimonies.length - 1;
        nextSvg.querySelector('rect').setAttribute('stroke', isLast ? '#D1D5DB' : '#0065CC');
        nextSvg.querySelectorAll('path').forEach((el) => {
          el.setAttribute('fill', isLast ? '#D1D5DB' : '#0065CC');
          el.setAttribute('stroke', isLast ? '#D1D5DB' : '#0065CC');
        });
        nextBtnEl.disabled = isLast;
        nextBtnEl.classList.toggle('opacity-50', isLast);
        nextBtnEl.classList.toggle('cursor-not-allowed', isLast);
      }
    }
  
    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', function () {
        testiIdx = (testiIdx - 1 + testimonies.length) % testimonies.length;
        renderTestimoni();
      });
      nextBtn.addEventListener('click', function () {
        testiIdx = (testiIdx + 1) % testimonies.length;
        renderTestimoni();
      });
    }
    renderTestimoni();
  });
  // ===== Story Timeline Navigation =====
  document.addEventListener('DOMContentLoaded', function () {
    const years = [
      {
        year: '2015',
        headline: 'Headline Text that goes in one or two lines of text',
        desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque ex augue, sagittis vel ipsum in, hendrerit dapibus ligula. Phasellus in magna tempor',
      },
      {
        year: '2016',
        headline: 'Headline Text that goes in one or two lines of text',
        desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque ex augue, sagittis vel ipsum in, hendrerit dapibus ligula. Phasellus in magna tempor',
      },
      {
        year: '2018',
        headline: 'Headline Text that goes in one or two lines of text',
        desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque ex augue, sagittis vel ipsum in, hendrerit dapibus ligula. Phasellus in magna tempor',
      },
      {
        year: '2020',
        headline: 'Headline Text that goes in one or two lines of text',
        desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque ex augue, sagittis vel ipsum in, hendrerit dapibus ligula. Phasellus in magna tempor',
      },
      {
        year: '2021',
        headline: 'Headline Text that goes in one or two lines of text',
        desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque ex augue, sagittis vel ipsum in, hendrerit dapibus ligula. Phasellus in magna tempor',
      },
      {
        year: '2023',
        headline: 'Headline Text that goes in one or two lines of text',
        desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque ex augue, sagittis vel ipsum in, hendrerit dapibus ligula. Phasellus in magna tempor',
      },
      {
        year: '2024',
        headline: 'Headline Text that goes in one or two lines of text',
        desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque ex augue, sagittis vel ipsum in, hendrerit dapibus ligula. Phasellus in magna tempor',
      },
      {
        year: '2025',
        headline: 'Headline Text that goes in one or two lines of text',
        desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque ex augue, sagittis vel ipsum in, hendrerit dapibus ligula. Phasellus in magna tempor',
      },
    ];
    let idx = 0;
    const yearEl = document.getElementById('story-year');
    const headlineEl = document.getElementById('story-headline');
    const descEl = document.getElementById('story-desc');
    const prevBtn = document.getElementById('story-prev');
    const nextBtn = document.getElementById('story-next');
    const timelineLabels = document.querySelectorAll(
      '#story-timeline-labels span'
    );
    const timelineDots = document.querySelectorAll('#story-timeline-dots span');
  
    function renderStory() {
      if (yearEl) yearEl.textContent = years[idx].year;
      if (headlineEl) headlineEl.textContent = years[idx].headline;
      if (descEl) descEl.textContent = years[idx].desc;
      // Update timeline label highlight
      timelineLabels.forEach((el, i) => {
        el.classList.toggle('text-gray-900', i === idx);
        el.classList.toggle('font-semibold', i === idx);
        el.classList.toggle('text-blue-600', i === idx);
      });
      // Update timeline dot highlight
      timelineDots.forEach((el, i) => {
        el.classList.toggle('bg-black', i === idx);
        el.classList.toggle('border-blue-600', i === idx);
        el.classList.toggle('bg-[#0D2346]', i === idx);
        el.classList.toggle('bg-gray-300', i !== idx);
      });
    }
  
    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', function () {
        idx = (idx - 1 + years.length) % years.length;
        renderStory();
      });
      nextBtn.addEventListener('click', function () {
        idx = (idx + 1) % years.length;
        renderStory();
      });
    }
    renderStory();
  });
  
  document.addEventListener('DOMContentLoaded', function () {
    var tocToggle = document.getElementById('toc-toggle');
    var tocList = document.getElementById('toc-list');
    if (tocToggle && tocList) {
      var tocSpan = tocToggle.querySelector('span');
      var tocIcon = document.getElementById('toc-toggle-icon');
      var isHidden = false;
      tocToggle.addEventListener('click', function () {
        isHidden = !isHidden;
        if (isHidden) {
          tocList.style.display = 'none';
          tocSpan.textContent = 'Show';
          if (tocIcon) tocIcon.style.transform = 'rotate(180deg)';
        } else {
          tocList.style.display = '';
          tocSpan.textContent = 'Hide';
          if (tocIcon) tocIcon.style.transform = '';
        }
      });
    }
  });
  
  // ===== Custom Carousel for Who We Serve (Desktop) =====
  document.addEventListener('DOMContentLoaded', function () {
    const carrousel = document.querySelector('.ct-carrousel');
    if (!carrousel) return;
  
    // Data for each item (should match the order in the markup)
    const items = [
      {
        img: './assets/image/accordion-1.png',
        title: 'School Theatre',
        desc: 'Avoid recital-day chaos with flexible seat assignments, VIP pricing, and real-time support when you need it most.',
        btn: 'Explore More',
      },
      {
        img: './assets/image/accordion-2.png',
        title: 'Dance Studios',
        desc: 'Streamline your recitals with easy seat assignments, VIP pricing, and real-time support.',
        btn: 'Explore More',
      },
      {
        img: './assets/image/accordion-3.png',
        title: 'Community Theatre',
        desc: 'Simplify ticketing for your next show with flexible seating and instant support.',
        btn: 'Explore More',
      },
      {
        img: './assets/image/accordion-4.png',
        title: 'School Sports & Athletics',
        desc: 'Manage large audiences with ease, advanced reporting, and seamless ticket sales.',
        btn: 'Explore More',
      },
      {
        img: './assets/image/accordion-5.png',
        title: 'And More',
        desc: 'Organize concerts and recitals with professional ticketing and dedicated support.',
        btn: 'Explore More',
      },
    ];
  
    let centerIdx = 2; // index of the active (center) item
  
    let lastDirection = null; // 'next' or 'prev'
    function renderCarousel() {
      const total = items.length;
      const left1 = (centerIdx - 2 + total) % total;
      const left2 = (centerIdx - 1 + total) % total;
      const right1 = (centerIdx + 1) % total;
      const right2 = (centerIdx + 2) % total;
  
      // Left side
      const leftWrap = carrousel.querySelectorAll('.flex-1.flex')[0];
      leftWrap.innerHTML = '';
      [left1, left2].forEach((idx) => {
        const item = items[idx];
        const div = document.createElement('div');
        div.className = 'relative ct-carrousel-item';
        div.innerHTML = `
          <img src="${item.img}" class="w-full h-auto">
          <h3 class="absolute bottom-8 text-lg text-center w-full font-semibold text-primary-900 mt-4">${item.title}</h3>
        `;
        leftWrap.appendChild(div);
      });
  
      // Center (active) dengan animasi pada text
      const activeWrap = carrousel.querySelector('.ct-carrousel-active-content');
      const activeItem = items[centerIdx];
      activeWrap.innerHTML = `
        <img src="${activeItem.img}" class="w-full h-auto lg:h-[350px] xl:h-[450px]">
        <div class="absolute bottom-8 text-center w-full p-4 mt-4">
          <h3 class="text-2xl font-semibold mt-4 carousel-fade-text" style="opacity:0;transform:translateY(24px);">${activeItem.title}</h3>
          <p class="my-4 carousel-fade-text text-lg" style="opacity:0;transform:translateY(24px);">${activeItem.desc}</p>
          <button class="w-full rounded-full text-lg btn-custom-gradient text-white py-2 font-semibold carousel-fade-text" style="opacity:0;transform:translateY(24px);">${activeItem.btn}</button>
        </div>
      `;
      // Trigger animasi setelah render
      setTimeout(() => {
        activeWrap.querySelectorAll('.carousel-fade-text').forEach(el => {
          el.style.transition = 'opacity 0.5s cubic-bezier(.4,0,.2,1), transform 0.5s cubic-bezier(.4,0,.2,1)';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        });
      }, 30);
    // Inject CSS animasi text carousel jika belum ada
    if (!document.getElementById('carousel-fade-text-style')) {
      const style = document.createElement('style');
      style.id = 'carousel-fade-text-style';
      style.innerHTML = `
        .carousel-fade-text {
          opacity: 0;
          transform: translateY(24px);
        }
      `;
      document.head.appendChild(style);
    }
  
      // Right side
      const rightWrap = carrousel.querySelectorAll('.flex-1.flex')[1];
      rightWrap.innerHTML = '';
      [right1, right2].forEach((idx) => {
        const item = items[idx];
        const div = document.createElement('div');
        div.className = 'relative ct-carrousel-item';
        div.innerHTML = `
          <img src="${item.img}" class="w-full h-auto">
          <h3 class="absolute bottom-8 text-lg text-center w-full font-semibold text-primary-900 mt-4">${item.title}</h3>
        `;
        rightWrap.appendChild(div);
      });
    }
  
  
    // Hapus inject CSS animasi 3D, tidak diperlukan untuk versi simple
  
    // Initial render
    renderCarousel();
  
    // Next/Prev button handlers simple
    carrousel
      .querySelector('.ct-carrousel-next')
      .addEventListener('click', function () {
        centerIdx = (centerIdx + 1) % items.length;
        renderCarousel();
      });
    carrousel
      .querySelector('.ct-carrousel-prev')
      .addEventListener('click', function () {
        centerIdx = (centerIdx - 1 + items.length) % items.length;
        renderCarousel();
      });
  });
  
  const offCanvas = document.getElementById('offCanvas');
  const openMobileNav = document.getElementById('openMobileNav');
  const closeMenu = document.getElementById('closeMenu');
  
  
  if (openMobileNav && offCanvas && closeMenu) {
    openMobileNav.addEventListener('click', function () {
      offCanvas.classList.remove('-translate-x-full');
    });
    closeMenu.addEventListener('click', function () {
      offCanvas.classList.add('-translate-x-full');
    });
    // Optional: close on ESC
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        offCanvas.classList.add('-translate-x-full');
      }
    });
  }
  
  if (window.Swiper) {
    var whoSwiper = new Swiper('.myWhoSwiper', {
      slidesPerView: 5,
      spaceBetween: 15,
      centeredSlides: true,
      loop: true,
      navigation: {
        nextEl: '.myWhoSwiper .swiper-button-next',
        prevEl: '.myWhoSwiper .swiper-button-prev',
      },
      breakpoints: {
        0: { slidesPerView: 1 },
        640: { slidesPerView: 3 },
        1024: { slidesPerView: 5 },
      },
      on: {
        slideChangeTransitionEnd: function () {
          updateWhoActiveContent();
        },
        init: function () {
          updateWhoActiveContent();
        },
      },
    });
  
    function updateWhoActiveContent() {
      document
        .querySelectorAll('.myWhoSwiper .swiper-slide')
        .forEach(function (slide) {
          const inner = slide.querySelector('.who-slide-inner');
          if (slide.classList.contains('swiper-slide-active')) {
            slide.querySelectorAll('.slide-content').forEach(function (el) {
              el.classList.remove('hidden');
            });
            slide.classList.add('z-10');
            slide.classList.remove('z-0');
            if (inner) {
              inner.classList.add('h-64', 'mt-0');
              inner.classList.remove('h-44', 'mt-8');
            }
          } else {
            slide.querySelectorAll('.slide-content').forEach(function (el) {
              el.classList.add('hidden');
            });
            slide.classList.remove('z-10');
            slide.classList.add('z-0');
            if (inner) {
              inner.classList.remove('h-64', 'mt-0');
              inner.classList.add('h-44', 'mt-8');
            }
          }
        });
    }
  }
  
  const benefits = [
    {
      title: 'Make Every Seat Count',
      desc: 'From dance recitals to community productions, we simplify ticket sales with reserved seating, promotion tools, and live tracking for easy planning and upselling.',
      img: './assets/image/bg-benefit.png',
    },
    {
      title: 'Turn Ticketing Into a Fundraising Engine',
      desc: 'Boost your revenue by turning every ticket sale into an opportunity for donations and sponsorships.',
      img: './assets/image/bg-benefit.png',
    },
    {
      title: 'Grow a Loyal Audience, Not Just a Crowd',
      desc: 'Engage with your attendees before, during, and after events to build a lasting community.',
      img: './assets/image/bg-benefit.png',
    },
    {
      title: 'All Your Event Data in One Place',
      desc: 'Easily track ticket sales, attendance, and customer behavior from a single dashboard.',
      img: './assets/image/bg-benefit.png',
    },
    {
      title: 'You Handle the Show and We’ll Handle the Setup',
      desc: 'Focus on delivering the best show possible while we handle all the technical details.',
      img: './assets/image/bg-benefit.png',
    },
  ];
  
  let activeIndex = 0;
  
  // Animation helpers
  function animateBenefitChange(prevIdx, nextIdx) {
    const wrapper = document.getElementById('benefits-wrapper');
    if (!wrapper) return;
    const prevContent = wrapper.querySelector('.benefit-content');
    if (prevContent) {
      prevContent.classList.add('animate-benefit-out');
      prevContent.addEventListener('animationend', () => {
        renderBenefits(nextIdx, prevIdx);
      }, { once: true });
    } else {
      renderBenefits(nextIdx, prevIdx);
    }
  }
  
  function renderBenefits(idx = activeIndex, prevIdx = null) {
    const wrapper = document.getElementById('benefits-wrapper');
    if (!wrapper) return;
    wrapper.innerHTML = '';
  
    const beforeButtons = document.createElement('div');
    beforeButtons.className = 'flex flex-row gap-[25px]';
    for (let i = 0; i < idx; i++) {
      beforeButtons.appendChild(createButton(i));
    }
  
    const content = document.createElement('div');
    content.className =
      'rounded-[20px] overflow-hidden benefit-content';
    // Animation state
    if (prevIdx !== null) {
      if (idx > prevIdx) {
        content.classList.add('animate-benefit-in-down');
      } else {
        content.classList.add('animate-benefit-in-up');
      }
    }
    content.innerHTML = `
          <div class="relative h-full">
            <img src="${benefits[idx].img}" class="w-full h-[500px] object-cover benefit-img rounded-[20px]" style="opacity:0;transform:scale(0.95);">
            <div class="absolute bottom-0 left-0 right-0 p-6 pb-[43px] pl-[43px] pr-[30px] bg-gradient-to-t from-black to-transparent">
              <h3 class="text-2xl font-semibold text-white benefit-title" style="opacity:0;transform:translateY(40px);">
                <span class="text-blue-400">${String(idx + 1).padStart(2, '0')}</span> ${benefits[idx].title}
              </h3>
              <p class="mt-[15px] text-lg text-gray-200 benefit-desc" style="opacity:0;transform:translateY(40px);">${benefits[idx].desc}</p>
            </div>
          </div>
        `;
    // Animate in image and text after mount
    setTimeout(() => {
      const img = content.querySelector('.benefit-img');
      const title = content.querySelector('.benefit-title');
      const desc = content.querySelector('.benefit-desc');
      if (img) {
        img.style.transition = 'opacity 0.5s, transform 0.5s';
        img.style.opacity = '1';
        img.style.transform = 'scale(1)';
      }
      if (title) {
        title.style.transition = 'opacity 0.5s, transform 0.5s';
        title.style.opacity = '1';
        title.style.transform = 'translateY(0)';
      }
      if (desc) {
        desc.style.transition = 'opacity 0.5s, transform 0.5s';
        desc.style.opacity = '1';
        desc.style.transform = 'translateY(0)';
      }
    }, 30);
  
    const afterButtons = document.createElement('div');
    afterButtons.className = 'flex flex-row gap-[25px] ml-[20px]';
    for (let i = idx + 1; i < benefits.length; i++) {
      afterButtons.appendChild(createButton(i));
    }
  
    wrapper.appendChild(beforeButtons);
    wrapper.appendChild(content);
    wrapper.appendChild(afterButtons);
  }
  
  // Patch createButton to use animation
  function createButton(index) {
    const btn = document.createElement('button');
    btn.innerHTML = `<span class="text-blue-500">${String(index + 1).padStart(
      2,
      '0'
    )}</span> ${benefits[index].title}`;
    btn.className = `vertical-text text-left text-2xl font-semibold border border-[#0D2346]/10 px-4 py-6 rounded-xl bg-white/30 shadow cursor-pointer hover:bg-blue-50 transition ${
      index === activeIndex ? 'border-t-4 border-blue-500 font-medium' : ''
    }`;
    btn.addEventListener('click', () => {
      if (index !== activeIndex) {
        const prevIdx = activeIndex;
        activeIndex = index;
        animateBenefitChange(prevIdx, index);
      }
    });
    return btn;
  }
  
  // CSS for animation (inject if not present)
  if (!document.getElementById('benefit-anim-style')) {
    const style = document.createElement('style');
    style.id = 'benefit-anim-style';
    style.innerHTML = `
    .animate-benefit-out {
      animation: benefitOut 0.5s forwards;
    }
    .animate-benefit-in-down {
      animation: benefitInDown 0.5s;
    }
    .animate-benefit-in-up {
      animation: benefitInUp 0.5s;
    }
    @keyframes benefitOut {
      0% { opacity: 1; transform: translateY(0) scale(1); }
      100% { opacity: 0; transform: translate(-40px, -40px) scale(0.95); }
    }
    @keyframes benefitInDown {
      0% { opacity: 0; transform: translateY(40px) scale(0.95); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes benefitInUp {
      0% { opacity: 0; transform: translateY(-40px) scale(0.95); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }
    .benefit-content { transition: box-shadow 0.3s; }
    .benefit-img { transition: opacity 0.5s, transform 0.5s; }
    `;
    document.head.appendChild(style);
  }
  
  renderBenefits();
  
  function createButton(index) {
    const btn = document.createElement('button');
    btn.innerHTML = `<span class="text-blue-500">${String(index + 1).padStart(
      2,
      '0'
    )}</span> ${benefits[index].title}`;
    btn.className = `vertical-text text-left h-[500px] p-[30px] text-xl font-semibold border border-[#0D2346]/10 rounded-xl bg-white/30 shadow cursor-pointer hover:bg-blue-50 transition ${
      index === activeIndex ? 'border-t-4 border-blue-500 font-medium' : ''
    }`;
    btn.addEventListener('click', () => {
      activeIndex = index;
      renderBenefits();
    });
    return btn;
  }
  
  renderBenefits();
  
  // --- Calculator Logic ---
  const ticketPriceInput = document.getElementById('ticketPrice');
  const bookTixFeeEl = document.getElementById('bookTixFee');
  const buyersPayEl = document.getElementById('buyersPay');
  const youReceiveEl = document.getElementById('youReceive');
  const sliderEl = document.getElementById('range');
  
  // Custom pricing calculator logic
  function updateCalculator(val) {
    const price = parseFloat(val);
    if (ticketPriceInput) ticketPriceInput.value = price.toFixed(2);
    let fee = 0.5;
    if (price > 3) {
      fee = Math.round((price * 0.0375 + 0.9) * 100) / 100;
    }
    const total = Math.round((price + fee) * 100) / 100;
    if (bookTixFeeEl) bookTixFeeEl.textContent = `$${fee.toFixed(2)}`;
    if (buyersPayEl) buyersPayEl.textContent = `$${total.toFixed(2)}`;
    if (youReceiveEl) youReceiveEl.textContent = `$${price.toFixed(2)}`;
    // Display 'Free to you!' (default: buyer pays fee)
    const freeText = document.querySelector(
      '.text-gradient.text-lg.font-semibold'
    );
    if (freeText) freeText.textContent = 'That’s Free to you!';
  }
  
  if (sliderEl && ticketPriceInput) {
    // Range input changes ticket price
    sliderEl.addEventListener('input', function (e) {
      ticketPriceInput.value = e.target.value;
      updateCalculator(e.target.value);
      // Optional: update slider background gradient
      const progress = (e.target.value / sliderEl.max) * 100;
      sliderEl.style.background = `linear-gradient(to right, #3097FF ${
        progress / 2
      }% , #5D00F3 ${progress}%, #CAC9FC ${progress}%)`;
    });
    // Ticket price input changes range
    ticketPriceInput.addEventListener('input', function (e) {
      let val = e.target.value;
      // Clamp value between min and max
      if (val === '' || isNaN(val)) val = 0;
      val = Math.max(0, Math.min(50, parseFloat(val)));
      sliderEl.value = val;
      updateCalculator(val);
      const progress = (val / sliderEl.max) * 100;
      sliderEl.style.background = `linear-gradient(to right, #3097FF ${
        progress / 2
      }% , #5D00F3 ${progress}%, #CAC9FC ${progress}%)`;
    });
    // Initialize on load
    updateCalculator(sliderEl.value);
  }
  
  const items = document.querySelectorAll('.accordion-item');
  
  items.forEach((item, idx) => {
    const header = item.querySelector('.accordion-header');
    const content = item.querySelector('.accordion-content');
    const icon = header.querySelector('span:last-child');
    const imgSrc = item.dataset.image;
  
    content.style.backgroundImage = `url('${imgSrc}')`;
    content.style.backgroundSize = 'cover';
    content.style.backgroundPosition = 'center';
    content.style.backgroundRepeat = 'no-repeat';
    content.style.paddingTop = '400px';
    content.style.marginTop = '-55px';
    content.classList.add('custom-gradient');
    if (idx !== 0) {
      content.classList.add('hidden');
      header.classList.remove('text-white');
    } else {
      content.classList.remove('hidden');
      header.classList.add('text-white');
    }
  
    header.addEventListener('click', () => {
      items.forEach((i) => {
        i.querySelector('.accordion-content').classList.add('hidden');
        i.querySelector('.accordion-header span:last-child').style.transform = '';
        i.querySelector('.accordion-header').classList.remove('text-white');
      });
  
      content.classList.remove('hidden');
      header.classList.add('text-white');
    });
  });
  
  // Accordion Unix
  document.querySelectorAll('.unix-header').forEach((header) => {});
  
  // Accordion Unix: set first item active on load
  const unixHeaders = document.querySelectorAll('.unix-header');
  const unixContents = document.querySelectorAll('.unix-content');
  const unixIcons = document.querySelectorAll('.unix-icon');
  
  unixHeaders.forEach((header, idx) => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const content = item.querySelector('.unix-content');
      const icon = header.querySelector('.unix-icon');
  
      // Close all accordion items first
      unixContents.forEach((c, cidx) => {
        if (c !== content) {
          c.style.maxHeight = null;
          unixHeaders[cidx].querySelector('.unix-icon').style.transform =
            'rotate(0deg)';
        }
      });
  
      // Toggle current accordion
      if (content.style.maxHeight) {
        content.style.maxHeight = null;
        icon.style.transform = 'rotate(0deg)';
      } else {
        content.style.maxHeight = content.scrollHeight + 'px';
        icon.style.transform = 'rotate(180deg)';
      }
    });
  });
  
  // Set first item active on load
  if (unixContents.length > 0 && unixHeaders.length > 0) {
    unixContents.forEach((c, idx) => {
      if (idx === 0) {
        c.style.maxHeight = c.scrollHeight + 'px';
        unixHeaders[idx].querySelector('.unix-icon').style.transform =
          'rotate(180deg)';
      } else {
        c.style.maxHeight = null;
        unixHeaders[idx].querySelector('.unix-icon').style.transform =
          'rotate(0deg)';
      }
    });
  }
  
  // Swiper Marquee for Clients
  if (window.Swiper) {
    new Swiper('.client-marquee', {
      slidesPerView: 4,
      spaceBetween: 40,
      loop: true,
      speed: 2500,
      autoplay: {
        delay: 0,
        disableOnInteraction: false,
      },
      freeMode: true,
      freeModeMomentum: false,
      breakpoints: {
        0: { slidesPerView: 2 },
        640: { slidesPerView: 3 },
        1024: { slidesPerView: 6 },
      },
    });
  }
  
  // Card data
  const customerCards = [
    {
      title: 'School Sports & Athletics',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim.',
      bg: '#FBF1DE',
      button: true,
    },
    {
      title: 'Community Theatre',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim.',
      bg: '#CEE9ED',
      button: true,
    },
    {
      title: 'Dance Studios',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim.',
      bg: '#D6D5FF',
      button: true,
    },
    {
      title: 'Comunity Theatre',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim.',
      bg: '#CDE6FF',
      button: true,
    },
    {
      title: 'More',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim.',
      bg: '#F4E0FE',
      button: true,
    },
  ];
  
  let cards = [...customerCards];
  
  function renderCards() {
    const container = document.getElementById('customer-cards');
    container.innerHTML = '';
    cards.forEach((card, idx) => {
      const isActive = idx === 0;
      const cardDiv = document.createElement('div');
      cardDiv.className =
        'flex-shrink-0 flex flex-col rounded-xl p-6 justify-end ' +
        (isActive
          ? 'w-full lg:w-[350px] h-[350px] text-center bg-[' + card.bg + ']'
          : 'w-full lg:w-[250px] h-[250px] bg-[' + card.bg + ']');
      cardDiv.style.backgroundColor = card.bg;
      cardDiv.style.cursor = isActive ? 'default' : 'pointer';
      cardDiv.onclick = () => {
        if (!isActive) {
          // Rotate array so clicked card is first, preserving order
          cards = [...cards.slice(idx), ...cards.slice(0, idx)];
          renderCards();
        }
      };
      cardDiv.innerHTML = `
                <h3 class="text-lg font-semibold text-gray-900 mb-2${
                  isActive ? '' : ' text-center'
                }">
                  ${card.title}
                </h3>
                ${
                  isActive && card.desc
                    ? `<p class="text-gray-600 mb-6">${card.desc}</p>`
                    : ''
                }
                ${
                  isActive && card.button
                    ? `<a href="#" class="inline-block btn-custom-gradient text-white font-medium px-6 py-2 rounded-full">Explore More</a>`
                    : ''
                }
              `;
      container.appendChild(cardDiv);
    });
  }
  // Initial render
  document.addEventListener('DOMContentLoaded', renderCards);
  