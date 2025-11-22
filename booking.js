// ============================================
// GLOBAL STATE
// ============================================
let bookingState = {
    selectedMovie: null,
    selectedDate: null,
    selectedShowtime: null,
    selectedSeats: [],
    aiEnabled: true,
    movieDetails: {
        'Salaar': {
            cast: 'Prabhas, Prithviraj Sukumaran',
            director: 'Prashanth Neel',
            duration: '175 min',
            rating: '8.2/10',
            genre: 'Action/Drama'
        },
        'Animal': {
            cast: 'Ranbir Kapoor, Rashmika Mandanna',
            director: 'Sandeep Reddy Vanga',
            duration: '201 min',
            rating: '7.8/10',
            genre: 'Action/Thriller'
        },
        'Pushpa 2': {
            cast: 'Allu Arjun, Rashmika Mandanna',
            director: 'Sukumar',
            duration: '165 min',
            rating: '8.5/10',
            genre: 'Action/Crime'
        },
        'Jawan': {
            cast: 'Shah Rukh Khan, Nayanthara',
            director: 'Atlee',
            duration: '169 min',
            rating: '8.0/10',
            genre: 'Action/Thriller'
        },
        'Pathaan': {
            cast: 'Shah Rukh Khan, Deepika Padukone',
            director: 'Siddharth Anand',
            duration: '146 min',
            rating: '7.9/10',
            genre: 'Action/Spy'
        }
    },
    recommendations: {
        'Salaar': [
            { movie: 'Animal', match: 85 },
            { movie: 'KGF Chapter 2', match: 78 },
            { movie: 'Jawan', match: 72 }
        ],
        'Animal': [
            { movie: 'Salaar', match: 85 },
            { movie: 'Pathaan', match: 80 },
            { movie: 'Pushpa 2', match: 75 }
        ],
        'Pushpa 2': [
            { movie: 'Salaar', match: 82 },
            { movie: 'Animal', match: 75 },
            { movie: 'KGF Chapter 2', match: 88 }
        ],
        'Jawan': [
            { movie: 'Pathaan', match: 90 },
            { movie: 'Animal', match: 78 },
            { movie: 'Salaar', match: 72 }
        ],
        'Pathaan': [
            { movie: 'Jawan', match: 90 },
            { movie: 'Animal', match: 80 },
            { movie: 'Salaar', match: 75 }
        ]
    }
};

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    initializeBooking();
    setupAIToggle();
    generateSeatMap();
    generateDates();
});

function initializeBooking() {
    // Set initial step
    showStep('step1');
}

// ============================================
// AI TOGGLE FUNCTIONALITY
// ============================================
function setupAIToggle() {
    const toggle = document.getElementById('aiToggle');
    const status = document.getElementById('aiStatus');
    
    if (toggle) {
        toggle.addEventListener('change', function() {
            bookingState.aiEnabled = this.checked;
            status.textContent = this.checked ? 'ON' : 'OFF';
            status.style.color = this.checked ? 'var(--accent-blue-light)' : '#ccc';
            
            if (!this.checked) {
                // Disable AI features
                hideAIFeatures();
            } else {
                // Re-enable AI features if movie is selected
                if (bookingState.selectedMovie) {
                    showAIRecommendations(bookingState.selectedMovie);
                }
            }
        });
    }
}

function hideAIFeatures() {
    const recommendations = document.getElementById('aiRecommendations');
    if (recommendations) recommendations.classList.add('hidden');
    
    const aiSeats = document.querySelectorAll('.seat.ai-suggested');
    aiSeats.forEach(seat => {
        seat.classList.remove('ai-suggested');
    });
}

// ============================================
// STEP NAVIGATION
// ============================================
function showStep(stepId) {
    const steps = document.querySelectorAll('.booking-step');
    steps.forEach(step => step.classList.remove('active'));
    
    const targetStep = document.getElementById(stepId);
    if (targetStep) {
        targetStep.classList.add('active');
    }
}

// ============================================
// STEP 1: MOVIE SELECTION
// ============================================
function selectMovie(movieName) {
    bookingState.selectedMovie = movieName;
    
    // Show loading
    showLoading();
    
    setTimeout(() => {
        // Update UI
        updateMovieDetails(movieName);
        
        if (bookingState.aiEnabled) {
            showAIRecommendations(movieName);
        }
        
        // Update AI insights
        updateAIInsights();
        
        // Move to next step
        setTimeout(() => {
            hideLoading();
            showStep('step2');
            generateShowtimes();
        }, 1000);
    }, 500);
}

