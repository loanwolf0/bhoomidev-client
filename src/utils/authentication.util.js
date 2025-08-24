const getAuthenticationToken = () => {
    return localStorage.getItem("SessionVault")
}

const setAuthenticationToken = (token) => {
    localStorage.setItem("SessionVault", token)
}

const setSubdomain = (subdomain) => {
    localStorage.setItem("subdomain", subdomain)
}

const removeSubdomain = () => {
    localStorage.removeItem("subdomain")
}

const removeAuthenticationToken = () => {
    localStorage.removeItem("SessionVault")
}

const isUserSessionExists = () => {
    return !!getAuthenticationToken()
}

const getSubdomain = () => {
    if (localStorage.getItem("subdomain")) return localStorage.getItem("subdomain")
    const domain = window.location.host.split('.')
    return domain.length === 3 ? domain[0] : null
}

const clearAllSession = () => {
    localStorage.clear();
    window.location.href = '/'
}

const clearAllSessionAndReload = () => {
    localStorage.clear();
    window.location.reload()
}

const setFirebaseToken = (token) => {
    localStorage.setItem('fcm-token', token);
}

const getFirebaseToken = () => {
    return localStorage.getItem('fcm-token');
}

const removeFirebaseToken = () => {
    localStorage.removeItem('fcm-token');
}


export {
    getAuthenticationToken,
    setAuthenticationToken,
    removeAuthenticationToken,
    isUserSessionExists,
    getSubdomain,
    clearAllSession,
    setSubdomain,
    removeSubdomain,
    clearAllSessionAndReload,
    setFirebaseToken,
    getFirebaseToken,
    removeFirebaseToken
    
}