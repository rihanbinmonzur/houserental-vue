<template>
  <div class="container mt-5">
    <div class="card">
      <div class="card-header">
        <h2>Edit Rent Record</h2>
      </div>
      <div class="card-body">
        <form @submit.prevent="submitForm">
          <div class="row mb-3">
            <div class="col-md-6">
              <div class="form-group">
                <label for="tenant" class="form-label">Tenant</label>
                <select 
                  v-model="rent.tenant_id" 
                  class="form-select" 
                  id="tenant" 
                  required
                >
                  <option value="">Select Tenant</option>
                  <option v-for="tenant in tenants" :key="tenant.id" :value="tenant.id">
                    {{ tenant.name }}
                  </option>
                </select>
                <div class="invalid-feedback" v-if="errors.tenant_id">
                  {{ errors.tenant_id }}
                </div>
              </div>
            </div>

            <div class="col-md-6">
              <div class="form-group">
                <label for="amount" class="form-label">Amount</label>
                <div class="input-group">
                  <span class="input-group-text">$</span>
                  <input 
                    type="number" 
                    class="form-control" 
                    id="amount" 
                    v-model="rent.amount"
                    step="0.01"
                    min="0"
                    required
                  >
                </div>
                <div class="invalid-feedback" v-if="errors.amount">
                  {{ errors.amount }}
                </div>
              </div>
            </div>
          </div>

          <div class="row mb-3">
            <div class="col-md-6">
              <div class="form-group">
                <label for="due_date" class="form-label">Due Date</label>
                <input 
                  type="date" 
                  class="form-control" 
                  id="due_date" 
                  v-model="rent.due_date"
                  required
                >
                <div class="invalid-feedback" v-if="errors.due_date">
                  {{ errors.due_date }}
                </div>
              </div>
            </div>

            <div class="col-md-6">
              <div class="form-group">
                <label for="status" class="form-label">Status</label>
                <select 
                  v-model="rent.status" 
                  class="form-select" 
                  id="status" 
                  required
                >
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="overdue">Overdue</option>
                </select>
                <div class="invalid-feedback" v-if="errors.status">
                  {{ errors.status }}
                </div>
              </div>
            </div>
          </div>

          <div class="row mb-3" v-if="rent.status === 'paid'">
            <div class="col-md-6">
              <div class="form-group">
                <label for="payment_date" class="form-label">Payment Date</label>
                <input 
                  type="date" 
                  class="form-control" 
                  id="payment_date" 
                  v-model="rent.payment_date"
                >
                <div class="invalid-feedback" v-if="errors.payment_date">
                  {{ errors.payment_date }}
                </div>
              </div>
            </div>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn-primary me-2">Update Rent Record</button>
            <button type="button" class="btn btn-secondary" @click="cancel">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import DataService from "../../services/DataService";

export default {
  name: "RentEdit",
  data() {
    return {
      rent: {
        tenant_id: "",
        amount: "",
        due_date: "",
        payment_date: null,
        status: "pending"
      },
      tenants: [],
      errors: {}
    };
  },
  methods: {
    async loadTenants() {
      try {
        const response = await DataService.TenantList();
        this.tenants = response.data;
      } catch (error) {
        console.error('Error loading tenants:', error);
        alert('Failed to load tenants list');
      }
    },
    async loadRent() {
      try {
        const id = this.$route.params.id;
        const response = await DataService.getSingleRent(id);
        this.rent = {
          ...response.data,
          // Format dates for input[type="date"]
          due_date: this.formatDateForInput(response.data.due_date),
          payment_date: this.formatDateForInput(response.data.payment_date)
        };
      } catch (error) {
        console.error('Error loading rent:', error);
        alert('Failed to load rent record');
        this.$router.push({ name: 'rent_list' });
      }
    },
    formatDateForInput(dateString) {
      if (!dateString) return '';
      const date = new Date(dateString);
      return date.toISOString().split('T')[0];
    },
    async submitForm() {
      try {
        this.errors = {};
        const id = this.$route.params.id;
        await DataService.updateRent(id, this.rent);
        alert('Rent record updated successfully');
        this.$router.push({ name: 'rent_list' });
      } catch (error) {
        console.error('Error updating rent:', error);
        if (error.response?.data?.errors) {
          this.errors = error.response.data.errors;
        } else {
          alert('Failed to update rent record');
        }
      }
    },
    cancel() {
      if (confirm('Are you sure you want to cancel? Any unsaved changes will be lost.')) {
        this.$router.push({ name: 'rent_list' });
      }
    }
  },
  mounted() {
    this.loadTenants();
    this.loadRent();
  }
};
</script>

<style scoped>
.form-actions {
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid #dee2e6;
}
.invalid-feedback {
  display: block;
}
</style>