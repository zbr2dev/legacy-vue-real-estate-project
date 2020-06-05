<template>
	<div>
		<div class="flex flex-wrap justify-between w-full">
			<div class="flex tab-nav">
				<router-link @click.native="type = 1" v-bind:class="type == 1 ? 'active' : ''" to="">Units</router-link>
				<router-link @click.native="type = 2" v-bind:class="type == 2 ? 'active' : ''" to="">Buildings</router-link>
				<router-link @click.native="type = 3" v-bind:class="type == 3 ? 'active' : ''" to="">Developers</router-link>
				<router-link @click.native="type = 4" v-bind:class="type == 4 ? 'active' : ''" class="last" to="">Cities</router-link>
			</div>
			<div class="flex sort justify-end lg:justify-between mt-4 md:mt-0">
				<span>Sort by</span>
				<span v-show="activeSort==1" @click="activeSort=2" class="font-bold cursor-pointer">Most Savings</span>
				<span v-show="activeSort==2" @click="activeSort=3" class="font-bold cursor-pointer">Most Recent</span>
				<span v-show="activeSort==3" @click="activeSort=1" class="font-bold cursor-pointer">Rating</span>
			</div>
		</div>
	<div class="flex flex-wrap justify-between">
		<condos-card :unit="item" v-for="item in this.units" class=""></condos-card>
	</div>
		<div class="w-full flex justify-between favorites mt-4 items-center">
			<span class="section-header">My Favorites</span>
			<span v-show="collapseFav" @click="collapseFav=!collapseFav, favorites=[1,2,3,4,5,6]"class="view-all font-bold cursor-pointer">View All</span>
			<span v-show="!collapseFav" @click="collapseFav=!collapseFav, favorites=[1,2,3,4]"class="view-all font-bold cursor-pointer">Collapse</span>
		</div>
		<div class="flex flex-wrap justify-between">
			<condos-card :unit="item" v-for="item in this.favorites" class=""></condos-card>
		</div>
		<div class="w-full flex justify-between my-deals mt-4 items-center">
			<span class="section-header">My Deals</span>
			<span v-show="collapseDeals" @click="collapseDeals=!collapseDeals, myDeals=[1,2,3,4,5,6,7]"class="view-all font-bold cursor-pointer">View All</span>
			<span v-show="!collapseDeals" @click="collapseDeals=!collapseDeals, myDeals=[1,2,3,4]"class="view-all font-bold cursor-pointer">Collapse</span>
		</div>
		<div class="flex flex-wrap justify-between">
			<condos-card :unit="item" v-for="item in this.myDeals" class=""></condos-card>
		</div>
	</div>
</template>

<style lang="scss">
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
	.sort span{
		margin-left: 1rem;
	}

		.sort{
			margin-right: 1.5%;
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
</style>

<script>
	import HNavMenu from '@/layouts/components/horizontal-nav-menu/HorizontalNavMenu.vue';
	import CondosCard from '../layouts/components/CondosCard.vue';
	import CondosCardBig from '../layouts/components/CondosCardBig.vue';
	import { API, graphqlOperation } from 'aws-amplify'
	import { listUnits, listBuildings, getUser, getUnit } from '../graphql/queries';
	import {listDeals} from "../graphql/custom-queries";
	export default{
		data(){
			return {
				items: [1,2,3,4,5,6,7,8],
				favorites: [1,2,3,4],
				myDeals: [1,2,3,4],
				collapseDeals: true,
				activeItem: true,
				collapseFav: true,
				activeSort: 1,
				buildingName: 'Sunny Hills',
				myBuildings: 'Boulevard Royale',
				favBuilding: 'Downtown Brickell',
				units: {},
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
				this.units = await API.graphql(graphqlOperation(listUnits, {limit: 1000, filter: {or: [{privacy: {eq: "Public"}},{privacy: {eq: "Private"}}]}}));
				this.units = this.units.data.listUnits.items;
				console.log(this.units);
				this.$vs.loading.close();
			},
			getFavorites(){
				let unitIDS = []
				this.$store.state.userObject.favorites.forEach(async function(item,index){
					let unitObject = await API.graphql(graphqlOperation(getUnit, {id: item}))
					unitIDS.push(unitObject.data.getUnit);
				})
				this.favorites = unitIDS;
				console.log(this.favorites);
			},
			async getMyDeals(){
				this.myDeals = await API.graphql(graphqlOperation(listDeals, {filter: {owner: {eq: this.$store.state.userObject.id}}}))
				this.myDeals = this.myDeals.data.listDeals.items;
			},
			async listBuildings(){
				this.units = {};
				this.$vs.loading({background: 'white'})
				this.units = await API.graphql(graphqlOperation(listBuildings, {limit: 1000}));
				this.units = this.units.data.listBuildings.items;
				console.log(this.units);
				this.$vs.loading.close();
			}
		},
		components: {
			HNavMenu, CondosCard, CondosCardBig,
		},
		watch: {
			type: function(){
				if(this.type==1) this.listUnits();
				if(this.type==2) this.listBuildings();
				if(this.type==3) this.active="developer"
				if(this.type==4) this.active="city"
			}
		},
		created() {
			this.listUnits();
			this.getFavorites();
			this.getMyDeals();
		}
	}
</script>
