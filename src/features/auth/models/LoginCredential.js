export const LoginCredential = {
    defaults : {
        username: '',
        password: ''
    },

    fields : {
        username: {
            name: 'username',
            type: 'text',
            placeholder: 'Enter your username',
            label: 'Username',
            required: true,
        },
        password: {
            name: 'password',
            type: 'password',
            placeholder: '********',
            label: 'Password',
            required: true,
        }
    },

    create :(data = {})=> {
        return {
            username: data.username || '',
            password: data.password || ''
        }
    }
}