<template>
  <div class="units-wrapper">
    <vs-table
        stripe
        search
        :data="myDeals">
      <template slot="header">
        <h3>
          My Deals
        </h3>
      </template>
      <template slot="thead">
        <vs-th>
          Title
        </vs-th>
        <vs-th>
          Building
        </vs-th>
        <vs-th>
          Unit Count
        </vs-th>
        <vs-th>
          Actions
        </vs-th>
      </template>
      <template slot-scope="{data}">
        <vs-tr v-if="data[indextr].building != null && data[indextr].unitNumbers != null && data[indextr].unitNumbers.items.length > 0" :data="tr" :key="indextr" v-for="(tr, indextr) in data" >
          <vs-td v-if="data[indextr].title != null" :data="data[indextr]">
            {{data[indextr].title}}
          </vs-td>
          <vs-td v-else>
            Deal
          </vs-td>
          <vs-td v-if="data[indextr].building != null" :data="data[indextr].building.name">
            {{data[indextr].building.name}}
          </vs-td>
          <vs-td v-else>
            None
          </vs-td>
          <vs-td v-if="data[indextr].unitNumbers != null" :data="data[indextr].unitNumbers">
            {{data[indextr].unitNumbers.items.length}}
          </vs-td>


          <vs-td :data="data[indextr].id">
            <router-link class="ml-2 mr-2" :to="'../../deal-details/' + data[indextr].id" target="_blank"><vs-icon color="#626262" size="small" icon="visibility"></vs-icon></router-link>
            <router-link  class="ml-2 mr-2" :to="'../../create-deal/' + data[indextr].id + '/edit'" target="_blank"><vs-icon color="#626262" size="small" icon="create"></vs-icon></router-link>
            <vs-icon @click="deleteDeal(data[indextr].id, indextr)" color="#626262" size="small" class="ml-2 mr-2 cursor-pointer" icon="delete_forever"></vs-icon>
          </vs-td>
        </vs-tr>
      </template>
    </vs-table>
  </div>
</template>

<script>
    import {API, graphqlOperation} from "aws-amplify";
    import { deleteDeal } from "../graphql/mutations"
    import {listDeals} from "../graphql/custom-queries";
    export default {
        data(){
            return{
                myDeals: [],
                selected: [],
            }
        },
        methods: {
            async listMyDeals(){
                this.myDeals = await API.graphql(graphqlOperation(listDeals, {limit: 1000, filter: {owner: {eq: this.$store.state.userObject.id}}}))
                this.myDeals = this.myDeals.data.listDeals.items;
                console.log(this.myDeals);
            },
            async deleteDeal(id, index){
                let deleteInput = {};
                deleteInput.id = id;
                await API.graphql(graphqlOperation(deleteDeal, { input:  deleteInput }))
                this.myDeals.splice(index, 1);
            }
        },
        mounted() {
            this.listMyDeals();
        }
    }
</script>

<style>

</style>
