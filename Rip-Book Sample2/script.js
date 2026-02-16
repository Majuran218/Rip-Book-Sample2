// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Modal functionality
    const createBtn = document.querySelector('.btn-create');
    const modal = document.getElementById('create-memorial-modal');
    const closeModal = document.querySelector('.close-modal');
    
    createBtn.addEventListener('click', () => {
        modal.style.display = 'flex';
    });
    
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Form submission
    const memorialForm = document.getElementById('memorial-form');
    memorialForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const memorialData = Object.fromEntries(formData.entries());
        
        // In a real app, you would send this to the PHP backend
        console.log('Memorial data to be saved:', memorialData);
        
        // For now, we'll just add it to the page
        addMemorialToPage(memorialData);
        
        // Reset form and close modal
        memorialForm.reset();
        modal.style.display = 'none';
        
        alert('Memorial created successfully! In a real app, this would be saved to the database.');
    });
    
    // Populate country filter (simplified list)
    const countryFilter = document.getElementById('country-filter');
    const countries = ['USA', 'Canada', 'UK', 'Germany', 'France', 'India', 'Australia', 'Japan', 'Brazil', 'Sri Lanka', 'South Africa'];
    
    countries.forEach(country => {
        const option = document.createElement('option');
        option.value = country;
        option.textContent = country;
        countryFilter.appendChild(option);
    });
    
    // Initial memorial data
    const initialMemorials = [
        {
            type: 'birthday',
            name: 'Mrs Nageswary Karthigesu',
            birthYear: 1936,
            passingYear: 2025,
            country: 'Sri Lanka / Germany',
            message: 'Remembering her on what would have been her birthday. Always in our hearts.',
            photo: 'placeholder1.jpg'
        },
        {
            type: 'rip',
            name: 'John Abraham',
            birthYear: 1950,
            passingYear: 2024,
            country: 'USA',
            message: 'A beloved father and friend who touched many lives.',
            photo: 'placeholder2.jpg'
        },
        {
            type: 'birthday',
            name: 'Maria Gonzalez',
            birthYear: 1975,
            passingYear: 2023,
            country: 'Mexico',
            message: 'Celebrating your life today and always. We miss you dearly.',
            photo: 'placeholder3.jpg'
        }
    ];
    
    // Render initial memorials
    initialMemorials.forEach(memorial => {
        addMemorialToPage(memorial);
    });
    
    // Filter functionality
    countryFilter.addEventListener('change', filterMemorials);
    document.getElementById('search-tribute').addEventListener('input', filterMemorials);
    
    function filterMemorials() {
        const selectedCountry = countryFilter.value.toLowerCase();
        const searchQuery = document.getElementById('search-tribute').value.toLowerCase();
        const allCards = document.querySelectorAll('.memorial-card');
        
        allCards.forEach(card => {
            const country = card.querySelector('.memorial-country').textContent.toLowerCase();
            const name = card.querySelector('.memorial-name').textContent.toLowerCase();
            
            const countryMatch = !selectedCountry || country.includes(selectedCountry);
            const nameMatch = !searchQuery || name.includes(searchQuery);
            
            card.style.display = (countryMatch && nameMatch) ? 'block' : 'none';
        });
    }
    
    function addMemorialToPage(memorial) {
        const container = memorial.type === 'birthday' 
            ? document.getElementById('birthday-memorials-container')
            : document.getElementById('global-tributes-container');
        
        const card = document.createElement('div');
        card.className = 'memorial-card';
        card.dataset.country = memorial.country;
        card.dataset.name = memorial.name;
        
        const datesText = memorial.birthYear && memorial.passingYear 
            ? `${memorial.birthYear} - ${memorial.passingYear}`
            : 'Dates not specified';
        
        card.innerHTML = `
            <img src="https://via.placeholder.com/300x200/cccccc/969696?text=${encodeURIComponent(memorial.name.split(' ')[0])}" 
                 alt="${memorial.name}" class="memorial-photo">
            <div class="memorial-content">
                <h3 class="memorial-name">${memorial.name}</h3>
                <div class="memorial-dates"><i class="far fa-calendar"></i> ${datesText}</div>
                <div class="memorial-country"><i class="fas fa-map-marker-alt"></i> ${memorial.country}</div>
                <p class="memorial-message">"${memorial.message}"</p>
                <div class="memorial-footer">
                    <span class="memorial-type">${memorial.type === 'birthday' ? 'Birthday Memorial' : 'Global Tribute'}</span>
                </div>
            </div>
        `;
        
        container.prepend(card);
    }
});