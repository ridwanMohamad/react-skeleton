import { useAppDispatch } from "@/shared/hooks/hooks"
import { useLoginMutation } from "@/features/auth/api/authApi"
import { setCredentials } from "@/features/auth/slices/authSlice"
import { LoginCredential } from "@/features/auth/models/LoginCredential"
import { LoginSchema } from "@/features/auth/validation/LoginSchema"
import { ErrorMessage, Field, Form, Formik } from "formik"

export const LoginPage = () => {
    const dispatch = useAppDispatch()
    const [login, {isLoading, error}] = useLoginMutation()

    return (
       <div style={{
      maxWidth: '400px',
      margin: '40px auto',
      padding: '20px',
      border: '1px solid #ccc',
      borderRadius: '8px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h2>Login</h2>

      {error && (
        <div style={{ color: 'red', padding: '10px', border: '1px solid red', borderRadius: '4px', marginBottom: '16px' }}>
          Login failed. Please try again.
        </div>
      )}

      <Formik
        initialValues={LoginCredential.create()}
        validationSchema={LoginSchema}
        onSubmit={async (values, { setFieldError }) => {
          try {
            // ✅ Call real API via RTK Query
            const result = await login(values).unwrap(); // unwrap() throws error on failure

            // ✅ Save to Redux & localStorage
            dispatch(setCredentials(result));

            alert('Login successful!');
            window.location.href = '/';
          } catch (err) {
            // ✅ Handle API error
            console.error('Login error:', err);
            setFieldError('password', 'Invalid credentials');
          } 
        }}
      >
        {() => (
          <Form>
            {/* Email Field */}
            <div style={{ marginBottom: '16px' }}>
              <label htmlFor="username" style={{ display: 'block', marginBottom: '4px' }}>
                {LoginCredential.fields.username.label}
              </label>
              <Field
                name={LoginCredential.fields.username.name}
                type={LoginCredential.fields.username.type}
                placeholder={LoginCredential.fields.username.placeholder}
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                }}
              />
              <ErrorMessage
                name={LoginCredential.fields.username.name}
                component="div"
                style={{ color: 'red', fontSize: '12px', marginTop: '4px' }}
              />
            </div>

            {/* Password Field */}
            <div style={{ marginBottom: '16px' }}>
              <label htmlFor="password" style={{ display: 'block', marginBottom: '4px' }}>
                {LoginCredential.fields.password.label}
              </label>
              <Field
                name="password"
                type="password"
                placeholder={LoginCredential.fields.password.placeholder}
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                }}
              />
              <ErrorMessage
                name="password"
                component="div"
                style={{ color: 'red', fontSize: '12px', marginTop: '4px' }}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              style={{
                backgroundColor: '#0066ff',
                color: 'white',
                padding: '10px 16px',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                width: '100%',
                fontSize: '14px',
                opacity: isLoading ? 0.7 : 1,
              }}
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </button>
          </Form>
        )}
      </Formik>

      <p style={{ marginTop: '16px', fontSize: '12px', color: '#666' }}>
        <strong>Note:</strong> This uses a fake API. Any username/password works.
      </p>
    </div>
    )
}