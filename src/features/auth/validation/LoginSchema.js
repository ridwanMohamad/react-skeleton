import * as Yup from 'yup';
import { LoginCredential } from '../models/LoginCredential';

export const LoginSchema = Yup.object().shape({
    username : Yup.string().required(`${LoginCredential.fields.username.label} is required`),
    password: Yup.string().required(`${LoginCredential.fields.password.label} is required`),
});