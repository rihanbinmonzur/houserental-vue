<template>
  <div class="container mt-5">
    <div class="form-card">
      <div class="form-header">
        <h1>Register New Tenant</h1>
        <p>Fill in the details below to create a new tenant account</p>
      </div>

      <form @submit.prevent="addTenant" enctype="multipart/form-data">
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
              <label for="password" class="required">Password</label>
              <input type="password" id="password" v-model="tenant.password" placeholder="Create a password" required>
              <div class="password-strength">
                <!-- <div class="password-strength-bar" :style="passwordStrengthStyle"></div> -->
              </div>
              <div class="error-message" v-if="errors.password">{{ errors.password }}</div> 
            </div>
          </div>
          
          <div class="form-col">
            <div class="form-group">
              <label for="confirmPassword" class="required">Confirm Password</label>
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
              <label for="unit_id">Unit</label>
              <select id="unit_id" v-model="tenant.unit_id">
                <option value="" disabled>Select a unit</option>
                <option v-for="unit in units" :key="unit.id" :value="unit.id">
                  {{ unit.unit_number }} - {{ unit.property.name }}
                </option>
              </select>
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
      </form>
      
      <div class="form-footer">
        <button type="button" class="btn btn-secondary" @click="cancel">Cancel</button>
        <button type="button" class="btn btn-primary" @click="addTenant">Create Tenant</button>
      </div>
    </div>
  </div>
</template>
<script>
import DataService from "../../services/DataService";

export default {
  name: 'TenantCreate',

  data() {
    return {
      units:[],
      tenant: {
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        status: 'active',
        unit_id: '',
        address: '',
        profile_photo: null
      },
      errors: {},
      profilePreviewUrl: null
    };
  },
  mounted() {
      this.getUnit();
    },

  methods: {
    
    getUnit(){
        DataService.UnitList()
          .then(response => {
            if(response.data)
              this.units= response.data;
            else
              alert(response.data.error)
          })
          .catch(e => {
            console.log(e);
        });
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

    addTenant() {
        // Validate form data before submission
        if (!this.validateForm()) {
          return;
        }

        const formData = new FormData();

        // Append all tenant data except confirmPassword and profile_photo
        Object.keys(this.tenant).forEach(key => {
          if (key !== 'confirmPassword' && key !== 'profile_photo' && this.tenant[key] !== null) {
            formData.append(key, this.tenant[key]);
          }
        });

        // Handle profile photo separately to ensure proper file upload
        if (this.tenant.profile_photo) {
          formData.append('profile_photo', this.tenant.profile_photo);
        }

        DataService.AddTenant(formData)
          .then(() => {
            alert("Tenant created successfully!");
            this.resetForm();
            this.$router.push({ name: 'tenantli' });
          })
          .catch(e => {
            console.log(e);
            if (e.response) {
              alert(e.response.data.message || "Error creating tenant");
            } else {
              alert("Error creating tenant. Please try again.");
            }
          });
    },

    validateForm() {
        this.errors = {};
        let isValid = true;

        if (!this.tenant.name) {
            this.errors.name = 'Name is required';
            isValid = false;
        }

        if (!this.tenant.email) {
            this.errors.email = 'Email is required';
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(this.tenant.email)) {
            this.errors.email = 'Please enter a valid email address';
            isValid = false;
        }

        if (!this.tenant.password) {
            this.errors.password = 'Password is required';
            isValid = false;
        }

        if (this.tenant.password !== this.tenant.confirmPassword) {
            this.errors.confirmPassword = 'Passwords do not match';
            isValid = false;
        }

        return isValid;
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
      }
    }
  }
}
</script>

<style src="./TenantCreate.css" ></style>