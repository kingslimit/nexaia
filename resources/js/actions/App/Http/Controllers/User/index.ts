import Auth from './Auth'
import Home from './Home'
import Chat from './Chat'
const User = {
    Auth: Object.assign(Auth, Auth),
Home: Object.assign(Home, Home),
Chat: Object.assign(Chat, Chat),
}

export default User