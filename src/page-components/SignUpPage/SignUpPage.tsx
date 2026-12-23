'use client'

import React, { useState } from 'react'
import {
    AlreadyHaveAccountLink,
    AlreadyHaveAnAccountWrapper,
    Error,
    Form,
    Input,
    InputError,
    InputWrapper,
    Title,
} from '@/page-components/SignUpPage/SignUpPageStyled'
import { Button } from '@/components/Button'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { signUp } from '@/services/api/auth'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { IUserCreate } from '@/interfaces/api/user'
import * as yup from 'yup'
import { Path } from '@/constants/path'

const userCreateSchema = yup.object({
    first_name: yup.string().required('Required'),
    last_name: yup.string().required('Required'),
    email: yup.string().email('Must be an e-mail format').required('Required'),
    password: yup.string().min(8).max(32).required('Required'),
    repeat_password: yup.string().oneOf([yup.ref('password')]),
})
type TUserCreate = yup.InferType<typeof userCreateSchema>

export const SignUpPage = () => {
    const router = useRouter()
    const [error, setError] = useState<boolean>(false)

    const form = useForm({
        resolver: yupResolver(userCreateSchema),
    })

    const signUpMutation = useMutation({
        mutationFn: async (userCreate: IUserCreate) => signUp({ userCreate }),
        onSuccess: async () => {
            setError(false)
            router.push(Path.LOGIN)
        },
        onError: () => {
            setError(true)
        },
    })

    function onSubmitForm(userCreate: TUserCreate) {
        signUpMutation.mutate({
            email: userCreate.email,
            firstName: userCreate.first_name,
            lastName: userCreate.last_name,
            password: userCreate.password,
        })
    }

    return (
        <>
            <Title>Sign Up</Title>
            <Form onSubmit={form.handleSubmit(onSubmitForm)}>
                <InputWrapper>
                    <Input type="text" placeholder="Your first name" {...form.register('first_name')} />
                    {form.formState.errors.first_name && (
                        <InputError>{form.formState.errors.first_name.message}</InputError>
                    )}
                </InputWrapper>
                <InputWrapper>
                    <Input type="text" placeholder="Your last name" {...form.register('last_name')} />
                    {form.formState.errors.last_name && (
                        <InputError>{form.formState.errors.last_name.message}</InputError>
                    )}
                </InputWrapper>
                <InputWrapper>
                    <Input type="email" placeholder="Your e-mail" {...form.register('email')} />
                    {form.formState.errors.email && <InputError>{form.formState.errors.email.message}</InputError>}
                </InputWrapper>
                <InputWrapper>
                    <Input type="password" placeholder="Password" {...form.register('password')} />
                    {form.formState.errors.password && (
                        <InputError>{form.formState.errors.password.message}</InputError>
                    )}
                </InputWrapper>
                <InputWrapper>
                    <Input type="password" placeholder="Repeat password" {...form.register('repeat_password')} />
                    {form.formState.errors.repeat_password && (
                        <InputError>{form.formState.errors.repeat_password.message}</InputError>
                    )}
                </InputWrapper>
                <Button type="submit">Create Account</Button>
                {error && <Error>Sign-up failed</Error>}
            </Form>
            <AlreadyHaveAnAccountWrapper>
                Already have an account? <AlreadyHaveAccountLink href={Path.LOGIN}>Login</AlreadyHaveAccountLink>
            </AlreadyHaveAnAccountWrapper>
        </>
    )
}
