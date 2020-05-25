<template>
  <div class="flex flex-wrap justify-between edit-profile">
    <h2 class="ml-3 mb-2 sm:mb-0">Profile picture</h2>
    <div class="sm:flex items-center w-full flex-shrink-0 justify-between profile ml-3">


      <img v-if="activeUserInfo.photoURL" key="onlineImg" :src="activeUserInfo.photoURL" alt="user-img" class="shadow-md rounded-lg block" />

        <vs-upload action="https://jsonplaceholder.typicode.com/posts/" text="Upload profile picture"  @on-success="successUpload"  limit="1" class=""/>

      </div>
    <vs-input
        name="given_name"
        label="First name"
        v-model="given_name"
        color="#707070"
        class="w-full lg:w-2/5 xxl:w-3/12 m-3"/>
    <vs-input
        name="family_name"
        label="Last name"
        v-model="family_name"
        placeholder="Enter your last name"
        color="#707070"
        class="w-full lg:w-2/5 xxl:w-3/12 m-3"/>
    <vs-input
        name="middle_name"
        label="Middle name"
        v-model="middle_name"
        placeholder="Enter your middle name(optional)"
        color="#707070"
        class="w-full lg:w-2/5 xxl:w-3/12 m-3"/>
    <div class="w-full lg:w-2/5 xxl:w-3/12 m-3">
      <label>Date of Birth</label>
    <datepicker placeholder="Select Date" v-model="birthdate" class="w-full datepicker"></datepicker>
    </div>
    <vs-input
        name="email"
        label="Email"
        v-model="email"
        placeholder="Enter your email"
        color="#707070"
        class="w-full lg:w-2/5 xxl:w-3/12 m-3"/>
    <vs-input
        name="phone_number"
        label="Phone Number"
        v-model="phone_number"
        placeholder="Enter your phone number"
        color="#707070"
        class="w-full lg:w-2/5 xxl:w-3/12 m-3"/>
    <vs-input
        name="city"
        label="City"
        v-model="city"
        placeholder="Enter your city"
        color="#707070"
        class="w-full lg:w-2/5 xxl:w-3/12 m-3 lg:mb-10"/>
    <div class="w-full lg:w-2/5 xxl:w-3/12 m-3">
      <label>Gender</label>
      <v-select v-model="gender" :options="options" :dir="$vs.rtl ? 'rtl' : 'ltr'" /><br>
    </div>
    <div class="w-full flex justify-center mt-8">
      <vs-button color="#fbbf81" size="large" class="float-right rounded-full sign-in-button">Save</vs-button>
    </div>
  </div>
</template>

<script>
    import Datepicker from 'vuejs-datepicker';
    import vSelect from 'vue-select'
 export default{
     data() {
         return{
             given_name: "John",
             family_name: "Doe",
             middle_name: "",
             email: "johndoe@gmail.com",
             phone_number: "+16045550097",
             birthdate: new Date("1971-05-02"),
             city: "New York",
             gender: 'Rather not say',
             options: [
                 {id: 1, label: 'Female'},
                 {id: 3, label: 'Male'},
                 {id: 2, label: 'Rather not say'},
             ],
         }
     },
     mounted() {
         setTimeout((console.log(this.birthdate)),3000)
     },
     components: {
         Datepicker, vSelect
     },
     computed: {
         activeUserInfo() {
             return this.$store.state.AppActiveUser
         }
     }
 }
</script>

<style>
  @media(min-width:1024px){
  .edit-profile{
    margin-top: 5rem;
  }
  }
  .content-wrapper{
    min-height: 100% !important;
  }
  input{
    background-color: #f0f0f0;
    border: none !important;
    border-radius: 9999px;
  }
  .vdp-datepicker input{
    background-color: #f0f0f0;
    border: none !important;
    border-radius: 9999px;
  }
  .vs__dropdown-option--highlight{
    background: #f5bf88;
  }
  .v-select{
    background-color: #f0f0f0;
    border: none !important;
    border-radius: 9999px;
    margin-top: 5px;
  }
  .vs__dropdown-toggle{
    border: none;
    border-radius: 9999px;
  }
  .vs-input--label{
    font-size: 15px;
  }
  label{
    padding-left: 5px;
  }
  .vs__dropdown-menu{
    border-radius: 15px;
    border: none;
    padding: 0;
  }
  .con-input-upload{

  }
  .vs-con-input{
    margin-top: 5px;
  }
  .profile{
    margin-top: -20px;
  }
  .datepicker{
    margin-top: 5px;
  }
  @media(max-width:575px){
    .con-upload{
      margin-top: 20px;
    }
    .con-img-upload{
      padding: 0 !important;
    }
    .con-input-upload{
      margin: 0;
    }
    .profile{
      margin-top: 0;
    }
  }
</style>