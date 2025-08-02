// API Base URL
const API_BASE_URL = 'http://localhost:8000/api';

// API Client Class
class ApiClient {
    constructor() {
        this.baseURL = API_BASE_URL;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            ...options,
        };

        if (config.body && typeof config.body === 'object') {
            config.body = JSON.stringify(config.body);
        }

        try {
            const response = await fetch(url, config);
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    // Project APIs
    async createProject(projectData) {
        return this.request('/projects/', {
            method: 'POST',
            body: projectData,
        });
    }

    async getProjects() {
        return this.request('/projects/');
    }

    async getProject(projectId) {
        return this.request(`/projects/${projectId}`);
    }

    async updateProject(projectId, projectData) {
        return this.request(`/projects/${projectId}`, {
            method: 'PUT',
            body: projectData,
        });
    }

    async deleteProject(projectId) {
        return this.request(`/projects/${projectId}`, {
            method: 'DELETE',
        });
    }

    // Work Item APIs
    async createWorkItem(workItemData) {
        return this.request('/work-items/', {
            method: 'POST',
            body: workItemData,
        });
    }

    async getWorkItem(itemId) {
        return this.request(`/work-items/${itemId}`);
    }

    async getWorkItemsByProject(projectId) {
        return this.request(`/work-items/project/${projectId}`);
    }

    async getEpicsByProject(projectId) {
        return this.request(`/work-items/project/${projectId}/epics`);
    }

    async getWorkItemsByParent(parentId) {
        return this.request(`/work-items/parent/${parentId}`);
    }

    async updateWorkItem(itemId, workItemData) {
        return this.request(`/work-items/${itemId}`, {
            method: 'PUT',
            body: workItemData,
        });
    }

    async deleteWorkItem(itemId) {
        return this.request(`/work-items/${itemId}`, {
            method: 'DELETE',
        });
    }

    // Sprint APIs
    async createSprint(sprintData) {
        return this.request('/sprints/', {
            method: 'POST',
            body: sprintData,
        });
    }

    async getSprint(sprintId) {
        return this.request(`/sprints/${sprintId}`);
    }

    async getSprintsByProject(projectId) {
        return this.request(`/sprints/project/${projectId}`);
    }

    async getSprintItems(sprintId) {
        return this.request(`/sprints/${sprintId}/items`);
    }

    async updateSprint(sprintId, sprintData) {
        return this.request(`/sprints/${sprintId}`, {
            method: 'PUT',
            body: sprintData,
        });
    }

    async deleteSprint(sprintId) {
        return this.request(`/sprints/${sprintId}`, {
            method: 'DELETE',
        });
    }
}

// Create global API instance
window.api = new ApiClient();

// Utility functions for API responses
window.apiUtils = {
    formatDate: (dateString) => {
        if (!dateString) return 'Not set';
        return new Date(dateString).toLocaleDateString();
    },

    formatDateTime: (dateString) => {
        if (!dateString) return 'Not set';
        return new Date(dateString).toLocaleString();
    },

    getPriorityColor: (priority) => {
        const colors = {
            'lowest': '#757575',
            'low': '#689f38',
            'medium': '#f9a825',
            'high': '#ef6c00',
            'highest': '#c62828'
        };
        return colors[priority] || colors.medium;
    },

    getStatusColor: (status) => {
        const colors = {
            'todo': '#6c757d',
            'in_progress': '#0c5460',
            'done': '#155724',
            'blocked': '#721c24'
        };
        return colors[status] || colors.todo;
    },

    getItemTypeIcon: (itemType) => {
        const icons = {
            'epic': 'fas fa-mountain',
            'story': 'fas fa-book',
            'task': 'fas fa-tasks',
            'subtask': 'fas fa-list-ul'
        };
        return icons[itemType] || icons.task;
    },

    capitalizeFirst: (str) => {
        return str.charAt(0).toUpperCase() + str.slice(1);
    },

    formatItemType: (itemType) => {
        return itemType.charAt(0).toUpperCase() + itemType.slice(1);
    }
};
