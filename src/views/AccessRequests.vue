<template>
  <div class="h-full">
    <h1>Unit Access Requests</h1>
    <div :key="parent_index" class="access-request flex flex-col w-1/2 justify-between items-start"
         v-for="item, parent_index in myUnits">
      <div class="h-full" v-if="item.accessRequets.items.length > null">
        <h2>Unit Nickname: {{item.nickname}}</h2>
        <div :key="index" class="flex items-center mt-2 flex-grow-1 justify-between"
             v-for="request, index in item.accessRequets.items">
          <span>User {{request.user}} had requested access to {{request.unit.nickname}}</span>
          <div class="flex">
            <vs-button
                @click="allowAccess(request.unit.id, request.user, request.unit.userAccess, request.id, parent_index, index)"
                class="ml-2">
              Allow
            </vs-button>
            <vs-button @click="denyAccess(request.id, parent_index, index)" class="ml-2">Deny</vs-button>
          </div>
        </div>
      </div>
      <div class="h-full" v-else>
        Nothing here right now...
      </div>
    </div>
    <h1>Building Access Requests</h1>
    <div :key="parent_index" class="access-request flex flex-col w-1/2 justify-between items-start"
         v-for="item, parent_index in myBuildings">
      <div class="h-full" v-if="item.accessRequets.items.length > null">
        <h2>Building Name: {{item.name}}</h2>
        <div :key="index" class="flex items-center mt-2 flex-grow-1 justify-between"
             v-for="request, index in item.accessRequets.items">
          <span>User {{request.user}} had requested access to {{request.building.name}}</span>
          <div class="flex">
            <vs-button
                @click="allowBuildingAccess(request.building.id, request.user, request.building.userAccess, request.id, parent_index, index)"
                class="ml-2">
              Allow
            </vs-button>
            <vs-button @click="denyAccess(request.id, parent_index, index)" class="ml-2">Deny</vs-button>
          </div>
        </div>
      </div>
      <div class="h-full" v-else>
        Nothing here right now...
      </div>
    </div>
    <h1>Deal Access Requests</h1>
    <div :key="parent_index" class="access-request flex flex-col w-1/2 justify-between items-start"
         v-for="item, parent_index in myDeals">
      <div class="h-full" v-if="item.accessRequets.items.length > null">
        <h2>Deal: {{item.id}}</h2>
        <div :key="index" class="flex items-center mt-2 flex-grow-1 justify-between"
             v-for="request, index in item.accessRequets.items">
          <span>User {{request.user}} had requested access to deal</span>
          <div class="flex">
            <vs-button
                @click="allowDealAccess(request.deal.id, request.user, request.deal.userAccess, request.id, parent_index, index)"
                class="ml-2">
              Allow
            </vs-button>
            <vs-button @click="denyAccess(request.id, parent_index, index)" class="ml-2">Deny</vs-button>
          </div>
        </div>
      </div>
      <div class="h-full" v-else>
        Nothing here right now...
      </div>
    </div>
  </div>
</template>

<script>
    import {API, graphqlOperation} from "aws-amplify";
    import {listMyBuildings, listMyDeals, listMyUnits} from "../graphql/custom-queries";
    import {deleteAccessRequest, updateBuilding, updateDeal, updateUnit} from "../graphql/mutations";

    export default {
        data() {
            return {
                myUnits: [],
                myBuildings: [],
                myDeals: [],
            };
        },
        methods: {
            async listMyUnits() {
                this.myUnits = await API.graphql(graphqlOperation(listMyUnits, {filter: {owner: {eq: this.$store.state.userObject.id}}}));
                this.myUnits = this.myUnits.data.listUnits.items;
                console.log(this.myUnits);
            },
            async listMyBuildings() {
                this.myBuildings = await API.graphql(graphqlOperation(listMyBuildings, {filter: {owner: {eq: this.$store.state.userObject.id}}}));
                this.myBuildings = this.myBuildings.data.listBuildings.items;
                console.log(this.myBuildings);
            },
            async listMyDeals() {
                this.myDeals = await API.graphql(graphqlOperation(listMyDeals, {filter: {owner: {eq: this.$store.state.userObject.id}}}));
                this.myDeals = this.myDeals.data.listDeals.items;
                console.log(this.myDeals);
            },
            async allowAccess(id, user, accessArray, requestID, parent_index, index) {
                this.$vs.loading({background: "white"});
                if (accessArray == null) accessArray = [];
                let updateInput = {
                    id: id,
                    userAccess: [...accessArray],
                };
                updateInput.userAccess.push(user);
                await API.graphql(graphqlOperation(updateUnit, {input: updateInput}));
                let deleteRequest = {
                    id: requestID
                };
                await API.graphql(graphqlOperation(deleteAccessRequest, {input: deleteRequest}));
                //console.log(this.myUnits[parent_index].accessRequets.items);
                this.myUnits[parent_index].accessRequets.items.splice(index, 1);
                //console.log(this.myUnits[parent_index].accessRequets.items);
                this.$vs.loading.close();
            },
            async allowBuildingAccess(id, user, accessArray, requestID, parent_index, index) {
                this.$vs.loading({background: "white"});
                if (accessArray == null) accessArray = [];
                let updateInput = {
                    id: id,
                    userAccess: [...accessArray],
                };
                updateInput.userAccess.push(user);
                await API.graphql(graphqlOperation(updateBuilding, {input: updateInput}));
                let deleteRequest = {
                    id: requestID
                };
                await API.graphql(graphqlOperation(deleteAccessRequest, {input: deleteRequest}));
                //console.log(this.myBuildings[parent_index].accessRequets.items);
                this.myBuildings[parent_index].accessRequets.items.splice(index, 1);
                //console.log(this.myBuildings[parent_index].accessRequets.items);
                this.$vs.loading.close();
            },
            async allowDealAccess(id, user, accessArray, requestID, parent_index, index) {
                this.$vs.loading({background: "white"});
                if (accessArray == null) accessArray = [];
                let updateInput = {
                    id: id,
                    userAccess: [...accessArray],
                };
                updateInput.userAccess.push(user);
                await API.graphql(graphqlOperation(updateDeal, {input: updateInput}));
                let deleteRequest = {
                    id: requestID
                };
                await API.graphql(graphqlOperation(deleteAccessRequest, {input: deleteRequest}));
                //console.log(this.myDeals[parent_index].accessRequets.items);
                this.myDeals[parent_index].accessRequets.items.splice(index, 1);
                //console.log(this.myDeals[parent_index].accessRequets.items);
                this.$vs.loading.close();
            },
            async denyAccess(requestID, parent_index, index) {
                this.$vs.loading({background: "white"});
                let deleteRequest = {
                    id: requestID
                };
                await API.graphql(graphqlOperation(deleteAccessRequest, {input: deleteRequest}));
                this.myBuildings[parent_index].accessRequets.items.splice(index, 1);
                this.$vs.loading.close();
            }
        },
        mounted() {
            this.listMyUnits();
            this.listMyBuildings();
            this.listMyDeals();
        }
    };
</script>

<style>

</style>
