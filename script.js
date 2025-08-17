// Study Tracker Application
class StudyTracker {
    constructor() {
        this.subjects = this.loadSubjects();
        this.currentTheme = this.loadTheme();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.applyTheme();
        this.updateDashboard();
        this.renderSubjects();
    }

    // Theme Management
    loadTheme() {
        return localStorage.getItem('study-tracker-theme') || 'light';
    }

    saveTheme(theme) {
        localStorage.setItem('study-tracker-theme', theme);
    }

    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        this.updateThemeIcon();
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.saveTheme(this.currentTheme);
        this.applyTheme();
    }

    updateThemeIcon() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            const icon = themeToggle.querySelector('i');
            if (this.currentTheme === 'dark') {
                icon.className = 'fas fa-sun';
                themeToggle.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
            } else {
                icon.className = 'fas fa-moon';
                themeToggle.innerHTML = '<i class="fas fa-moon"></i> Dark Mode';
            }
        }
    }

    // Subjects Management
    loadSubjects() {
        const saved = localStorage.getItem('study-tracker-subjects');
        return saved ? JSON.parse(saved) : [];
    }

    saveSubjects() {
        localStorage.setItem('study-tracker-subjects', JSON.stringify(this.subjects));
    }

    addSubject(name, totalChapters, completedChapters = 0) {
        const subject = {
            id: Date.now().toString(),
            name: name.trim(),
            totalChapters: parseInt(totalChapters),
            completedChapters: parseInt(completedChapters),
            createdAt: new Date().toISOString()
        };

        this.subjects.push(subject);
        this.saveSubjects();
        this.updateDashboard();
        this.renderSubjects();
        
        // Show success message
        this.showNotification('Subject added successfully!', 'success');
        
        return subject;
    }

    updateSubject(id, name, totalChapters, completedChapters) {
        const subjectIndex = this.subjects.findIndex(s => s.id === id);
        if (subjectIndex !== -1) {
            this.subjects[subjectIndex] = {
                ...this.subjects[subjectIndex],
                name: name.trim(),
                totalChapters: parseInt(totalChapters),
                completedChapters: parseInt(completedChapters),
                updatedAt: new Date().toISOString()
            };
            
            this.saveSubjects();
            this.updateDashboard();
            this.renderSubjects();
            
            this.showNotification('Subject updated successfully!', 'success');
            return true;
        }
        return false;
    }

    deleteSubject(id) {
        const subjectIndex = this.subjects.findIndex(s => s.id === id);
        if (subjectIndex !== -1) {
            const subjectName = this.subjects[subjectIndex].name;
            this.subjects.splice(subjectIndex, 1);
            this.saveSubjects();
            this.updateDashboard();
            this.renderSubjects();
            
            this.showNotification(`"${subjectName}" deleted successfully!`, 'success');
            return true;
        }
        return false;
    }

    getSubjectById(id) {
        return this.subjects.find(s => s.id === id);
    }

    // Progress Calculations
    calculateProgress(completed, total) {
        if (total === 0) return 0;
        return Math.round((completed / total) * 100);
    }

    getOverallProgress() {
        if (this.subjects.length === 0) return 0;
        
        const totalChapters = this.subjects.reduce((sum, s) => sum + s.totalChapters, 0);
        const completedChapters = this.subjects.reduce((sum, s) => sum + s.completedChapters, 0);
        
        return this.calculateProgress(completedChapters, totalChapters);
    }

    getTotalCompleted() {
        return this.subjects.reduce((sum, s) => sum + s.completedChapters, 0);
    }

    getTotalRemaining() {
        const total = this.subjects.reduce((sum, s) => sum + s.totalChapters, 0);
        const completed = this.getTotalCompleted();
        return total - completed;
    }

    // Dashboard Updates
    updateDashboard() {
        this.updateSummaryCards();
        this.updateOverallProgress();
        this.updateRecentSubjects();
    }

    updateSummaryCards() {
        const totalSubjects = document.getElementById('total-subjects');
        const totalCompleted = document.getElementById('total-completed');
        const totalRemaining = document.getElementById('total-remaining');
        const overallProgress = document.getElementById('overall-progress');

        if (totalSubjects) totalSubjects.textContent = this.subjects.length;
        if (totalCompleted) totalCompleted.textContent = this.getTotalCompleted();
        if (totalRemaining) totalRemaining.textContent = this.getTotalRemaining();
        if (overallProgress) overallProgress.textContent = `${this.getOverallProgress()}%`;
    }

    updateOverallProgress() {
        const progressBar = document.getElementById('overall-progress-bar');
        const progressPercentage = document.getElementById('progress-percentage');
        
        if (progressBar && progressPercentage) {
            const progress = this.getOverallProgress();
            progressBar.style.width = `${progress}%`;
            progressPercentage.textContent = `${progress}%`;
        }
    }

    updateRecentSubjects() {
        const recentGrid = document.getElementById('recent-subjects-grid');
        if (!recentGrid) return;

        if (this.subjects.length === 0) {
            recentGrid.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-plus-circle"></i>
                    <p>No subjects added yet</p>
                    <a href="subjects.html" class="btn btn-primary">Add Your First Subject</a>
                </div>
            `;
            return;
        }

        // Show up to 3 most recent subjects
        const recentSubjects = this.subjects
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 3);

        recentGrid.innerHTML = recentSubjects.map(subject => this.createSubjectCard(subject, true)).join('');
    }

    // Subject Rendering
    renderSubjects() {
        const subjectsContainer = document.getElementById('subjects-container');
        if (!subjectsContainer) return;

        if (this.subjects.length === 0) {
            subjectsContainer.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-book"></i>
                    <p>No subjects added yet</p>
                    <p>Add your first subject above to get started!</p>
                </div>
            `;
            return;
        }

        subjectsContainer.innerHTML = this.subjects.map(subject => this.createSubjectCard(subject, false)).join('');
    }

    createSubjectCard(subject, isCompact = false) {
        const progress = this.calculateProgress(subject.completedChapters, subject.totalChapters);
        const progressColor = progress >= 80 ? 'var(--accent-secondary)' : 
                             progress >= 50 ? 'var(--accent-warning)' : 'var(--accent-primary)';

        if (isCompact) {
            return `
                <div class="subject-card fade-in" data-id="${subject.id}">
                    <div class="subject-header">
                        <div class="subject-name">${subject.name}</div>
                    </div>
                    <div class="subject-progress">
                        <div class="progress-info">
                            <span>${subject.completedChapters}/${subject.totalChapters} chapters</span>
                            <span>${progress}%</span>
                        </div>
                        <div class="subject-progress-bar">
                            <div class="subject-progress-fill" style="width: ${progress}%; background: ${progressColor};"></div>
                        </div>
                    </div>
                </div>
            `;
        }

        return `
            <div class="subject-card fade-in" data-id="${subject.id}">
                <div class="subject-header">
                    <div class="subject-name">${subject.name}</div>
                    <div class="subject-actions">
                        <button class="action-btn edit" onclick="studyTracker.openEditModal('${subject.id}')" title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete" onclick="studyTracker.openDeleteModal('${subject.id}')" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="subject-progress">
                    <div class="progress-info">
                        <span>${subject.completedChapters}/${subject.totalChapters} chapters</span>
                        <span>${progress}%</span>
                    </div>
                    <div class="subject-progress-bar">
                        <div class="subject-progress-fill" style="width: ${progress}%; background: ${progressColor};"></div>
                    </div>
                </div>
            </div>
        `;
    }

    // Modal Management
    openEditModal(subjectId) {
        const subject = this.getSubjectById(subjectId);
        if (!subject) return;

        const modal = document.getElementById('edit-modal');
        const form = document.getElementById('edit-subject-form');
        
        // Populate form fields
        document.getElementById('edit-subject-id').value = subject.id;
        document.getElementById('edit-subject-name').value = subject.name;
        document.getElementById('edit-total-chapters').value = subject.totalChapters;
        document.getElementById('edit-completed-chapters').value = subject.completedChapters;
        
        modal.classList.add('show');
        document.getElementById('edit-subject-name').focus();
    }

    closeEditModal() {
        const modal = document.getElementById('edit-modal');
        modal.classList.remove('show');
        document.getElementById('edit-subject-form').reset();
    }

    openDeleteModal(subjectId) {
        const subject = this.getSubjectById(subjectId);
        if (!subject) return;

        const modal = document.getElementById('delete-modal');
        document.getElementById('delete-subject-name').textContent = subject.name;
        document.getElementById('confirm-delete').onclick = () => {
            this.deleteSubject(subjectId);
            this.closeDeleteModal();
        };
        
        modal.classList.add('show');
    }

    closeDeleteModal() {
        const modal = document.getElementById('delete-modal');
        modal.classList.remove('show');
    }

    // Form Handling
    handleAddSubject(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const name = formData.get('subject-name');
        const totalChapters = formData.get('total-chapters');
        const completedChapters = formData.get('completed-chapters');

        if (!name || !totalChapters) {
            this.showNotification('Please fill in all required fields.', 'error');
            return;
        }

        if (parseInt(completedChapters) > parseInt(totalChapters)) {
            this.showNotification('Completed chapters cannot exceed total chapters.', 'error');
            return;
        }

        this.addSubject(name, totalChapters, completedChapters);
        event.target.reset();
    }

    handleEditSubject(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const id = formData.get('edit-subject-id');
        const name = formData.get('edit-subject-name');
        const totalChapters = formData.get('edit-total-chapters');
        const completedChapters = formData.get('edit-completed-chapters');

        if (!name || !totalChapters) {
            this.showNotification('Please fill in all required fields.', 'error');
            return;
        }

        if (parseInt(completedChapters) > parseInt(totalChapters)) {
            this.showNotification('Completed chapters cannot exceed total chapters.', 'error');
            return;
        }

        if (this.updateSubject(id, name, totalChapters, completedChapters)) {
            this.closeEditModal();
        }
    }

    // Notifications
    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existing = document.querySelector('.notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = `notification notification-${type} fade-in`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;

        // Add notification styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--bg-card);
            color: var(--text-primary);
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: var(--shadow-hover);
            border: 1px solid var(--border-color);
            z-index: 3000;
            max-width: 400px;
            animation: slideIn 0.3s ease-out;
        `;

        document.body.appendChild(notification);

        // Auto-remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Event Listeners Setup
    setupEventListeners() {
        // Theme toggle
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleTheme();
            });
        }

        // Add subject form
        const addForm = document.getElementById('add-subject-form');
        if (addForm) {
            addForm.addEventListener('submit', (e) => this.handleAddSubject(e));
        }

        // Edit subject form
        const editForm = document.getElementById('edit-subject-form');
        if (editForm) {
            editForm.addEventListener('submit', (e) => this.handleEditSubject(e));
        }

        // Modal close buttons
        const closeModal = document.getElementById('close-modal');
        if (closeModal) {
            closeModal.addEventListener('click', () => this.closeEditModal());
        }

        const closeDeleteModal = document.getElementById('close-delete-modal');
        if (closeDeleteModal) {
            closeDeleteModal.addEventListener('click', () => this.closeDeleteModal());
        }

        const cancelEdit = document.getElementById('cancel-edit');
        if (cancelEdit) {
            cancelEdit.addEventListener('click', () => this.closeEditModal());
        }

        const cancelDelete = document.getElementById('cancel-delete');
        if (cancelDelete) {
            cancelDelete.addEventListener('click', () => this.closeDeleteModal());
        }

        // Close modals when clicking outside
        window.addEventListener('click', (e) => {
            const editModal = document.getElementById('edit-modal');
            const deleteModal = document.getElementById('delete-modal');
            
            if (e.target === editModal) this.closeEditModal();
            if (e.target === deleteModal) this.closeDeleteModal();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeEditModal();
                this.closeDeleteModal();
            }
        });
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.studyTracker = new StudyTracker();
});

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification-success i { color: var(--accent-secondary); }
    .notification-error i { color: var(--accent-danger); }
    .notification-info i { color: var(--accent-primary); }
`;
document.head.appendChild(notificationStyles); 