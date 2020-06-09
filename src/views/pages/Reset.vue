<template>
  <div class="h-screen flex w-full bg-img vx-row no-gutter items-center justify-center" id="page-reset">
    <login-nav :activeItem="activeItem"></login-nav>
    <div class="vx-col w-full h-screen sm:m-0 m-4">

      <div slot="no-body" class="full-page-bg-color h-full w-full">

        <div class="vx-row no-gutter justify-center items-center h-full w-full">

          <div class="vx-col hidden xl:block xl:w-1/2 h-screen relative login-left">
            <div class="overlay"></div>
            <p class="slogan">Opportunity is everywhere, if you know where to look.</p>
          </div>

          <div class="vx-col sm:w-full md:w-full xl:w-1/2 flex d-theme-dark-bg h-full login-right">
            <div class="login-tabs-container">

              <div class="title mb-4">
                <h2 class="mb-4">Reset your password</h2>
                <h4 v-if="!confirm"class="mb-4 font-normal">You will receive a verification code from Amplify to reset your password</h4>
                <h4 v-if="confirm"class="mb-4 font-normal">Enter the code you received from Amazon and set a new password.</h4>
              </div>

              <div>
                <vs-input
                    v-if="!confirm"
                    name="username"
                    label="Username *"
                    v-model="username"
                    placeholder="Enter your username"
                    color="#707070"
                    class="w-full"/>
                <span v-if="!confirm" class="text-danger text-sm">{{ errmsg }}</span>
                <vs-input
                    v-if="confirm"
                    name="code"
                    label="Verification code"
                    v-model="code"
                    placeholder="Enter code"
                    color="#707070"
                    class="w-full"/>
                <span class="text-danger text-sm">{{ errmsg_verify }}</span>
                <vs-input
                    data-vv-validate-on="blur"
                    v-validate="'required|min:8'"
                    v-if="confirm"
                    type="password"
                    name="password"
                    label="New Password"
                    v-model="new_password"
                    placeholder="Enter new password"
                    color="#707070"
                    class="w-full mt-6"/>
                <span class="text-danger text-sm">{{ errors.first('password') }}</span>
                <div v-if="!confirm" class="flex items-center justify-between pt-8 pb-4">
                  <router-link color="#707070" class="font-bold login-link" to="">Forgot username</router-link>
                  <vs-button :disabled="!validateFirst" @click="forgotPassword" color="#fbbf81" class="float-right rounded-full">{{submit_btn}}</vs-button>
                </div>
                <div v-if="confirm" class="flex items-center justify-between pt-8 pb-4">
                  <router-link v-on:click.native="forgotPassword" color="#707070" class="font-bold login-link" to="">Resend code</router-link>
                  <vs-button :disabled="!validateForm" @click="forgotPasswordSubmit" color="#fbbf81" class="float-right rounded-full">{{verify_btn}}</vs-button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
    import LoginNav from "../../layouts/condos-navbars/LoginNav"
    import { ValidationProvider } from 'vee-validate';
    import {Auth} from "aws-amplify";
    export default{
        data() {
            return {
                username: "",
                code: "",
                new_password: "",
                activeItem: "",
                confirm: false,
                errmsg: "",
                errmsg_verify: "",
                submit_btn: "Submit",
                verify_btn: "Verify"
            }
        },
        components: {
            LoginNav,
        },
        methods: {
            async forgotPassword(){
                this.submit_btn="Loading..."
                this.verify_btn="Loading..."
                Auth.forgotPassword(this.username)
                    .then(data=>{
                        console.log(data);
                        this.confirm = true;
                        this.verify_btn="Verify"
                    })
                    .catch(err=>{console.log(err); this.errmsg="No such user exists / Try Later"; this.submit_btn="Submit"; this.errmsg_verify=""; this.verify_btn="Verify"})
            },
            async forgotPasswordSubmit() {
                this.verify_btn="Loading..."
                this.errmsg_verify=""
                Auth.forgotPasswordSubmit(this.username, this.code, this.new_password)
                    .then(data=>{
                        console.log(data);
                        this.$router.push('/login').catch(() => {})
                    })
                    .catch(err=>{this.errmsg_verify="Wrong code"; this.verify_btn="Verify"})
            }
        },
        computed: {
            validateFirst() {
                return this.username !== ''
            },
            validateForm () {
                return !this.errors.any() && this.code !== '' && this.new_password !== ''
            },
        }
    }
</script>

<style lang="scss">
  #page-reset {
    .social-login-buttons {
      .bg-facebook { background-color: #1551b1 }
      .bg-twitter { background-color: #00aaff }
      .bg-google { background-color: #4285F4 }
      .bg-github { background-color: #333 }
    }
    .text-danger{
      margin-left: 5px;
    }
    input{
      background-color: #f0f0f0;
      border: none !important;
    }
    .login-tabs-container{
      padding: 8rem;
      width: 100%;
      margin-top: 11%;
    }
    @media(max-width:1024px){
      .login-tabs-container{

      }
    }
    .vs-input--label{
      padding-left: 0;
      font-size: 15px;
      font-weight: 700;
    }
    .vs-con-input{
      margin-top:10px;
    }
    .title{
      padding-bottom: 2rem;
    }
    .login-background{
      width: 100%;
      height: 100%;
      opacity: 0.12;
    }
    .slogan{
      position: absolute;
      top: 72%;
      font-size: 30px;
      width: 70%;
      text-align: center;
      left: 13%;
    }
    .login-right{
      background-color: #f7f7f7;
    }
    .login-left{
      background-image: url('https://i.pinimg.com/474x/70/d3/55/70d3551d3a4270163e985f7cd5d15ce6.jpg');
      color: #FBBF81;
      background-repeat: no-repeat;
      background-size: cover;
    }
    .login-left .overlay{
      width: 100%;
      height: 100%;
      background: black;
      opacity: 0.4;
    }
    .login-link{
      color: #fbbf81;
    }
    @media(max-width: 767px){
      .login-right{
        width: 100vw;
      }
      .login-tabs-container{
        padding: 0;
        padding-left: 0.5rem;
        padding-right: 0.5rem;
        margin-top: 10rem;
      }
      .sign-in-button{
        width: 40%;
      }
    }
  }
</style>
