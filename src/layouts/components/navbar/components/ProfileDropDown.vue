<template>
  <div class="the-navbar__user-meta flex items-center" v-if="activeUserInfo.displayName">

    <div class="text-right leading-tight block">
      <p class="name-navbar">{{ activeUserInfo.displayName }}</p>
    </div>

    <vs-dropdown vs-custom-content vs-trigger-click class="cursor-pointer">

      <div class="con-img ml-3 mb-2">
        <img v-if="activeUserInfo.photoURL" key="onlineImg" :src="activeUserInfo.photoURL" alt="user-img" width="40" height="40" class="rounded-full shadow-md cursor-pointer block" />
      </div>

      <vs-dropdown-menu class="vx-navbar-dropdown">
        <ul style="min-width: 9rem">

          <li class="flex py-2 px-4 cursor-pointer hover:bg-primary hover:text-white">
            <feather-icon icon="MailIcon" svgClasses="w-4 h-4" />
            <span class="ml-2">Inbox</span>
          </li>

          <li class="flex py-2 px-4 cursor-pointer hover:bg-primary hover:text-white">
            <router-link to="../create-building" class="dropdown-link">Create Building</router-link>
          </li>
          <li class="flex py-2 px-4 cursor-pointer hover:bg-primary hover:text-white">
            <router-link to="../create-unit" class="dropdown-link">Create Unit</router-link>
          </li>
          <li class="flex py-2 px-4 cursor-pointer hover:bg-primary hover:text-white">
            <router-link to="../create-deal" class="dropdown-link">Create Deal</router-link>
          </li>
          <vs-divider class="m-1" />
          <li
              class="flex py-2 px-4 cursor-pointer hover:bg-primary hover:text-white"
              >

            <router-link to="../edit-profile/1" class="dropdown-link">Edit Profile</router-link>
          </li>
          <li
            class="flex py-2 px-4 cursor-pointer hover:bg-primary hover:text-white"
            @click="logout">
            <feather-icon icon="LogOutIcon" svgClasses="w-4 h-4" />
            <span class="ml-2">Logout</span>
          </li>

        </ul>
      </vs-dropdown-menu>
    </vs-dropdown>
  </div>
</template>

<script>
    import { Auth } from "aws-amplify"
    import { AmplifyEventBus } from "aws-amplify-vue"
export default {
  data() {
    return {
      username: "default",
    }
  },
  computed: {
    activeUserInfo() {
      return this.$store.state.AppActiveUser
    }
  },
  methods: {
    async logout() {
        this.$store.commit('log')
        Auth.signOut()
        .then(data=>console.log(data))
        this.$store.commit('setCurrentUser', this.username)
        this.$router.push('/login').catch(() => {})
    },
  }
}
</script>

<style>
  .dropdown-link{
    color: inherit !important;
  }
  .name-navbar{
    font-size: 13px;
    font-family: "Montserrat", Helvetica, Arial, sans-serif;
  }
</style>
