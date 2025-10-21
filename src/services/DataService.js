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
}

export default new DataService();