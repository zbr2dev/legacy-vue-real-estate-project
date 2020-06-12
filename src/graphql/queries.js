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
        city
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
          favorites
          favoriteBuildings
          favoriteDeals
          accessRequests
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
          city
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
          amenities
          architect
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          rentalApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          userAccess
          createdDate
          privacy
          status
          owner
        }
        address
        city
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
        amenities
        deal {
          id
          active
          title
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
          rentalApproval
          offeringMemorandum
          otherDocs
        }
        devIncentive
        images
        videos
        floorPlan
        marketingCollateral
        offeringMemorandum
        nickname
        userAccess
        createdDate
        privacy
        status
        owner
        rentalApproval
        accessRequets {
          nextToken
        }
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
          city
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
          amenities
          architect
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          rentalApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          userAccess
          createdDate
          privacy
          status
          owner
        }
        address
        city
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
        amenities
        deal {
          id
          active
          title
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
          rentalApproval
          offeringMemorandum
          otherDocs
        }
        devIncentive
        images
        videos
        floorPlan
        marketingCollateral
        offeringMemorandum
        nickname
        userAccess
        createdDate
        privacy
        status
        owner
        rentalApproval
        accessRequets {
          nextToken
        }
      }
      savedDeals {
        id
        active
        title
        building {
          id
          name
          city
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
          amenities
          architect
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          rentalApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          userAccess
          createdDate
          privacy
          status
          owner
        }
        unitNumbers {
          nextToken
        }
        developer {
          id
          name
          address
          city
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
        userAccess
        createdDate
        privacy
        owner
        rentalApproval
        accessRequets {
          nextToken
        }
        offeringMemorandum
        otherDocs
      }
      alerts {
        id
        text
      }
      newsletter
      avatar
      favorites
      favoriteBuildings
      favoriteDeals
      accessRequests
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
          city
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
          city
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
          amenities
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          userAccess
          createdDate
          privacy
          status
          owner
          rentalApproval
        }
        myReservations {
          id
          address
          city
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
          amenities
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          userAccess
          createdDate
          privacy
          status
          owner
          rentalApproval
        }
        savedDeals {
          id
          active
          title
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
          rentalApproval
          offeringMemorandum
          otherDocs
        }
        alerts {
          id
          text
        }
        newsletter
        avatar
        favorites
        favoriteBuildings
        favoriteDeals
        accessRequests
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
      }
      nextToken
    }
  }
`;
export const getView = /* GraphQL */ `
  query GetView($id: ID!) {
    getView(id: $id) {
      id
      name
    }
  }
