// very small demo auth service (not secure)
let _auth = false
export function login(){ _auth = true }
export function logout(){ _auth = false }
export function isAuthenticated(){ return _auth }
