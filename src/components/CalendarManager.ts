export class CalendarManager {
  private calendar: any = null;
  private container: HTMLElement | null = null;
  private events: any[] = [];

  constructor(containerId: string) {
    this.container = document.getElementById(containerId);
    this.loadEvents();
  }

  public init(): void {
    if (!this.container) {
      console.error('Calendar container not found');
      return;
    }

    this.createCalendar();
    this.setupEventListeners();
  }

  private loadEvents(): void {
    // Mock event data - in a real app, this would come from an API
    this.events = [
      {
        title: 'Winter Concert',
        start: '2025-12-15T19:00:00',
        end: '2025-12-15T21:00:00',
        description: 'Annual winter performance featuring all concert ensembles',
        location: 'CGUHS Auditorium',
        type: 'concert'
      },
      {
        title: 'Jazz Night',
        start: '2026-02-20T19:30:00',
        end: '2026-02-20T21:00:00',
        description: 'Special evening featuring our jazz ensemble',
        location: 'CGUHS Cafeteria',
        type: 'concert'
      },
      {
        title: 'Spring Concert',
        start: '2026-05-15T19:00:00',
        end: '2026-05-15T21:00:00',
        description: 'Final concert of the school year',
        location: 'CGUHS Auditorium',
        type: 'concert'
      },
      {
        title: 'Regional Championships',
        start: '2025-03-15T08:00:00',
        end: '2025-03-15T22:00:00',
        description: 'Regional marching band competition',
        location: 'Regional Stadium',
        type: 'competition'
      },
      {
        title: 'State Championships',
        start: '2025-11-08T08:00:00',
        end: '2025-11-08T22:00:00',
        description: 'Arizona State Marching Band Championships',
        location: 'State Fairgrounds',
        type: 'competition'
      },
      {
        title: 'Band Camp',
        start: '2025-07-15',
        end: '2025-07-19',
        description: 'Summer band camp for all members',
        location: 'CGUHS Campus',
        type: 'camp'
      }
    ];
  }

  private createCalendar(): void {
    // Create calendar HTML structure
    this.container!.innerHTML = `
      <div class="calendar-container">
        <div class="calendar-header mb-6">
          <h2 class="text-3xl font-bold text-blue-900 mb-4">Event Calendar</h2>
          <div class="flex flex-wrap gap-4 items-center">
            <div class="flex space-x-2">
              <button id="prev-month" class="btn-gold px-4 py-2 rounded-lg">
                <i class="fas fa-chevron-left"></i>
              </button>
              <button id="next-month" class="btn-gold px-4 py-2 rounded-lg">
                <i class="fas fa-chevron-right"></i>
              </button>
            </div>
            <div class="flex space-x-4 text-sm">
              <div class="flex items-center">
                <div class="w-4 h-4 bg-blue-500 rounded mr-2"></div>
                <span>Concerts</span>
              </div>
              <div class="flex items-center">
                <div class="w-4 h-4 bg-red-500 rounded mr-2"></div>
                <span>Competitions</span>
              </div>
              <div class="flex items-center">
                <div class="w-4 h-4 bg-green-500 rounded mr-2"></div>
                <span>Camps</span>
              </div>
            </div>
          </div>
        </div>
        <div id="calendar-grid" class="calendar-grid"></div>
      </div>
    `;

    this.renderCalendar();
  }

  private renderCalendar(): void {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const calendarGrid = this.container!.querySelector('#calendar-grid') as HTMLElement;
    
    // Create calendar header
    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const header = document.createElement('div');
    header.className = 'calendar-month-header text-center mb-4';
    header.innerHTML = `<h3 class="text-2xl font-bold text-blue-900">${monthNames[month]} ${year}</h3>`;
    calendarGrid.appendChild(header);

    // Create day headers
    const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dayHeaderRow = document.createElement('div');
    dayHeaderRow.className = 'calendar-day-headers grid grid-cols-7 gap-1 mb-2';
    dayHeaders.forEach(day => {
      const dayHeader = document.createElement('div');
      dayHeader.className = 'calendar-day-header text-center font-semibold text-blue-900 p-2';
      dayHeader.textContent = day;
      dayHeaderRow.appendChild(dayHeader);
    });
    calendarGrid.appendChild(dayHeaderRow);

    // Create calendar days
    const daysGrid = document.createElement('div');
    daysGrid.className = 'calendar-days grid grid-cols-7 gap-1';

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      const emptyDay = document.createElement('div');
      emptyDay.className = 'calendar-day empty p-4 border border-gray-200';
      daysGrid.appendChild(emptyDay);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayElement = document.createElement('div');
      dayElement.className = 'calendar-day p-4 border border-gray-200 min-h-[100px] bg-white hover:bg-gray-50 transition-colors cursor-pointer';
      
      const isToday = day === now.getDate();
      if (isToday) {
        dayElement.classList.add('bg-yellow-100', 'border-yellow-400');
      }

      const dayNumber = document.createElement('div');
      dayNumber.className = `font-semibold mb-2 ${isToday ? 'text-blue-900' : 'text-gray-700'}`;
      dayNumber.textContent = day.toString();
      dayElement.appendChild(dayNumber);

      // Add events for this day
      const dayEvents = this.getEventsForDay(year, month, day);
      dayEvents.forEach(event => {
        const eventElement = document.createElement('div');
        eventElement.className = `text-xs p-1 rounded mb-1 ${this.getEventClass(event.type)}`;
        eventElement.textContent = event.title;
        eventElement.addEventListener('click', (e) => {
          e.stopPropagation();
          this.showEventDetails(event);
        });
        dayElement.appendChild(eventElement);
      });

      daysGrid.appendChild(dayElement);
    }

    calendarGrid.appendChild(daysGrid);
  }

  private getEventsForDay(year: number, month: number, day: number): any[] {
    return this.events.filter(event => {
      const eventDate = new Date(event.start);
      return eventDate.getFullYear() === year && 
             eventDate.getMonth() === month && 
             eventDate.getDate() === day;
    });
  }

  private getEventClass(type: string): string {
    const classes: { [key: string]: string } = {
      concert: 'bg-blue-100 text-blue-800',
      competition: 'bg-red-100 text-red-800',
      camp: 'bg-green-100 text-green-800'
    };
    return classes[type] || 'bg-gray-100 text-gray-800';
  }

  private showEventDetails(event: any): void {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
      <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4 shadow-2xl">
        <div class="flex justify-between items-start mb-4">
          <h3 class="text-2xl font-bold text-blue-900">${event.title}</h3>
          <button class="text-gray-500 hover:text-gray-700 text-2xl" onclick="this.closest('.fixed').remove()">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="space-y-3">
          <div class="flex items-center">
            <i class="fas fa-calendar text-yellow-500 mr-3"></i>
            <span>${new Date(event.start).toLocaleDateString()}</span>
          </div>
          <div class="flex items-center">
            <i class="fas fa-clock text-yellow-500 mr-3"></i>
            <span>${new Date(event.start).toLocaleTimeString()} - ${new Date(event.end).toLocaleTimeString()}</span>
          </div>
          <div class="flex items-center">
            <i class="fas fa-map-marker-alt text-yellow-500 mr-3"></i>
            <span>${event.location}</span>
          </div>
          <div class="pt-4">
            <p class="text-gray-700">${event.description}</p>
          </div>
        </div>
        <div class="mt-6 flex space-x-3">
          <button class="btn-gold px-4 py-2 rounded-lg text-sm" onclick="this.closest('.fixed').remove()">
            Close
          </button>
          <button class="btn-gold px-4 py-2 rounded-lg text-sm" onclick="this.exportToCalendar('${event.title}', '${event.start}', '${event.end}')">
            Add to Calendar
          </button>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
  }

  private exportToCalendar(title: string, start: string, end: string): void {
    const startDate = new Date(start);
    const endDate = new Date(end);
    
    const formatDate = (date: Date): string => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${formatDate(startDate)}/${formatDate(endDate)}`;
    
    window.open(calendarUrl, '_blank');
  }

  private setupEventListeners(): void {
    const prevBtn = this.container!.querySelector('#prev-month');
    const nextBtn = this.container!.querySelector('#next-month');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        this.navigateMonth(-1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.navigateMonth(1);
      });
    }
  }

  private navigateMonth(direction: number): void {
    // This would update the calendar to show previous/next month
    // For now, just re-render with current month
    this.renderCalendar();
  }

  public destroy(): void {
    if (this.container) {
      this.container.innerHTML = '';
    }
  }
}