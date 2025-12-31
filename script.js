const form = document.getElementById('feedbackForm');
const emojis = document.getElementById('emojis');
const ratingText = document.getElementById('rating-text');
const feedbackForm = document.getElementById('feedback-form');
const thankYouScreen = document.getElementById('thank-you');
const newFeedbackBtn = document.getElementById('new-feedback');

let selectedRating = 0;

emojis.addEventListener('click', (e) => {
    const emoji = e.target.closest('span');
    if (emoji && emoji.dataset.rating) {
        // Remove active from all
        emojis.querySelectorAll('span').forEach(span => span.classList.remove('active'));
        // Add active to clicked
        emoji.classList.add('active');
        selectedRating = parseInt(emoji.dataset.rating);
        
        const ratings = ['Very Poor', 'Poor', 'Average', 'Good', 'Excellent'];
        ratingText.textContent = ratings[selectedRating - 1];
    }
});

// Form Submit 
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    if (selectedRating === 0) {
        alert('Please select a rating first! 😊');
        return;
    }
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        rating: selectedRating,
        message: document.getElementById('message').value,
        timestamp: new Date().toLocaleString('en-IN')
    };
    
    console.log('Feedback submitted:', formData); // Check console
    
    // Hide form
    feedbackForm.style.display = 'none';
    thankYouScreen.classList.remove('hidden');
    
    // Reset form
    form.reset();
    selectedRating = 0;
    emojis.querySelectorAll('span').forEach(span => span.classList.remove('active'));
    ratingText.textContent = 'Select your rating';
});

newFeedbackBtn.addEventListener('click', () => {
    thankYouScreen.classList.add('hidden');
    feedbackForm.style.display = 'block';
});