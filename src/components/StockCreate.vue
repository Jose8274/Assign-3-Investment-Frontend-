<template>
  <div class="container-fluid">
    <div class="row align-items-center justify-content-center">
      <div class=" col align-items-center">
        <div class="row align-items-center justify-content-center">
          <div class="col col-12 col-sm-10 col-md-10 col-lg-6">
            <div class="alert alert-danger shadow" role="alert" v-if="showMsg === 'error'">
              Please verify Stock information
            </div>
          </div>
        </div>

        <div class="row align-items-center justify-content-center">
          <div class="col col-12 col-sm-10 col-md-10 col-lg-6 align-items-center">
            <div class="card">
              <div class="card-header">{{ pageTitle }}</div>
              <div class="card-body">
                <form ref="form">
                  <div class="container-fluid">

                    <!-- Customer (FK) -->
                    <div class="row justify-content-around py-2">
                      <label class="col-4">Customer</label>
                      <div class="col col-8">
                        <select v-model="stock.customer" class="form-select">
                          <option v-for="c in customers" :key="c.pk" :value="c.pk">{{ c.name }}</option>
                        </select>
                      </div>
                    </div>

                    <!-- Common stock fields: adjust names to your API if needed -->
                    <div class="form-group row justify-content-around py-2">
                      <label class="col-4">Symbol</label>
                      <div class="col col-8">
                        <input v-model="stock.symbol" type="text" class="form-control-sm form-control">
                      </div>
                    </div>

                    <div class="form-group row justify-content-around py-2">
                      <label class="col-4">Name</label>
                      <div class="col col-8">
                        <input v-model="stock.name" type="text" class="form-control-sm form-control">
                      </div>
                    </div>

                    <div class="form-group row justify-content-around py-2">
                      <label class="col-4">Shares</label>
                      <div class="col col-8">
                        <input v-model.number="stock.shares" type="number" class="form-control-sm form-control">
                      </div>
                    </div>

                    <div class="form-group row justify-content-around py-2">
                      <label class="col-4">Purchase Price</label>
                      <div class="col col-8">
                        <input v-model.number="stock.purchase_price" type="number" class="form-control-sm form-control">
                      </div>
                    </div>

                    <div class="form-group row justify-content-around py-2">
                      <label class="col-4">Purchase Date</label>
                      <div class="col col-8">
                        <input v-model="stock.purchase_date" type="date" class="form-control-sm form-control">
                      </div>
                    </div>

                    <!-- If your API has these, keep them; else remove -->
                    <div class="form-group row justify-content-around py-2">
                      <label class="col-4">Recent Price</label>
                      <div class="col col-8">
                        <input v-model.number="stock.recent_price" type="number" class="form-control-sm form-control">
                      </div>
                    </div>

                    <div class="form-group row justify-content-around py-2">
                      <label class="col-4">Recent Date</label>
                      <div class="col col-8">
                        <input v-model="stock.recent_date" type="date" class="form-control-sm form-control">
                      </div>
                    </div>

                    <div class="row justify-content-around">
                      <div v-if="!isUpdate" class="btn btn-primary col-4" @click="createStock">Save</div>
                      <div v-else class="btn btn-primary col-4" @click="updateStock">Update</div>
                      <div class="btn btn-secondary col-4" @click="cancelOperation">Cancel</div>
                    </div>

                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script>
import router from '../router';
import { APIService } from '../http/APIService';
const apiService = new APIService();

export default {
  name: 'StockCreate',
  beforeCreate() {
    const ok = localStorage.getItem("isAuthenticated") &&
               JSON.parse(localStorage.getItem("isAuthenticated")) === true;
    if (!ok) router.push('/auth');
  },
  data() {
    return {
      customers: [],
      stock: {},
      pageTitle: 'Add New Stock',
      isUpdate: false,
      showMsg: ''
    }
  },
  methods: {
    getCustomers() {
      apiService.getCustomerList().then(r => {
        this.customers = r.data.data;
      }).catch(() => router.push('/auth'));
    },
    createStock() {
      apiService.addNewStock(this.stock).then(r => {
        if (r.status === 201 || r.status === 200) {
          this.showMsg = '';
          router.push('/stock-list/new');
        } else {
          this.showMsg = 'error';
        }
      }).catch(() => this.showMsg = 'error');
    },
    updateStock() {
      apiService.updateStock(this.stock).then(r => {
        if (r.status === 200) {
          router.push('/stock-list/update');
        } else {
          this.showMsg = 'error';
        }
      }).catch(() => this.showMsg = 'error');
    },
    cancelOperation() { router.push('/stock-list'); }
  },
  mounted() {
    this.getCustomers();
    if (this.$route.params.pk) {
      this.pageTitle = 'Edit Stock';
      this.isUpdate = true;
      apiService.getStock(this.$route.params.pk).then(r => {
        this.stock = r.data;
      }).catch(() => this.showMsg = 'error');
    }
  }
}
</script>
