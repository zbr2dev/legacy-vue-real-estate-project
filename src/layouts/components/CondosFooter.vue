<!-- =========================================================================================
    File Name: TheFooter.vue
    Description: Footer component
    Component Name: TheFooter
    ----------------------------------------------------------------------------------------
    Item Name: Vuexy - Vuejs, HTML & Laravel Admin Dashboard Template
      Author: Pixinvent
    Author URL: http://www.themeforest.net/user/pixinvent
========================================================================================== -->


<template>
  <footer class="the-footer flex-wrap  justify-between mt-8 items-start" id="footer">
    <div class="block-one">
      <img class="logo" src="../../../public/logo-new.png">
      <div class="copyright hidden xl:inline-block">
        <span class="">@ {{ new Date().getFullYear() }} </span>
        <span class=""> All rights Reserved</span>
      </div>
    </div>
    <div class="flex flex-wrap justify-between block-two">
      <ul>
        <li>
          <router-link class="footer-link" to="">Buildings</router-link>
        </li>
        <li>
          <router-link class="footer-link" to="">Units</router-link>
        </li>
        <li>
          <router-link class="footer-link" to="">Developers</router-link>
        </li>
        <li>
          <router-link class="footer-link" to="">Cities</router-link>
        </li>
      </ul>
      <ul>
        <li>
          <router-link class="footer-link" to="">How It Works</router-link>
        </li>
        <li>
          <router-link class="footer-link" to="">Developers</router-link>
        </li>
      </ul>
      <ul>
        <li>
          <router-link class="footer-link" to="">Profile</router-link>
        </li>
        <li>
          <router-link class="footer-link" to="">Live Chat</router-link>
        </li>
        <li>
          <router-link class="footer-link" to="">Notifications</router-link>
        </li>
        <li>
          <router-link class="footer-link" to="">Support</router-link>
        </li>
        <li>
          <router-link class="footer-link" to="">Contact</router-link>
        </li>
      </ul>
    </div>
    <div class="block-three h-full">
      <span class="font-bold">Don't miss another deal</span>
      <div class="sign-up">

        <vs-input
            class="rounded-full"
            color="#707070"
            name="email"
            placeholder="Enter your email address"
            size="normal"
            v-model="email"/>

        <div class="req-button">
          <vs-button class="rounded-full sign-in-button w-full" color="#49A25A" size="normal">Sign Up</vs-button>
        </div>
      </div>
    </div>
    <div class="mt-2 block w-full xl:hidden">
      <span class="">@ {{ new Date().getFullYear() }} </span>
      <span class=""> All rights Reserved</span>
    </div>
  </footer>
</template>

<script>
    export default {
        name: "the-footer",
        data() {
            return {
                email: "",
            };
        },
    };
</script>

<style lang="scss">
  #footer {
    .logo {
      max-width: 200px;
      height: auto;
      display: block;
    }

    .block-three {
      align-self: flex-start;
      margin-top: 0.7rem;
    }

    .block-two {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      margin-top: 0.7rem;
    }

    .req-button {
      width: 40%;
      margin-left: 7px;

    }

    .req-button .vs-button-text {

    }

    input {
      border-radius: 9999px;
      border: none !important;
      background-color: #F0F0F0;
      height: 39px;
    }

    ul {
      margin-left: 3rem;
      margin-right: 3rem;
    }

    li {
      margin: 0.8rem;
      margin-top: 0;
    }

    .sign-up {
      display: flex;
      align-items: center;
      margin-top: 1.8rem;
    }

    .copyright {
      margin-top: 10rem;
    }

    .vx-logo-text {
      font-size: 37px;
    }

    .block-one {
      align-self: start;
    }

    .footer-link {
      color: #000000;
    }

    .footer-link:hover {
      color: #49A25A;
    }

    @media(min-width: 1600px) {
      ul {
        margin-left: 8rem;
        margin-right: 8rem;
      }
    }
    @media(max-width: 640px) {
      .sign-up {
        flex-direction: column;
        margin-top: 0.8rem;
        align-items: flex-start;
        width: 80vw;
      }
      .vs-input {
        width: 80%;
      }
      .req-button {
        width: 60%;
        margin-left: 0;
        margin-top: 10px;
      }

    }
    @media(max-width: 1024px) {
      .logo {
        margin-bottom: 25px;
      }
      .block-two {
        margin-bottom: 25px;
      }
      .block-three {
        margin-bottom: 25px;
      }
      ul {
        margin-left: 0.2rem;
      }
    }
  }
</style>
