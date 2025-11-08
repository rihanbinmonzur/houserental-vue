import http from "../http-common";

class DataService {
  login(data) {
    return http.post("/login", data);
  }
  UnitList() {
    return http.get(`/units`);
  }
  SingleUnit(id) {
    return http.get(`/units/${id}`);
  }
  UpdateUnit(id, data) {
    return http.put(`/units/${id}`, data);
  }
  DeleteUnit(id) {
    return http.delete(`/units/${id}`);
  }
  AddUnit(data) {
    return http.post("/units", data);
  }
  PropartyList() {
    return http.get(`/properties`);
  }
  TenantList(){
    return http.get("/tenantli");
  }
  AddTenant(data){
    return http.post("/tenantli", data);
  }
  EditTenant(id,data){
    return http.post(`/tenantli/${id}`, data);
  }
  singleTenant(id){
    return http.get(`/tenantli/${id}`);
  }

  // Rent API Methods
  getRents() {
    return http.get('/rents');
  }

  getRentsByTenant(tenantId) {
    return http.get(`/rents/tenant/${tenantId}`);
  }

  getOverdueRents() {
    return http.get('/rents/status/overdue');
  }

  getSingleRent(id) {
    return http.get(`/rents/${id}`);
  }

  createRent(data) {
    return http.post('/rents', data);
  }

  updateRent(id, data) {
    return http.put(`/rents/${id}`, data);
  }

  deleteRent(id) {
    return http.delete(`/rents/${id}`);
  }
}

export default new DataService();