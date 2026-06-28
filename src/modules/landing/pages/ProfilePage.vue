<template>
    <div class="profile-container">
        <h1>Perfil de Usuario</h1>
    
        <div class="profile-card">
            <p><strong>Nombre completo:</strong> {{ fullName }}</p>
            <p><strong>Email:</strong> {{ fullName }}</p>
        </div>

        <router-link to="/profile" class="btn">Mi Perfil</router-link>
    </div>
</Template>

<script lang="ts">
    import router from '@/router';
    import { defineComponent, ref, computed, onMounted } from 'vue';
    import { userRouter } from 'vue-router';

    export default defineComponent({
        name: 'profilePage',
        setup() {
            const router = userRouter();
            const fullName = ref('');
            const email = ref('');
            const searchQuery = ref('');
            const sortField = ref<String | null>(null);
            const sortOrder = ref<'asc' | 'desc'>('asc');
            const isGridView = ref(false);

            const filteredTask = computed(() => {
                const query = searchQuery.value.toLowerCase().trim();

                const actualTask = (typeof task !== 'undefined') ? tasksChildRoutes.value : [];

                if (!query) {
                    return actualTasks;
                }
                return actualTask.filter((task: any => {
                    return (task.title && task.title.toLowerCase().includes(query) ||
                        (task.description && task.description.toLowerCase().includes(query));
                });
            });

            const toggleSort = (field: string)  => {
                if (sortField.value === field) {
                    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc';
                } else {
                    sortField.value = field;
                    sortField.value = 'asc';
                }
            };

            const toggleView = () => {
                isGridView.value =!isGridView.value;
            };

            const clearSort = () => {
                sortField.value = null;
                sortOrder.value = 'asc';
            };

            const priorityWeight: Record<string, number> = { low: 1, medium: 2, high: 3};

            const filteredTasks = computed(() => {
                const query = searchQuery.value.toLowerCase().trim();
                const actualTasks = (typeof tasks !== 'undefined') ? [...tasks.value] : [];

                let result = actualTasks.filter((task: any) => {
                    return (task.title && task.title.toLowerCase().includes(query)) ||
                        (task.description && task.description.toLowerCase().includes(query));
                });

                if (sortField.value === 'date') {
                    result.sort((a: any, b: any) => {
                        const dateA = new Date(a.dueDate || 0).getTime();
                        const dateB = new Date(b.dueDate || 0).getTime();
                        return sortOrder.value === 'asc' ? dateA - dateB : dateB - dateA;
                    });
                } else if (sortField.value === 'priority') {
                    result.sort((a: any, b: any) => {
                        const weightA = priorityWeight[a.priority?.toLowerCase()] || 0;
                        const weightB = priorityWeight[b.priority?.toLowerCase()] || 0;
                        return sortOrder.value === 'asc' ? weightA - weightB : weightB - weightA;
                    });
                }

                return result
            });

            onMounted(() => {
                fullName.value = localStorage.getItem('fullName') || 'Usuario';
                email.value = localStorage.getItem('email') || 'No disponible';
            });

            const handleLogout = () => {
                localStorage.clear();
                router.push('/login');
            };

            return {
                searchQuery,
                filteredTasks,
                sortField,
                sortOrder,
                toggleSort,
                clearSort,
                fullName,
                email,
                handleLogout,
                isGridView,
                toggleView
            };
        }
    });
</script>

<style scoped>
    .sort-container {
        margin-bottom: 15px;
        display: flex;
        gap: 10px;
    }
    .sort-btn {
        background-color: #007bff;
        color: white;
        border: none;
        padding: 8px 12px;
        border-radius: 4px;
        cursor: pointer;
    }
    .clear-btn {
        background-color: #6c757d;
        color: white;
        border: none;
        padding: 8px 12px;
        border-radius: 4px;
        cursor: pointer;
    }
    .search-container {
        margin-bottom: 20px;
    }
    .search-input {
        width: 100%;
        padding: 10px;
        border: 1px solid #ccc;
        border-radius: 4px;
        font-size: 16px;
    }
    .no-results {
        color: #666;
        font-style: italic;
        margin-top: 15px;
        text-align: center;
    }
    .profile-container {
        max-width: 500px;
        margin: 40px auto;
        padding: 20px;
        text-align: center;
    }
    .profile-card {
        background: #f9f9f9;
        border: 1px solid #ddd;
        padding: 20px;
        border-radius: 8px;
        margin-bottom: 20px;
        text-align: left;
    }
    .logout-btn:hover {
        background-color: #c82333;
    }
    .list-layout {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }
    .grid-layout {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 20px;
    }
    .task-item {
        border: 1px solid #ddd;
        padding: 15px;
        border-radius: 8px;
        background-color: #fff;
    }
    .view.btn {
        background-color: #28a145;
        color: white;
        border: none;
        padding: 8px 12px;
        border-radius: 4px;
        cursor: pointer;
    }
</style>