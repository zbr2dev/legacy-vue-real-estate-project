<template>
  <vs-navbar
      id="login-nav"
      type="flat"
      v-model="activeItem"
      color="#FFFFFF"
      text-color="#707070"
      active-text-color="#000000"
  class="condos-navbar">
    <div slot="title">
      <vs-navbar-title>
        <router-link to="./sellers" class="flex">
          <img src="../../../../public/logo-new.png" class="logo">
        </router-link>
      </vs-navbar-title>
    </div>
    <div class="flex w-full justify-between items-center">
    <div class="flex items-center">
      <vs-navbar-item class="mr-4">
        <router-link to="../../dashboard" v-bind:class="{ active: isDashboard }">DASHBOARD </router-link>
    </vs-navbar-item>
    <vs-navbar-item class="mr-4">
      <router-link to="../../deals" v-bind:class="{ active: isDeals }">DEALS</router-link>
    </vs-navbar-item>
    </div>
      <div class="flex items-center">
    <vs-navbar-item class="mr-4">
      <router-link to="../../favorites" v-bind:class="{ active: isFavorites }">MY FAVORITES</router-link>
    </vs-navbar-item>
    <vs-navbar-item class="mr-4">
      <router-link to="../../my-deals" v-bind:class="{ active: isMyDeals }">MY DEALS</router-link>
    </vs-navbar-item>
    <profile-drop-down></profile-drop-down>
      </div>
    </div>
  </vs-navbar>
</template>

<script>

    import ProfileDropDown from "./components/ProfileDropDown.vue";

    export default {
        name: "the-navbar-horizontal",
        props: {
            activePage: Number,
            activeItem: Number,
            logo: {type: String},
            isDashboard: false,
            isDeals: false,
            isOffers: false,
            isFavorites: false,
            isMyDeals: false,
            navbarType: {
                type: String,
                required: true
            },

        },
        components: {
            ProfileDropDown,
        },
        watch: {
            "$route"() {
                this.isDashboard = this.$route.meta.isDashboard;
                this.isDeals = this.$route.meta.isDeals;
                this.isOffers = this.$route.meta.isOffers;
                this.isFavorites = this.$route.meta.isFavorites;
                this.isMyDeals = this.$route.meta.isMyDeals;
            },
        },
        computed: {
            navbarColor() {
                let color = "#fff";
                if (this.navbarType === "sticky") color = "#f7f7f7";
                else if (this.navbarType === "static") {
                    if (this.scrollY < 50) {
                        color = "#ffffff";
                    }
                }

                this.isThemedark === "dark" ? color === "#fff" ? color = "#10163a" : color = "#262c49" : null;

                return color;
            },
            isThemedark() {
                return this.$store.state.theme;
            },
            navbarStyle() {
                return this.navbarType === "static" ? {transition: "all .25s ease-in-out"} : {};
            },
            navbarClasses() {
                return this.scrollY > 5 && this.navbarType === "static" ? null : "d-theme-dark-light-bg shadow-none";
            },
            scrollY() {
                return this.$store.state.scrollY;
            },
            verticalNavMenuWidth() {
                return this.$store.state.verticalNavMenuWidth;
            },
            windowWidth() {
                return this.$store.state.windowWidth;
            },
        },
        mounted(){
            this.isDashboard = this.$route.meta.isDashboard;
            this.isDeals = this.$route.meta.isDeals;
            this.isOffers = this.$route.meta.isOffers;
            this.isFavorites = this.$route.meta.isFavorites;
            this.isMyDeals = this.$route.meta.isMyDeals;
        }
    };

</script>

<style lang="scss">
  .condos-navbar{
    padding-left: 2%;
    padding-right: 2%;
    padding-top: 20px;
    padding-bottom: 20px;
    border-top: 15px #00A551 solid;

  .condos-navbar a{
    color: inherit;
  }
  .condos-navbar a:hover{
    color: inherit;
  }
  .vs-navbar--title{
    width: 100%;
    max-width: 200px;
    font-size: 37px;
    color: #fbbf81;
  }
  .vs-navbar--item{
    margin-left: 30px;
  }
  .vs-navbar--item a{
      font-size: 22px;
    padding: 0;
      font-family: "Khmer MN";
    color: #e1e1e1 !important;
      text-transform: uppercase;
    margin-top: 8px;
  }
  .vs-navbar--item .active{
    color: #555555 !important;
  }
  .vs-navbar--item:last-child{
    margin-left: 10px;
    @media(max-width: 800px){
      margin-left: 0;
      margin-top: 10px;
    }
  }
  .vs-con-items{
    width: 90%;
  }
  .sign-up-button{
    font-size: 18px;
  }
  .vs-navbar--item a{
    letter-spacing: 0;
  }
  @media(max-width:1250px){
    .vs-navbar--item a{
      letter-spacing: 0;
    }
    .sign-up-button{
      font-size: 15px;
    }
  }
  @media(max-width:1150px){
    .condos-navbar{
      padding-left: 1%;
      padding-right: 1%;
    }
    .vs-navbar--item{
      margin-left: 5px;
    }
  }
  @media(max-width: 1024px){
    .condos-navbar{
      padding-left: 2%;
      padding-right: 2%;
    }
    .vs-navbar--item{
      margin-left: 0;
    }
    .sign-up-button{
      margin-left: -5px;
    }
    .vs-navbar--title{
      font-size: 25px;
    }
    .vs-navbar--item a{
      padding: 10px 8px;
    }
  }

  .logo{
    width: 100%;
    height: auto;
  }
  .the-navbar__user-meta{
    margin-top: -8px;
  }
  .active {
    color: #fbbf81;
  }
  }
</style>

