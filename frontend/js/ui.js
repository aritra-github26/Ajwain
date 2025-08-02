// UI Utility Functions
class UIManager {
    constructor() {
        this.currentView = 'dashboard';
        this.currentProject = null;
        this.currentSprint = null;
    }

    // View Management
    switchView(viewName) {
        // Hide all views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });

        // Show selected view
        const targetView = document.getElementById(`${viewName}-view`);
        if (targetView) {
            targetView.classList.add('active');
        }

        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        const activeBtn = document.querySelector(`[data-view="${viewName}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }

        this.currentView = viewName;
    }

    // Modal Management
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('show');
            modal.style.display = 'flex';
        }
    }

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('show');
            modal.style.display = 'none';
        }
    }

    // Notification System
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;

        // Add notification styles if not present
        if (!document.querySelector('#notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: white;
                    border-radius: 8px;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
                    z-index: 1001;
                    animation: slideInRight 0.3s ease;
                }
                .notification.success { border-left: 4px solid #28a745; }
                .notification.error { border-left: 4px solid #dc3545; }
                .notification.warning { border-left: 4px solid #ffc107; }
                .notification.info { border-left: 4px solid #17a2b8; }
                .notification-content {
                    padding: 1rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 1rem;
                }
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(styles);
        }

        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }

    // Loading States
    showLoading(element) {
        const loader = document.createElement('div');
        loader.className = 'loading-overlay';
        loader.innerHTML = '<div class="loading"></div>';
        element.style.position = 'relative';
        element.appendChild(loader);
    }

    hideLoading(element) {
        const loader = element.querySelector('.loading-overlay');
        if (loader) {
            loader.remove();
        }
    }

    // Form Utilities
    getFormData(formElement) {
        const formData = new FormData(formElement);
        const data = {};
        
        for (let [key, value] of formData.entries()) {
            // Convert empty strings to null
            if (value === '') {
                data[key] = null;
            } else if (key.includes('_id') || key === 'story_points') {
                // Convert ID fields and story points to integers
                data[key] = value ? parseInt(value) : null;
            } else {
                data[key] = value;
            }
        }
        
        return data;
    }

    resetForm(formElement) {
        formElement.reset();
        // Clear any validation states
        formElement.querySelectorAll('.error').forEach(el => {
            el.classList.remove('error');
        });
    }

    // Project Management
    setCurrentProject(project) {
        this.currentProject = project;
        const selector = document.getElementById('currentProject');
        if (selector && project) {
            selector.value = project.id;
        }
        this.updateProjectDependentElements();
    }

    updateProjectDependentElements() {
        const project = this.currentProject;
        
        // Update modal hidden fields
        const projectIdFields = document.querySelectorAll('#itemProjectId, #sprintProjectId');
        projectIdFields.forEach(field => {
            if (field && project) {
                field.value = project.id;
            }
        });

        // Update quick action buttons state
        const quickActionBtns = document.querySelectorAll('.sidebar-btn');
        quickActionBtns.forEach(btn => {
            btn.disabled = !project;
        });
    }

    // Work Item Rendering
    renderWorkItemCard(item) {
        return `
            <div class="work-item-card" onclick="showItemDetails(${item.id})" data-item-id="${item.id}">
                <div class="item-key">${item.key}</div>
                <div class="item-title">${item.title}</div>
                <div class="item-meta">
                    <span class="item-type ${item.item_type}">${apiUtils.formatItemType(item.item_type)}</span>
                    <span class="priority-badge ${item.priority}">${apiUtils.capitalizeFirst(item.priority)}</span>
                    ${item.story_points ? `<span class="story-points">${item.story_points} SP</span>` : ''}
                </div>
                ${item.assignee ? `<div class="assignee">👤 ${item.assignee}</div>` : ''}
            </div>
        `;
    }

    // Project Card Rendering
    renderProjectCard(project) {
        return `
            <div class="project-card" onclick="selectProject(${project.id})">
                <h3>${project.name}</h3>
                <div class="project-key">${project.key}</div>
                <p>${project.description || 'No description provided'}</p>
                <div class="project-meta">
                    <small>Created: ${apiUtils.formatDate(project.created_at)}</small>
                </div>
            </div>
        `;
    }

    // Sprint Card Rendering
    renderSprintCard(sprint) {
        return `
            <div class="sprint-card">
                <div class="sprint-header">
                    <h3>${sprint.name}</h3>
                    <span class="sprint-status ${sprint.status}">${apiUtils.capitalizeFirst(sprint.status)}</span>
                </div>
                <p>${sprint.goal || 'No goal specified'}</p>
                <div class="sprint-dates">
                    <div><strong>Start:</strong> ${apiUtils.formatDate(sprint.start_date)}</div>
                    <div><strong>End:</strong> ${apiUtils.formatDate(sprint.end_date)}</div>
                </div>
                <div class="sprint-actions">
                    <button class="btn btn-primary" onclick="viewSprintBoard(${sprint.id})">
                        <i class="fas fa-columns"></i> View Board
                    </button>
                    ${sprint.status === 'planned' ? 
                        `<button class="btn btn-secondary" onclick="startSprint(${sprint.id})">
                            <i class="fas fa-play"></i> Start Sprint
                        </button>` : ''
                    }
                    ${sprint.status === 'active' ? 
                        `<button class="btn btn-secondary" onclick="completeSprint(${sprint.id})">
                            <i class="fas fa-check"></i> Complete Sprint
                        </button>` : ''
                    }
                </div>
            </div>
        `;
    }

    // Tree Structure Rendering
    renderTreeStructure(items, parentId = null, level = 0) {
        const filteredItems = items.filter(item => item.parent_id === parentId);
        let html = '';

        filteredItems.forEach(item => {
            const children = items.filter(child => child.parent_id === item.id);
            const hasChildren = children.length > 0;
            
            html += `
                <div class="tree-item" style="margin-left: ${level * 1.5}rem;">
                    <div class="tree-item-content">
                        ${hasChildren ? 
                            `<button class="tree-toggle" onclick="toggleTreeItem(this)">
                                <i class="fas fa-chevron-down"></i>
                            </button>` : 
                            '<span class="tree-spacer" style="width: 16px; display: inline-block;"></span>'
                        }
                        <div class="tree-item-info">
                            <span class="item-type-icon">
                                <i class="${apiUtils.getItemTypeIcon(item.item_type)}"></i>
                            </span>
                            <span class="item-key">${item.key}</span>
                            <span class="item-title">${item.title}</span>
                            <span class="item-status status-${item.status}">${apiUtils.capitalizeFirst(item.status)}</span>
                        </div>
                    </div>
                    ${hasChildren ? 
                        `<div class="tree-children">
                            ${this.renderTreeStructure(items, item.id, level + 1)}
                        </div>` : ''
                    }
                </div>
            `;
        });

        return html;
    }

    // Update counters
    updateItemCounters() {
        if (!this.currentProject) return;

        api.getWorkItemsByProject(this.currentProject.id)
            .then(items => {
                const epics = items.filter(item => item.item_type === 'epic').length;
                const stories = items.filter(item => item.item_type === 'story').length;
                const tasks = items.filter(item => item.item_type === 'task').length;

                document.getElementById('epicsCount').textContent = epics;
                document.getElementById('storiesCount').textContent = stories;
                document.getElementById('tasksCount').textContent = tasks;
            })
            .catch(error => {
                console.error('Error updating counters:', error);
            });

        api.getSprintsByProject(this.currentProject.id)
            .then(sprints => {
                document.getElementById('sprintsCount').textContent = sprints.length;
            })
            .catch(error => {
                console.error('Error updating sprint counter:', error);
            });
    }
}

// Create global UI manager instance
window.ui = new UIManager();

// Tree toggle functionality
window.toggleTreeItem = function(button) {
    const icon = button.querySelector('i');
    const treeItem = button.closest('.tree-item');
    const children = treeItem.querySelector('.tree-children');
    
    if (children) {
        const isExpanded = !children.style.display || children.style.display !== 'none';
        children.style.display = isExpanded ? 'none' : 'block';
        icon.className = isExpanded ? 'fas fa-chevron-right' : 'fas fa-chevron-down';
    }
};

// Add loading overlay styles
const loadingStyles = document.createElement('style');
loadingStyles.textContent = `
    .loading-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(255, 255, 255, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 100;
    }
`;
document.head.appendChild(loadingStyles);
