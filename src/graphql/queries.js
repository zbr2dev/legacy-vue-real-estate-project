/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const getUser = /* GraphQL */ `
  query GetUser($id: ID!) {
    getUser(id: $id) {
      id
      firstName
      lastName
      email
      tel
      mobile
      developer {
        id
        name
        address
        city {
          id
          name
        }
        state
        zip
        webAddress
        email
        tel
        mobile
        nonCircumvent
        dealsPosted
        numberOfProjects
        yearFormed
        reservationAssignmentTerms
        contractFlippingTerms
        deals {
          nextToken
        }
        buildings {
          nextToken
        }
        user {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
        }
      }
      nonCircumvent
      preApproved
      accredited
      priorTransactions {
        items {
          id
        }
        nextToken
      }
      myOffers {
        id
        community {
          id
          name
        }
        buildingName {
          id
          name
          addres
          state
          zip
          priceRange
          beds
          baths
          yearBuilt
          unitBreakout
          totalUnits
          floors
          views
          coordinates
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          createdDate
        }
        address
        city {
          id
          name
        }
        state
        zip
        unitNumber
        price
        bed
        bath
        squareFootage
        priceSF
        views
        description
        ameinties {
          nextToken
        }
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          createdDate
        }
        devIncentive
        images
        videos
        floorPlan
        marketingCollateral
        offeringMemorandum
        nickname
        userAccess {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
        }
        createdDate
      }
      myReservations {
        id
        community {
          id
          name
        }
        buildingName {
          id
          name
          addres
          state
          zip
          priceRange
          beds
          baths
          yearBuilt
          unitBreakout
          totalUnits
          floors
          views
          coordinates
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          createdDate
        }
        address
        city {
          id
          name
        }
        state
        zip
        unitNumber
        price
        bed
        bath
        squareFootage
        priceSF
        views
        description
        ameinties {
          nextToken
        }
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          createdDate
        }
        devIncentive
        images
        videos
        floorPlan
        marketingCollateral
        offeringMemorandum
        nickname
        userAccess {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
        }
        createdDate
      }
      savedDeals {
        id
        active
        building {
          id
          name
          addres
          state
          zip
          priceRange
          beds
          baths
          yearBuilt
          unitBreakout
          totalUnits
          floors
          views
          coordinates
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          createdDate
        }
        unitNumbers {
          nextToken
        }
        developer {
          id
          name
          address
          state
          zip
          webAddress
          email
          tel
          mobile
          nonCircumvent
          dealsPosted
          numberOfProjects
          yearFormed
          reservationAssignmentTerms
          contractFlippingTerms
        }
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
        }
        createdDate
      }
      alerts {
        id
        text
      }
      newsletter
      avatar
    }
  }
`;
export const listUsers = /* GraphQL */ `
  query ListUsers(
    $filter: ModelUserFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listUsers(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        firstName
        lastName
        email
        tel
        mobile
        developer {
          id
          name
          address
          state
          zip
          webAddress
          email
          tel
          mobile
          nonCircumvent
          dealsPosted
          numberOfProjects
          yearFormed
          reservationAssignmentTerms
          contractFlippingTerms
        }
        nonCircumvent
        preApproved
        accredited
        priorTransactions {
          nextToken
        }
        myOffers {
          id
          address
          state
          zip
          unitNumber
          price
          bed
          bath
          squareFootage
          priceSF
          views
          description
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          createdDate
        }
        myReservations {
          id
          address
          state
          zip
          unitNumber
          price
          bed
          bath
          squareFootage
          priceSF
          views
          description
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          createdDate
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          createdDate
        }
        alerts {
          id
          text
        }
        newsletter
        avatar
      }
      nextToken
    }
  }
`;
export const getCity = /* GraphQL */ `
  query GetCity($id: ID!) {
    getCity(id: $id) {
      id
      name
      buildings {
        items {
          id
          name
          addres
          state
          zip
          priceRange
          beds
          baths
          yearBuilt
          unitBreakout
          totalUnits
          floors
          views
          coordinates
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          createdDate
        }
        nextToken
      }
      developers {
        items {
          id
          name
          address
          state
          zip
          webAddress
          email
          tel
          mobile
          nonCircumvent
          dealsPosted
          numberOfProjects
          yearFormed
          reservationAssignmentTerms
          contractFlippingTerms
        }
        nextToken
      }
      units {
        items {
          id
          address
          state
          zip
          unitNumber
          price
          bed
          bath
          squareFootage
          priceSF
          views
          description
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          createdDate
        }
        nextToken
      }
    }
  }
`;
export const listCitys = /* GraphQL */ `
  query ListCitys(
    $filter: ModelCityFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listCitys(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        name
        buildings {
          nextToken
        }
        developers {
          nextToken
        }
        units {
          nextToken
        }
      }
      nextToken
    }
  }
`;
export const getTransaction = /* GraphQL */ `
  query GetTransaction($id: ID!) {
    getTransaction(id: $id) {
      id
      user {
        id
        firstName
        lastName
        email
        tel
        mobile
        developer {
          id
          name
          address
          state
          zip
          webAddress
          email
          tel
          mobile
          nonCircumvent
          dealsPosted
          numberOfProjects
          yearFormed
          reservationAssignmentTerms
          contractFlippingTerms
        }
        nonCircumvent
        preApproved
        accredited
        priorTransactions {
          nextToken
        }
        myOffers {
          id
          address
          state
          zip
          unitNumber
          price
          bed
          bath
          squareFootage
          priceSF
          views
          description
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          createdDate
        }
        myReservations {
          id
          address
          state
          zip
          unitNumber
          price
          bed
          bath
          squareFootage
          priceSF
          views
          description
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          createdDate
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          createdDate
        }
        alerts {
          id
          text
        }
        newsletter
        avatar
      }
    }
  }
`;
export const listTransactions = /* GraphQL */ `
  query ListTransactions(
    $filter: ModelTransactionFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listTransactions(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        user {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
        }
      }
      nextToken
    }
  }
`;
export const getAlert = /* GraphQL */ `
  query GetAlert($id: ID!) {
    getAlert(id: $id) {
      id
      text
    }
  }
`;
export const listAlerts = /* GraphQL */ `
  query ListAlerts(
    $filter: ModelAlertFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listAlerts(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        text
      }
      nextToken
    }
  }
`;
export const getDeveloper = /* GraphQL */ `
  query GetDeveloper($id: ID!) {
    getDeveloper(id: $id) {
      id
      name
      address
      city {
        id
        name
        buildings {
          nextToken
        }
        developers {
          nextToken
        }
        units {
          nextToken
        }
      }
      state
      zip
      webAddress
      email
      tel
      mobile
      nonCircumvent
      dealsPosted
      numberOfProjects
      yearFormed
      reservationAssignmentTerms
      contractFlippingTerms
      deals {
        items {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          createdDate
        }
        nextToken
      }
      buildings {
        items {
          id
          name
          addres
          state
          zip
          priceRange
          beds
          baths
          yearBuilt
          unitBreakout
          totalUnits
          floors
          views
          coordinates
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          createdDate
        }
        nextToken
      }
      user {
        id
        firstName
        lastName
        email
        tel
        mobile
        developer {
          id
          name
          address
          state
          zip
          webAddress
          email
          tel
          mobile
          nonCircumvent
          dealsPosted
          numberOfProjects
          yearFormed
          reservationAssignmentTerms
          contractFlippingTerms
        }
        nonCircumvent
        preApproved
        accredited
        priorTransactions {
          nextToken
        }
        myOffers {
          id
          address
          state
          zip
          unitNumber
          price
          bed
          bath
          squareFootage
          priceSF
          views
          description
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          createdDate
        }
        myReservations {
          id
          address
          state
          zip
          unitNumber
          price
          bed
          bath
          squareFootage
          priceSF
          views
          description
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          createdDate
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          createdDate
        }
        alerts {
          id
          text
        }
        newsletter
        avatar
      }
    }
  }
`;
export const listDevelopers = /* GraphQL */ `
  query ListDevelopers(
    $filter: ModelDeveloperFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listDevelopers(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        name
        address
        city {
          id
          name
        }
        state
        zip
        webAddress
        email
        tel
        mobile
        nonCircumvent
        dealsPosted
        numberOfProjects
        yearFormed
        reservationAssignmentTerms
        contractFlippingTerms
        deals {
          nextToken
        }
        buildings {
          nextToken
        }
        user {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
        }
      }
      nextToken
    }
  }
`;
export const getArchitect = /* GraphQL */ `
  query GetArchitect($id: ID!) {
    getArchitect(id: $id) {
      id
      name
      buildings {
        items {
          id
          name
          addres
          state
          zip
          priceRange
          beds
          baths
          yearBuilt
          unitBreakout
          totalUnits
          floors
          views
          coordinates
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          createdDate
        }
        nextToken
      }
    }
  }
`;
export const listArchitects = /* GraphQL */ `
  query ListArchitects(
    $filter: ModelArchitectFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listArchitects(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        name
        buildings {
          nextToken
        }
      }
      nextToken
    }
  }
`;
export const getService = /* GraphQL */ `
  query GetService($id: ID!) {
    getService(id: $id) {
      id
      name
    }
  }
`;
export const listServices = /* GraphQL */ `
  query ListServices(
    $filter: ModelServiceFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listServices(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        name
      }
      nextToken
    }
  }
`;
export const getCommunity = /* GraphQL */ `
  query GetCommunity($id: ID!) {
    getCommunity(id: $id) {
      id
      name
      buildings {
        items {
          id
          name
          addres
          state
          zip
          priceRange
          beds
          baths
          yearBuilt
          unitBreakout
          totalUnits
          floors
          views
          coordinates
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          createdDate
        }
        nextToken
      }
    }
  }
`;
export const listCommunitys = /* GraphQL */ `
  query ListCommunitys(
    $filter: ModelCommunityFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listCommunitys(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        name
        buildings {
          nextToken
        }
      }
      nextToken
    }
  }
`;
export const getAmenity = /* GraphQL */ `
  query GetAmenity($id: ID!) {
    getAmenity(id: $id) {
      id
      name
    }
  }
`;
export const listAmenitys = /* GraphQL */ `
  query ListAmenitys(
    $filter: ModelAmenityFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listAmenitys(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        name
      }
      nextToken
    }
  }
`;
export const getBuilding = /* GraphQL */ `
  query GetBuilding($id: ID!) {
    getBuilding(id: $id) {
      id
      community {
        id
        name
        buildings {
          nextToken
        }
      }
      name
      city {
        id
        name
        buildings {
          nextToken
        }
        developers {
          nextToken
        }
        units {
          nextToken
        }
      }
      addres
      state
      zip
      priceRange
      beds
      baths
      yearBuilt
      unitBreakout
      totalUnits
      floors
      views
      coordinates
      amenities {
        items {
          id
          name
        }
        nextToken
      }
      developer {
        id
        name
        address
        city {
          id
          name
        }
        state
        zip
        webAddress
        email
        tel
        mobile
        nonCircumvent
        dealsPosted
        numberOfProjects
        yearFormed
        reservationAssignmentTerms
        contractFlippingTerms
        deals {
          nextToken
        }
        buildings {
          nextToken
        }
        user {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
        }
      }
      architect {
        id
        name
        buildings {
          nextToken
        }
      }
      description
      avgLPrice
      avgSFPrice
      avgRPrice
      avgDOM
      fhaApproval
      fnmaApproval
      rentalApproval {
        items {
          id
          name
        }
        nextToken
      }
      deal {
        id
        active
        building {
          id
          name
          addres
          state
          zip
          priceRange
          beds
          baths
          yearBuilt
          unitBreakout
          totalUnits
          floors
          views
          coordinates
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          createdDate
        }
        unitNumbers {
          nextToken
        }
        developer {
          id
          name
          address
          state
          zip
          webAddress
          email
          tel
          mobile
          nonCircumvent
          dealsPosted
          numberOfProjects
          yearFormed
          reservationAssignmentTerms
          contractFlippingTerms
        }
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
        }
        createdDate
      }
      devIncentive
      images
      videos
      sitePlan
      floorPlans
      marketingCollateral
      offeringMemorandum
      nickname
      condoDues
      units {
        items {
          id
          address
          state
          zip
          unitNumber
          price
          bed
          bath
          squareFootage
          priceSF
          views
          description
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          createdDate
        }
        nextToken
      }
      userAccess {
        id
        firstName
        lastName
        email
        tel
        mobile
        developer {
          id
          name
          address
          state
          zip
          webAddress
          email
          tel
          mobile
          nonCircumvent
          dealsPosted
          numberOfProjects
          yearFormed
          reservationAssignmentTerms
          contractFlippingTerms
        }
        nonCircumvent
        preApproved
        accredited
        priorTransactions {
          nextToken
        }
        myOffers {
          id
          address
          state
          zip
          unitNumber
          price
          bed
          bath
          squareFootage
          priceSF
          views
          description
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          createdDate
        }
        myReservations {
          id
          address
          state
          zip
          unitNumber
          price
          bed
          bath
          squareFootage
          priceSF
          views
          description
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          createdDate
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          createdDate
        }
        alerts {
          id
          text
        }
        newsletter
        avatar
      }
      createdDate
    }
  }
`;
export const listBuildings = /* GraphQL */ `
  query ListBuildings(
    $filter: ModelBuildingFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listBuildings(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        community {
          id
          name
        }
        name
        city {
          id
          name
        }
        addres
        state
        zip
        priceRange
        beds
        baths
        yearBuilt
        unitBreakout
        totalUnits
        floors
        views
        coordinates
        amenities {
          nextToken
        }
        developer {
          id
          name
          address
          state
          zip
          webAddress
          email
          tel
          mobile
          nonCircumvent
          dealsPosted
          numberOfProjects
          yearFormed
          reservationAssignmentTerms
          contractFlippingTerms
        }
        architect {
          id
          name
        }
        description
        avgLPrice
        avgSFPrice
        avgRPrice
        avgDOM
        fhaApproval
        fnmaApproval
        rentalApproval {
          nextToken
        }
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          createdDate
        }
        devIncentive
        images
        videos
        sitePlan
        floorPlans
        marketingCollateral
        offeringMemorandum
        nickname
        condoDues
        units {
          nextToken
        }
        userAccess {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
        }
        createdDate
      }
      nextToken
    }
  }
`;
export const getUnit = /* GraphQL */ `
  query GetUnit($id: ID!) {
    getUnit(id: $id) {
      id
      community {
        id
        name
        buildings {
          nextToken
        }
      }
      buildingName {
        id
        community {
          id
          name
        }
        name
        city {
          id
          name
        }
        addres
        state
        zip
        priceRange
        beds
        baths
        yearBuilt
        unitBreakout
        totalUnits
        floors
        views
        coordinates
        amenities {
          nextToken
        }
        developer {
          id
          name
          address
          state
          zip
          webAddress
          email
          tel
          mobile
          nonCircumvent
          dealsPosted
          numberOfProjects
          yearFormed
          reservationAssignmentTerms
          contractFlippingTerms
        }
        architect {
          id
          name
        }
        description
        avgLPrice
        avgSFPrice
        avgRPrice
        avgDOM
        fhaApproval
        fnmaApproval
        rentalApproval {
          nextToken
        }
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          createdDate
        }
        devIncentive
        images
        videos
        sitePlan
        floorPlans
        marketingCollateral
        offeringMemorandum
        nickname
        condoDues
        units {
          nextToken
        }
        userAccess {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
        }
        createdDate
      }
      address
      city {
        id
        name
        buildings {
          nextToken
        }
        developers {
          nextToken
        }
        units {
          nextToken
        }
      }
      state
      zip
      unitNumber
      price
      bed
      bath
      squareFootage
      priceSF
      views
      description
      ameinties {
        items {
          id
          name
        }
        nextToken
      }
      deal {
        id
        active
        building {
          id
          name
          addres
          state
          zip
          priceRange
          beds
          baths
          yearBuilt
          unitBreakout
          totalUnits
          floors
          views
          coordinates
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          createdDate
        }
        unitNumbers {
          nextToken
        }
        developer {
          id
          name
          address
          state
          zip
          webAddress
          email
          tel
          mobile
          nonCircumvent
          dealsPosted
          numberOfProjects
          yearFormed
          reservationAssignmentTerms
          contractFlippingTerms
        }
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
        }
        createdDate
      }
      devIncentive
      images
      videos
      floorPlan
      marketingCollateral
      offeringMemorandum
      nickname
      userAccess {
        id
        firstName
        lastName
        email
        tel
        mobile
        developer {
          id
          name
          address
          state
          zip
          webAddress
          email
          tel
          mobile
          nonCircumvent
          dealsPosted
          numberOfProjects
          yearFormed
          reservationAssignmentTerms
          contractFlippingTerms
        }
        nonCircumvent
        preApproved
        accredited
        priorTransactions {
          nextToken
        }
        myOffers {
          id
          address
          state
          zip
          unitNumber
          price
          bed
          bath
          squareFootage
          priceSF
          views
          description
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          createdDate
        }
        myReservations {
          id
          address
          state
          zip
          unitNumber
          price
          bed
          bath
          squareFootage
          priceSF
          views
          description
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          createdDate
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          createdDate
        }
        alerts {
          id
          text
        }
        newsletter
        avatar
      }
      createdDate
    }
  }
`;
export const listUnits = /* GraphQL */ `
  query ListUnits(
    $filter: ModelUnitFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listUnits(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        community {
          id
          name
        }
        buildingName {
          id
          name
          addres
          state
          zip
          priceRange
          beds
          baths
          yearBuilt
          unitBreakout
          totalUnits
          floors
          views
          coordinates
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          createdDate
        }
        address
        city {
          id
          name
        }
        state
        zip
        unitNumber
        price
        bed
        bath
        squareFootage
        priceSF
        views
        description
        ameinties {
          nextToken
        }
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          createdDate
        }
        devIncentive
        images
        videos
        floorPlan
        marketingCollateral
        offeringMemorandum
        nickname
        userAccess {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
        }
        createdDate
      }
      nextToken
    }
  }
`;
export const getDeal = /* GraphQL */ `
  query GetDeal($id: ID!) {
    getDeal(id: $id) {
      id
      active
      building {
        id
        community {
          id
          name
        }
        name
        city {
          id
          name
        }
        addres
        state
        zip
        priceRange
        beds
        baths
        yearBuilt
        unitBreakout
        totalUnits
        floors
        views
        coordinates
        amenities {
          nextToken
        }
        developer {
          id
          name
          address
          state
          zip
          webAddress
          email
          tel
          mobile
          nonCircumvent
          dealsPosted
          numberOfProjects
          yearFormed
          reservationAssignmentTerms
          contractFlippingTerms
        }
        architect {
          id
          name
        }
        description
        avgLPrice
        avgSFPrice
        avgRPrice
        avgDOM
        fhaApproval
        fnmaApproval
        rentalApproval {
          nextToken
        }
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          createdDate
        }
        devIncentive
        images
        videos
        sitePlan
        floorPlans
        marketingCollateral
        offeringMemorandum
        nickname
        condoDues
        units {
          nextToken
        }
        userAccess {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
        }
        createdDate
      }
      unitNumbers {
        items {
          id
          address
          state
          zip
          unitNumber
          price
          bed
          bath
          squareFootage
          priceSF
          views
          description
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          createdDate
        }
        nextToken
      }
      developer {
        id
        name
        address
        city {
          id
          name
        }
        state
        zip
        webAddress
        email
        tel
        mobile
        nonCircumvent
        dealsPosted
        numberOfProjects
        yearFormed
        reservationAssignmentTerms
        contractFlippingTerms
        deals {
          nextToken
        }
        buildings {
          nextToken
        }
        user {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
        }
      }
      buyerRebate
      devIncentive
      dollarValues
      leads {
        items {
          id
          firstName
          lastName
          email
          phone
          submissionDT
          offerAmount
        }
        nextToken
      }
      userAccess {
        id
        firstName
        lastName
        email
        tel
        mobile
        developer {
          id
          name
          address
          state
          zip
          webAddress
          email
          tel
          mobile
          nonCircumvent
          dealsPosted
          numberOfProjects
          yearFormed
          reservationAssignmentTerms
          contractFlippingTerms
        }
        nonCircumvent
        preApproved
        accredited
        priorTransactions {
          nextToken
        }
        myOffers {
          id
          address
          state
          zip
          unitNumber
          price
          bed
          bath
          squareFootage
          priceSF
          views
          description
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          createdDate
        }
        myReservations {
          id
          address
          state
          zip
          unitNumber
          price
          bed
          bath
          squareFootage
          priceSF
          views
          description
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          createdDate
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          createdDate
        }
        alerts {
          id
          text
        }
        newsletter
        avatar
      }
      createdDate
    }
  }
`;
export const listDeals = /* GraphQL */ `
  query ListDeals(
    $filter: ModelDealFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listDeals(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        active
        building {
          id
          name
          addres
          state
          zip
          priceRange
          beds
          baths
          yearBuilt
          unitBreakout
          totalUnits
          floors
          views
          coordinates
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          createdDate
        }
        unitNumbers {
          nextToken
        }
        developer {
          id
          name
          address
          state
          zip
          webAddress
          email
          tel
          mobile
          nonCircumvent
          dealsPosted
          numberOfProjects
          yearFormed
          reservationAssignmentTerms
          contractFlippingTerms
        }
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
        }
        createdDate
      }
      nextToken
    }
  }
`;
export const getLead = /* GraphQL */ `
  query GetLead($id: ID!) {
    getLead(id: $id) {
      id
      firstName
      lastName
      email
      phone
      deal {
        id
        active
        building {
          id
          name
          addres
          state
          zip
          priceRange
          beds
          baths
          yearBuilt
          unitBreakout
          totalUnits
          floors
          views
          coordinates
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          createdDate
        }
        unitNumbers {
          nextToken
        }
        developer {
          id
          name
          address
          state
          zip
          webAddress
          email
          tel
          mobile
          nonCircumvent
          dealsPosted
          numberOfProjects
          yearFormed
          reservationAssignmentTerms
          contractFlippingTerms
        }
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
        }
        createdDate
      }
      submissionDT
      offerAmount
    }
  }
`;
export const listLeads = /* GraphQL */ `
  query ListLeads(
    $filter: ModelLeadFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listLeads(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        firstName
        lastName
        email
        phone
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          createdDate
        }
        submissionDT
        offerAmount
      }
      nextToken
    }
  }
`;
