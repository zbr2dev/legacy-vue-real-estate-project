<template>
	<div>
		<div class="flex flex-wrap justify-between w-full">
			<div class="flex tab-nav">
				<router-link @click.native="type = 1" v-bind:class="type == 1 ? 'active' : ''" to="">Units</router-link>
				<router-link @click.native="type = 2" v-bind:class="type == 2 ? 'active' : ''" to="">Buildings</router-link>
				<router-link @click.native="type = 3" v-bind:class="type == 3 ? 'active' : ''" to="">Sellers</router-link>
				<router-link @click.native="type = 4" v-bind:class="type == 4 ? 'active' : ''" class="last" to="">Cities</router-link>
			</div>
			<div class="flex sort w-2/12 justify-end lg:justify-between items-center mt-4 md:mt-0">
				<span>Sort by</span>
				<v-select placeholder="Alphabetical" v-model="sort" :options="['Alphabetical','Price','Most Recent']" class="border-0 sort-select ml-2 w-9/12"></v-select>
			</div>
		</div>
	<div class="flex flex-wrap justify-between">
		<condos-card :unit="item" v-for="item in this.units" class=""></condos-card>
	</div>
		<div class="w-full flex justify-between favorites mt-4 items-center">
			<span class="section-header">My Favorites</span>
			<span v-show="collapseFav" @click="collapseFav=!collapseFav" class="view-all font-bold cursor-pointer">View All</span>
			<span v-show="!collapseFav" @click="collapseFav=!collapseFav" class="view-all font-bold cursor-pointer">Collapse</span>
		</div>
		<div class="flex flex-wrap justify-between">
			<condos-card :unit="item" v-for="item in this.favorites" class=""></condos-card>
		</div>
		<div class="w-full flex justify-between my-deals mt-4 items-center">
			<span class="section-header">My Deals</span>
			<span v-show="collapseDeals" @click="collapseDeals=!collapseDeals" class="view-all font-bold cursor-pointer">View All</span>
			<span v-show="!collapseDeals" @click="collapseDeals=!collapseDeals" class="view-all font-bold cursor-pointer">Collapse</span>
		</div>
		<div class="flex flex-wrap justify-between">
			<!--<condos-card :unit="item" v-for="item in this.myDeals" class=""></condos-card>-->
		</div>
	</div>
</template>

<style lang="scss" scoped>
	app{
		background-color: #FFFFFF;
	}
	body{
		background-color: #FFFFFF !important;
	}
	.tab-nav a{
		margin-right: 3.7rem;
		color: #707070;
	}
	.tab-nav a:hover{
		color: #fbbf81;
	}
	.tab-nav .active{
		color: #fbbf81;
	}

		.sort{
			margin-right: 1.5%;
			min-width: 286px;
			max-width: 286px;
		}
		.view-all{
			margin-right: 1.5%;
		}

	.section-header{
		font-size: 30px;
	}
.tab-nav .last{
	margin-right: 0;
}
	@media(max-width: 600px){
		.tab-nav a{
			margin-right: 1.5rem;
		}
	}
	@media(max-width:767px){
		.sort {
			width: 100%;
		}
	}
	.sort-select *{
		border: 0;
	}
</style>

<script>
	import HNavMenu from '@/layouts/components/horizontal-nav-menu/HorizontalNavMenu.vue';
	import CondosCard from '../layouts/components/CondosCard.vue';
	import CondosCardBig from '../layouts/components/CondosCardBig.vue';
	import { API, graphqlOperation } from 'aws-amplify'
	import { listUnits, getUser, getUnit } from '../graphql/queries';
	import { listBuildingsDashboard } from '../graphql/custom-queries';
	import {listDeals} from "../graphql/custom-queries";
	import vSelect from 'vue-select';
	import pdf from 'vue-pdf'
	export default{
		data(){
			return {
				items: [],
				favorites: [],
				myDeals: [],
				collapseDeals: true,
				activeItem: true,
				collapseFav: true,
				activeSort: 1,
				buildingName: 'Sunny Hills',
				myBuildings: 'Boulevard Royale',
				favBuilding: 'Downtown Brickell',
				units: {},
				sort: "Alphabetical",
				type: 1,
				active: "unit",
				getAccesibleFilter: {
					or: [
							{privacy: {eq: "Public"}},
							{privacy: {eq: "Private"}}
							]
				}

			}
		},
		methods: {
			async listUnits(){
				this.units = {};
				this.$vs.loading({background: 'white'})
				this.units = await API.graphql(graphqlOperation(listUnits, {limit: 1000, filter: {or: [{privacy: {eq: "Public"}},{privacy: {eq: "Private"}},{owner: {eq: this.$store.state.currentUserID}}	]}}));
				this.units = this.units.data.listUnits.items;
				this.$vs.loading.close();
			},
			getFavorites(){
				let unitIDS = []
				this.$store.state.userObject.favorites.forEach(async function(item,index){
					let unitObject = await API.graphql(graphqlOperation(getUnit, {id: item}))
					unitIDS.push(unitObject.data.getUnit);
				})
				this.favorites = unitIDS;
			},
			async getMyDeals(){
				this.myDeals = await API.graphql(graphqlOperation(listDeals, {limit: 1000, filter: {owner: {eq: this.$store.state.currentUserID}}}))
				this.myDeals = this.myDeals.data.listDeals.items;
			},
			async listBuildings(){
				this.units = {};
				this.$vs.loading({background: 'white'})
				this.units = await API.graphql(graphqlOperation(listBuildingsDashboard, {limit: 1000, filter: {or: [{privacy: {eq: "Public"}},{privacy: {eq: "Private"}},{owner: {eq: this.$store.state.currentUserID}}]}}));
				this.units = this.units.data.listBuildings.items;
				this.$vs.loading.close();
			}
		},
		components: {
			HNavMenu, CondosCard, CondosCardBig, vSelect, pdf
		},
		watch: {
			type: function(){
				if(this.type==1) this.listUnits();
				if(this.type==2) this.listBuildings();
				if(this.type==3) this.active="developer"
				if(this.type==4) this.active="city"
			}
		},
		mounted() {
			this.listUnits();
			this.getFavorites();
			this.getMyDeals();
		}
	}
</script>
