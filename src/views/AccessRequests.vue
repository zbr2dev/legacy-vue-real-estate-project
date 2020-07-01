<template>
  <div class="h-full">
    <h1>Unit Access Requests</h1>
    <div
      :key="parent_index"
      class="access-request flex flex-col w-1/2 justify-between items-start"
      v-for="(item, parent_index) in myUnits"
      v-if="item.accessRequets.items.length > 0"
    >
      <div class="h-full w-full">
        <h4>Unit Nickname: {{ item.nickname }}</h4>
        <div
          :key="index"
          class="flex items-center mt-2 flex-grow-1 justify-between w-full"
          v-for="(request, index) in item.accessRequets.items"
        >
          <span>User {{ request.user_name }} had requested access</span>
          <div class="flex">
            <vs-button
              @click="
                allowAccess(
                  request.unit.id,
                  request.user,
                  request.unit.userAccess,
                  request.id,
                  parent_index,
                  index
                )
              "
              class="ml-2"
            >
              Allow
            </vs-button>
            <vs-button
              @click="denyAccess(request.id, parent_index, index, 1)"
              class="ml-2"
              >Deny</vs-button
            >
          </div>
        </div>
      </div>
    </div>
    <h1>Building Access Requests</h1>
    <div
      :key="parent_index"
      class="access-request flex flex-col w-1/2 justify-between items-start"
      v-for="(item, parent_index) in myBuildings"
      v-if="item.accessRequets.items.length > 0"
    >
      <div class="h-full w-full" v-if="item.accessRequets.items.length > 0">
        <h4>Building Name: {{ item.name }}</h4>
        <div
          :key="index"
          class="flex items-center mt-2 flex-grow-1 justify-between w-full"
          v-for="(request, index) in item.accessRequets.items"
        >
          <span>User {{ request.user_name }} had requested access</span>
          <div class="flex">
            <vs-button
              @click="
                allowBuildingAccess(
                  request.building.id,
                  request.user,
                  request.building.userAccess,
                  request.id,
                  parent_index,
                  index
                )
              "
              class="ml-2"
            >
              Allow
            </vs-button>
            <vs-button
              @click="denyAccess(request.id, parent_index, index, 2)"
              class="ml-2"
              >Deny</vs-button
            >
          </div>
        </div>
      </div>
    </div>
    <h1>Deal Access Requests</h1>
    <div
      :key="parent_index"
      class="access-request flex flex-col w-1/2 justify-between items-start"
      v-for="(item, parent_index) in myDeals"
      v-if="item.accessRequets.items.length > 0"
    >
      <div class="h-full w-full" v-if="item.accessRequets.items.length > 0">
        <h4>Deal: {{ item.title }}</h4>
        <div
          :key="index"
          class="flex items-center mt-2 flex-grow-1 justify-between w-full"
          v-for="(request, index) in item.accessRequets.items"
        >
          <span>User {{ request.user_name }} had requested access</span>
          <div class="flex">
            <vs-button
              @click="
                allowDealAccess(
                  request.deal.id,
                  request.user,
                  request.deal.userAccess,
                  request.id,
                  parent_index,
                  index
                )
              "
              class="ml-2"
            >
              Allow
            </vs-button>
            <vs-button
              @click="
                denyDealAccess(
                  request.id,
                  parent_index,
                  index,
                  request.deal.id,
                  request.user
                )
              "
              class="ml-2"
              >Deny</vs-button
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { API, graphqlOperation } from "aws-amplify";
import {
  listMyBuildings,
  listMyDeals,
  listMyUnits,
} from "../graphql/custom-queries";
import {
  deleteAccessRequest,
  updateBuilding,
  updateDeal,
  updateUnit,
  createNotification,
} from "../graphql/mutations";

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
      this.myUnits = await API.graphql(
        graphqlOperation(listMyUnits, {
          filter: { owner: { eq: this.$store.state.userObject.id } },
        })
      );
      this.myUnits = this.myUnits.data.listUnits.items;
      console.log(this.myUnits);
    },
    async listMyBuildings() {
      this.myBuildings = await API.graphql(
        graphqlOperation(listMyBuildings, {
          filter: { owner: { eq: this.$store.state.userObject.id } },
        })
      );
      this.myBuildings = this.myBuildings.data.listBuildings.items;
      console.log(this.myBuildings);
    },
    async listMyDeals() {
      this.myDeals = await API.graphql(
        graphqlOperation(listMyDeals, {
          filter: { owner: { eq: this.$store.state.userObject.id } },
        })
      );
      this.myDeals = this.myDeals.data.listDeals.items;
      console.log(this.myDeals);
    },
    async allowAccess(id, user, accessArray, requestID, parent_index, index) {
      this.$vs.loading({ background: "white" });
      if (accessArray == null) accessArray = [];
      let updateInput = {
        id: id,
        userAccess: [...accessArray],
      };
      updateInput.userAccess.push(user);
      await API.graphql(graphqlOperation(updateUnit, { input: updateInput }));
      let deleteRequest = {
        id: requestID,
      };
      await API.graphql(
        graphqlOperation(deleteAccessRequest, { input: deleteRequest })
      );
      //console.log(this.myUnits[parent_index].accessRequets.items);
      this.myUnits[parent_index].accessRequets.items.splice(index, 1);
      //console.log(this.myUnits[parent_index].accessRequets.items);
      this.$vs.loading.close();
    },
    async allowBuildingAccess(
      id,
      user,
      accessArray,
      requestID,
      parent_index,
      index
    ) {
      this.$vs.loading({ background: "white" });
      if (accessArray == null) accessArray = [];
      let updateInput = {
        id: id,
        userAccess: [...accessArray],
      };
      updateInput.userAccess.push(user);
      await API.graphql(
        graphqlOperation(updateBuilding, { input: updateInput })
      );
      let deleteRequest = {
        id: requestID,
      };
      await API.graphql(
        graphqlOperation(deleteAccessRequest, { input: deleteRequest })
      );
      //console.log(this.myBuildings[parent_index].accessRequets.items);
      this.myBuildings[parent_index].accessRequets.items.splice(index, 1);
      //console.log(this.myBuildings[parent_index].accessRequets.items);
      this.$vs.loading.close();
    },
    async allowDealAccess(
      id,
      user,
      accessArray,
      requestID,
      parent_index,
      index
    ) {
      this.$vs.loading({ background: "white" });
      if (accessArray == null) accessArray = [];
      let updateInput = {
        id: id,
        userAccess: [...accessArray],
      };
      updateInput.userAccess.push(user);
      await API.graphql(graphqlOperation(updateDeal, { input: updateInput }));
      let deleteRequest = {
        id: requestID,
      };
      await API.graphql(
        graphqlOperation(deleteAccessRequest, { input: deleteRequest })
      );
      //console.log(this.myDeals[parent_index].accessRequets.items);
      this.myDeals[parent_index].accessRequets.items.splice(index, 1);
      //console.log(this.myDeals[parent_index].accessRequets.items);
      let notificationInput = {};
      notificationInput.notificationDealId = id;
      notificationInput.notificationSenderId = this.$store.state.userObject.id;
      notificationInput.notificationUserId = user;
      notificationInput.type = 2;
      await API.graphql(
        graphqlOperation(createNotification, { input: notificationInput })
      );
      this.$vs.loading.close();
    },
    async denyAccess(requestID, parent_index, index, type) {
      this.$vs.loading({ background: "white" });
      let deleteRequest = {
        id: requestID,
      };
      await API.graphql(
        graphqlOperation(deleteAccessRequest, { input: deleteRequest })
      );
      if (type === 2)
        this.myBuildings[parent_index].accessRequets.items.splice(index, 1);
      if (type === 1)
        this.myUnits[parent_index].accessRequets.items.splice(index, 1);
      if (type === 3)
        this.myDeals[parent_index].accessRequets.items.splice(index, 1);
      let notificationInput = {};
      notificationInput.notificationDealId = id;
      notificationInput.notificationSenderId = this.$store.state.userObject.id;
      notificationInput.notificationUserId = user;
      notificationInput.type = 3;
      await API.graphql(
        graphqlOperation(createNotification, { input: notificationInput })
      );
      this.$vs.loading.close();
    },
    async denyDealAccess(requestID, parent_index, index, deal_id, user) {
      this.$vs.loading({ background: "white" });
      let deleteRequest = {
        id: requestID,
      };
      await API.graphql(
        graphqlOperation(deleteAccessRequest, { input: deleteRequest })
      );
      this.myDeals[parent_index].accessRequets.items.splice(index, 1);
      let notificationInput = {};
      notificationInput.notificationDealId = deal_id;
      notificationInput.notificationSenderId = this.$store.state.userObject.id;
      notificationInput.notificationUserId = user;
      notificationInput.type = 3;
      await API.graphql(
        graphqlOperation(createNotification, { input: notificationInput })
      );
      this.$vs.loading.close();
    },
  },
  mounted() {
    this.listMyUnits();
    this.listMyBuildings();
    this.listMyDeals();
  },
};
</script>

<style>
.access-request {
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23);
  padding: 1rem;
  margin: 1rem;
}
</style>