function updateMovieDetails(movieName) {
    const details = bookingState.movieDetails[movieName];
    const detailsPanel = document.getElementById('movieDetails');
    const detailsContent = document.getElementById('detailsContent');
    
    if (detailsPanel && detailsContent) {
        detailsContent.innerHTML = `
            <div class="detail-item">
                <div class="detail-label">Cast</div>
                <div class="detail-value">${details.cast}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Director</div>
                <div class="detail-value">${details.director}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Duration</div>
                <div class="detail-value">${details.duration}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Rating</div>
                <div class="detail-value">${details.rating}</div>
            </div>
        `;
        detailsPanel.classList.remove('hidden');
    }
}

function showAIRecommendations(movieName) {
    const recommendations = bookingState.recommendations[movieName];
    const panel = document.getElementById('aiRecommendations');
    const list = document.getElementById('recommendationsList');
    const selectedMovieName = document.getElementById('selectedMovieName');
    
    if (!panel || !list) return;
    
    if (selectedMovieName) {
        selectedMovieName.textContent = movieName;
    }
    
    list.innerHTML = '';
    
    recommendations.forEach(rec => {
        const item = document.createElement('div');
        item.className = 'recommendation-item';
        item.innerHTML = `
            <span class="recommendation-movie">${rec.movie}</span>
            <span class="match-score">${rec.match}% match</span>
        `;
        item.addEventListener('click', () => {
            selectMovie(rec.movie);
        });
        list.appendChild(item);
    });
    
    panel.classList.remove('hidden');
}

// ============================================
// STEP 2: SHOWTIME SELECTION
// ============================================
function generateDates() {
    const dateOptions = document.getElementById('dateOptions');
    if (!dateOptions) return;
    
    const today = new Date();
    dateOptions.innerHTML = '';
    
    for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        
        const option = document.createElement('div');
        option.className = 'date-option';
        if (i === 0) {
            option.classList.add('selected');
            bookingState.selectedDate = date;
        }
        
        option.innerHTML = `
            <div class="date-day">${date.toLocaleDateString('en-US', { weekday: 'short' })}</div>
            <div class="date-number">${date.getDate()}</div>
        `;
        
        option.addEventListener('click', () => {
            document.querySelectorAll('.date-option').forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            bookingState.selectedDate = date;
            generateShowtimes();
        });
        
        dateOptions.appendChild(option);
    }
}

function generateShowtimes() {
    const showtimeGrid = document.getElementById('showtimeGrid');
    const selectedMovieBanner = document.getElementById('selectedMovieBanner');
    
    if (selectedMovieBanner) {
        selectedMovieBanner.textContent = bookingState.selectedMovie;
    }
    
    if (!showtimeGrid) return;
    
    const showtimes = [
        { time: '10:00 AM', basePrice: 280, demand: 'low' },
        { time: '2:30 PM', basePrice: 350, demand: 'medium' },
        { time: '6:00 PM', basePrice: 450, demand: 'high' },
        { time: '9:30 PM', basePrice: 520, demand: 'peak' }
    ];
    
    showtimeGrid.innerHTML = '';
    
    showtimes.forEach(st => {
        const option = document.createElement('div');
        option.className = 'showtime-option';
        option.dataset.time = st.time;
        option.dataset.price = st.basePrice;
        
        // Apply dynamic pricing based on AI
        let finalPrice = st.basePrice;
        if (bookingState.aiEnabled) {
            // Simulate dynamic pricing
            const date = bookingState.selectedDate;
            const dayOfWeek = date.getDay();
            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
            
            if (isWeekend) {
                finalPrice = Math.round(finalPrice * 1.2);
            }
            
            // Peak hours premium
            if (st.demand === 'peak' || st.demand === 'high') {
                finalPrice = Math.round(finalPrice * 1.1);
            }
        }
        
        option.innerHTML = `
            <div class="showtime-time">${st.time}</div>
            <div class="showtime-price">₹${finalPrice}</div>
            <div class="demand-badge demand-${st.demand}">${st.demand.toUpperCase()} Demand</div>
        `;
        
        option.addEventListener('click', () => {
            document.querySelectorAll('.showtime-option').forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            bookingState.selectedShowtime = {
                time: st.time,
                price: finalPrice,
                demand: st.demand
            };
            
            // Update summary
            updateBookingSummary();
            
            // Move to next step
            setTimeout(() => {
                showStep('step3');
            }, 500);
        });
        
        showtimeGrid.appendChild(option);
    });
}

