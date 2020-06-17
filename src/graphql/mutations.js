/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const createUser = /* GraphQL */ `
  mutation CreateUser(
    $input: CreateUserInput!
    $condition: ModelUserConditionInput
  ) {
    createUser(input: $input, condition: $condition) {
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
          neighborhood
          totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
        quantity
        dealPrice
        number
        quantityInDeal
        rentalAssumptions
      }
      myReservations {
        id
        community {
          id
          name
        }
        buildingName {
          id
          neighborhood
          totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
        quantity
        dealPrice
        number
        quantityInDeal
        rentalAssumptions
      }
      savedDeals {
        id
        active
        title
        building {
          id
          neighborhood
          totalSF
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
        publicDesc
        privateDesc
        rentalAssumptions
        discount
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
export const updateUser = /* GraphQL */ `
  mutation UpdateUser(
    $input: UpdateUserInput!
    $condition: ModelUserConditionInput
  ) {
    updateUser(input: $input, condition: $condition) {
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
          neighborhood
          totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
        quantity
        dealPrice
        number
        quantityInDeal
        rentalAssumptions
      }
      myReservations {
        id
        community {
          id
          name
        }
        buildingName {
          id
          neighborhood
          totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
        quantity
        dealPrice
        number
        quantityInDeal
        rentalAssumptions
      }
      savedDeals {
        id
        active
        title
        building {
          id
          neighborhood
          totalSF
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
        publicDesc
        privateDesc
        rentalAssumptions
        discount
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
export const deleteUser = /* GraphQL */ `
  mutation DeleteUser(
    $input: DeleteUserInput!
    $condition: ModelUserConditionInput
  ) {
    deleteUser(input: $input, condition: $condition) {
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
          neighborhood
          totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
        quantity
        dealPrice
        number
        quantityInDeal
        rentalAssumptions
      }
      myReservations {
        id
        community {
          id
          name
        }
        buildingName {
          id
          neighborhood
          totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
        quantity
        dealPrice
        number
        quantityInDeal
        rentalAssumptions
      }
      savedDeals {
        id
        active
        title
        building {
          id
          neighborhood
          totalSF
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
        publicDesc
        privateDesc
        rentalAssumptions
        discount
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
export const createCity = /* GraphQL */ `
  mutation CreateCity(
    $input: CreateCityInput!
    $condition: ModelCityConditionInput
  ) {
    createCity(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const updateCity = /* GraphQL */ `
  mutation UpdateCity(
    $input: UpdateCityInput!
    $condition: ModelCityConditionInput
  ) {
    updateCity(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const deleteCity = /* GraphQL */ `
  mutation DeleteCity(
    $input: DeleteCityInput!
    $condition: ModelCityConditionInput
  ) {
    deleteCity(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const createView = /* GraphQL */ `
  mutation CreateView(
    $input: CreateViewInput!
    $condition: ModelViewConditionInput
  ) {
    createView(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const updateView = /* GraphQL */ `
  mutation UpdateView(
    $input: UpdateViewInput!
    $condition: ModelViewConditionInput
  ) {
    updateView(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const deleteView = /* GraphQL */ `
  mutation DeleteView(
    $input: DeleteViewInput!
    $condition: ModelViewConditionInput
  ) {
    deleteView(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const createTransaction = /* GraphQL */ `
  mutation CreateTransaction(
    $input: CreateTransactionInput!
    $condition: ModelTransactionConditionInput
  ) {
    createTransaction(input: $input, condition: $condition) {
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
export const updateTransaction = /* GraphQL */ `
  mutation UpdateTransaction(
    $input: UpdateTransactionInput!
    $condition: ModelTransactionConditionInput
  ) {
    updateTransaction(input: $input, condition: $condition) {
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
export const deleteTransaction = /* GraphQL */ `
  mutation DeleteTransaction(
    $input: DeleteTransactionInput!
    $condition: ModelTransactionConditionInput
  ) {
    deleteTransaction(input: $input, condition: $condition) {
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
export const createAlert = /* GraphQL */ `
  mutation CreateAlert(
    $input: CreateAlertInput!
    $condition: ModelAlertConditionInput
  ) {
    createAlert(input: $input, condition: $condition) {
      id
      text
    }
  }
`;
export const updateAlert = /* GraphQL */ `
  mutation UpdateAlert(
    $input: UpdateAlertInput!
    $condition: ModelAlertConditionInput
  ) {
    updateAlert(input: $input, condition: $condition) {
      id
      text
    }
  }
`;
export const deleteAlert = /* GraphQL */ `
  mutation DeleteAlert(
    $input: DeleteAlertInput!
    $condition: ModelAlertConditionInput
  ) {
    deleteAlert(input: $input, condition: $condition) {
      id
      text
    }
  }
`;
export const createDeveloper = /* GraphQL */ `
  mutation CreateDeveloper(
    $input: CreateDeveloperInput!
    $condition: ModelDeveloperConditionInput
  ) {
    createDeveloper(input: $input, condition: $condition) {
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
        }
        nextToken
      }
      buildings {
        items {
          id
          neighborhood
          totalSF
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
export const updateDeveloper = /* GraphQL */ `
  mutation UpdateDeveloper(
    $input: UpdateDeveloperInput!
    $condition: ModelDeveloperConditionInput
  ) {
    updateDeveloper(input: $input, condition: $condition) {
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
        }
        nextToken
      }
      buildings {
        items {
          id
          neighborhood
          totalSF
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
export const deleteDeveloper = /* GraphQL */ `
  mutation DeleteDeveloper(
    $input: DeleteDeveloperInput!
    $condition: ModelDeveloperConditionInput
  ) {
    deleteDeveloper(input: $input, condition: $condition) {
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
        }
        nextToken
      }
      buildings {
        items {
          id
          neighborhood
          totalSF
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
export const createArchitect = /* GraphQL */ `
  mutation CreateArchitect(
    $input: CreateArchitectInput!
    $condition: ModelArchitectConditionInput
  ) {
    createArchitect(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const updateArchitect = /* GraphQL */ `
  mutation UpdateArchitect(
    $input: UpdateArchitectInput!
    $condition: ModelArchitectConditionInput
  ) {
    updateArchitect(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const deleteArchitect = /* GraphQL */ `
  mutation DeleteArchitect(
    $input: DeleteArchitectInput!
    $condition: ModelArchitectConditionInput
  ) {
    deleteArchitect(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const createService = /* GraphQL */ `
  mutation CreateService(
    $input: CreateServiceInput!
    $condition: ModelServiceConditionInput
  ) {
    createService(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const updateService = /* GraphQL */ `
  mutation UpdateService(
    $input: UpdateServiceInput!
    $condition: ModelServiceConditionInput
  ) {
    updateService(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const deleteService = /* GraphQL */ `
  mutation DeleteService(
    $input: DeleteServiceInput!
    $condition: ModelServiceConditionInput
  ) {
    deleteService(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const createCommunity = /* GraphQL */ `
  mutation CreateCommunity(
    $input: CreateCommunityInput!
    $condition: ModelCommunityConditionInput
  ) {
    createCommunity(input: $input, condition: $condition) {
      id
      name
      buildings {
        items {
          id
          neighborhood
          totalSF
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
export const updateCommunity = /* GraphQL */ `
  mutation UpdateCommunity(
    $input: UpdateCommunityInput!
    $condition: ModelCommunityConditionInput
  ) {
    updateCommunity(input: $input, condition: $condition) {
      id
      name
      buildings {
        items {
          id
          neighborhood
          totalSF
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
export const deleteCommunity = /* GraphQL */ `
  mutation DeleteCommunity(
    $input: DeleteCommunityInput!
    $condition: ModelCommunityConditionInput
  ) {
    deleteCommunity(input: $input, condition: $condition) {
      id
      name
      buildings {
        items {
          id
          neighborhood
          totalSF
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
export const createAmenity = /* GraphQL */ `
  mutation CreateAmenity(
    $input: CreateAmenityInput!
    $condition: ModelAmenityConditionInput
  ) {
    createAmenity(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const updateAmenity = /* GraphQL */ `
  mutation UpdateAmenity(
    $input: UpdateAmenityInput!
    $condition: ModelAmenityConditionInput
  ) {
    updateAmenity(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const deleteAmenity = /* GraphQL */ `
  mutation DeleteAmenity(
    $input: DeleteAmenityInput!
    $condition: ModelAmenityConditionInput
  ) {
    deleteAmenity(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const createBuilding = /* GraphQL */ `
  mutation CreateBuilding(
    $input: CreateBuildingInput!
    $condition: ModelBuildingConditionInput
  ) {
    createBuilding(input: $input, condition: $condition) {
      id
      community {
        id
        name
        buildings {
          nextToken
        }
      }
      neighborhood
      totalSF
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
          neighborhood
          totalSF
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
        publicDesc
        privateDesc
        rentalAssumptions
        discount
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
export const updateBuilding = /* GraphQL */ `
  mutation UpdateBuilding(
    $input: UpdateBuildingInput!
    $condition: ModelBuildingConditionInput
  ) {
    updateBuilding(input: $input, condition: $condition) {
      id
      community {
        id
        name
        buildings {
          nextToken
        }
      }
      neighborhood
      totalSF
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
          neighborhood
          totalSF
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
        publicDesc
        privateDesc
        rentalAssumptions
        discount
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
export const deleteBuilding = /* GraphQL */ `
  mutation DeleteBuilding(
    $input: DeleteBuildingInput!
    $condition: ModelBuildingConditionInput
  ) {
    deleteBuilding(input: $input, condition: $condition) {
      id
      community {
        id
        name
        buildings {
          nextToken
        }
      }
      neighborhood
      totalSF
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
          neighborhood
          totalSF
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
        publicDesc
        privateDesc
        rentalAssumptions
        discount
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
export const createUnit = /* GraphQL */ `
  mutation CreateUnit(
    $input: CreateUnitInput!
    $condition: ModelUnitConditionInput
  ) {
    createUnit(input: $input, condition: $condition) {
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
        neighborhood
        totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
          neighborhood
          totalSF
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
        publicDesc
        privateDesc
        rentalAssumptions
        discount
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
      quantity
      dealPrice
      number
      quantityInDeal
      rentalAssumptions
    }
  }
`;
export const updateUnit = /* GraphQL */ `
  mutation UpdateUnit(
    $input: UpdateUnitInput!
    $condition: ModelUnitConditionInput
  ) {
    updateUnit(input: $input, condition: $condition) {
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
        neighborhood
        totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
          neighborhood
          totalSF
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
        publicDesc
        privateDesc
        rentalAssumptions
        discount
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
      quantity
      dealPrice
      number
      quantityInDeal
      rentalAssumptions
    }
  }
`;
export const deleteUnit = /* GraphQL */ `
  mutation DeleteUnit(
    $input: DeleteUnitInput!
    $condition: ModelUnitConditionInput
  ) {
    deleteUnit(input: $input, condition: $condition) {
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
        neighborhood
        totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
          neighborhood
          totalSF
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
        publicDesc
        privateDesc
        rentalAssumptions
        discount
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
      quantity
      dealPrice
      number
      quantityInDeal
      rentalAssumptions
    }
  }
`;
export const createDeal = /* GraphQL */ `
  mutation CreateDeal(
    $input: CreateDealInput!
    $condition: ModelDealConditionInput
  ) {
    createDeal(input: $input, condition: $condition) {
      id
      active
      title
      building {
        id
        community {
          id
          name
        }
        neighborhood
        totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
      publicDesc
      privateDesc
      rentalAssumptions
      discount
    }
  }
`;
export const updateDeal = /* GraphQL */ `
  mutation UpdateDeal(
    $input: UpdateDealInput!
    $condition: ModelDealConditionInput
  ) {
    updateDeal(input: $input, condition: $condition) {
      id
      active
      title
      building {
        id
        community {
          id
          name
        }
        neighborhood
        totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
      publicDesc
      privateDesc
      rentalAssumptions
      discount
    }
  }
`;
export const deleteDeal = /* GraphQL */ `
  mutation DeleteDeal(
    $input: DeleteDealInput!
    $condition: ModelDealConditionInput
  ) {
    deleteDeal(input: $input, condition: $condition) {
      id
      active
      title
      building {
        id
        community {
          id
          name
        }
        neighborhood
        totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
          quantity
          dealPrice
          number
          quantityInDeal
          rentalAssumptions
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
      publicDesc
      privateDesc
      rentalAssumptions
      discount
    }
  }
`;
export const createAccessRequest = /* GraphQL */ `
  mutation CreateAccessRequest(
    $input: CreateAccessRequestInput!
    $condition: ModelAccessRequestConditionInput
  ) {
    createAccessRequest(input: $input, condition: $condition) {
      id
      building {
        id
        community {
          id
          name
        }
        neighborhood
        totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
          neighborhood
          totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
        quantity
        dealPrice
        number
        quantityInDeal
        rentalAssumptions
      }
      deal {
        id
        active
        title
        building {
          id
          neighborhood
          totalSF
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
        publicDesc
        privateDesc
        rentalAssumptions
        discount
      }
      user
    }
  }
`;
export const updateAccessRequest = /* GraphQL */ `
  mutation UpdateAccessRequest(
    $input: UpdateAccessRequestInput!
    $condition: ModelAccessRequestConditionInput
  ) {
    updateAccessRequest(input: $input, condition: $condition) {
      id
      building {
        id
        community {
          id
          name
        }
        neighborhood
        totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
          neighborhood
          totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
        quantity
        dealPrice
        number
        quantityInDeal
        rentalAssumptions
      }
      deal {
        id
        active
        title
        building {
          id
          neighborhood
          totalSF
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
        publicDesc
        privateDesc
        rentalAssumptions
        discount
      }
      user
    }
  }
`;
export const deleteAccessRequest = /* GraphQL */ `
  mutation DeleteAccessRequest(
    $input: DeleteAccessRequestInput!
    $condition: ModelAccessRequestConditionInput
  ) {
    deleteAccessRequest(input: $input, condition: $condition) {
      id
      building {
        id
        community {
          id
          name
        }
        neighborhood
        totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
          neighborhood
          totalSF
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
          publicDesc
          privateDesc
          rentalAssumptions
          discount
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
        quantity
        dealPrice
        number
        quantityInDeal
        rentalAssumptions
      }
      deal {
        id
        active
        title
        building {
          id
          neighborhood
          totalSF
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
        publicDesc
        privateDesc
        rentalAssumptions
        discount
      }
      user
    }
  }
`;
export const createLead = /* GraphQL */ `
  mutation CreateLead(
    $input: CreateLeadInput!
    $condition: ModelLeadConditionInput
  ) {
    createLead(input: $input, condition: $condition) {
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
          neighborhood
          totalSF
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
        publicDesc
        privateDesc
        rentalAssumptions
        discount
      }
      submissionDT
      offerAmount
    }
  }
`;
export const updateLead = /* GraphQL */ `
  mutation UpdateLead(
    $input: UpdateLeadInput!
    $condition: ModelLeadConditionInput
  ) {
    updateLead(input: $input, condition: $condition) {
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
          neighborhood
          totalSF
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
        publicDesc
        privateDesc
        rentalAssumptions
        discount
      }
      submissionDT
      offerAmount
    }
  }
`;
export const deleteLead = /* GraphQL */ `
  mutation DeleteLead(
    $input: DeleteLeadInput!
    $condition: ModelLeadConditionInput
  ) {
    deleteLead(input: $input, condition: $condition) {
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
          neighborhood
          totalSF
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
        publicDesc
        privateDesc
        rentalAssumptions
        discount
      }
      submissionDT
      offerAmount
    }
  }
`;
