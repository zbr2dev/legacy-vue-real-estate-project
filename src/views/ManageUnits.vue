<template>
  <div class="units-wrapper">
    <vs-table
              stripe
              search
              :data="myUnits">
      <template slot="header">
        <h3>
          My Units
        </h3>
      </template>
      <template slot="thead">
        <vs-th>
          Nickname
        </vs-th>
        <vs-th>
          Building
        </vs-th>
        <vs-th>
          In Deal
        </vs-th>
        <vs-th>
          Actions
        </vs-th>
      </template>
      <template slot-scope="{data}">
        <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data" >
        <vs-td :data="data[indextr]">
          {{data[indextr].nickname}}
        </vs-td>

        <vs-td v-if="data[indextr].buildingName != null" :data="data[indextr].buildingName.name">
          {{data[indextr].buildingName.name}}
        </vs-td>
          <vs-td v-else :data="data[indextr].buildingName">

          </vs-td>
        <vs-td :data="data[indextr].deal">
          <router-link v-if="data[indextr].deal != null" :to="'../../deal-details/' + data[indextr].deal.id" target="_blank">View Deal</router-link>
          <span v-else>Not In Deal</span>
        </vs-td>

        <vs-td :data="data[indextr].id">
          <router-link class="ml-2 mr-2" :to="'../../unit-details/' + data[indextr].id" target="_blank"><vs-icon color="#626262" size="small" icon="visibility"></vs-icon></router-link>
          <router-link  class="ml-2 mr-2" :to="'../../create-unit/' + data[indextr].id + '/edit'" target="_blank"><vs-icon color="#626262" size="small" icon="create"></vs-icon></router-link>
          <vs-icon @click="deleteUnit(data[indextr].id, indextr)" color="#626262" size="small" class="ml-2 mr-2 cursor-pointer" icon="delete_forever"></vs-icon>
        </vs-td>
        </vs-tr>
      </template>
    </vs-table>
  </div>
</template>

<script>
 import {API, graphqlOperation} from "aws-amplify";
 import { listUnits } from "../graphql/queries";
 import { deleteUnit } from "../graphql/mutations"
 import {listMyUnits} from "../graphql/custom-queries";
  export default {
     data(){
         return{
            myUnits: [],
             selected: [],
         }
     },
      methods: {
         async listMyUnits(){
             this.myUnits = await API.graphql(graphqlOperation(listMyUnits, {limit: 1000, filter: {owner: {eq: this.$store.state.userObject.id}}}))
             this.myUnits = this.myUnits.data.listUnits.items;
         },
          async deleteUnit(id, index){
             let deleteInput = {};
             deleteInput.id = id;
             await API.graphql(graphqlOperation(deleteUnit, { input:  deleteInput }))
              this.myUnits.splice(index, 1);
          }
      },
      mounted() {
         this.listMyUnits();
      }
  }
</script>

<style>

</style>
