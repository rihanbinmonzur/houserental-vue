<template>
  <div class="container mt-5">
    <div class="form-card">
      <div class="form-header">
        <h1>Edit Tenant</h1>
        <p>Update tenant details below</p>
      </div>

      <form @submit.prevent="EditTenant">
        <div class="form-row">
          <div class="form-col">
            <div class="form-group">
              <label for="name" class="required">Full Name</label>
              <input type="text" id="name" v-model="tenant.name" placeholder="Enter full name" required>
              <div class="error-message" v-if="errors.name">{{ errors.name }}</div>
            </div>
          </div>

          <div class="form-col">
            <div class="form-group">
              <label for="email" class="required">Email Address</label>
              <input type="email" id="email" v-model="tenant.email" placeholder="Enter email address" required>
              <div class="error-message" v-if="errors.email">{{ errors.email }}</div>
            </div>
          </div>
        </div>

        <div class="form-row">
          <div class="form-col">
            <div class="form-group">
              <label for="password">Password</label>
              <input type="password" id="password" v-model="tenant.password" placeholder="Create a password">
              <div class="error-message" v-if="errors.password">{{ errors.password }}</div>
            </div>
          </div>

          <div class="form-col">
            <div class="form-group">
              <label for="confirmPassword">Confirm Password</label>
              <input type="password" id="confirmPassword" v-model="tenant.confirmPassword" placeholder="Confirm your password">
              <div class="error-message" v-if="errors.confirmPassword">{{ errors.confirmPassword }}</div>
            </div>
          </div>
        </div>

        <div class="form-row">
          <div class="form-col">
            <div class="form-group">
              <label for="phone">Phone Number</label>
              <input type="tel" id="phone" v-model="tenant.phone" placeholder="Enter phone number">
              <div class="error-message" v-if="errors.phone">{{ errors.phone }}</div>
            </div>
          </div>

          <div class="form-col">
            <div class="form-group">
              <label for="status">Account Status</label>
              <select id="status" v-model="tenant.status">
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>
          </div>
        </div>

        <div class="form-group">
          <label for="address">Address</label>
          <textarea id="address" v-model="tenant.address" rows="3" placeholder="Enter full address"></textarea>
        </div>

        <div class="form-group">
          <label for="profilePhoto">Profile Photo</label>
          <div class="profile-photo-container">
            <div class="profile-photo-preview">
              <img id="profilePreview" :src="profilePreviewUrl" alt="Profile Preview" v-if="profilePreviewUrl">
              <span v-else>No Image</span>
            </div>
            <div class="profile-photo-upload">
              <input type="file" id="profilePhoto" @change="handleProfilePhoto" accept="image/*">
            </div>
          </div>
        </div>

        <div class="form-footer">
          <button type="button" class="btn btn-secondary" @click="cancel">Cancel</button>
          <button type="submit" class="btn btn-primary">Update Tenant</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import DataService from "../../services/DataService";

export default {
  name: 'TenantEdit',
  data() {
    return {
      tenant: {
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        status: 'active',
        address: '',
        profile_photo: null
      },
      errors: {},
      profilePreviewUrl: null
    };
  },
  methods: {
    validateForm() {
      this.errors = {};

      if (!this.tenant.name.trim()) {
        this.errors.name = 'Please enter a valid name';
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.tenant.email)) {
        this.errors.email = 'Please enter a valid email';
      }

      if (this.tenant.password && this.tenant.password !== this.tenant.confirmPassword) {
        this.errors.confirmPassword = 'Passwords do not match';
      }

      return Object.keys(this.errors).length === 0;
    },

    handleProfilePhoto(event) {
      const file = event.target.files[0];
      if (file) {
        this.tenant.profile_photo = file;
        const reader = new FileReader();
        reader.onload = (e) => {
          this.profilePreviewUrl = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    },

    fetchTenant() {
      const id = this.$route.params.id;
      if (!id) return;

      DataService.getTenant(id)
        .then(response => {
          this.tenant = { ...response.data, confirmPassword: '', profile_photo: null };
          this.profilePreviewUrl = response.data.profile_photo_url || null;
        })
        .catch(e => {
          console.error("Error fetching tenant:", e);
        });
    },

    EditTenant() {
      if (!this.validateForm()) return;

      const formData = new FormData();
      Object.keys(this.tenant).forEach(key => {
        if (key !== 'confirmPassword' && this.tenant[key] !== null) {
          formData.append(key, this.tenant[key]);
        }
      });

      const id = this.$route.params.id;
      DataService.EditTenant(id, formData)
        .then(() => {
          alert("Tenant updated successfully!");
          this.$router.push({ name: 'tenant_list' });
        })
        .catch(e => {
          console.error(e);
          alert("Error updating tenant");
        });
    },

    resetForm() {
      this.tenant = {
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        status: 'active',
        address: '',
        profile_photo: null
      };
      this.errors = {};
      this.profilePreviewUrl = null;
    },

    cancel() {
      if (confirm('Are you sure you want to cancel?')) {
        this.resetForm();
        this.$router.push({ name: 'tenant_list' });
      }
    }
  },
  mounted() {
    this.fetchTenant();
  }
}
</script>

<style src="./TenantCreate.css"></style>
