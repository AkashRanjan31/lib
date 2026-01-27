// Student data storage
let students = JSON.parse(localStorage.getItem('students')) || [];

// DOM elements
const studentForm = document.getElementById('studentForm');
const studentTableBody = document.getElementById('studentTableBody');
const searchInput = document.getElementById('search');
const cancelBtn = document.getElementById('cancelBtn');

// Initialize the application
function init() {
    checkAuthentication();
    displayUserProfile();
    displayStudents();
    setupEventListeners();
}

// Set up event listeners
function setupEventListeners() {
    studentForm.addEventListener('submit', handleFormSubmit);
    searchInput.addEventListener('input', handleSearch);
    cancelBtn.addEventListener('click', resetForm);
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    const studentId = document.getElementById('studentId').value;
    const name = document.getElementById('name').value;
    const id = document.getElementById('id').value;
    const email = document.getElementById('email').value;
    const enrollmentDate = document.getElementById('enrollmentDate').value;
    
    if (studentId) {
        // Edit existing student
        updateStudent(studentId, { name, id, email, enrollmentDate });
    } else {
        // Add new student
        addStudent({ name, id, email, enrollmentDate });
    }
    
    resetForm();
    displayStudents();
}

// Add a new student
function addStudent(studentData) {
    const student = {
        id: Date.now().toString(),
        ...studentData
    };
    students.push(student);
    saveStudents();
}

// Update an existing student
function updateStudent(studentId, updatedData) {
    const index = students.findIndex(student => student.id === studentId);
    if (index !== -1) {
        students[index] = { ...students[index], ...updatedData };
        saveStudents();
    }
}

// Delete a student
function deleteStudent(studentId) {
    students = students.filter(student => student.id !== studentId);
    saveStudents();
    displayStudents();
}

// Edit a student
function editStudent(studentId) {
    const student = students.find(student => student.id === studentId);
    if (student) {
        document.getElementById('studentId').value = student.id;
        document.getElementById('name').value = student.name;
        document.getElementById('id').value = student.id;
        document.getElementById('email').value = student.email;
        document.getElementById('enrollmentDate').value = student.enrollmentDate;
    }
}

// Display students in the table
function displayStudents(filteredStudents = students) {
    // Sort students alphabetically by name
    const sortedStudents = [...filteredStudents].sort((a, b) => a.name.localeCompare(b.name));
    studentTableBody.innerHTML = '';

    sortedStudents.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${student.email}</td>
            <td>${student.enrollmentDate}</td>
            <td>
                <button class="action-btn" onclick="editStudent('${student.id}')">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteStudent('${student.id}')">Delete</button>
            </td>
        `;
        studentTableBody.appendChild(row);
    });
}

// Handle search functionality
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    const filteredStudents = students.filter(student => 
        student.name.toLowerCase().includes(searchTerm) || 
        student.id.toLowerCase().includes(searchTerm)
    );
    displayStudents(filteredStudents);
}

// Reset the form
function resetForm() {
    studentForm.reset();
    document.getElementById('studentId').value = '';
}

// Save students to localStorage
function saveStudents() {
    localStorage.setItem('students', JSON.stringify(students));
}

// Check if user is authenticated
function checkAuthentication() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = 'login.html';
    }
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

// Display user profile information
function displayUserProfile() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        document.getElementById('userName').textContent = currentUser.username;
        document.getElementById('userSeatNo').textContent = currentUser.seatNumber;
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', init);

// Add logout event listener
document.getElementById('logoutBtn').addEventListener('click', logout);
