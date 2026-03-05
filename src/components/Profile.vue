<template>
  <div class="profile-container">
    <Loader :visible="authStore.loading" :message="loadingMessage" />
    
    <div v-if="authStore.user" class="profile-card">
      <h2>Profile</h2>
      
      <div v-if="error" class="error-message">
        {{ error }}
      </div>
      
      <div v-if="!isEditing" class="profile-info">
        <div class="info-group">
          <label>Name:</label>
          <p>{{ authStore.user.name }}</p>
        </div>
        
        <div class="info-group">
          <label>Email:</label>
          <p>{{ authStore.user.email }}</p>
        </div>
        
        <div class="info-group">
          <label>Member Since:</label>
          <p>{{ formatDate(authStore.user.createdAt) }}</p>
        </div>
        
        <div class="profile-actions">
          <button @click="startEditing" class="edit-btn">Edit Profile</button>
          <button @click="handleLogout" class="logout-btn">Logout</button>
        </div>
      </div>
      
      <form v-else @submit.prevent="handleUpdate" class="edit-form">
        <div class="form-group">
          <label for="name">Name</label>
          <input
            type="text"
            id="name"
            v-model="editForm.name"
            required
            :disabled="authStore.loading"
          />
        </div>
        
        <div class="form-group">
          <label for="email">Email</label>
          <input
            type="email"
            id="email"
            v-model="editForm.email"
            required
            :disabled="authStore.loading"
          />
        </div>
        
        <div class="form-group">
          <label for="currentPassword">Current Password (required for changes)</label>
          <input
            type="password"
            id="currentPassword"
            v-model="editForm.currentPassword"
            :disabled="authStore.loading"
          />
        </div>
        
        <div class="form-group">
          <label for="newPassword">New Password (optional)</label>
          <input
            type="password"
            id="newPassword"
            v-model="editForm.newPassword"
            :disabled="authStore.loading"
          />
        </div>
        
        <div class="form-actions">
          <button type="submit" :disabled="authStore.loading || !isEditValid">
            Update Profile
          </button>
          <button type="button" @click="cancelEditing" class="cancel-btn">
            Cancel
          </button>
        </div>
      </form>
    </div>
    
    <div v-else-if="!authStore.loading" class="not-authenticated">
      <p>Please login to view your profile</p>
      <router-link to="/login">Go to Login</router-link>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import Loader from './Loader.vue';

export default {
  name: 'Profile',
  components: {
    Loader
  },
  setup() {
    const router = useRouter();
    const authStore = useAuthStore();
    const error = ref(null);
    const isEditing = ref(false);
    const loadingMessage = ref('Loading profile...');
    
    const editForm = ref({
      name: '',
      email: '',
      currentPassword: '',
      newPassword: ''
    });
    
    const isEditValid = computed(() => {
      return editForm.value.name && 
             editForm.value.email && 
             editForm.value.currentPassword;
    });
    
    onMounted(async () => {
      if (authStore.isAuthenticated) {
        try {
          await authStore.fetchProfile();
          if (authStore.user) {
            editForm.value.name = authStore.user.name;
            editForm.value.email = authStore.user.email;
          }
        } catch (err) {
          error.value = 'Failed to load profile';
        }
      }
    });
    
    const startEditing = () => {
      isEditing.value = true;
    };
    
    const cancelEditing = () => {
      isEditing.value = false;
      if (authStore.user) {
        editForm.value.name = authStore.user.name;
        editForm.value.email = authStore.user.email;
      }
      editForm.value.currentPassword = '';
      editForm.value.newPassword = '';
    };
    
    const handleUpdate = async () => {
      loadingMessage.value = 'Updating profile...';
      try {
        await authStore.updateProfile(editForm.value);
        isEditing.value = false;
        error.value = null;
      } catch (err) {
        error.value = err.message || 'Failed to update profile';
      }
    };
    
    const handleLogout = () => {
      authStore.logout();
      router.push('/login');
    };
    
    const formatDate = (dateString) => {
      if (!dateString) return 'N/A';
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    };
    
    return {
      authStore,
      error,
      isEditing,
      loadingMessage,
      editForm,
      isEditValid,
      startEditing,
      cancelEditing,
      handleUpdate,
      handleLogout,
      formatDate
    };
  }
};
</script>

<style scoped>
.profile-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
}

.profile-card {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 500px;
}

.profile-card h2 {
  margin-bottom: 20px;
  color: #333;
}

.info-group {
  margin-bottom: 15px;
}

.info-group label {
  font-weight: bold;
  color: #666;
  display: block;
  margin-bottom: 5px;
}

.info-group p {
  color: #333;
  font-size: 16px;
  padding: 8px;
  background: #f8f9fa;
  border-radius: 4px;
}

.profile-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.edit-btn {
  flex: 1;
  background-color: #3498db;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 4px;
  cursor: pointer;
}

.logout-btn {
  flex: 1;
  background-color: #e74c3c;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 4px;
  cursor: pointer;
}

.edit-form {
  margin-top: 20px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: #666;
}

.form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}

.form-group input:focus {
  outline: none;
  border-color: #3498db;
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.form-actions button {
  flex: 1;
  padding: 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.form-actions button[type="submit"] {
  background-color: #2ecc71;
  color: white;
}

.form-actions button[type="submit"]:hover:not(:disabled) {
  background-color: #27ae60;
}

.cancel-btn {
  background-color: #95a5a6;
  color: white;
}

.cancel-btn:hover {
  background-color: #7f8c8d;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.error-message {
  background-color: #f8d7da;
  color: #721c24;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 15px;
}

.not-authenticated {
  text-align: center;
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.not-authenticated a {
  display: inline-block;
  margin-top: 15px;
  padding: 10px 20px;
  background-color: #3498db;
  color: white;
  text-decoration: none;
  border-radius: 4px;
}

.not-authenticated a:hover {
  background-color: #2980b9;
}
</style>