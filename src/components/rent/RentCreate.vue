<template>
  <div class="container mt-5">
    <div class="card">
      <div class="card-header">
        <h2>Create New Rent Record</h2>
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
                  @change="onTenantChange"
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
            <button type="submit" class="btn btn-primary me-2">Create Rent Record</button>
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
  name: "RentCreate",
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
      errors: {},
      selectedTenant: null,
      previousDues: [],
      totalDues: 0
    };
  },
  methods: {
    formatDate(dateString) {
      if (!dateString) return '';
      const date = new Date(dateString);
      return date.toLocaleDateString();
    },
    getStatusBadgeClass(status) {
      const classes = {
        paid: 'badge bg-success',
        pending: 'badge bg-warning',
        overdue: 'badge bg-danger'
      };
      return classes[status] || 'badge bg-secondary';
    },
    async loadTenants() {
      try {
        const response = await DataService.TenantList();
        this.tenants = response.data;
      } catch (error) {
        console.error('Error loading tenants:', error);
        alert('Failed to load tenants list');
      }
    },
    async onTenantChange() {
      if (!this.rent.tenant_id) {
        this.selectedTenant = null;
        this.previousDues = [];
        this.totalDues = 0;
        this.rent.amount = "";
        return;
      }

      try {
        // Get tenant details including their unit's rent_amount
        const tenantResponse = await DataService.singleTenant(this.rent.tenant_id);
        this.selectedTenant = tenantResponse.data;
        
        // Set rent amount from tenant's unit rent_amount
        if (this.selectedTenant.unit && this.selectedTenant.unit.rent_amount) {
          this.rent.amount = this.selectedTenant.unit.rent_amount;
        }

        // Get previous dues
        const duesResponse = await DataService.getRentsByTenant(this.rent.tenant_id);
        this.previousDues = duesResponse.data.filter(due => 
          due.status === 'pending' || due.status === 'overdue'
        );

        // Calculate total dues
        this.totalDues = this.previousDues.reduce((total, due) => 
          total + parseFloat(due.amount), 0
        );
      } catch (error) {
        console.error('Error loading tenant details:', error);
        alert('Failed to load tenant details and previous dues');
      }
    },
    async submitForm() {
      try {
        this.errors = {};
        const response = await DataService.createRent(this.rent);
        alert('Rent record created successfully');
        this.$router.push({ name: 'rent_list' });
      } catch (error) {
        console.error('Error creating rent:', error);
        if (error.response?.data?.errors) {
          this.errors = error.response.data.errors;
        } else {
          alert('Failed to create rent record');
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