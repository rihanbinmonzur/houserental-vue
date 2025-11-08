<template>
  <div class="container mt-5">
    <div class="form-card">
      <div class="form-header">
        <h1>Register New Tenant</h1>
        <p>Fill in the details below to create a new tenant account</p>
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
        <button type="button" @click="EditTenant" class="btn btn-primary" >update Tenant</button>
      </div>
    </div>
  </div>
</template>
<script>
import DataService from "../../services/DataService";
export default {
  name: 'TenantEdit',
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
        address: '',
        profile_photo: null,
        unit_id: ''
      },
      errors: {},
      profilePreviewUrl: null
    };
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
    singleTenant(id){
      DataService.singleTenant(id)
      .then( response => {
        // Populate form fields from response but keep profile_photo (file) null
        const data = response.data;
        this.tenant.name = data.name || '';
        this.tenant.email = data.email || '';
        // don't pre-fill password fields
        this.tenant.password = '';
        this.tenant.confirmPassword = '';
        this.tenant.phone = data.phone || '';
        this.tenant.status = data.status || 'active';
        this.tenant.address = data.address || '';
        this.tenant.profile_photo = null;
        // set preview URL if backend returns one
        this.profilePreviewUrl = data.profile_photo_url || data.profile_photo || null;
      })
      .catch(e => {
        console.log(e);
        alert("Error fetching tenant data");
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



    EditTenant() {
      // Build FormData to support file upload
      const id = this.$route.params.id;
      const formData = new FormData();

      // Append only relevant fields. Skip empty password to avoid overwriting with blank.
      formData.append('name', this.tenant.name || '');
      formData.append('email', this.tenant.email || '');
      if (this.tenant.password) {
        formData.append('password', this.tenant.password);
      }
      if (this.tenant.confirmPassword) {
        formData.append('confirmPassword', this.tenant.confirmPassword);
      }
      formData.append('phone', this.tenant.phone || '');
      formData.append('status', this.tenant.status || 'active');
      formData.append('address', this.tenant.address || '');
      formData.append('unit_id', this.tenant.unit_id || '');
      formData.append('_method', 'PUT');

      // If a file was selected, append it. backend expects profile_photo field name.
      if (this.tenant.profile_photo instanceof File) {
        formData.append('profile_photo', this.tenant.profile_photo);
      }

      DataService.EditTenant(id, formData)
        .then(response => {
          console.log(response.data);
          alert('Tenant updated successfully!');
          // Optionally reset form or navigate away
          this.$router.push({ name: 'tenantli' });
        })
        .catch(error => {
          console.error(error);
          // Try to show server validation messages if available
          if (error.response && error.response.data) {
            // if validation errors object provided
            if (error.response.data.errors) {
              this.errors = error.response.data.errors;
            } else if (typeof error.response.data === 'string') {
              alert(error.response.data);
            }
          } else {
            alert('Error updating tenant');
          }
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
        profile_photo: null,
        unit_id: ''
      };
      this.errors = {};
      this.profilePreviewUrl = null;
    },

    cancel() {
      if (confirm('Are you sure you want to cancel?')) {
        this.resetForm();
        this.$router.push({name:'tenant_list'});
      }
    }
  },
  
  mounted() {
     this.getUnit();
     const id = this.$route.params.id;
     if (id) this.singleTenant(id);
  }
}

</script>

<style src="./TenantCreate.css" ></style>