'use client'

import {
    Error,
    Form,
    Input,
    InputError,
    InputWrapper,
    NoAccountWrapper,
    Title,
    NoAccountLink,
} from '@/page-components/LoginPage/LoginPageStyled'
import { Button } from '@/components/Button/Button'
import * as yup from 'yup'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { login } from '@/services/api/auth'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useUser } from '@/providers/user'
import { Path } from '@/constants/path'

interface ILoginFormValues {
    email: string
    password: string
}

const schema = yup.object().shape({
    email: yup.string().email('Must be an e-mail format').required('Required'),
    password: yup.string().min(8).max(32).required('Required'),
})

export const LoginPage = () => {
    const router = useRouter()
    const [error, setError] = useState<boolean>(false)
    const { user, setUser } = useUser()

    useEffect(() => {
        if (user) router.push(Path.NOTES)
    })

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ILoginFormValues>({
        resolver: yupResolver(schema),
    })

    const loginMutation = useMutation({
        mutationFn: async (loginValues: ILoginFormValues) => {
            return await login({ email: loginValues.email, password: loginValues.password })
        },
        onSuccess: (user) => {
            if (setUser) setUser(user)
            setError(false)
            router.push(Path.NOTES)
        },
        onError: () => {
            setError(true)
        },
    })

    // On submit form
    function onSubmitForm(loginValues: ILoginFormValues) {
        loginMutation.mutate(loginValues)
    }

    return (
        <>
            <Title>Login</Title>
            <Form onSubmit={handleSubmit(onSubmitForm)}>
                <InputWrapper>
                    <Input type="email" placeholder="Your e-mail" {...register('email')} />
                    {errors.email && <InputError>{errors.email.message}</InputError>}
                </InputWrapper>
                <InputWrapper>
                    <Input type="password" placeholder="Password" {...register('password')} />
                    {errors.password && <InputError>{errors.password.message}</InputError>}
                </InputWrapper>
                <Button type="submit">Login</Button>
                {error && <Error>Login failed</Error>}
            </Form>
            <NoAccountWrapper>
                Don&apos;t have an account? <NoAccountLink href={Path.SIGN_UP}>Sign up</NoAccountLink>
            </NoAccountWrapper>
        </>
    )
}
