(function () {
      const initialCatalog = [
        {
          id: 'cse110-1',
          code: 'CSE110',
          title: 'Programming Language I',
          section: 1,
          faculty: 'Adz',
          credits: 3,
          prereq: '-',
          time: '04:20 PM–06:20 PM ST',
          room: '304',
          totalSeats: 30,
          available: 10,
          status: 'default'
        },
        {
          id: 'cse110l-1',
          code: 'CSE110 LAB',
          title: 'Programming Language I Lab',
          section: 1,
          faculty: 'Adz',
          credits: 1,
          prereq: 'CSE110',
          time: '04:20 PM–06:20 PM ST',
          room: 'LAB-1',
          totalSeats: 30,
          available: 10,
          status: 'advised'
        },
        {
          id: 'cse107-1',
          code: 'CSE107',
          title: 'Object Oriented Programming',
          section: 1,
          faculty: 'Adz',
          credits: 3,
          prereq: 'CSE103',
          time: '04:20 PM–06:20 PM ST',
          room: '221',
          totalSeats: 30,
          available: 10,
          status: 'completed'
        },
        {
          id: 'cse108-1',
          code: 'CSE108',
          title: 'Digital Logic Design',
          section: 1,
          faculty: 'Adz',
          credits: 3,
          prereq: 'CSE103',
          time: '04:20 PM–06:20 PM ST',
          room: '301',
          totalSeats: 30,
          available: 10,
          status: 'full'
        },
        {
          id: 'cse201-1',
          code: 'CSE201',
          title: 'Data Structures & Algorithms',
          section: 1,
          faculty: 'Adz',
          credits: 3,
          prereq: 'CSE108',
          time: '04:20 PM–06:20 PM ST',
          room: '302',
          totalSeats: 30,
          available: 10,
          status: 'prereq'
        },
        {
          id: 'cse109-1',
          code: 'CSE109',
          title: 'Discrete Mathematics',
          section: 1,
          faculty: 'Adz',
          credits: 3,
          prereq: 'CSE103',
          time: '04:20 PM–06:20 PM ST',
          room: '303',
          totalSeats: 30,
          available: 10,
          status: 'default'
        },
        {
          id: 'bus101-1',
          code: 'BUS101',
          title: 'Introduction to Business',
          section: 1,
          faculty: 'Rahman',
          credits: 3,
          prereq: '-',
          time: '10:00 AM–12:00 PM ST',
          room: '105',
          totalSeats: 40,
          available: 25,
          status: 'default'
        },
        {
          id: 'eng102-2',
          code: 'ENG102',
          title: 'Introduction to Composition',
          section: 2,
          faculty: 'Karim',
          credits: 3,
          prereq: '-',
          time: '08:00 AM–09:30 AM MW',
          room: '410',
          totalSeats: 35,
          available: 12,
          status: 'completed'
        },
        {
          id: 'mat120-3',
          code: 'MAT120',
          title: 'Calculus and Analytic Geometry I',
          section: 3,
          faculty: 'Hossain',
          credits: 3,
          prereq: 'MAT116',
          time: '11:20 AM–12:50 PM RA',
          room: '502',
          totalSeats: 40,
          available: 8,
          status: 'default'
        },
        {
          id: 'phy107-1',
          code: 'PHY107',
          title: 'Physics I',
          section: 1,
          faculty: 'Islam',
          credits: 3,
          prereq: 'MAT120',
          time: '01:00 PM–02:30 PM ST',
          room: '215',
          totalSeats: 35,
          available: 0,
          status: 'full'
        }
      ];

      const initialSavedSelected = [
        { id: 'cse110-1', code: 'CSE110', section: 1, credits: 3, time: '04:20 PM–06:20 PM ST', saved: true },
        { id: 'cse107-1', code: 'CSE107', section: 1, credits: 3, time: '04:20 PM–06:20 PM ST', saved: true },
        { id: 'cse201-1', code: 'CSE201', section: 1, credits: 3, time: '04:20 PM–06:20 PM ST', saved: false }
      ];

      let catalog = initialCatalog.map(c => ({ ...c }));
      let selected = initialSavedSelected.map(s => ({ ...s }));
      let savedSnapshot = initialSavedSelected.map(s => ({ ...s }));
      let searchQuery = '';

      const catalogTbody = document.getElementById('catalog-tbody');
      const catalogMobileList = document.getElementById('catalog-mobile-list');
      const selectedTbody = document.getElementById('selected-tbody');
      const selectedMobileList = document.getElementById('selected-mobile-list');
      const totalCreditsEl = document.getElementById('total-credits');
      const searchInput = document.getElementById('course-search-input');
      const refreshBtn = document.getElementById('refresh-seats-btn');
      const refreshIcon = document.getElementById('refresh-icon');
      const saveBtn = document.getElementById('save-changes-btn');
      const discardBtn = document.getElementById('discard-changes-btn');
      const statusFeedback = document.getElementById('status-feedback');
      const logoutBtn = document.getElementById('logout-btn');
      const mobileProfileBtn = document.getElementById('mobile-profile-btn');
      const mobileProfileMenu = document.getElementById('mobile-profile-menu');
      const mobileLogoutBtn = document.getElementById('mobile-logout-btn');

      if (mobileProfileBtn && mobileProfileMenu) {
        mobileProfileBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const isHidden = mobileProfileMenu.classList.toggle('hidden');
          mobileProfileBtn.setAttribute('aria-expanded', String(!isHidden));
        });
        document.addEventListener('click', (e) => {
          if (!mobileProfileMenu.contains(e.target) && !mobileProfileBtn.contains(e.target)) {
            mobileProfileMenu.classList.add('hidden');
            mobileProfileBtn.setAttribute('aria-expanded', 'false');
          }
        });
      }

      if (mobileLogoutBtn) {
        mobileLogoutBtn.addEventListener('click', () => {
          mobileProfileMenu.classList.add('hidden');
          mobileProfileBtn.setAttribute('aria-expanded', 'false');
          showFeedback('Session saved. You can close this advising window.');
        });
      }

      function showFeedback(message, isError = false) {
        statusFeedback.textContent = message;
        statusFeedback.classList.remove('hidden', 'text-rules-icon', 'text-danger-icon');
        statusFeedback.classList.add(isError ? 'text-danger-icon' : 'text-rules-icon');
        clearTimeout(showFeedback._timer);
        showFeedback._timer = setTimeout(() => {
          statusFeedback.classList.add('hidden');
        }, 3000);
      }

      function getRowBgClass(status) {
        switch (status) {
          case 'full':
            return 'bg-status-full-bg/65';
          case 'completed':
            return 'bg-status-completed-bg/65';
          case 'advised':
            return 'bg-status-advised-bg/65';
          case 'prereq':
            return 'bg-status-prereq-bg/65';
          default:
            return 'bg-light-surface hover:bg-light-surface-container-low';
        }
      }

      function getActionHtml(course, isSelected, isFull) {
        if (isFull) {
          return `
            <span class="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full bg-status-full-bg text-on-status-full-bg border border-status-full-dot/30">
              <span data-design-text-token="label-md" class="font-label text-label-md">Full</span>
            </span>
          `;
        }
        if (isSelected) {
          return `
            <button
              type="button"
              disabled
              class="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface-variant border border-light-outline-variant cursor-not-allowed"
            >
              <span data-design-text-token="label-md" class="font-label text-label-md">Added</span>
            </button>
          `;
        }
        return `
          <button
            type="button"
            data-add-id="${course.id}"
            data-component-id="button-add-pill"
            data-component-type="button"
            data-component-variant="secondary"
            class="inline-flex items-center justify-center px-gutter-lg py-gutter-xs rounded-full bg-action-blue-bg text-on-action-blue-bg border border-action-blue-border hover:bg-timer-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-timer-accent transition-colors duration-state-change"
          >
            <span data-design-text-token="label-md" class="font-label text-label-md">Add</span>
          </button>
        `;
      }

      function renderCatalog() {
        const q = searchQuery.trim().toLowerCase();
        const filtered = catalog.filter(item =>
          item.code.toLowerCase().includes(q) || item.title.toLowerCase().includes(q)
        );

        if (filtered.length === 0) {
          catalogTbody.innerHTML = `
            <tr>
              <td colspan="10" class="px-gutter-lg py-gutter-xl text-center text-light-on-surface-variant">
                <span data-design-text-token="body-md" class="font-body text-body-md">No courses match "${searchQuery}".</span>
              </td>
            </tr>
          `;
          catalogMobileList.innerHTML = `
            <div class="py-gutter-xl text-center text-light-on-surface-variant">
              <span data-design-text-token="body-md" class="font-body text-body-md">No courses match "${searchQuery}".</span>
            </div>
          `;
          return;
        }

        catalogTbody.innerHTML = filtered.map(course => {
          const isSelected = selected.some(s => s.id === course.id);
          const isFull = course.status === 'full' || course.available <= 0;
          const actionHtml = getActionHtml(course, isSelected, isFull);

          return `
            <tr data-row-id="${course.id}" class="${getRowBgClass(course.status)} ${!isFull && !isSelected ? 'cursor-pointer hover:brightness-95' : ''} transition-all duration-state-change">
              <td class="px-gutter-md py-gutter-md text-light-on-surface whitespace-nowrap">
                <span data-design-text-token="label-lg" class="font-label text-label-lg" title="${course.title}">${course.code}</span>
              </td>
              <td class="px-gutter-sm py-gutter-md text-center text-light-on-surface tabular-nums">
                <span data-design-text-token="body-md" class="font-body text-body-md">${course.section}</span>
              </td>
              <td class="px-gutter-sm py-gutter-md text-center text-light-on-surface whitespace-nowrap">
                <span data-design-text-token="body-md" class="font-body text-body-md">${course.faculty}</span>
              </td>
              <td class="px-gutter-sm py-gutter-md text-center text-light-on-surface tabular-nums">
                <span data-design-text-token="body-md" class="font-body text-body-md">${course.credits}</span>
              </td>
              <td class="px-gutter-sm py-gutter-md text-center text-light-on-surface whitespace-nowrap">
                <span data-design-text-token="body-md" class="font-body text-body-md">${course.prereq}</span>
              </td>
              <td class="px-gutter-md py-gutter-md text-center text-light-on-surface whitespace-nowrap">
                <span data-design-text-token="body-sm" class="font-body text-body-sm tabular-nums">${course.time}</span>
              </td>
              <td class="px-gutter-sm py-gutter-md text-center text-light-on-surface whitespace-nowrap">
                <span data-design-text-token="body-md" class="font-body text-body-md">${course.room}</span>
              </td>
              <td class="px-gutter-sm py-gutter-md text-center text-light-on-surface tabular-nums">
                <span data-design-text-token="body-md" class="font-body text-body-md">${course.totalSeats}</span>
              </td>
              <td class="px-gutter-sm py-gutter-md text-center text-light-on-surface tabular-nums">
                <span data-design-text-token="body-md" class="font-body text-body-md">${course.available}</span>
              </td>
              <td class="px-gutter-md py-gutter-md text-center whitespace-nowrap">
                ${actionHtml}
              </td>
            </tr>
          `;
        }).join('');

        catalogMobileList.innerHTML = filtered.map(course => {
          const isSelected = selected.some(s => s.id === course.id);
          const isFull = course.status === 'full' || course.available <= 0;
          const actionHtml = getActionHtml(course, isSelected, isFull);

          return `
            <article data-row-id="${course.id}" class="${getRowBgClass(course.status)} ${!isFull && !isSelected ? 'cursor-pointer hover:brightness-95' : ''} rounded-lg border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm transition-all duration-state-change">
              <div class="flex items-center justify-between gap-gutter-sm">
                <div class="flex items-center gap-gutter-sm min-w-0">
                  <span data-design-text-token="label-lg" class="font-label text-label-lg text-light-on-surface">${course.code}</span>
                  <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant tabular-nums">Sec ${course.section} · ${course.credits} Cr</span>
                </div>
                <div class="shrink-0">${actionHtml}</div>
              </div>

              <div class="grid grid-cols-2 gap-x-gutter-md gap-y-gutter-xs text-light-on-surface">
                <div>
                  <span data-design-text-token="label-md" class="font-label text-label-md text-light-on-surface-variant">Faculty: </span>
                  <span data-design-text-token="body-sm" class="font-body text-body-sm">${course.faculty}</span>
                </div>
                <div>
                  <span data-design-text-token="label-md" class="font-label text-label-md text-light-on-surface-variant">Prereq: </span>
                  <span data-design-text-token="body-sm" class="font-body text-body-sm">${course.prereq}</span>
                </div>
                <div>
                  <span data-design-text-token="label-md" class="font-label text-label-md text-light-on-surface-variant">Room: </span>
                  <span data-design-text-token="body-sm" class="font-body text-body-sm">${course.room}</span>
                </div>
                <div>
                  <span data-design-text-token="label-md" class="font-label text-label-md text-light-on-surface-variant">Time: </span>
                  <span data-design-text-token="body-sm" class="font-body text-body-sm tabular-nums">${course.time}</span>
                </div>
              </div>

              <div class="flex items-center justify-between pt-gutter-xs border-t border-light-outline-variant/60">
                <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant tabular-nums">Total Seats: ${course.totalSeats}</span>
                <span data-design-text-token="label-md" class="font-label text-label-md text-light-on-surface tabular-nums">Available: ${course.available}</span>
              </div>
            </article>
          `;
        }).join('');
      }

      function renderSelected() {
        if (selected.length === 0) {
          selectedTbody.innerHTML = `
            <tr>
              <td colspan="6" class="px-gutter-md py-gutter-xl text-center text-light-on-surface-variant">
                <span data-design-text-token="body-sm" class="font-body text-body-sm">No courses selected yet.</span>
              </td>
            </tr>
          `;
          selectedMobileList.innerHTML = `
            <div class="py-gutter-xl text-center text-light-on-surface-variant">
              <span data-design-text-token="body-sm" class="font-body text-body-sm">No courses selected yet.</span>
            </div>
          `;
        } else {
          selectedTbody.innerHTML = selected.map(item => `
            <tr class="bg-light-surface hover:bg-light-surface-container-low transition-colors duration-state-change">
              <td class="px-gutter-xs py-gutter-md text-center">
                ${item.saved
                  ? '<span class="material-symbols-outlined text-[20px] text-timer-accent" style="font-variation-settings: \'FILL\' 1;" title="Saved">check_circle</span>'
                  : '<span class="w-4 h-4 rounded-full border-2 border-light-outline inline-block align-middle" title="Unsaved"></span>'}
              </td>
              <td class="px-gutter-xs py-gutter-md text-light-on-surface whitespace-nowrap">
                <span data-design-text-token="label-lg" class="font-label text-label-lg">${item.code}</span>
              </td>
              <td class="px-gutter-xs py-gutter-md text-center text-light-on-surface tabular-nums">
                <span data-design-text-token="body-md" class="font-body text-body-md">${item.section}</span>
              </td>
              <td class="px-gutter-xs py-gutter-md text-center text-light-on-surface tabular-nums">
                <span data-design-text-token="body-md" class="font-body text-body-md">${item.credits}</span>
              </td>
              <td class="px-gutter-xs py-gutter-md text-center text-light-on-surface whitespace-nowrap">
                <span data-design-text-token="body-sm" class="font-body text-body-sm tabular-nums">${item.time.replace('–', '–<br>')}</span>
              </td>
              <td class="px-gutter-xs py-gutter-md text-center">
                <button
                  type="button"
                  data-drop-id="${item.id}"
                  data-component-id="button-icon"
                  data-component-type="button"
                  data-component-variant="icon"
                  aria-label="Drop ${item.code}"
                  class="inline-flex items-center justify-center w-8 h-8 rounded-DEFAULT text-danger-icon hover:bg-status-full-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger-icon transition-colors duration-state-change"
                >
                  <span class="material-symbols-outlined text-[20px]" aria-hidden="true">delete</span>
                </button>
              </td>
            </tr>
          `).join('');

          selectedMobileList.innerHTML = selected.map(item => `
            <article class="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-sm">
              <div class="flex items-center gap-gutter-md min-w-0">
                <div class="shrink-0">
                  ${item.saved
                    ? '<span class="material-symbols-outlined text-[22px] text-timer-accent" style="font-variation-settings: \'FILL\' 1;" title="Saved">check_circle</span>'
                    : '<span class="w-4 h-4 rounded-full border-2 border-light-outline inline-block align-middle" title="Unsaved"></span>'}
                </div>
                <div class="flex flex-col min-w-0">
                  <div class="flex items-center gap-gutter-sm">
                    <span data-design-text-token="label-lg" class="font-label text-label-lg text-light-on-surface">${item.code}</span>
                    <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant tabular-nums">Sec ${item.section} · ${item.credits} Cr</span>
                  </div>
                  <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant tabular-nums">${item.time}</span>
                </div>
              </div>
              <button
                type="button"
                data-drop-id="${item.id}"
                data-component-id="button-icon"
                data-component-type="button"
                data-component-variant="icon"
                aria-label="Drop ${item.code}"
                class="inline-flex items-center justify-center w-9 h-9 rounded-DEFAULT text-danger-icon hover:bg-status-full-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger-icon transition-colors duration-state-change shrink-0"
              >
                <span class="material-symbols-outlined text-[20px]" aria-hidden="true">delete</span>
              </button>
            </article>
          `).join('');
        }

        const total = selected.reduce((sum, item) => sum + item.credits, 0);
        totalCreditsEl.textContent = String(total);
      }

      function handleAddCourseClick(e) {
        const target = e.target.closest('[data-add-id], [data-row-id]');
        if (!target) return;
        const id = target.getAttribute('data-add-id') || target.getAttribute('data-row-id');
        const course = catalog.find(c => c.id === id);
        if (!course || course.status === 'full' || course.available <= 0) return;

        // Match base course code with its corresponding LAB (e.g. CSE110 <-> CSE110 LAB)
        const baseCode = course.code.replace(/\s+LAB$/i, '').trim().toUpperCase();
        const matchingCourses = catalog.filter(c => {
          const cBase = c.code.replace(/\s+LAB$/i, '').trim().toUpperCase();
          return (
            cBase === baseCode &&
            c.status !== 'full' &&
            c.available > 0 &&
            !selected.some(s => s.id === c.id)
          );
        });

        if (matchingCourses.length === 0) return;

        matchingCourses.forEach(c => {
          c.available -= 1;
          selected.push({
            id: c.id,
            code: c.code,
            section: c.section,
            credits: c.credits,
            time: c.time,
            saved: false
          });
        });

        renderCatalog();
        renderSelected();

        if (matchingCourses.length > 1) {
          showFeedback(`Added ${matchingCourses.map(c => c.code).join(' & ')}.`);
        } else {
          showFeedback(`Added ${matchingCourses[0].code} (Section ${matchingCourses[0].section}).`);
        }
      }

      function handleDropCourseClick(e) {
        const btn = e.target.closest('[data-drop-id]');
        if (!btn) return;
        const id = btn.getAttribute('data-drop-id');
        const removed = selected.find(s => s.id === id);
        if (!removed) return;

        selected = selected.filter(s => s.id !== id);
        const course = catalog.find(c => c.id === id);
        if (course) {
          course.available += 1;
        }
        renderCatalog();
        renderSelected();
        showFeedback(`Dropped ${removed.code} (Section ${removed.section}).`);
      }

      catalogTbody.addEventListener('click', handleAddCourseClick);
      catalogMobileList.addEventListener('click', handleAddCourseClick);
      selectedTbody.addEventListener('click', handleDropCourseClick);
      selectedMobileList.addEventListener('click', handleDropCourseClick);

      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderCatalog();
      });

      refreshBtn.addEventListener('click', () => {
        refreshIcon.classList.add('rotate-180');
        setTimeout(() => refreshIcon.classList.remove('rotate-180'), 250);
        renderCatalog();
        showFeedback('Seat availability refreshed.');
      });

      saveBtn.addEventListener('click', () => {
        selected = selected.map(item => ({ ...item, saved: true }));
        savedSnapshot = selected.map(item => ({ ...item }));
        renderSelected();
        showFeedback('Advising changes saved successfully.');
      });

      discardBtn.addEventListener('click', () => {
        selected = savedSnapshot.map(item => ({ ...item }));
        // Restore catalog available counts relative to initial state
        catalog = initialCatalog.map(c => ({ ...c }));
        renderCatalog();
        renderSelected();
        showFeedback('Unsaved changes discarded.');
      });

      logoutBtn.addEventListener('click', () => {
        showFeedback('Session saved. You can close this advising window.');
      });

      // Countdown Timer: starts at 15:00 (900 seconds) and ticks down every second to 00:00
      let remainingSeconds = 15 * 60;
      const timerShortEl = document.getElementById('timer-short');

      function updateTimerDisplay() {
        const mins = Math.floor(remainingSeconds / 60);
        const secs = remainingSeconds % 60;
        const mm = String(mins).padStart(2, '0');
        const ss = String(secs).padStart(2, '0');
        timerShortEl.textContent = `${mm}:${ss}`;
      }

      updateTimerDisplay();
      const timerInterval = setInterval(() => {
        if (remainingSeconds > 0) {
          remainingSeconds -= 1;
          updateTimerDisplay();
        } else {
          clearInterval(timerInterval);
          showFeedback('Advising window has ended.', true);
        }
      }, 1000);

      // Initial Render
      renderCatalog();
      renderSelected();
    })();