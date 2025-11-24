
// Booking System JavaScript
class BookingSystem {
    constructor() {
        this.currentStep = 1;
        this.bookingData = {
            service: null,
            salon: null,
            master: null,
            date: null,
            time: null,
            client: {
                name: '',
                phone: '',
                email: '',
                comment: ''
            }
        };
        
        this.services = {
            'hair-cut': { name: 'Стрижка', price: 3500 },
            'hair-color': { name: 'Окрашивание', price: 6500 },
            'manicure': { name: 'Маникюр', price: 4000 },
            'pedicure': { name: 'Педикюр', price: 5000 },
            'cosmetology': { name: 'Чистка лица', price: 6500 },
            'makeup': { name: 'Визаж', price: 8000 }
        };
        
        this.salons = {
            'tverskaya': { name: 'MAO Тверская', address: 'ул. Тверская, 15' },
            'arbat': { name: 'MAO Арбат', address: 'ул. Арбат, 25' }
        };
        
        this.masters = {
            'anna': { name: 'Анна Петрова', specialty: 'Топ-стилист' },
            'irina': { name: 'Ирина Смирнова', specialty: 'Косметолог' },
            'maria': { name: 'Мария Иванова', specialty: 'Мастер маникюра' }
        };
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.generateDates();
        this.generateTimeSlots();
        this.loadFromURL();
    }
    
    setupEventListeners() {
        // Service selection
        document.querySelectorAll('.service-option').forEach(option => {
            option.addEventListener('click', (e) => {
                this.selectService(e.currentTarget);
            });
        });
        
        // Salon selection
        document.querySelectorAll('.salon-option').forEach(option => {
            option.addEventListener('click', (e) => {
                this.selectSalon(e.currentTarget);
            });
        });
        
        // Master selection
        document.querySelectorAll('.master-option').forEach(option => {
            option.addEventListener('click', (e) => {
                this.selectMaster(e.currentTarget);
            });
        });
        
        // Form submission
        document.getElementById('bookingForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitBooking();
        });
        
        // Phone input formatting
        document.getElementById('clientPhone').addEventListener('input', (e) => {
            this.formatPhoneNumber(e.target);
        });
    }
    
    selectService(option) {
        document.querySelectorAll('.service-option').forEach(opt => {
            opt.classList.remove('active');
        });
        option.classList.add('active');
        
        const serviceId = option.getAttribute('data-service');
        this.bookingData.service = serviceId;
        this.updateSummary();
    }
    
    selectSalon(option) {
        document.querySelectorAll('.salon-option').forEach(opt => {
            opt.classList.remove('active');
        });
        option.classList.add('active');
        
        const salonId = option.getAttribute('data-salon');
        this.bookingData.salon = salonId;
        this.updateSummary();
    }
    
    selectMaster(option) {
        document.querySelectorAll('.master-option').forEach(opt => {
            opt.classList.remove('active');
        });
        option.classList.add('active');
        
        const masterId = option.getAttribute('data-master');
        this.bookingData.master = masterId;
        this.updateSummary();
    }
    
    selectDate(dateElement) {
        if (dateElement.classList.contains('disabled')) return;
        
        document.querySelectorAll('.date-option').forEach(opt => {
            opt.classList.remove('active');
        });
        dateElement.classList.add('active');
        
        this.bookingData.date = dateElement.getAttribute('data-date');
        this.updateSummary();
    }
    
    selectTime(timeElement) {
        if (timeElement.classList.contains('disabled')) return;
        
        document.querySelectorAll('.time-slot').forEach(opt => {
            opt.classList.remove('active');
        });
        timeElement.classList.add('active');
        
        this.bookingData.time = timeElement.getAttribute('data-time');
        this.updateSummary();
    }
    
    generateDates() {
        const dateGrid = document.getElementById('dateGrid');
        dateGrid.innerHTML = '';
        
        const today = new Date();
        for (let i = 0; i < 14; i++) {
            const date = new Date();
            date.setDate(today.getDate() + i);
            
            const dateElement = document.createElement('div');
            dateElement.className = 'date-option';
            if (i === 0) {
                dateElement.textContent = 'Сегодня';
            } else if (i === 1) {
                dateElement.textContent = 'Завтра';
            } else {
                dateElement.textContent = date.toLocaleDateString('ru-RU', {
                    day: 'numeric',
                    month: 'short'
                });
            }
            
            dateElement.setAttribute('data-date', date.toISOString().split('T')[0]);
            
            // Disable past dates and Sundays
            if (i === 0 || date.getDay() === 0) {
                dateElement.classList.add('disabled');
            } else {
                dateElement.addEventListener('click', () => this.selectDate(dateElement));
            }
            
            dateGrid.appendChild(dateElement);
        }
    }
    
    generateTimeSlots() {
        const timeSlots = document.getElementById('timeSlots');
        timeSlots.innerHTML = '';
        
        const times = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'];
        
        times.forEach(time => {
            const timeElement = document.createElement('div');
            timeElement.className = 'time-slot';
            timeElement.textContent = time;
            timeElement.setAttribute('data-time', time);
            
            // Randomly disable some time slots for demo
            if (Math.random() > 0.7) {
                timeElement.classList.add('disabled');
            } else {
                timeElement.addEventListener('click', () => this.selectTime(timeElement));
            }
            
            timeSlots.appendChild(timeElement);
        });
    }
    
    updateSummary() {
        if (this.bookingData.service) {
            document.getElementById('summary-service').textContent = this.services[this.bookingData.service].name;
            document.getElementById('summary-price').textContent = this.services[this.bookingData.service].price + '₽';
        }
        
        if (this.bookingData.salon) {
            document.getElementById('summary-salon').textContent = this.salons[this.bookingData.salon].name;
        }
        
        if (this.bookingData.master) {
            document.getElementById('summary-master').textContent = this.masters[this.bookingData.master].name;
        }
        
        if (this.bookingData.date && this.bookingData.time) {
            const date = new Date(this.bookingData.date);
            const formattedDate = date.toLocaleDateString('ru-RU', {
                day: 'numeric',
                month: 'long',
                weekday: 'short'
            });
            document.getElementById('summary-time').textContent = `${formattedDate}, ${this.bookingData.time}`;
        }
    }
    
    formatPhoneNumber(input) {
        let value = input.value.replace(/\D/g, '');
        
        if (value.length === 0) return;
        
        if (value.length <= 1) {
            value = '+7' + value;
        } else if (value.length <= 4) {
            value = '+7 (' + value.substring(1, 4);
        } else if (value.length <= 7) {
            value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7);
        } else if (value.length <= 9) {
            value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7) + '-' + value.substring(7, 9);
        } else {
            value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7) + '-' + value.substring(7, 9) + '-' + value.substring(9, 11);
        }
        
        input.value = value;
    }
    
    validateStep(step) {
        switch(step) {
            case 1:
                return this.bookingData.service !== null;
            case 2:
                return this.bookingData.salon !== null;
            case 3:
                return this.bookingData.master !== null;
            case 4:
                return this.bookingData.date !== null && this.bookingData.time !== null;
            case 5:
                const name = document.getElementById('clientName').value.trim();
                const phone = document.getElementById('clientPhone').value.trim();
                return name.length > 0 && phone.length >= 16;
        }
        return false;
    }
    
    submitBooking() {
        if (!this.validateStep(5)) {
            alert('Пожалуйста, заполните все обязательные поля');
            return;
        }
        
        // Save client data
        this.bookingData.client = {
            name: document.getElementById('clientName').value.trim(),
            phone: document.getElementById('clientPhone').value.trim(),
            email: document.getElementById('clientEmail').value.trim(),
            comment: document.getElementById('clientComment').value.trim()
        };
        
        // Simulate API call
        this.showLoading();
        
        setTimeout(() => {
            this.hideLoading();
            this.showSuccessModal();
            this.saveToLocalStorage();
        }, 2000);
    }
    
    showLoading() {
        const submitBtn = document.querySelector('.btn-submit');
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Запись...';
        submitBtn.disabled = true;
    }
    
    hideLoading() {
        const submitBtn = document.querySelector('.btn-submit');
        submitBtn.innerHTML = 'Записаться';
        submitBtn.disabled = false;
    }
    
    showSuccessModal() {
        document.getElementById('successModal').classList.add('active');
    }
    
    saveToLocalStorage() {
        const bookings = JSON.parse(localStorage.getItem('maoBookings') || '[]');
        bookings.push({
            ...this.bookingData,
            id: Date.now(),
            createdAt: new Date().toISOString()
        });
        localStorage.setItem('maoBookings', JSON.stringify(bookings));
    }
    
    loadFromURL() {
        const urlParams = new URLSearchParams(window.location.search);
        const service = urlParams.get('service');
        
        if (service && this.services[service]) {
            const serviceElement = document.querySelector(`[data-service="${service}"]`);
            if (serviceElement) {
                this.selectService(serviceElement);
            }
        }
    }
}

