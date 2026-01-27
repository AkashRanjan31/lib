document.addEventListener('DOMContentLoaded', function() {
    loadDashboard();
    setupNavigation();
});

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            showSection(section);
        });
    });
}

function showSection(sectionName) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.style.display = 'none');

    const activeSection = document.getElementById(sectionName);
    if (activeSection) {
        activeSection.style.display = 'block';
    }

    // Update active nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');
}

async function loadDashboard() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    // Load user profile
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userEmail').textContent = user.email;
    document.getElementById('dateOfJoining').textContent = new Date(user.dateOfJoining).toLocaleDateString();
    document.getElementById('seatNumber').textContent = user.seatNumber || 'Not assigned';
    document.getElementById('membershipStatus').textContent = user.membershipStatus;

    // Load dashboard data
    await Promise.all([
        loadPayments(),
        loadSeats(),
        loadAttendance()
    ]);

    // Show dashboard by default
    showSection('dashboard');
}

async function loadPayments() {
    try {
        const response = await fetch(`${API_BASE_URL}/payments`, {
            headers: getAuthHeaders()
        });
        const payments = await response.json();

        const paymentStatus = payments.find(p => p.status === 'unpaid') ? 'Unpaid' : 'Paid';
        document.getElementById('paymentStatus').textContent = paymentStatus;

        const paymentHistory = document.getElementById('paymentHistory');
        paymentHistory.innerHTML = payments.map(payment => `
            <tr>
                <td>${payment.month} ${payment.year}</td>
                <td>$${payment.amount}</td>
                <td>${payment.status}</td>
                <td>${payment.dueDate ? new Date(payment.dueDate).toLocaleDateString() : 'N/A'}</td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Error loading payments:', error);
    }
}

async function loadSeats() {
    try {
        const response = await fetch(`${API_BASE_URL}/seats`, {
            headers: getAuthHeaders()
        });
        const seats = await response.json();

        const totalSeats = seats.length;
        const availableSeats = seats.filter(seat => !seat.isBooked).length;
        const bookedSeats = totalSeats - availableSeats;

        document.getElementById('totalSeats').textContent = totalSeats;
        document.getElementById('availableSeats').textContent = availableSeats;
        document.getElementById('bookedSeats').textContent = bookedSeats;

        const seatsContainer = document.getElementById('seatsContainer');
        seatsContainer.innerHTML = seats.map(seat => `
            <div class="seat ${seat.isBooked ? 'booked' : 'available'} ${seat.bookedBy === JSON.parse(localStorage.getItem('user')).id ? 'my-seat' : ''}"
                 onclick="toggleSeat('${seat._id}', ${seat.isBooked})">
                ${seat.seatNumber}
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading seats:', error);
    }
}

async function loadAttendance() {
    try {
        // Display today's date
        const today = new Date();
        document.getElementById('todayDate').textContent = today.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const response = await fetch(`${API_BASE_URL}/attendance`, {
            headers: getAuthHeaders()
        });
        const attendance = await response.json();

        const attendanceRecords = document.getElementById('attendanceRecords');
        attendanceRecords.innerHTML = attendance.map(record => `
            <tr>
                <td>${new Date(record.date).toLocaleDateString()}</td>
                <td>${record.status}</td>
            </tr>
        `).join('');

        const todayAttendance = attendance.find(record =>
            new Date(record.date).toDateString() === new Date().toDateString()
        );
        document.getElementById('todayAttendance').textContent = todayAttendance ? todayAttendance.status : 'Not marked';

        // Update attendance status display
        updateAttendanceStatus(todayAttendance);
    } catch (error) {
        console.error('Error loading attendance:', error);
    }
}

function updateAttendanceStatus(todayAttendance) {
    const statusElement = document.getElementById('attendanceStatus');
    if (todayAttendance) {
        statusElement.className = `alert alert-${todayAttendance.status === 'present' ? 'success' : 'warning'}`;
        statusElement.textContent = `Today's attendance marked as: ${todayAttendance.status.charAt(0).toUpperCase() + todayAttendance.status.slice(1)}`;
        statusElement.style.display = 'block';
    } else {
        statusElement.style.display = 'none';
    }
}

async function toggleSeat(seatId, isBooked) {
    try {
        const url = isBooked ? `${API_BASE_URL}/seats/${seatId}/release` : `${API_BASE_URL}/seats/${seatId}/book`;
        const response = await fetch(url, {
            method: 'POST',
            headers: getAuthHeaders()
        });

        if (response.ok) {
            loadSeats(); // Reload seats
        } else {
            const error = await response.json();
            alert(error.message);
        }
    } catch (error) {
        console.error('Error toggling seat:', error);
    }
}

async function markAttendance(status) {
    try {
        const response = await fetch(`${API_BASE_URL}/attendance`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({
                date: new Date().toISOString().split('T')[0],
                status
            })
        });

        if (response.ok) {
            loadAttendance(); // Reload attendance
        } else {
            const error = await response.json();
            alert(error.message);
        }
    } catch (error) {
        console.error('Error marking attendance:', error);
    }
}
