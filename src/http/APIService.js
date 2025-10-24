import axios from 'axios';

// Change the API_URL to the correct location of the backend API before deploying the app
// Examples: 'http://localhost:8000' or 'http://127.0.0.1:8000' or 'https://yourPythonAnywhereName.pythonanywhere.com'
const API_URL = 'https://jose82704.pythonanywhere.com';

export class APIService {
  constructor() {}

  // -------- Customers --------
  getCustomer(param_pk) {
    const url = `${API_URL}/api/customers/${param_pk}/`;
    const jwtToken = localStorage.getItem('access');
    const headers = { Authorization: `JWT ${jwtToken}` };
    return axios.get(url, { headers });
  }

  getCustomerList() {
    const url = `${API_URL}/api/customers/`;
    const jwtToken = localStorage.getItem('access');
    const headers = { Authorization: `JWT ${jwtToken}` };
    return axios.get(url, { headers });
  }

  getMyCustomerList() {
    const url = `${API_URL}/api/mycustomers/`;
    const jwtToken = localStorage.getItem('access');
    const headers = { Authorization: `JWT ${jwtToken}` };
    return axios.get(url, { headers });
  }

  addNewCustomer(customer) {
    const url = `${API_URL}/api/customers/`;
    const jwtToken = localStorage.getItem('access');
    const headers = { Authorization: `JWT ${jwtToken}` };
    return axios.post(url, customer, { headers });
  }

  updateCustomer(customer) {
    const url = `${API_URL}/api/customers/${customer.pk}/`;
    const jwtToken = localStorage.getItem('access');
    const headers = { Authorization: `JWT ${jwtToken}` };
    return axios.put(url, customer, { headers });
  }

  deleteCustomer(customer_pk) {
    const url = `${API_URL}/api/customers/${customer_pk}/`;
    const jwtToken = localStorage.getItem('access');
    const headers = { Authorization: `JWT ${jwtToken}` };
    return axios.delete(url, { headers });
  }

  // -------- Investments --------
  getInvestment(param_pk) {
    const url = `${API_URL}/api/investments/${param_pk}/`;
    const jwtToken = localStorage.getItem('access');
    const headers = { Authorization: `JWT ${jwtToken}` };
    return axios.get(url, { headers });
  }

  getInvestmentList() {
    const url = `${API_URL}/api/investments/`;
    const jwtToken = localStorage.getItem('access');
    const headers = { Authorization: `JWT ${jwtToken}` };
    return axios.get(url, { headers });
  }

  addNewInvestment(investment) {
    const url = `${API_URL}/api/investments/`;
    const jwtToken = localStorage.getItem('access');
    const headers = { Authorization: `JWT ${jwtToken}` };
    return axios.post(url, investment, { headers });
  }

  updateInvestment(investment) {
    const url = `${API_URL}/api/investments/${investment.pk}/`;
    const jwtToken = localStorage.getItem('access');
    const headers = { Authorization: `JWT ${jwtToken}` };
    return axios.put(url, investment, { headers });
  }

  deleteInvestment(investment_pk) {
    const url = `${API_URL}/api/investments/${investment_pk}/`;
    const jwtToken = localStorage.getItem('access');
    const headers = { Authorization: `JWT ${jwtToken}` };
    return axios.delete(url, { headers });
  }

  // -------- Auth / User --------
  authenticateLogin(credentials) {
    // Change this to your token endpoint if different (e.g., /api/token/)
    const url = `${API_URL}/api/`;
    return axios.post(url, credentials);
  }

  registerUser(credentials) {
    const url = `${API_URL}/register/`;
    credentials.customusername = credentials.username;
    return axios.post(url, credentials);
  }

  getUser() {
    const url = `${API_URL}/api/getUser/`;
    const jwtToken = localStorage.getItem('access');
    const headers = { Authorization: `JWT ${jwtToken}` };
    return axios.get(url, { headers });
  }

  // -------- Stocks (NEW) --------
  getStockList() {
    const url = `${API_URL}/api/stocks/`;
    const jwtToken = localStorage.getItem('access');
    const headers = { Authorization: `JWT ${jwtToken}` };
    return axios.get(url, { headers });
  }

  getStock(pk) {
    const url = `${API_URL}/api/stocks/${pk}/`;
    const jwtToken = localStorage.getItem('access');
    const headers = { Authorization: `JWT ${jwtToken}` };
    return axios.get(url, { headers });
  }

  addNewStock(stock) {
    const url = `${API_URL}/api/stocks/`;
    const jwtToken = localStorage.getItem('access');
    const headers = { Authorization: `JWT ${jwtToken}` };
    return axios.post(url, stock, { headers });
  }

  updateStock(stock) {
    const url = `${API_URL}/api/stocks/${stock.pk}/`;
    const jwtToken = localStorage.getItem('access');
    const headers = { Authorization: `JWT ${jwtToken}` };
    return axios.put(url, stock, { headers });
  }

  deleteStock(pk) {
    const url = `${API_URL}/api/stocks/${pk}/`;
    const jwtToken = localStorage.getItem('access');
    const headers = { Authorization: `JWT ${jwtToken}` };
    return axios.delete(url, { headers });
  }
}