function nextStep(nextStepNumber) {
    // Обновляем шаги в форме
    const currentFormStep = document.querySelector('.form-step.active');
    const nextFormStep = document.querySelector(`.form-step[data-step="${nextStepNumber}"]`);
    
    if (currentFormStep && nextFormStep) {
        currentFormStep.classList.remove('active');
        nextFormStep.classList.add('active');
    }
    
    // Обновляем индикатор шагов
    updateStepIndicator(nextStepNumber);
}

function prevStep(prevStepNumber) {
    // Обновляем шаги в форме
    const currentFormStep = document.querySelector('.form-step.active');
    const prevFormStep = document.querySelector(`.form-step[data-step="${prevStepNumber}"]`);
    
    if (currentFormStep && prevFormStep) {
        currentFormStep.classList.remove('active');
        prevFormStep.classList.add('active');
    }
    
    // Обновляем индикатор шагов
    updateStepIndicator(prevStepNumber);
}

function updateStepIndicator(activeStep) {
    // Убираем класс active у всех шагов
    document.querySelectorAll('.booking-steps .step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Добавляем класс active текущему шагу и всем предыдущим
    document.querySelectorAll('.booking-steps .step').forEach(step => {
        const stepNumber = parseInt(step.dataset.step);
        if (stepNumber <= activeStep) {
            step.classList.add('active');
        }
    });
}


function newBooking() {
    document.getElementById('successModal').classList.remove('active');
    document.getElementById('bookingForm').reset();
    
    // Reset to first step
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });
    
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active');
    });
    
    document.querySelector('[data-step="1"]').classList.add('active');
    document.querySelector('.step[data-step="1"]').classList.add('active');
    
    // Reset selections
    document.querySelectorAll('.service-option, .salon-option, .master-option, .date-option, .time-slot').forEach(opt => {
        opt.classList.remove('active');
    });
    
    bookingSystem.currentStep = 1;
    bookingSystem.bookingData = {
        service: null,
        salon: null,
        master: null,
        date: null,
        time: null,
        client: {
            name: '',
            phone: '',
            email: '',
            comment: ''
        }
    };
    
    bookingSystem.updateSummary();
}

// Initialize booking system when DOM is loaded
let bookingSystem;
document.addEventListener('DOMContentLoaded', function() {
    bookingSystem = new BookingSystem();
});