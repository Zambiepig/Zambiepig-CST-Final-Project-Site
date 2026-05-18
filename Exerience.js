/* ===================================================
   Devon Smith Jr.
   MOC GYM — Experience.js
   Features: Image Carousel, Doomsday Clock, Goal Progress Tracker
   =================================================== */

/* ============================================================
   PROGRESS TRACKER
   ============================================================ */

// Variables for goal targets
var goalTargets = {
  workout: 20,
  run: 50,
  hyd: 30
};

// Function: update a progress bar
function updateProgressBar(key) {
  var slider   = document.getElementById(key + 'Progress');
  var bar      = document.getElementById(key + 'Bar');
  var valSpan  = document.getElementById(key + 'Val');
  var pctSpan  = document.getElementById(key + 'Pct');
  var maxSpan  = document.getElementById(key + 'Max');

  if (!slider || !bar) return;

  var current = parseInt(slider.value, 10);
  var goal    = goalTargets[key];
  var pct     = Math.min(Math.round((current / goal) * 100), 100);

  // DOM manipulation: update text and bar width
  bar.style.width     = pct + '%';
  if (valSpan)  valSpan.textContent  = current;
  if (maxSpan)  maxSpan.textContent  = goal;
  if (pctSpan)  pctSpan.textContent  = pct + '%';

  // Selection statement: color-code the bar by completion
  if (pct >= 100) {
    bar.style.background = 'linear-gradient(90deg, #27ae60, #2ecc71)';
  } else if (pct >= 60) {
    bar.style.background = 'linear-gradient(90deg, #d35400, #f4a228)';
  } else {
    bar.style.background = 'linear-gradient(90deg, var(--red-dark), var(--red))';
  }

  // Update the slider fill background
  var pctFill = Math.min((current / slider.max) * 100, 100);
  slider.style.background =
    'linear-gradient(to right, var(--red) 0%, var(--red) ' + pctFill + '%, #2a2a2a ' + pctFill + '%, #2a2a2a 100%)';
}

// Function: update a specific goal target (called from inline onclick)
function updateGoal(key) {
  var inputEl  = document.getElementById(key + 'Goal');
  var display  = document.getElementById(key + 'GoalDisplay');
  var slider   = document.getElementById(key + 'Progress');

  if (!inputEl) return;

  var newGoal = parseInt(inputEl.value, 10);

  // Validation: if/else
  if (isNaN(newGoal) || newGoal < 1) {
    alert('Please enter a valid goal value.');
    return;
  }

  goalTargets[key] = newGoal;

  if (display) display.textContent = newGoal;
  if (slider)  slider.setAttribute('max', newGoal);

  updateProgressBar(key);
}

function initGoalTrackers() {
  var trackerKeys = ['workout', 'run', 'hyd'];

  // Loop through each tracker and attach event listeners
  for (var i = 0; i < trackerKeys.length; i++) {
    (function(key) {
      var slider = document.getElementById(key + 'Progress');
      if (!slider) return;

      slider.addEventListener('input', function() {
        updateProgressBar(key);
      });

      updateProgressBar(key); // init
    })(trackerKeys[i]);
  }
}

/* ============================================================
  IMAGE CAROUSEL
   ============================================================ */

// Variables for carousel state
var carouselCurrentIndex = 0;
var carouselTotal = 0;
var carouselAutoTimer = null;
var CAROUSEL_AUTO_DELAY = 5000; // ms

