// Main Application Logic
class JiraCloneApp {
    constructor() {
        this.initializeApp();
        this.bindEvents();
        this.loadInitialData();
    }

    initializeApp() {
        // Initialize UI manager
        ui.switchView('dashboard');
        
        // Set up drag and drop for kanban board
        this.setupDragAndDrop();
    }

    bindEvents() {
        // Navigation events
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const view = e.currentTarget.dataset.view;
                ui.switchView(view);
                this.loadViewData(view);
            });
        });

        // Project selector change
        document.getElementById('currentProject').addEventListener('change', (e) => {
            const projectId = e.target.value;
            if (projectId) {
                this.selectProject(parseInt(projectId));
            }
        });

        // Sprint selector change
        document.getElementById('sprintSelector').addEventListener('change', (e) => {
            const sprintId = e.target.value;
            if (sprintId) {
                this.loadSprintBoard(parseInt(sprintId));
            }
        });

        // Form submissions
        this.bindFormEvents();

        // Modal close events
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                const modalId = e.target.id;
                ui.hideModal(modalId);
            }
        });
    }

    bindFormEvents() {
        // Create project form
        document.getElementById('createProjectForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleCreateProject(e.target);
        });

        // Create work item form
        document.getElementById('createItemForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleCreateWorkItem(e.target);
        });

        // Create sprint form
        document.getElementById('createSprintForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleCreateSprint(e.target);
        });
    }

    async loadInitialData() {
        try {
            await this.loadProjects();
        } catch (error) {
            console.error('Error loading initial data:', error);
            ui.showNotification('Error loading application data', 'error');
        }
    }

    async loadProjects() {
        try {
            const projects = await api.getProjects();
            this.updateProjectSelector(projects);
            this.updateProjectsList(projects);
            
            // Auto-select first project if available
            if (projects.length > 0 && !ui.currentProject) {
                this.selectProject(projects[0].id);
            }
        } catch (error) {
            console.error('Error loading projects:', error);
            ui.showNotification('Error loading projects', 'error');
        }
    }

    updateProjectSelector(projects) {
        const selector = document.getElementById('currentProject');
        selector.innerHTML = '<option value="">Select Project</option>';
        
        projects.forEach(project => {
            const option = document.createElement('option');
            option.value = project.id;
            option.textContent = `${project.name} (${project.key})`;
            selector.appendChild(option);
        });
    }

    updateProjectsList(projects) {
        const container = document.getElementById('projectsList');
        if (!container) return;

        container.innerHTML = projects.map(project => ui.renderProjectCard(project)).join('');
    }

    async selectProject(projectId) {
        try {
            const project = await api.getProject(projectId);
            ui.setCurrentProject(project);
            ui.updateItemCounters();
            
            // Load project-specific data
            await this.loadProjectSprints(projectId);
            
            ui.showNotification(`Selected project: ${project.name}`, 'success');
        } catch (error) {
            console.error('Error selecting project:', error);
            ui.showNotification('Error selecting project', 'error');
        }
    }

    async loadProjectSprints(projectId) {
        try {
            const sprints = await api.getSprintsByProject(projectId);
            this.updateSprintsList(sprints);
            this.updateSprintSelector(sprints);
        } catch (error) {
            console.error('Error loading sprints:', error);
        }
    }

    updateSprintsList(sprints) {
        const container = document.getElementById('sprintsList');
        if (!container) return;

        container.innerHTML = sprints.map(sprint => ui.renderSprintCard(sprint)).join('');
    }

    updateSprintSelector(sprints) {
        const selector = document.getElementById('sprintSelector');
        if (!selector) return;

        selector.innerHTML = '<option value="">Select Sprint</option>';
        
        sprints.forEach(sprint => {
            const option = document.createElement('option');
            option.value = sprint.id;
            option.textContent = sprint.name;
            selector.appendChild(option);
        });
    }

    async loadViewData(viewName) {
        if (!ui.currentProject) return;

        switch (viewName) {
            case 'dashboard':
                ui.updateItemCounters();
                break;
            case 'projects':
                await this.loadProjects();
                break;
            case 'sprints':
                await this.loadProjectSprints(ui.currentProject.id);
                break;
            case 'board':
                const activeSprintId = document.getElementById('sprintSelector').value;
                if (activeSprintId) {
                    await this.loadSprintBoard(parseInt(activeSprintId));
                }
                break;
        }
    }

    async loadSprintBoard(sprintId) {
        try {
            const items = await api.getSprintItems(sprintId);
            this.updateKanbanBoard(items);
            ui.currentSprint = sprintId;
        } catch (error) {
            console.error('Error loading sprint board:', error);
            ui.showNotification('Error loading sprint board', 'error');
        }
    }

    updateKanbanBoard(items) {
        const todoColumn = document.getElementById('todoColumn');
        const inProgressColumn = document.getElementById('inProgressColumn');
        const doneColumn = document.getElementById('doneColumn');

        // Clear columns
        [todoColumn, inProgressColumn, doneColumn].forEach(col => {
            if (col) col.innerHTML = '';
        });

        // Distribute items by status
        const itemsByStatus = {
            todo: items.filter(item => item.status === 'todo'),
            in_progress: items.filter(item => item.status === 'in_progress'),
            done: items.filter(item => item.status === 'done')
        };

        // Render items in columns
        if (todoColumn) {
            todoColumn.innerHTML = itemsByStatus.todo.map(item => ui.renderWorkItemCard(item)).join('');
        }
        if (inProgressColumn) {
            inProgressColumn.innerHTML = itemsByStatus.in_progress.map(item => ui.renderWorkItemCard(item)).join('');
        }
        if (doneColumn) {
            doneColumn.innerHTML = itemsByStatus.done.map(item => ui.renderWorkItemCard(item)).join('');
        }

        // Update counters
        this.updateColumnCounters(itemsByStatus);
    }

    updateColumnCounters(itemsByStatus) {
        const columns = document.querySelectorAll('.kanban-column');
        columns.forEach(column => {
            const status = column.dataset.status;
            const counter = column.querySelector('.item-count');
            if (counter && itemsByStatus[status]) {
                counter.textContent = itemsByStatus[status].length;
            }
        });
    }

    setupDragAndDrop() {
        // This would implement drag and drop functionality for the kanban board
        // For now, we'll use click handlers to move items between columns
    }

    // Form Handlers
    async handleCreateProject(form) {
        try {
            const data = ui.getFormData(form);
            const project = await api.createProject(data);
            
            ui.hideModal('createProjectModal');
            ui.resetForm(form);
            ui.showNotification(`Project "${project.name}" created successfully!`, 'success');
            
            await this.loadProjects();
            this.selectProject(project.id);
        } catch (error) {
            console.error('Error creating project:', error);
            ui.showNotification('Error creating project: ' + error.message, 'error');
        }
    }

    async handleCreateWorkItem(form) {
        try {
            const data = ui.getFormData(form);
            const workItem = await api.createWorkItem(data);
            
            ui.hideModal('createItemModal');
            ui.resetForm(form);
            ui.showNotification(`${apiUtils.formatItemType(workItem.item_type)} "${workItem.title}" created successfully!`, 'success');
            
            ui.updateItemCounters();
            
            // Refresh current view if needed
            if (ui.currentView === 'board' && ui.currentSprint) {
                await this.loadSprintBoard(ui.currentSprint);
            }
        } catch (error) {
            console.error('Error creating work item:', error);
            ui.showNotification('Error creating work item: ' + error.message, 'error');
        }
    }

    async handleCreateSprint(form) {
        try {
            const data = ui.getFormData(form);
            const sprint = await api.createSprint(data);
            
            ui.hideModal('createSprintModal');
            ui.resetForm(form);
            ui.showNotification(`Sprint "${sprint.name}" created successfully!`, 'success');
            
            await this.loadProjectSprints(ui.currentProject.id);
            ui.updateItemCounters();
        } catch (error) {
            console.error('Error creating sprint:', error);
            ui.showNotification('Error creating sprint: ' + error.message, 'error');
        }
    }

    // Work Item Management
    async showItemDetails(itemId) {
        try {
            const item = await api.getWorkItem(itemId);
            const children = await api.getWorkItemsByParent(itemId);
            
            const modalContent = document.getElementById('itemDetailContent');
            modalContent.innerHTML = this.renderItemDetails(item, children);
            
            ui.showModal('itemDetailModal');
        } catch (error) {
            console.error('Error loading item details:', error);
            ui.showNotification('Error loading item details', 'error');
        }
    }

    renderItemDetails(item, children) {
        return `
            <div class="item-detail-content">
                <div class="item-header">
                    <h3>${item.key}: ${item.title}</h3>
                    <div class="item-badges">
                        <span class="item-type ${item.item_type}">${apiUtils.formatItemType(item.item_type)}</span>
                        <span class="priority-badge ${item.priority}">${apiUtils.capitalizeFirst(item.priority)}</span>
                        <span class="status-badge ${item.status}">${apiUtils.capitalizeFirst(item.status)}</span>
                    </div>
                </div>
                
                <div class="item-body">
                    <div class="item-description">
                        <h4>Description</h4>
                        <p>${item.description || 'No description provided'}</p>
                    </div>
                    
                    <div class="item-metadata">
                        <div class="metadata-grid">
                            <div class="metadata-item">
                                <label>Assignee</label>
                                <span>${item.assignee || 'Unassigned'}</span>
                            </div>
                            <div class="metadata-item">
                                <label>Reporter</label>
                                <span>${item.reporter || 'Unknown'}</span>
                            </div>
                            <div class="metadata-item">
                                <label>Story Points</label>
                                <span>${item.story_points || 'Not estimated'}</span>
                            </div>
                            <div class="metadata-item">
                                <label>Created</label>
                                <span>${apiUtils.formatDateTime(item.created_at)}</span>
                            </div>
                        </div>
                    </div>
                    
                    ${children.length > 0 ? `
                        <div class="item-children">
                            <h4>Sub-items (${children.length})</h4>
                            <div class="children-list">
                                ${children.map(child => `
                                    <div class="child-item" onclick="showItemDetails(${child.id})">
                                        <span class="child-key">${child.key}</span>
                                        <span class="child-title">${child.title}</span>
                                        <span class="child-status ${child.status}">${apiUtils.capitalizeFirst(child.status)}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                </div>
                
                <div class="item-actions">
                    <button class="btn btn-secondary" onclick="editWorkItem(${item.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn btn-secondary" onclick="deleteWorkItem(${item.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        `;
    }

    // Sprint Management
    async startSprint(sprintId) {
        try {
            await api.updateSprint(sprintId, { status: 'active' });
            ui.showNotification('Sprint started successfully!', 'success');
            await this.loadProjectSprints(ui.currentProject.id);
        } catch (error) {
            console.error('Error starting sprint:', error);
            ui.showNotification('Error starting sprint', 'error');
        }
    }

    async completeSprint(sprintId) {
        try {
            await api.updateSprint(sprintId, { status: 'completed' });
            ui.showNotification('Sprint completed successfully!', 'success');
            await this.loadProjectSprints(ui.currentProject.id);
        } catch (error) {
            console.error('Error completing sprint:', error);
            ui.showNotification('Error completing sprint', 'error');
        }
    }

    async updateItemStatus(itemId, newStatus) {
        try {
            await api.updateWorkItem(itemId, { status: newStatus });
            
            // Refresh board if currently viewing it
            if (ui.currentView === 'board' && ui.currentSprint) {
                await this.loadSprintBoard(ui.currentSprint);
            }
            
            ui.showNotification('Item status updated successfully!', 'success');
        } catch (error) {
            console.error('Error updating item status:', error);
            ui.showNotification('Error updating item status', 'error');
        }
    }
}

// Global functions for HTML onclick handlers
window.openCreateProjectModal = function() {
    ui.showModal('createProjectModal');
};

window.openCreateItemModal = function(itemType) {
    if (!ui.currentProject) {
        ui.showNotification('Please select a project first', 'warning');
        return;
    }
    
    document.getElementById('itemType').value = itemType;
    document.getElementById('itemProjectId').value = ui.currentProject.id;
    document.getElementById('createItemTitle').textContent = `Create New ${apiUtils.formatItemType(itemType)}`;
    
    // Show/hide parent selection based on item type
    const parentGroup = document.getElementById('parentGroup');
    if (itemType === 'story' || itemType === 'task' || itemType === 'subtask') {
        parentGroup.style.display = 'block';
        loadParentOptions(itemType);
    } else {
        parentGroup.style.display = 'none';
    }
    
    ui.showModal('createItemModal');
};

window.openCreateSprintModal = function() {
    if (!ui.currentProject) {
        ui.showNotification('Please select a project first', 'warning');
        return;
    }
    
    document.getElementById('sprintProjectId').value = ui.currentProject.id;
    ui.showModal('createSprintModal');
};

window.closeModal = function(modalId) {
    ui.hideModal(modalId);
};

window.selectProject = function(projectId) {
    app.selectProject(projectId);
};

window.showItemDetails = function(itemId) {
    app.showItemDetails(itemId);
};

window.viewSprintBoard = function(sprintId) {
    document.getElementById('sprintSelector').value = sprintId;
    ui.switchView('board');
    app.loadSprintBoard(sprintId);
};

window.startSprint = function(sprintId) {
    app.startSprint(sprintId);
};

window.completeSprint = function(sprintId) {
    app.completeSprint(sprintId);
};

window.editWorkItem = function(itemId) {
    // TODO: Implement edit functionality
    ui.showNotification('Edit functionality coming soon!', 'info');
};

window.deleteWorkItem = function(itemId) {
    if (confirm('Are you sure you want to delete this work item?')) {
        api.deleteWorkItem(itemId)
            .then(() => {
                ui.hideModal('itemDetailModal');
                ui.showNotification('Work item deleted successfully!', 'success');
                ui.updateItemCounters();
            })
            .catch(error => {
                console.error('Error deleting work item:', error);
                ui.showNotification('Error deleting work item', 'error');
            });
    }
};

async function loadParentOptions(itemType) {
    if (!ui.currentProject) return;
    
    try {
        const parentSelect = document.getElementById('itemParent');
        parentSelect.innerHTML = '<option value="">No Parent</option>';
        
        let parentItems = [];
        
        if (itemType === 'story') {
            parentItems = await api.getEpicsByProject(ui.currentProject.id);
        } else if (itemType === 'task') {
            const allItems = await api.getWorkItemsByProject(ui.currentProject.id);
            parentItems = allItems.filter(item => item.item_type === 'epic' || item.item_type === 'story');
        } else if (itemType === 'subtask') {
            const allItems = await api.getWorkItemsByProject(ui.currentProject.id);
            parentItems = allItems.filter(item => item.item_type === 'task');
        }
        
        parentItems.forEach(item => {
            const option = document.createElement('option');
            option.value = item.id;
            option.textContent = `${item.key} - ${item.title}`;
            parentSelect.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading parent options:', error);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new JiraCloneApp();
});
