import authStore from "../stores/authStore"

function useAuth() {
  const { isAuthenticated, user, login, logout } = authStore();

  return {
    isAuthenticated,
    user,
    login,
    logout
  }
}

export default useAuth