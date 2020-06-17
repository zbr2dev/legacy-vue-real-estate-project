<template>
  <div class="units-wrapper">
    <vs-table
        stripe
        search
        :data="myBuildings">
      <template slot="header">
        <h3>
          My Buildings
        </h3>
      </template>
      <template slot="thead">
        <vs-th>
          Name
        </vs-th>
        <vs-th>
          City
        </vs-th>
        <vs-th>
          Unit Count
        </vs-th>
        <vs-th>
          Actions
        </vs-th>
      </template>
      <template slot-scope="{data}">
        <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data" >
          <vs-td :data="data[indextr].name">
            {{data[indextr].name}}
          </vs-td>

          <vs-td :data="data[indextr].city">
           {{ data[indextr].city }}
          </vs-td>

          <vs-td :data="data[indextr].units">
            {{data[indextr].units.items.length}}
          </vs-td>

          <vs-td :data="data[indextr].id">
            <router-link class="ml-2 mr-2" :to="'../../building-details/' + data[indextr].id" target="_blank"><vs-icon color="#626262" size="small" icon="visibility"></vs-icon></router-link>
            <router-link  class="ml-2 mr-2" :to="'../../create-building/' + data[indextr].id + '/edit'" target="_blank"><vs-icon color="#626262" size="small" icon="create"></vs-icon></router-link>
            <vs-icon @click="deleteBuilding(data[indextr].id, indextr)" color="#626262" size="small" class="ml-2 mr-2 cursor-pointer" icon="delete_forever"></vs-icon>
          </vs-td>
        </vs-tr>
      </template>
    </vs-table>
  </div>
</template>

<script>
    import {API, graphqlOperation} from "aws-amplify";
    import { listUnits } from "../graphql/queries";
    import { deleteBuilding } from "../graphql/mutations"
    import {listMyBuildings} from "../graphql/custom-queries";
    export default {
        data(){
            return{
                myBuildings: [],
                selected: [],
            }
        },
        methods: {
            async listMyBuildings(){
                this.myBuildings = await API.graphql(graphqlOperation(listMyBuildings, {limit: 1000, filter: {owner: {eq: this.$store.state.userObject.id}}}))
                this.myBuildings = this.myBuildings.data.listBuildings.items;
            },
            async deleteBuilding(id, index){
                let deleteInput = {};
                deleteInput.id = id;
                await API.graphql(graphqlOperation(deleteBuilding, { input:  deleteInput }))
                this.myBuildings.splice(index, 1);
            }
        },
        mounted() {
            this.listMyBuildings();
        }
    }
</script>

<style>
  td span a{
    z-index: 1000;
  }
</style>
