// Check if user is authenticated
function checkAuthentication() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = 'login.html';
    }
    return JSON.parse(currentUser);
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

// Display profile information
function displayProfile() {
    const user = checkAuthentication();
    const profileInfo = document.getElementById('profileInfo');
    
    profileInfo.innerHTML = `
        <p><strong>Name:</strong> ${user.username}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Seat Number:</strong> ${user.seatNumber}</p>
        <p><strong>Date of Joining:</strong> ${user.dateOfJoining}</p>
        <p><strong>Membership Expires:</strong> ${user.membershipExpiry}</p>
    `;
}

// Initialize the profile page
document.addEventListener('DOMContentLoaded', function() {
    displayProfile();
    document.getElementById('logoutBtn').addEventListener('click', logout);
});