// ============================================
// STEP 3: SEAT SELECTION
// ============================================
function generateSeatMap() {
    const seatMap = document.getElementById('seatMap');
    if (!seatMap) return;
    
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
    const seatsPerRow = 12;
    
    // Pre-define some occupied seats (random)
    const occupiedSeats = new Set();
    for (let i = 0; i < 20; i++) {
        const row = Math.floor(Math.random() * rows.length);
        const seat = Math.floor(Math.random() * seatsPerRow) + 1;
        occupiedSeats.add(`${rows[row]}${seat}`);
    }
    
    seatMap.innerHTML = '';
    
    rows.forEach((row, rowIndex) => {
        // Determine zone
        let zone = 'value';
        if (rowIndex >= 3 && rowIndex <= 6) zone = 'premium';
        else if (rowIndex >= 7 && rowIndex <= 8) zone = 'comfort';
        
        for (let seatNum = 1; seatNum <= seatsPerRow; seatNum++) {
            const seatId = `${row}${seatNum}`;
            const isOccupied = occupiedSeats.has(seatId);
            const isPremium = zone === 'premium';
            
            const seat = document.createElement('div');
            seat.className = 'seat';
            seat.dataset.seatId = seatId;
            seat.dataset.zone = zone;
            
            if (isOccupied) {
                seat.classList.add('occupied');
            } else {
                seat.classList.add('available');
                if (isPremium) {
                    seat.classList.add('premium');
                }
                
                seat.textContent = seatId;
                
                // Add tooltip for AI rating
                if (bookingState.aiEnabled) {
                    const rating = calculateSeatRating(rowIndex, seatNum, seatsPerRow);
                    const tooltip = document.createElement('div');
                    tooltip.className = 'seat-tooltip';
                    tooltip.textContent = `AI Rating: ${rating}/10`;
                    seat.appendChild(tooltip);
                }
                
                seat.addEventListener('click', () => toggleSeat(seatId, seat));
            }
            
            seatMap.appendChild(seat);
        }
    });
}

function calculateSeatRating(rowIndex, seatNum, totalSeats) {
    // Simulate AI rating based on position
    let rating = 5;
    
    // Center rows are better
    if (rowIndex >= 3 && rowIndex <= 6) rating += 2;
    if (rowIndex >= 4 && rowIndex <= 5) rating += 1;
    
    // Center seats are better
    const center = totalSeats / 2;
    const distanceFromCenter = Math.abs(seatNum - center);
    rating += (totalSeats / 2 - distanceFromCenter) / (totalSeats / 2) * 2;
    
    // Add some randomness
    rating += (Math.random() - 0.5) * 0.5;
    
    return Math.min(10, Math.max(5, Math.round(rating * 10) / 10));
}

function toggleSeat(seatId, seatElement) {
    const index = bookingState.selectedSeats.indexOf(seatId);
    
    if (index > -1) {
        // Deselect
        bookingState.selectedSeats.splice(index, 1);
        seatElement.classList.remove('selected');
        seatElement.classList.add('available');
    } else {
        // Select (max 10 seats)
        if (bookingState.selectedSeats.length >= 10) {
            alert('Maximum 10 seats can be selected');
            return;
        }
        
        bookingState.selectedSeats.push(seatId);
        seatElement.classList.remove('available', 'ai-suggested');
        seatElement.classList.add('selected');
    }
    
    updateSelectedSeatsDisplay();
    updateBookingSummary();
    updateAIInsights();
}

