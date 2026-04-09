import authStore from "../stores/authStore"

function useAuth() {
  const { isAuthenticated, user, login, logout } = authStore() as {isAuthenticated: boolean, user: any, login: (data: {email: string, password: string}) => void, logout: () => void};

  return {
    isAuthenticated,
    user,
    login,
    logout
  }
}

export default useAuth