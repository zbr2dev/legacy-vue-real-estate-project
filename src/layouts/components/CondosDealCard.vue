<template>
  <vx-card class="overlay-card card-alignment overflow-hidden flex-grow">
    <template slot="no-body">
      <img alt="user-profile-cover"
           class="responsive overlay-img"
           src="https://sydneyexpert.com/wp-content/uploads/2019/11/Sydney-street-in-the-Rocks-at-night.jpg" v-if="titleImage == ''">
      <img :src="titleImage" alt="user-profile-cover" class="responsive overlay-img" v-else>
      <vs-icon :icon="(this.$store.state.userObject.favorites.includes(deal.id)) ? 'favorite' : 'favorite_border'" @click.stop="addToFavorites(deal.id)" class="save cursor-pointer" color="#fbbf81"
               size="medium"></vs-icon>
      <div class="card-overlay text-white h-full flex flex-col justify-center">
        <p class="building-status text-center mb-2" v-if="deal.building!=null">{{deal.building.status}}</p>
        <h4 class="text-white text-center mb-4 deal-title">{{deal.title}}</h4>
        <h5 class="text-white text-center mb-2 unit-count" v-if="deal.unitNumbers != null">
          {{deal.unitNumbers.items.length}} Units</h5>
        <h4 class="text-white text-center mb-2 unit-count">{{deal.dollarValues.toLocaleString("en-US", {style:
          "currency", currency: "USD"})}}</h4>
        <h6 class="text-white text-center mb-4 unit-count">20% Discount / $4mm Savings</h6>
        <vs-button @click="viewDetails(deal.id)" class="view-btn text-black self-center mb-2" color="#FFFFFF">View
          Details
        </vs-button>
        <vs-button
            @click="requestAccess(deal.id)"
            class="request-btn text-white self-center" color="#FFFFFF" type="flat" v-if="deal.privacy != 'Public' && !deal.userAccess.includes(this.$store.state.userObject.id) && deal.owner != this.$store.state.userObject.id && this.$store.state.userObject.accessRequests != null && !this.$store.state.userObject.accessRequests.includes(deal.id)">
          Request Access
        </vs-button>
      </div>
    </template>
    <template slot="footer">
      <div class="flex justify-around fields">
        <span class="w-2/12 first-margin">CAP RATE</span>
        <span class="w-3/12">PROJ. NOI</span>
        <span class="w-2/12">PROJ. ROI</span>
        <span class="w-3/12">5YR APPR</span>
      </div>
      <div class="flex justify-around values h-full w-full background-white">
        <span class="w-2/12 first-margin">12%</span>
        <span class="w-3/12">$120k/mo</span>
        <span class="w-2/12">67%</span>
        <span class="w-3/12">+$2.3m</span>
      </div>
    </template>
  </vx-card>
</template>

<script>
    import {API, graphqlOperation, Storage} from "aws-amplify";
    import {createAccessRequest, updateUser, createNotification} from "../../graphql/mutations";

    export default {
        data() {
            return {
                title: {},
                moment: {},
                link: "",
                titleImage: "",
            };
        },
        name: "dealCard",
        props: {
            deal: {
                type: Object,
            },
        },
        methods: {
            viewDetails(id) {
                this.$router.push("../deal-details/" + id);
            },
            async requestAccess(id) {
                let userName = "";
                if(this.$store.state.userObject.firstName && this.$store.state.userObject.lastName)
                userName = this.$store.state.userObject.firstName + " " + this.$store.state.userObject.lastName;
                else userName = "John Doe" 
                console.log (this.$store.state.userObject.firstName);
                let request = {
                    user: this.$store.state.userObject.id,
                    accessRequestDealId: id,
                    user_name: userName,
                };
                let check = await API.graphql(
                    graphqlOperation(createAccessRequest, {input: request})
                );
                let updatedUser = {};
                updatedUser.id = this.$store.state.userObject.id;
                updatedUser.accessRequests = this.$store.state.userObject.accessRequests;
                this.$store.commit("updateUserAccessRequests", id);
                if (updatedUser.accessRequests == null) updatedUser.accessRequests = [];
                updatedUser.accessRequests.push(id);
                await API.graphql(graphqlOperation(updateUser, {input: updatedUser}));
                this.$vs.notify({
                    color: "success",
                    title: "Access Requested",
                    text: "You have succesfully requested access"
                });
                let notificationInput = {};
                notificationInput.notificationDealId = id;
                notificationInput.notificationSenderId = this.$store.state.userObject.id;
                notificationInput.notificationUserId = this.deal.owner;
                notificationInput.type = 1;
                await API.graphql(graphqlOperation(createNotification, {input: notificationInput}));
            },
            cl() {
                if (this.deal.userAccess == null) {
                    this.deal.userAccess = [1];
                }
                //console.log(this.deal);
                //console.log("I'm deal");
            },
            async addToFavorites(id) {
                let currentFavorites = this.$store.state.userObject;
                if (currentFavorites.favorites == null) currentFavorites.favorites = [];
                let updateFavorites = {
                    id: this.$store.state.currentUserID,
                    favorites: [...currentFavorites.favorites]
                };
                if (updateFavorites.favorites.includes(id) === false) {
                    updateFavorites.favorites.push(id);
                    this.$store.commit("updateUserFav", id);
                    await API.graphql(
                        graphqlOperation(updateUser, {input: updateFavorites})
                    );
                } else {
                    updateFavorites.favorites = updateFavorites.favorites.filter(item => item !== id);
                    this.$store.commit("deleteUserFav", id);
                    this.$emit("unFav");
                    await API.graphql(
                        graphqlOperation(updateUser, {input: updateFavorites})
                    );
                }
            },
            findImage() {
                if (this.deal.unitNumbers != null && this.deal.unitNumbers.items.length > 0) {
                    let dealImages = this.deal.unitNumbers.items;
                    //console.log(dealImages);
                    for (let i = 0; i < dealImages.length; i++) {
                        if (dealImages[i].images.length > 0) {
                            Storage.get(dealImages[i].images[0]).then(result => {
                                this.titleImage = result;
                                //console.log(this.titleImage);
                            });
                        }
                    }
                }
            }
        },
        beforeMount() {
            this.cl();
            this.findImage();
        }
    };
</script>

<style>
  .vx-card {
    border-radius: 15px;
    height: 430px !important;
    width: 330px !important;
    background-color: #e6e6e6;
    margin-top: 20px;
    max-width: 330px;
  }

  .overlay-img {
    width: auto;
    height: 386px;
  }

  .deal-title {
    text-transform: uppercase;
    width: 55%;
    align-self: center;
  }

  .building-status {
    font-size: 12px;
  }

  .view-btn {
    width: 166px;
  }

  .request-btn {
    width: 166px;
  }

  .card-overlay {
    height: 386px !important;
  }

  .fields {
    font-size: 10px;
  }

  .vx-card__footer {
    background: white;
  }

  .fields {
    background: #F5F5F5;
    width: 330px !important;
    margin-left: -21px;
  }

  .values {
    width: 330px !important;
    margin-left: -21px;
  }

  .first-margin {
    margin-left: 20px;
  }

  .card-alignment {
    margin-right: 1.5%;
    margin-top: 1.5%;
  }

  @media (max-width: 1200px) {
    .vx-card {
      width: 30%;
    }
  }

  @media (max-width: 1000px) {
    .vx-card {
      width: 48%;
    }
  }

  @media (max-width: 602px) {
    .vx-card {
      width: 100%;
      max-width: unset;
    }
  }

  .save {
    position: absolute;
    right: 2%;
    top: 2%;
    z-index: 1000;
  }
</style>