function initCarousel() {
  var track  = document.getElementById('carouselTrack');
  var prevBtn = document.getElementById('carouselPrev');
  var nextBtn = document.getElementById('carouselNext');
  var dotsContainer = document.getElementById('carouselDots');

  if (!track) return;

  var slides = track.querySelectorAll('.carousel-slide');
  carouselTotal = slides.length;

  if (carouselTotal === 0) return;

  // Build dots using a for loop
  for (var i = 0; i < carouselTotal; i++) {
    var dot = document.createElement('button');
    dot.classList.add('carousel-dot');
    dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
    dot.dataset.index = i;
    if (i === 0) dot.classList.add('active');
    dotsContainer.appendChild(dot);
  }

  // Function: go to a specific slide
  function goToSlide(index) {
    // Wrap around using modulo
    if (index < 0) {
      carouselCurrentIndex = carouselTotal - 1;
    } else if (index >= carouselTotal) {
      carouselCurrentIndex = 0;
    } else {
      carouselCurrentIndex = index;
    }

    // Move track
    track.style.transform = 'translateX(-' + (carouselCurrentIndex * 100) + '%)';

    // Update dots
    var dots = dotsContainer.querySelectorAll('.carousel-dot');
    for (var d = 0; d < dots.length; d++) {
      dots[d].classList.remove('active');
    }
    if (dots[carouselCurrentIndex]) {
      dots[carouselCurrentIndex].classList.add('active');
    }
  }

  // Event: next and prev buttons
  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      resetAutoplay();
      goToSlide(carouselCurrentIndex + 1);
    });
  }
  if (prevBtn) {
    prevBtn.addEventListener('click', function() {
      resetAutoplay();
      goToSlide(carouselCurrentIndex - 1);
    });
  }

  // Event: dot clicks
  dotsContainer.addEventListener('click', function(e) {
    var dot = e.target.closest('.carousel-dot');
    if (!dot) return;
    resetAutoplay();
    goToSlide(parseInt(dot.dataset.index));
  });

  // Autoplay
  function startAutoplay() {
    carouselAutoTimer = setInterval(function() {
      goToSlide(carouselCurrentIndex + 1);
    }, CAROUSEL_AUTO_DELAY);
  }

  function resetAutoplay() {
    clearInterval(carouselAutoTimer);
    startAutoplay();
  }

  // Touch/swipe support
  var touchStartX = 0;
  var carouselEl = document.querySelector('.carousel-track-container');
  if (carouselEl) {
    carouselEl.addEventListener('touchstart', function(e) {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    carouselEl.addEventListener('touchend', function(e) {
      var diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          goToSlide(carouselCurrentIndex + 1);
        } else {
          goToSlide(carouselCurrentIndex - 1);
        }
        resetAutoplay();
      }
    }, { passive: true });
  }

  startAutoplay();
}


/* ============================================================
   DOOMSDAY CLOCK
   ============================================================ */

function initCountdown() {
  var daysEl    = document.getElementById('cdDays');
  var hoursEl   = document.getElementById('cdHours');
  var minutesEl = document.getElementById('cdMinutes');
  var secondsEl = document.getElementById('cdSeconds');
  var labelEl   = document.getElementById('countdownLabel');

  if (!daysEl) return;

  // Target date: 45 days from today
  var targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 45);
  targetDate.setHours(23, 59, 59, 0);

  function padTwo(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function updateCountdown() {
    var now  = new Date();
    var diff = targetDate - now;

    if (diff <= 0) {
      // Event has passed
      daysEl.textContent    = '00';
      hoursEl.textContent   = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      if (labelEl) labelEl.textContent = 'Registration Has Closed';
      return;
    }

    // Calculate units
    var totalSeconds = Math.floor(diff / 1000);
    var days    = Math.floor(totalSeconds / 86400);
    var hours   = Math.floor((totalSeconds % 86400) / 3600);
    var minutes = Math.floor((totalSeconds % 3600) / 60);
    var seconds = totalSeconds % 60;

    // Use selection statement to add urgency styling
    if (days < 3) {
      daysEl.style.color = 'var(--red)';
    } else {
      daysEl.style.color = 'var(--white)';
    }

    daysEl.textContent    = padTwo(days);
    hoursEl.textContent   = padTwo(hours);
    minutesEl.textContent = padTwo(minutes);
    secondsEl.textContent = padTwo(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}


/* ============================================================
   INIT — all creativity features
   ============================================================ */
document.addEventListener('DOMContentLoaded', function() {
  initGoalTrackers();
  initCarousel();
  initCountdown();
});