`;
export const listViews = /* GraphQL */ `
  query ListViews(
    $filter: ModelViewFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listViews(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        name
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
          city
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
          city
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
          amenities
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          userAccess
          createdDate
          privacy
          status
          owner
          rentalApproval
        }
        myReservations {
          id
          address
          city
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
          amenities
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          userAccess
          createdDate
          privacy
          status
          owner
          rentalApproval
        }
        savedDeals {
          id
          active
          title
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
          rentalApproval
          offeringMemorandum
          otherDocs
        }
        alerts {
          id
          text
        }
        newsletter
        avatar
        favorites
        favoriteBuildings
        favoriteDeals
        accessRequests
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
          favorites
          favoriteBuildings
          favoriteDeals
          accessRequests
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
      city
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
          title
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
          rentalApproval
          offeringMemorandum
          otherDocs
        }
        nextToken
      }
      buildings {
        items {
          id
          name
          city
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
          amenities
          architect
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          rentalApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          userAccess
          createdDate
          privacy
          status
          owner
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
          city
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
          city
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
          amenities
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          userAccess
          createdDate
          privacy
          status
          owner
          rentalApproval
        }
        myReservations {
          id
          address
          city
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
          amenities
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          userAccess
          createdDate
          privacy
          status
          owner
          rentalApproval
        }
        savedDeals {
          id
          active
          title
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
          rentalApproval
          offeringMemorandum
          otherDocs
        }
        alerts {
          id
          text
        }
        newsletter
        avatar
        favorites
        favoriteBuildings
        favoriteDeals
        accessRequests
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
        city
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
          favorites
          favoriteBuildings
          favoriteDeals
          accessRequests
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
          city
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
          amenities
          architect
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          rentalApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          userAccess
          createdDate
          privacy
          status
          owner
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
      city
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
      amenities
      developer {
        id
        name
        address
        city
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
          favorites
          favoriteBuildings
          favoriteDeals
          accessRequests
        }
      }
      architect
      description
      avgLPrice
      avgSFPrice
      avgRPrice
      avgDOM
      fhaApproval
      fnmaApproval
      rentalApproval
      deal {
        id
        active
        title
        building {
          id
          name
          city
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
          amenities
          architect
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          rentalApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          userAccess
          createdDate
          privacy
          status
          owner
        }
        unitNumbers {
          nextToken
        }
        developer {
          id
          name
          address
          city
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
        userAccess
        createdDate
        privacy
        owner
        rentalApproval
        accessRequets {
          nextToken
        }
        offeringMemorandum
        otherDocs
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
          city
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
          amenities
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          userAccess
          createdDate
          privacy
          status
          owner
          rentalApproval
        }
        nextToken
      }
      userAccess
      createdDate
      privacy
      status
      owner
      accessRequets {
        items {
          id
          user
        }
        nextToken
      }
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
        city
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
        amenities
        developer {
          id
          name
          address
          city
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
        architect
        description
        avgLPrice
        avgSFPrice
        avgRPrice
        avgDOM
        fhaApproval
        fnmaApproval
        rentalApproval
        deal {
          id
          active
          title
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
          rentalApproval
          offeringMemorandum
          otherDocs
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
        userAccess
        createdDate
        privacy
        status
        owner
        accessRequets {
          nextToken
        }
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
        city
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
        amenities
        developer {
          id
          name
          address
          city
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
        architect
        description
        avgLPrice
        avgSFPrice
        avgRPrice
        avgDOM
        fhaApproval
        fnmaApproval
        rentalApproval
        deal {
          id
          active
          title
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
          rentalApproval
          offeringMemorandum
          otherDocs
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
        userAccess
        createdDate
        privacy
        status
        owner
        accessRequets {
          nextToken
        }
      }
      address
      city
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
      amenities
      deal {
        id
        active
        title
        building {
          id
          name
          city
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
          amenities
          architect
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          rentalApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          userAccess
          createdDate
          privacy
          status
          owner
        }
        unitNumbers {
          nextToken
        }
        developer {
          id
          name
          address
          city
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
        userAccess
        createdDate
        privacy
        owner
        rentalApproval
        accessRequets {
          nextToken
        }
        offeringMemorandum
        otherDocs
      }
      devIncentive
      images
      videos
      floorPlan
      marketingCollateral
      offeringMemorandum
      nickname
      userAccess
      createdDate
      privacy
      status
      owner
      rentalApproval
      accessRequets {
        items {
          id
          user
        }
        nextToken
      }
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
          city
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
          amenities
          architect
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          rentalApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          userAccess
          createdDate
          privacy
          status
          owner
        }
        address
        city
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
        amenities
        deal {
          id
          active
          title
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
          rentalApproval
          offeringMemorandum
          otherDocs
        }
        devIncentive
        images
        videos
        floorPlan
        marketingCollateral
        offeringMemorandum
        nickname
        userAccess
        createdDate
        privacy
        status
        owner
        rentalApproval
        accessRequets {
          nextToken
        }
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
      title
      building {
        id
        community {
          id
          name
        }
        name
        city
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
        amenities
        developer {
          id
          name
          address
          city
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
        architect
        description
        avgLPrice
        avgSFPrice
        avgRPrice
        avgDOM
        fhaApproval
        fnmaApproval
        rentalApproval
        deal {
          id
          active
          title
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
          rentalApproval
          offeringMemorandum
          otherDocs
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
        userAccess
        createdDate
        privacy
        status
        owner
        accessRequets {
          nextToken
        }
      }
      unitNumbers {
        items {
          id
          address
          city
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
          amenities
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          userAccess
          createdDate
          privacy
          status
          owner
          rentalApproval
        }
        nextToken
      }
      developer {
        id
        name
        address
        city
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
          favorites
          favoriteBuildings
          favoriteDeals
          accessRequests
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
      userAccess
      createdDate
      privacy
      owner
      rentalApproval
      accessRequets {
        items {
          id
          user
        }
        nextToken
      }
      offeringMemorandum
      otherDocs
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
        title
        building {
          id
          name
          city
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
          amenities
          architect
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          rentalApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          userAccess
          createdDate
          privacy
          status
          owner
        }
        unitNumbers {
          nextToken
        }
        developer {
          id
          name
          address
          city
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
        userAccess
        createdDate
        privacy
        owner
        rentalApproval
        accessRequets {
          nextToken
        }
        offeringMemorandum
        otherDocs
      }
      nextToken
    }
  }
`;
export const getAccessRequest = /* GraphQL */ `
  query GetAccessRequest($id: ID!) {
    getAccessRequest(id: $id) {
      id
      building {
        id
        community {
          id
          name
        }
        name
        city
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
        amenities
        developer {
          id
          name
          address
          city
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
        architect
        description
        avgLPrice
        avgSFPrice
        avgRPrice
        avgDOM
        fhaApproval
        fnmaApproval
        rentalApproval
        deal {
          id
          active
          title
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
          rentalApproval
          offeringMemorandum
          otherDocs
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
        userAccess
        createdDate
        privacy
        status
        owner
        accessRequets {
          nextToken
        }
      }
      unit {
        id
        community {
          id
          name
        }
        buildingName {
          id
          name
          city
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
          amenities
          architect
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          rentalApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          userAccess
          createdDate
          privacy
          status
          owner
        }
        address
        city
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
        amenities
        deal {
          id
          active
          title
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
          rentalApproval
          offeringMemorandum
          otherDocs
        }
        devIncentive
        images
        videos
        floorPlan
        marketingCollateral
        offeringMemorandum
        nickname
        userAccess
        createdDate
        privacy
        status
        owner
        rentalApproval
        accessRequets {
          nextToken
        }
      }
      deal {
        id
        active
        title
        building {
          id
          name
          city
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
          amenities
          architect
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          rentalApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          userAccess
          createdDate
          privacy
          status
          owner
        }
        unitNumbers {
          nextToken
        }
        developer {
          id
          name
          address
          city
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
        userAccess
        createdDate
        privacy
        owner
        rentalApproval
        accessRequets {
          nextToken
        }
        offeringMemorandum
        otherDocs
      }
      user
    }
  }
`;
export const listAccessRequests = /* GraphQL */ `
  query ListAccessRequests(
    $filter: ModelAccessRequestFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listAccessRequests(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        building {
          id
          name
          city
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
          amenities
          architect
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          rentalApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          userAccess
          createdDate
          privacy
          status
          owner
        }
        unit {
          id
          address
          city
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
          amenities
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
          userAccess
          createdDate
          privacy
          status
          owner
          rentalApproval
        }
        deal {
          id
          active
          title
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
          rentalApproval
          offeringMemorandum
          otherDocs
        }
        user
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
        title
        building {
          id
          name
          city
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
          amenities
          architect
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          rentalApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          userAccess
          createdDate
          privacy
          status
          owner
        }
        unitNumbers {
          nextToken
        }
        developer {
          id
          name
          address
          city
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
        userAccess
        createdDate
        privacy
        owner
        rentalApproval
        accessRequets {
          nextToken
        }
        offeringMemorandum
        otherDocs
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
          title
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
          rentalApproval
          offeringMemorandum
          otherDocs
        }
        submissionDT
        offerAmount
      }
      nextToken
    }
  }
`;
