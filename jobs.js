const jobs = [
    {
        title: "Electrician",
        location: "Mumbai, Maharashtra",
        salary: "₹18,000 - ₹25,000",
        experience: "2-5 years",
        applyLink: "https://forms.gle/example1"
    },
    {
        title: "Plumber",
        location: "Pune, Maharashtra",
        salary: "₹15,000 - ₹22,000",
        experience: "1-4 years",
        applyLink: "https://forms.gle/example2"
    },
    {
        title: "Construction Labour",
        location: "Mumbai, Maharashtra",
        salary: "₹12,000 - ₹18,000",
        experience: "0-2 years",
        applyLink: "https://forms.gle/example3"
    },
    {
        title: "Welder",
        location: "Thane, Maharashtra",
        salary: "₹20,000 - ₹30,000",
        experience: "3-7 years",
        applyLink: "https://forms.gle/example4"
    },
    {
        title: "Carpenter",
        location: "Navi Mumbai, Maharashtra",
        salary: "₹16,000 - ₹24,000",
        experience: "2-5 years",
        applyLink: "https://forms.gle/example5"
    },
    {
        title: "Driver (Heavy Vehicle)",
        location: "Mumbai, Maharashtra",
        salary: "₹18,000 - ₹28,000",
        experience: "3-8 years",
        applyLink: "https://forms.gle/example6"
    },
    {
        title: "Mason",
        location: "Pune, Maharashtra",
        salary: "₹15,000 - ₹23,000",
        experience: "2-6 years",
        applyLink: "https://forms.gle/example7"
    },
    {
        title: "Warehouse Helper",
        location: "Mumbai, Maharashtra",
        salary: "₹12,000 - ₹16,000",
        experience: "0-2 years",
        applyLink: "https://forms.gle/example8"
    },
    {
        title: "Machine Operator",
        location: "Thane, Maharashtra",
        salary: "₹14,000 - ₹20,000",
        experience: "1-4 years",
        applyLink: "https://forms.gle/example9"
    },
    {
        title: "Painting Labour",
        location: "Mumbai, Maharashtra",
        salary: "₹13,000 - ₹19,000",
        experience: "1-3 years",
        applyLink: "https://forms.gle/example10"
    },
    {
        title: "AC Technician",
        location: "Pune, Maharashtra",
        salary: "₹18,000 - ₹26,000",
        experience: "2-5 years",
        applyLink: "https://forms.gle/example11"
    },
    {
        title: "General Labour",
        location: "Navi Mumbai, Maharashtra",
        salary: "₹11,000 - ₹15,000",
        experience: "0-1 years",
        applyLink: "https://forms.gle/example12"
    }
];

function renderJobs() {
    const jobsGrid = document.getElementById('jobsGrid');

    if (!jobsGrid) return;

    jobs.forEach(job => {
        const jobCard = document.createElement('div');
        jobCard.className = 'job-card';

        jobCard.innerHTML = `
            <h3 class="job-title">${job.title}</h3>
            <div class="job-details">
                <div class="job-detail-item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                    </svg>
                    <span>${job.location}</span>
                </div>
                <div class="job-detail-item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="12" y1="1" x2="12" y2="23"/>
                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                    </svg>
                    <span>${job.salary}</span>
                </div>
                <div class="job-detail-item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                    </svg>
                    <span>${job.experience}</span>
                </div>
            </div>
            <a href="${job.applyLink}" target="_blank" class="btn btn-primary">Apply Now</a>
        `;

        jobsGrid.appendChild(jobCard);
    });
}

document.addEventListener('DOMContentLoaded', renderJobs);