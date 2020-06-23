<template>
  <div class="flex flex-wrap justify-between edit-profile">
    <h2 class="ml-3 mb-2 sm:mb-0">Profile picture</h2>
    <div class="sm:flex items-center w-full flex-shrink-0 justify-start profile mt-2">
      <img :src="userImage" alt="user-img" class="user-img shadow-md rounded-lg block ml-3">
      <input class="ml-3 mt-2 sm:mt-0" id="uploadAvatar" type="file">
    </div>
    <vs-input
        class="w-full lg:w-2/5 xxl:w-3/12 m-3"
        color="#707070"
        label="First name"
        name="given_name"
        placeholder="Enter your first name"
        v-model="user.firstName"/>
    <vs-input
        class="w-full lg:w-2/5 xxl:w-3/12 m-3"
        color="#707070"
        label="Last name"
        name="family_name"
        placeholder="Enter your last name"
        v-model="user.lastName"/>
    <div class="flex flex-col w-full lg:w-2/5 xxl:w-3/12 m-3">
      <vs-input
          class="w-full"
          color="#707070"
          label="Email"
          name="email"
          placeholder="Enter your email"
          v-model="user.email"
          v-validate="'email'"/>
      <span class="text-danger text-sm">{{errors.first("email")}}</span>
    </div>
    <vs-input
        class="w-full lg:w-2/5 xxl:w-3/12 m-3"
        color="#707070"
        label="Mobile Phone Number"
        name="mobile_phone_number"
        placeholder="Enter your mobile phone number"
        v-model="user.mobile"/>
    <vs-input
        class="w-full lg:w-2/5 xxl:w-3/12 m-3"
        color="#707070"
        label="Phone Number"
        name="phone_number"
        placeholder="Enter your phone number"
        v-model="user.tel"/>
    <div class="w-full flex flex-col justify-center mt-8">
      <h4>Edit your newsletter</h4>
      <vs-textarea v-model="user.newsletter"/>
    </div>
    <div class="w-full flex justify-center mt-8">
      <vs-button @click="updateUser()" class="float-right rounded-full sign-in-button" color="#fbbf81" size="large">
        Save
      </vs-button>
    </div>
  </div>
</template>

<script>
    import Datepicker from "vuejs-datepicker";
    import vSelect from "vue-select";
    import {API, graphqlOperation, Storage} from "aws-amplify";
    import {updateUser} from "../graphql/mutations";

    export default {
        data() {
            return {
                given_name: "John",
                family_name: "Doe",
                middle_name: "",
                userImage: "",
                textarea: "",
                email: "johndoe@gmail.com",
                phone_number: "+16045550097",
                birthdate: new Date("1971-05-02"),
                city: "New York",
                gender: "Rather not say",
                user: {},
                options: [
                    {id: 1, label: "Female"},
                    {id: 3, label: "Male"},
                    {id: 2, label: "Rather not say"},
                ],
            };
        },
        methods: {
            async getCurrentUser() {
                this.user = this.$store.state.userObject;
                if (this.user.newsletter == null) this.user.newsletter = "Hi! My name is " + this.user.firstName + " " + this.user.lastName;
                Storage.get(this.user.avatar)
                    .then(result => {
                        this.userImage = result;
                    });
                //console.log(this.user);
            },
            async updateUser() {
                this.$vs.loading({background: "white"});
                let updatedUser = {};
                updatedUser.id = this.user.id;
                updatedUser.firstName = this.user.firstName;
                updatedUser.lastName = this.user.lastName;
                updatedUser.email = this.user.email;
                updatedUser.mobile = this.user.mobile;
                updatedUser.newsletter = this.user.newsletter;
                //console.log(updatedUser.newsletter);
                let selectedFile = document.getElementById("uploadAvatar").files;
                //console.log(selectedFile[0]);
                if (selectedFile[0]) {
                    updatedUser.avatar = updatedUser.id + selectedFile[0].name;
                    //console.log(updatedUser.avatar);
                    Storage.put(updatedUser.avatar, selectedFile[0], {
                        contentType: selectedFile[0].type
                    });
                }
                //console.log(updatedUser);
                this.user = await API.graphql(graphqlOperation(updateUser, {input: updatedUser}));
                this.user = this.user.data.updateUser;
                let mergeUser = {...this.$store.state.userObject, ...this.user};
                //console.log(mergeUser);
                this.$store.commit("setUserObject", mergeUser);
                if (selectedFile[0]) {
                    setTimeout(this.waitUpload, 10000);
                } else this.$vs.loading.close();
            },
            waitUpload() {
                this.$router.go(0);
            }
        },
        mounted() {
            //setTimeout((console.log(this.birthdate)), 3000);
            this.getCurrentUser();
            this.$vs.loading.close();
        },
        components: {
            Datepicker, vSelect
        },
        computed: {}
    };
</script>

<style>
  .user-img {
    width: 200px;
    height: auto;
  }

  @media (min-width: 1024px) {
    .edit-profile {
      margin-top: 6rem;
    }
  }

  .content-wrapper {
    min-height: 100% !important;
  }

  .vs-input input {
    background-color: #f0f0f0;
    border: none !important;
    border-radius: 9999px;
  }

  .vdp-datepicker input {
    background-color: #f0f0f0;
    border: none !important;
    border-radius: 9999px;
  }

  .vs__dropdown-option--highlight {
    background: #f5bf88;
  }

  .v-select {
    background-color: #f0f0f0;
    border: none !important;
    border-radius: 9999px;
    margin-top: 5px;
  }

  .vs__dropdown-toggle {
    border: none;
    border-radius: 9999px;
  }

  .vs-input--label {
    font-size: 15px;
  }

  label {
    padding-left: 5px;
  }

  .vs__dropdown-menu {
    border-radius: 15px;
    border: none;
    padding: 0;
  }

  .con-input-upload {

  }

  .vs-con-input {
    margin-top: 5px;
  }

  .profile {
    margin-top: -20px;
  }

  .datepicker {
    margin-top: 5px;
  }

  @media (max-width: 575px) {
    .con-upload {
      margin-top: 20px;
    }

    .con-img-upload {
      padding: 0 !important;
    }

    .con-input-upload {
      margin: 0;
    }

    .profile {
      margin-top: 0;
    }
  }
</style>
