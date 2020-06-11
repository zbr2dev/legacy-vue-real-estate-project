<template>
  <div class="units-wrapper">
    <vs-table stripe :data="myUnits">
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
        <vs-td :data="data[indextr].email">
          {{data[indextr].nickname}}
        </vs-td>

        <vs-td :data="data[indextr].username">
          {{data[indextr].building.name}}
        </vs-td>

        <vs-td :data="data[indextr].deal">
          <router-link v-if="data[indextr].deal != null" :to="data[indextr].id">View Deal</router-link>
          <span v-else>Not In Deal</span>
        </vs-td>

        <vs-td :data="data[indextr].id">
          <router-link :to="'../unit-details/' + data[indextr].id">View</router-link>
        </vs-td>
      </template>
    </vs-table>
  </div>
</template>

<script>
 import {API, graphqlOperation} from "aws-amplify";
 import { listUnits } from "../../graphql/queries"
 import {listMyUnits} from "../../graphql/custom-queries";
  export default {
     data(){
         return{
            myUnits: [],
         }
     },
      methods: {
         async listMyUnits(){
             this.myUnits = await API.graphql(graphqlOperation(listMyUnits, {filter: {owner: {eq: this.$store.state.userObject.id}}}))
         }
      },
      mounted() {
         this.listMyUnits();
      }
  }
</script>

<style>

</style>
