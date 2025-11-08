<template>
  <div class="container mt-5">
    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h2>Rent List</h2>
        <router-link :to="{ name: 'rent_create' }" class="btn btn-primary">
          Add New Rent
        </router-link>
      </div>
      <div class="card-body">
        <div class="mb-3">
          <div class="btn-group" role="group">
            <button 
              @click="loadRents('all')" 
              :class="['btn', activeFilter === 'all' ? 'btn-primary' : 'btn-outline-primary']"
            >
              All Rents
            </button>
            <button 
              @click="loadRents('overdue')" 
              :class="['btn', activeFilter === 'overdue' ? 'btn-primary' : 'btn-outline-primary']"
            >
              Overdue Rents
            </button>
          </div>
        </div>

        <div class="table-responsive">
          <table class="table table-striped">
            <thead>
              <tr>
                <th>Tenant</th>
                <th>Amount</th>
                <th>Due Date</th>
                <th>Payment Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="rent in rents" :key="rent.id">
                <td>{{ rent.tenant?.name || 'N/A' }}</td>
                <td>${{ rent.amount }}</td>
                <td>{{ formatDate(rent.due_date) }}</td>
                <td>{{ rent.payment_date ? formatDate(rent.payment_date) : 'Not Paid' }}</td>
                <td>
                  <span :class="getStatusBadgeClass(rent.status)">
                    {{ rent.status }}
                  </span>
                </td>
                <td>
                    <div class="btn-group">
                      <router-link 
                        :to="{ name: 'rent_edit', params: { id: rent.id }}" 
                        class="btn btn-sm btn-info me-2"
                      >
                        Edit
                      </router-link>
                      <router-link
                        :to="{ name: 'rent_print', params: { id: rent.id }}"
                        class="btn btn-sm btn-secondary me-2"
                        target="_blank"
                      >
                        Print
                      </router-link>
                      <button 
                        @click="deleteRent(rent.id)" 
                        class="btn btn-sm btn-danger"
                      >
                        Delete
                      </button>
                    </div>
                </td>
              </tr>
              <tr v-if="rents.length === 0">
                <td colspan="6" class="text-center">No rent records found</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import DataService from "../../services/DataService";

export default {
  name: "RentList",
  data() {
    return {
      rents: [],
      activeFilter: 'all'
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
    async loadRents(filter = 'all') {
      try {
        this.activeFilter = filter;
        if (filter === 'overdue') {
          const response = await DataService.getOverdueRents();
          this.rents = response.data;
        } else {
          const response = await DataService.getRents();
          this.rents = response.data;
        }
      } catch (error) {
        console.error('Error loading rents:', error);
        alert('Failed to load rent records');
      }
    },
    async deleteRent(id) {
      if (!confirm('Are you sure you want to delete this rent record?')) {
        return;
      }

      try {
        await DataService.deleteRent(id);
        this.rents = this.rents.filter(rent => rent.id !== id);
        alert('Rent record deleted successfully');
      } catch (error) {
        console.error('Error deleting rent:', error);
        alert('Failed to delete rent record');
      }
    }
  },
  mounted() {
    this.loadRents();
  }
};
</script>

<style scoped>
.card-header {
  background-color: #f8f9fa;
}
.badge {
  padding: 0.5em 0.75em;
}
.table th {
  background-color: #f8f9fa;
}
</style>