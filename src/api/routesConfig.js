// export const BASE_URL = process.env.APP_BASE_URL
export const BASE_URL = process.env.REACT_APP_WEB_BASE_URL + process.env.REACT_APP_SERVER_PORT
// export const BASE_URL = process.env.REACT_APP_APP_BASE_URL + process.env.REACT_APP_SERVER_PORT
export const CORE_BASE_URL = BASE_URL + "/api"
export const SUPER_ADMIN_URL = CORE_BASE_URL + "/super-admin/"
export const COMMON_BASE_URL = CORE_BASE_URL + "/common/"
export const SUB_DOMAIN_SCHOOL_URL = CORE_BASE_URL + "/bhoomidev/"
export const AUTHENTICATION_URL = CORE_BASE_URL + "/authentication/"
