const API_URL = "https://remotive.com/api/remote-jobs";

let allJobs = [];

async function fetchJobs() {
  try {
    const response = await axios.get(API_URL);
    allJobs = response.data.jobs; // jobs are inside 'jobs' key
    displayJobs(allJobs);
  } catch (error) {
    console.error("Error fetching jobs:", error);
  }
}

function displayJobs(jobs) {
  const container = document.getElementById("jobsContainer");
  container.innerHTML = "";

  if (jobs.length === 0) {
    container.innerHTML = "<p>No jobs found.</p>";
    return;
  }

  jobs.forEach(job => {
    const jobCard = document.createElement("div");
    jobCard.classList.add("job-card");

    jobCard.innerHTML = `
      <h3>${job.title}</h3>
      <p><strong>Company:</strong> ${job.company_name}</p>
      <p><strong>Location:</strong> ${job.candidate_required_location}</p>
      <a href="${job.url}" target="_blank">Apply Here</a>
    `;

    container.appendChild(jobCard);
  });
}

function filterJobs() {
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  const filtered = allJobs.filter(job =>
    job.title.toLowerCase().includes(keyword) ||
    job.company_name.toLowerCase().includes(keyword) ||
    job.candidate_required_location.toLowerCase().includes(keyword)
  );
  displayJobs(filtered);
}

document.getElementById("searchBtn").addEventListener("click", filterJobs);

fetchJobs();
