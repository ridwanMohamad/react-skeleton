export const User = {
    defaults: {
        accessToken: '',
        email: '',
        firstName: '',
        gender: '',
        id: null,
        image: '',
        lastName: '',
        refreshToken: '',
        username: ''
    },
    fields: {
        accessToken: { name: 'accessToken', type: 'text', placeholder: 'Access Token', label: 'Access Token', required: false },
        email: { name: 'email', type: 'email', placeholder: 'Enter your email', label: 'Email', required: true },
        firstName: { name: 'firstName', type: 'text', placeholder: 'Enter your first name', label: 'First Name', required: true },
        gender:     { name: 'gender', type: 'text', placeholder: 'Enter your gender', label: 'Gender', required: true },
        id: { name: 'id', type: 'number', placeholder: 'ID', label: 'ID', required: false },
        image: { name: 'image', type: 'text', placeholder: 'Image URL', label: 'Image', required: false },
        lastName: { name: 'lastName', type: 'text', placeholder: 'Enter your last name', label: 'Last Name', required: true },
        refreshToken: { name: 'refreshToken', type: 'text', placeholder: 'Refresh Token', label: 'Refresh Token', required: false },
        username: { name: 'username', type: 'text', placeholder: 'Enter your username', label: 'Username', required: true },
    },
    create : (data) => {
        return {
            accessToken: data?.accessToken || '',
            email: data?.email || '',
            firstName: data?.firstName || '',
            gender: data?.gender || '',
            id: data?.id || null,
            image: data?.image || '',
            lastName: data?.lastName || '',
            refreshToken: data?.refreshToken || '',
            username: data?.username || ''
        }
    },

    getFullName: (user) => {
        return user.firstName + ' ' + user.lastName || '';
    }
}