function suggestBestSeats() {
    if (!bookingState.aiEnabled) {
        alert('Enable AI features to use seat suggestions');
        return;
    }
    
    showLoading();
    
    setTimeout(() => {
        // Clear previous suggestions
        document.querySelectorAll('.seat.ai-suggested').forEach(seat => {
            seat.classList.remove('ai-suggested');
            if (!seat.classList.contains('selected')) {
                seat.classList.add('available');
            }
        });
        
        // Find best seats using K-Means clustering simulation
        const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
        const seatsPerRow = 12;
        const suggestedSeats = [];
        
        // Premium zone center seats
        for (let rowIndex = 4; rowIndex <= 5; rowIndex++) {
            for (let seatNum = 5; seatNum <= 8; seatNum++) {
                const seatId = `${rows[rowIndex]}${seatNum}`;
                const seatElement = document.querySelector(`[data-seat-id="${seatId}"]`);
                
                if (seatElement && !seatElement.classList.contains('occupied') && 
                    !seatElement.classList.contains('selected')) {
                    suggestedSeats.push({ seatId, element: seatElement });
                }
            }
        }
        
        // Highlight suggested seats
        suggestedSeats.slice(0, 6).forEach(({ seatId, element }) => {
            element.classList.remove('available');
            element.classList.add('ai-suggested');
        });
        
        // Show explanation
        const explanation = document.getElementById('aiSeatExplanation');
        if (explanation) {
            explanation.style.display = 'block';
        }
        
        updateAIInsights();
        hideLoading();
    }, 1000);
}

function updateSelectedSeatsDisplay() {
    const count = document.getElementById('selectedSeatsCount');
    const list = document.getElementById('selectedSeatsList');
    
    if (count) count.textContent = bookingState.selectedSeats.length;
    
    if (list) {
        list.innerHTML = '';
        bookingState.selectedSeats.forEach(seatId => {
            const badge = document.createElement('span');
            badge.className = 'seat-badge';
            badge.textContent = seatId;
            list.appendChild(badge);
        });
    }
}

// ============================================
// BOOKING SUMMARY
// ============================================
function updateBookingSummary() {
    // Update summary bar
    const summaryMovie = document.getElementById('summaryMovie');
    const summaryShowtime = document.getElementById('summaryShowtime');
    const summaryDate = document.getElementById('summaryDate');
    
    if (summaryMovie) summaryMovie.textContent = bookingState.selectedMovie || '-';
    if (summaryShowtime) summaryShowtime.textContent = bookingState.selectedShowtime?.time || '-';
    if (summaryDate && bookingState.selectedDate) {
        summaryDate.textContent = bookingState.selectedDate.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric' 
        });
    }
    
    // Update confirmation page
    const confirmMovie = document.getElementById('confirmMovie');
    const confirmShowtime = document.getElementById('confirmShowtime');
    const confirmDate = document.getElementById('confirmDate');
    const confirmSeats = document.getElementById('confirmSeats');
    
    if (confirmMovie) confirmMovie.textContent = bookingState.selectedMovie || '-';
    if (confirmShowtime) confirmShowtime.textContent = bookingState.selectedShowtime?.time || '-';
    if (confirmDate && bookingState.selectedDate) {
        confirmDate.textContent = bookingState.selectedDate.toLocaleDateString('en-US', { 
            month: 'long', 
            day: 'numeric',
            year: 'numeric'
        });
    }
    if (confirmSeats) {
        confirmSeats.textContent = bookingState.selectedSeats.join(', ') || '-';
    }
    
    // Update pricing
    updatePricing();
}

function updatePricing() {
    if (!bookingState.selectedShowtime || bookingState.selectedSeats.length === 0) {
        return;
    }
    
    const basePrice = bookingState.selectedShowtime.price;
    const seatCount = bookingState.selectedSeats.length;
    const totalBase = basePrice * seatCount;
    
    // Check if AI suggested seats were selected
    let aiPremium = 0;
    const aiSuggestedSeats = document.querySelectorAll('.seat.ai-suggested');
    const selectedAISeats = bookingState.selectedSeats.filter(seatId => {
        const seat = document.querySelector(`[data-seat-id="${seatId}"]`);
        return seat && seat.classList.contains('ai-suggested');
    });
    
    if (selectedAISeats.length > 0 && bookingState.aiEnabled) {
        aiPremium = 50 * selectedAISeats.length;
    }
    
    const total = totalBase + aiPremium;
    
    // Update UI
    const basePriceEl = document.getElementById('basePrice');
    const aiPremiumEl = document.getElementById('aiPremium');
    const aiPremiumRow = document.getElementById('aiPremiumRow');
    const totalPriceEl = document.getElementById('totalPrice');
    
    if (basePriceEl) basePriceEl.textContent = `₹${basePrice} x ${seatCount}`;
    if (aiPremiumEl) aiPremiumEl.textContent = `₹50 x ${selectedAISeats.length}`;
    if (aiPremiumRow) {
        aiPremiumRow.style.display = selectedAISeats.length > 0 ? 'flex' : 'none';
    }
    if (totalPriceEl) totalPriceEl.textContent = `₹${total}`;
    
    // Show AI confirmation message
    if (selectedAISeats.length > 0) {
        const satisfaction = 85 + Math.floor(Math.random() * 10);
        const message = document.getElementById('aiConfirmationMessage');
        if (message) {
            message.innerHTML = `
                <strong>Great choice!</strong> These seats have ${satisfaction}% viewer satisfaction rating based on AI analysis.
            `;
        }
    }
}

