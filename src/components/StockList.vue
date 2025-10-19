<template>
  <div class="container-fluid">
    <div class="row align-items-center justify-content-center">
      <div class="col-12 col-md-10 col-lg-10">
        <div class="alert alert-success" v-if="showMsg === 'new'">New stock has been added.</div>
        <div class="alert alert-success" v-if="showMsg === 'update'">Stock has been updated.</div>
        <div class="alert alert-success" v-if="showMsg === 'deleted'">Selected stock has been deleted.</div>

        <table class="table table-hover">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Symbol</th>
              <th>Name</th>
              <th>Shares</th>
              <th>Purchase Price</th>
              <th>Purchase Date</th>
              <th>Update</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="s in stocks" :key="s.pk">
              <td>{{ s.customer }}</td>
              <td>{{ s.symbol }}</td>
              <td>{{ s.name }}</td>
              <td>{{ s.shares }}</td>
              <td>{{ s.purchase_price }}</td>
              <td>{{ s.purchase_date }}</td>
              <td>
                <button class="btn btn-link" @click="updateStock(s)">Edit</button>
              </td>
              <td>
                <button class="btn btn-link" @click="deleteStock(s)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>

        <button class="btn btn-primary" @click="addNewStock">Add New Stock</button>
      </div>
    </div>
  </div>
</template>

<script>
import router from '../router';
import { APIService } from '../http/APIService';
const apiService = new APIService();

export default {
  name: 'StockList',
  data: () => ({
    stocks: [],
    showMsg: ''
  }),
  mounted() {
    this.getStocks();
    if (this.$route.params.msg) this.showMsg = this.$route.params.msg;
  },
  methods: {
    getStocks() {
      apiService.getStockList().then(r => {
        // If your API wraps results as { data: [...] } adjust accordingly
        this.stocks = r.data.data ? r.data.data : r.data;
      }).catch(err => {
        if (err.response && err.response.status === 401) {
          localStorage.clear();
          router.push('/auth');
        }
      });
    },
    addNewStock() {
      if (localStorage.getItem('isAuthenticated') &&
          JSON.parse(localStorage.getItem('isAuthenticated')) === true) {
        router.push('/stock-create');
      } else {
        router.push('/auth');
      }
    },
    updateStock(s) { router.push('/stock-create/' + s.pk); },
    deleteStock(s) {
      if (confirm('Do you really want to delete?')) {
        apiService.deleteStock(s.pk).then(r => {
          if (r.status === 204) {
            router.push('/stock-list/deleted');
            this.getStocks();
          }
        });
      }
    }
  }
}
</script>
