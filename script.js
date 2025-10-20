// Smooth scroll for navbar links
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function(e){
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        // target.scrollIntoView({ behavior: 'smooth' });
    });
});


<script>
document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
</script>









// Search Jobs button click demo
document.querySelector('.search-btn').addEventListener('click', () => {
    alert('Redirecting to job search page...');
});

function openModal(type) {
  document.getElementById('authModal').style.display = 'block';
  const modalTitle = document.getElementById('modalTitle');
  const submitBtn = document.getElementById('submitBtn');
}

// if(type === 'login') {
//     modalTitle.innerText = 'Login';
//     submitBtn.innerText = 'Login';
//   } else {
//     modalTitle.innerText = 'Sign Up';
//     submitBtn.innerText = 'Sign Up';
// }



function closeModal() {
  document.getElementById('authModal').style.display = 'none';
}

// Close modal if clicked outside
window.onclick = function(event) {
  const modal = document.getElementById('authModal');
  if (event.target == modal) {
    modal.style.display ="none";
 }
}

// Favorite Jobs
const favButtons = document.querySelectorAll('.favorite-btn');
favButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    alert(btn.classList.contains('active') ? "Added to Favorites!" : "Removed from Favorites");
 });
});