// ============================================
// STEP 4: CONFIRM BOOKING
// ============================================
function confirmBooking() {
    if (bookingState.selectedSeats.length === 0) {
        alert('Please select at least one seat');
        return;
    }
    
    showLoading();
    
    setTimeout(() => {
        // Update ticket display
        const ticketMovie = document.getElementById('ticketMovie');
        const ticketShowtime = document.getElementById('ticketShowtime');
        const ticketSeats = document.getElementById('ticketSeats');
        
        if (ticketMovie) ticketMovie.textContent = bookingState.selectedMovie;
        if (ticketShowtime) ticketShowtime.textContent = bookingState.selectedShowtime?.time;
        if (ticketSeats) ticketSeats.textContent = bookingState.selectedSeats.join(', ');
        
        // Generate QR code (visual representation)
        generateQRCode();
        
        hideLoading();
        showStep('bookingSuccess');
    }, 1500);
}

function generateQRCode() {
    // Simple QR code visual representation
    const qrGrid = document.querySelector('.qr-grid');
    if (qrGrid) {
        // Already styled with CSS, just ensure it's visible
        qrGrid.style.display = 'block';
    }
}

// ============================================
// AI INSIGHTS PANEL
// ============================================
function updateAIInsights() {
    if (!bookingState.aiEnabled) return;
    
    // Personalization Score
    const personalizationScore = document.getElementById('personalizationScore');
    if (personalizationScore) {
        const score = 75 + Math.floor(Math.random() * 20);
        personalizationScore.textContent = `${score}%`;
    }
    
    // Demand Prediction
    const demandPrediction = document.getElementById('demandPrediction');
    if (demandPrediction && bookingState.selectedShowtime) {
        demandPrediction.textContent = bookingState.selectedShowtime.demand.toUpperCase();
    }
    
    // Seat Quality Score
    const seatQualityScore = document.getElementById('seatQualityScore');
    if (seatQualityScore && bookingState.selectedSeats.length > 0) {
        let avgRating = 0;
        bookingState.selectedSeats.forEach(seatId => {
            const seat = document.querySelector(`[data-seat-id="${seatId}"]`);
            if (seat) {
                const tooltip = seat.querySelector('.seat-tooltip');
                if (tooltip) {
                    const rating = parseFloat(tooltip.textContent.match(/(\d+\.?\d*)/)[1]);
                    avgRating += rating;
                }
            }
        });
        avgRating = (avgRating / bookingState.selectedSeats.length).toFixed(1);
        seatQualityScore.textContent = `${avgRating}/10`;
    } else if (seatQualityScore) {
        seatQualityScore.textContent = '-';
    }
    
    // Similar Users
    const similarUsers = document.getElementById('similarUsers');
    if (similarUsers) {
        const count = 300 + Math.floor(Math.random() * 200);
        similarUsers.textContent = `${count} people`;
    }
}

function toggleAIPanel() {
    const panel = document.getElementById('aiDemoPanel');
    if (panel) {
        panel.classList.toggle('active');
    }
}

// ============================================
// POST-BOOKING ACTIONS
// ============================================
function rateRecommendation() {
    const rating = prompt('Rate this AI recommendation (1-5 stars):');
    if (rating) {
        alert(`Thank you for your feedback! Your rating helps improve our AI.`);
    }
}

function setAlerts() {
    alert('Alerts set! We\'ll notify you about similar movies using our AI recommendations.');
}

function shareExperience() {
    const text = `Just booked ${bookingState.selectedMovie} tickets using Seamless Cinema's AI features! 🎬✨`;
    if (navigator.share) {
        navigator.share({
            title: 'Seamless Cinema Booking',
            text: text
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(text);
        alert('Booking details copied to clipboard!');
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function showLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.classList.add('active');
    }
}

function hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.classList.remove('active');
    }
}

// Initialize AI insights on page load
setInterval(updateAIInsights, 2000);

