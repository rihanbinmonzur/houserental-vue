<template>
  <div class="rent-slip container mt-4">
    <div class="slip card" v-if="rent">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h3>Rent Receipt</h3>
            <div class="text-muted">Receipt #: {{ rent.id }}</div>
          </div>
          <div class="text-end">
            <h5>{{ formatDate(rent.due_date) }}</h5>
            <div class="text-muted">Due Date</div>
          </div>
        </div>

        <div class="row mb-3">
          <div class="col-md-6">
            <h6>Tenant</h6>
            <p class="mb-0"><strong>{{ rent.tenant?.name || 'N/A' }}</strong></p>
            <p class="mb-0">{{ rent.tenant?.email || '' }}</p>
            <p class="mb-0">{{ rent.tenant?.phone || '' }}</p>
            <p class="mb-0">Unit: {{ rent.tenant?.unit?.name || '—' }}</p>
          </div>
          <div class="col-md-6 text-end">
            <h6>Payment Details</h6>
            <p class="mb-0">Amount: <strong>${{ parseFloat(rent.amount).toFixed(2) }}</strong></p>
            <p class="mb-0">Status: <span :class="getStatusBadgeClass(rent.status)">{{ rent.status }}</span></p>
            <p class="mb-0">Payment Date: {{ rent.payment_date ? formatDate(rent.payment_date) : '—' }}</p>
          </div>
        </div>

        <hr />

        <div>
          <p class="mb-0">Generated on: {{ formatDateTime(new Date()) }}</p>
        </div>
      </div>

      <div class="card-footer d-flex justify-content-between">
        <div>
          <small class="text-muted">Powered by House Rental</small>
        </div>
        <div>
          <button class="btn btn-secondary me-2" @click="$router.back()">Close</button>
          <button class="btn btn-primary" @click="printSlip">Print</button>
        </div>
      </div>
    </div>

    <div v-else class="text-center mt-5">
      Loading rent...
    </div>
  </div>
</template>

<script>
import DataService from "../../services/DataService";

export default {
  name: 'RentSlip',
  data() {
    return {
      rent: null
    }
  },
  methods: {
    async loadRent() {
      const id = this.$route.params.id;
      try {
        const res = await DataService.getSingleRent(id);
        this.rent = res.data;
      } catch (err) {
        console.error('Failed to load rent', err);
        alert('Failed to load rent record');
        this.$router.push({ name: 'rent_list' });
      }
    },
    formatDate(dateString) {
      if (!dateString) return '';
      const d = new Date(dateString);
      return d.toLocaleDateString();
    },
    formatDateTime(date) {
      return date.toLocaleString();
    },
    getStatusBadgeClass(status) {
      const map = { paid: 'badge bg-success', pending: 'badge bg-warning', overdue: 'badge bg-danger' };
      return map[status] || 'badge bg-secondary';
    },
    printSlip() {
      // Open a new window with the slip content to print cleanly
      const printContents = this.$el.querySelector('.slip').outerHTML;
      const originalContents = document.body.innerHTML;
      const printWindow = window.open('', '_blank', 'width=800,height=600');
      const styles = `
        <style>
          body { font-family: Arial, Helvetica, sans-serif; padding: 20px; }
          .slip { box-shadow: none; border: none; }
          .badge { padding: 0.35em 0.55em; }
        </style>
      `;
      printWindow.document.write('<html><head><title>Rent Receipt</title>' + styles + '</head><body>');
      printWindow.document.write(printContents);
      printWindow.document.write('</body></html>');
      printWindow.document.close();
      printWindow.focus();
      // Give the new window a moment to render
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
      }, 500);
    }
  },
  mounted() {
    this.loadRent();
  }
}
</script>

<style scoped>
.slip { max-width: 800px; margin: auto; }
@media print {
  body * { visibility: hidden; }
  .slip, .slip * { visibility: visible; }
  .slip { position: absolute; left: 0; top: 0; width: 100%; }
}
</style>