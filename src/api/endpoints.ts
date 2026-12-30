export const AUTH_ENDPOINTS = {
  SIGNUP: '/auth/signup',
  SIGNIN: '/auth/signin',
  VERIFY_OTP: '/auth/verifyOtp',
  RESEND_OTP: '/auth/resendOtp',
  SIGNOUT: '/auth/signout',
  // Lightweight read-only "who am I" check — should return 401 once the
  // session cookie is expired/removed. Rename to match your backend's
  // actual route if it isn't literally /auth/me.
  ME: '/auth/me',
  CHNAGEPASSWORD: '/auth/change-password',
}

export const CATEGORY_ENDPOINTS = {
  CREATE: '/category/createCategoryOfProduct',
  GET_OWNER_CATEGORY: (id: string) => `/category/getSingleOwnerCategory/${id}`,
  DELETE_CATEGORY: (id: string) => `/category/deleteCategoryOfProduct/${id}`,
  GET_CATEGORY_BY_ID: (id: string) => `/category/getCategoryOfProductById/${id}`,
  UPDATE_CATEGORY: (id: string) => `/category/updateCategoryOfProduct/${id}`,
  GET_CATEGORY_BY_OWNER_ID: (id: string) => `/category/getSingleOwnerCategory/${id}`,
  GET_ALL_CATEGORY: `/category/getAllCategoriesOfProduct`,
}

export const AI_MODEL = {
  GENRATE_DISCRIPTION: (length: string, productName: string) =>
    `/AiGenration/generateShortDescription/${encodeURIComponent(length)}/${encodeURIComponent(productName)}`,
  GENRATE_SPECIFICATION_OF_PRODUCTS: (productName: string) =>
    `/AiGenration/generateSpecificationOfProduct/${encodeURIComponent(productName)}`,
  GENRATE_SEO_SEARCH_KEYWORD_META: (productName: string) =>
    `/AiGenration/autoGenrateSeoOrProductMnageMnet/${encodeURIComponent(productName)}`,
  GROK_FEATURES: '/AiGrock/autoGenrateProductFeatures',
  GROK_HIGHLIGHTS: '/AiGrock/autoGenrateProductHighlights',
  AUTO_VALIDATE_PRODUCT_LISTTING_DETAILS: '/AiGenration/aiAutomaticallyValidateProduct',
  AUTO_BRAND_DETECTION: '/AiGenration/autoBrandPridiction',
}

export const STORE_ENDPOINTS = {
  CREATE: '/store/AddStore',
  LIST: (id: string) => `/store/${id}`,
  SINGLELIST: (id: string) => `/store/showOnlyOwnerStore/${id}`,
  DELETE: (id: string) => `/store/deleteOwnerStore/${id}`,
  GETSTORE: (id: string) => `/store/getSingleOwner/${id}`,
  UPDATESTORE: `store/EditOwnerDetails`,
}

export const PRODUCT_ENDPOINTS = {
  CREATE: '/productRoutes/CreateProducts',
  LIST: (storeId: string) => `/productRoutes/getOwnerProducts/${storeId}`,
  DELETE: (id: string) => `/productRoutes/deleteOwnerProducts/${id}`,
}

export const PRODUCT_IMAGE_ADD = {
  ADD_IMAGE: (id: string) => `productImageRoutes/addProductImages/${id}`,
  GET_IMAGE: (id: string) => `productImageRoutes/getProductImageById/${id}`,
  DELETE_IMAGE: (id: string) => `productImageRoutes/deleteProductById/${id}`,
}

export const BASE_PRODUCT = {
  ADD_BASE_PRODUCT: '/product/createBaseProduct',
  DELETE_BASE_PRODUCT: (productId: string) => `/product/deleteBaseProduct/${productId}`,
  GET_BASE_PRODUCT: (productId: string) => `/product/getProductById/${productId}`,
  EDIT_BASE_PRODUCT: (productId: string) => `/product/editBaseProduct/${productId}`,
}

export const Add_PRODUCT_IMAGE = {
  ADD_PRODUCT_IMAGE: (productId: string) => `/product/${productId}/images`,
}

export const OWNER_DASHBOARD_API = {
  GET_ALL_DETAILS_OWNER_DASHBOARD: (storeId: string, ownerId: string) =>
    `/ownerDashboard/${storeId}/${ownerId}`,
}

export const USER_HOME_PAGE_CARDS = {
  GET_ALL_CARDS: '/userHomePage/getUserHomePageDetails',
  GET_SINGLE_CARD: (productId: string) => `/userHomePage/getSingleProductDetails/${productId}`,
  ADD_TO_CART: `userHomePage/AddToCart`,
  SHOW_CART : (userId : string) => `/userHomePage/showCartsDetails/${userId}`,
  DELETE_ITEM : (productId : string, userId : string) => `/userHomePage/deleteCartItem/${productId}/${userId}`,
  SHOW_CART_COUNT: (userId: string) => `/userHomePage/ShowCountOfItem/${userId}`,
  SHOW_WISHLIST_ITEM: (userId: string) => `/userHomePage/ShowWishList/${userId}`,
  SAVE_ADDRESSES: `/adresses/SaveUserAdress`,
  GET_USER_ADDRESSES: (userId: string) => `/adresses/gatAddressOfUser/${userId}`,
  DELETE_ADDRESS: (userId: string, _id: string) => `/adresses/deleteAddress/${userId}/${_id}`,
}

export const USER_CATEGORY_PAGE = {
  GET_ALL_CATEGORY: '/UserShowCategory/ShowAllCategoryToUser',
  GET_SINGLE_CATEGORY: (categoryId: string) =>
    `/UserShowCategory/getSingleCategoryByItsOwnId/${categoryId}`,
  GET_PRODUCT_BY_CATEGORY_ID: (categoryId: string) =>
    `/userHomePage/getProductsByCategotyId/${categoryId}`,
  PRODUCT_SEARCH_API: (searchKey: string) => `/userHomePage/searchProduct/${searchKey}`,
  ADD_TO_WISHLIST: `/userHomePage/AddToWishList`,
}



export const ADMIN_API = {
  SHOW_OWNER_DETAILS_API : `/AdminPannalInOwnerDetails/OwnerDetails`,
  DELETE_OWNER_API: (ownerId: string) =>
    `/api/AdminPannalInOwnerDetails/OwnerDeleteWithProductsAndStore/${ownerId}`,

  // Api for User to show in Admin ! 
  USER_COUNT_AND_REVENEW_GROWING_CHART_API: `/AdminPannalInUsersDetails/getUserCardsDetailsForAdmin`,
  LIST_OF_ALL_USER_FOR_ADMIN: `/AdminPannalInUsersDetails/getAllUserForAdmin`,
  GROWING_USER_CART_API: `/AdminPannalInUsersDetails/getUserCardsListDetailsForAdmin`,
} 