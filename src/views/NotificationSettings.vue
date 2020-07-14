<template>
  <vx-card no-shadow>

    <div class="mb-base">
      <h6 class="mb-4">Activity</h6>

      <div class="flex items-center mb-4">
        <vs-switch v-model="grant" />
        <span class="ml-4">Notify me when someone granted access</span>
      </div>
      <div class="flex items-center mb-4">
        <vs-switch v-model="deny" />
        <span class="ml-4">Notify me when someone denied access</span>
      </div>
      <div class="flex items-center mb-4" v-if="this.$store.state.sa">
        <vs-switch v-model="request" />
        <span class="ml-4">Notify me when someone requested access</span>
      </div>
      <div class="flex items-center mb-4">
        <vs-switch v-model="newDeal" />
        <span class="ml-4">Notify me on new deal</span>
      </div>
      <div class="flex items-center mb-4">
        <vs-switch v-model="digest" />
        <span class="ml-4">Send me weekly digest</span>
      </div>
    </div>

    <!-- Save & Reset Button -->
    <div class="flex flex-wrap items-center justify-end mt-base">
      <vs-button class="ml-auto mt-2" @click="updateNotificationSettings">Save Changes</vs-button>
      <vs-button class="ml-4 mt-2" type="border" color="warning" @click="setDefault">Reset</vs-button>
    </div>
  </vx-card>
</template>

<script>
import { updateUser } from "../graphql/mutations";
import { API, graphqlOperation } from "aws-amplify";
export default {
  data () {
    return {
      grant: false,
      deny: false,
      request: false,
      newDeal: false,
      digest: false,
    }
  },
  methods: {
      getUserSettings() {
          //console.log(this.$store.state.userObject);
          this.grant = this.$store.state.userObject.notificationGranted;
          this.deny = this.$store.state.userObject.notificationDenied;
          this.request = this.$store.state.userObject.notificationRequests;
          this.newDeal = this.$store.state.userObject.notificationNew;
          this.digest = this.$store.state.userObject.notificationDigest;
          if (this.grant == null) this.grant = false;
          if (this.deny == null) this.deny = false;
          if (this.request == null) this.request = false;
          if (this.newDeal == null) this.newDeal = false;
          if (this.digest == null) this.digest = false;
      },
      async updateNotificationSettings() {
          this.$vs.loading({background: "white"});
          let request = {};
          request.id = this.$store.state.userObject.id;
          request.notificationGranted = this.grant;
          request.notificationDenied = this.deny;
          request.notificationRequests = this.request;
          request.notificationNew = this.newDeal;
          request.notificationDigest = this.digest;
          let newUserObject = await API.graphql(graphqlOperation(updateUser, {input: request}));
          //console.log(newUserObject);
          this.$store.commit('setUserObject', newUserObject.data.updateUser);
          this.getUserSettings();
          this.$vs.loading.close();
      },
      async setDefault() {
          this.$vs.loading({background: "white"});
          let request = {};
          request.id = this.$store.state.userObject.id;
          request.notificationGranted = true;
          request.notificationDenied = false;
          request.notificationRequests = true;
          request.notificationNew = false;
          request.notificationDigest = true;
          let newUserObject = await API.graphql(graphqlOperation(updateUser, {input: request}));
          this.$store.commit('setUserObject', newUserObject.data.updateUser);
          this.getUserSettings();
          this.$vs.loading.close();
      }
  },
  mounted() {
      this.getUserSettings();
  }
}
</script>
