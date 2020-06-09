<template>
<div class="">
  <div class="vx-navbar-wrapper navbar-full p-0">
    <vs-navbar class="navbar-custom navbar-skelton p-8" :class="navbarClasses"  activeTextColor="#fbbf81" v-model="activePage" :style="navbarStyle" :color="navbarColor">



      <router-link tag="div" to="/dashboard" class="vx-logo cursor-pointer mr-auto flex items-center">
        <span class="vx-logo-text text-primary condos-logo-text">CONDOS</span>
      </router-link>
<div class="flex justify-between items-center w-1/2 xxl:w-2/5 condos-navbar">
      <vs-navbar-item index="0">
        <router-link to="">Live Chat</router-link>
      </vs-navbar-item>
      <vs-navbar-item index="1">
        <router-link to="">Support</router-link>
      </vs-navbar-item>
      <vs-navbar-item index="2">
        <router-link to="">Notifications</router-link>
      </vs-navbar-item>
      <vs-navbar-item index="3">
        <router-link to="">Profile</router-link>
      </vs-navbar-item>

      <profile-drop-down />
</div>

    </vs-navbar>
  </div>
</div>
</template>

<script>

import ProfileDropDown      from "./components/ProfileDropDown.vue"

export default {
  name: "the-navbar-horizontal",
  props: {
      activePage: Number,
    logo: { type: String                                                                                                          },
    navbarType: {
      type: String,
      required: true
    },

  },
  components: {
    ProfileDropDown,
  },
  computed: {
    navbarColor() {
      let color = "#fff"
      if (this.navbarType === "sticky") color = "#f7f7f7"
      else if (this.navbarType === 'static') {
        if (this.scrollY < 50) {
          color = "#ffffff"
        }
      }

      this.isThemedark === "dark" ? color === "#fff" ? color = "#10163a" : color = "#262c49" : null

      return color
    },
    isThemedark()          { return this.$store.state.theme                                                                       },
    navbarStyle()          { return this.navbarType === "static" ? {transition: "all .25s ease-in-out"} : {}                      },
    navbarClasses()        { return this.scrollY > 5 && this.navbarType === "static" ? null : "d-theme-dark-light-bg shadow-none" },
    scrollY()              { return this.$store.state.scrollY                                                                     },
    verticalNavMenuWidth() { return this.$store.state.verticalNavMenuWidth                                                        },
    windowWidth()          { return this.$store.state.windowWidth                                                                 },
  }
}

</script>

<style>
  .condos-logo-text{
    font-size: 30px !important;
  }
  .condos-navbar a{
    font-size: 13px;
  }
</style>
