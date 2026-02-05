"use client"
import React from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Github, Google } from 'lucide-react'
import { useRouter } from 'next/router'
import { authClient } from '@/lib/auth-client'

const  LoginForm = () => {
    async function handleGoogleSignIn() {
        const data = await authClient.signIn.social({
            provider: "google",
            callbackURL: "/dashboard"
        })
    }

    async function handleGithubSignIn() {
        const data = await authClient.signIn.social({
            provider: "github",
            callbackURL: "/dashboard"
        })
    }
  return (
    <div className='min-h-screen flex items-center justify-center bg-background p-4'>
        <Card className={"w-full  max-w-md"}>
            <CardHeader className={"text-center"}>
                <CardTitle className={"text-2xl font-bold"}>Welcome Back</CardTitle>
                <CardDescription>Sign in to your account using your preferred provider</CardDescription>
            </CardHeader>
            <CardContent className={"space-y-4"}>
                <Button onClick={handleGoogleSignIn} variant='outline' className={"w-full h-12 text-base bg-transparent"} >
                    <svg className='w-5 h-5 mr-3' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg' aria-hidden='true'>
                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.73 23 12 23z" />
                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09v-2.07H2.18C1.43 8.55 1.1 10.22 1.1 12.12c0 1.18.14 1.93.85 2.22l2.22 1.62z" />
                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1.12 12 1.12 7.71 1.12 4.1 3.99 2.18 7.07l2.84 2.64C7.3 6.84 9.54 5.38 12 5.38z" />
                    </svg>
                    Continue with Google
                </Button>

                <Button onClick={handleGithubSignIn} variant='outline' className={"w-full h-12 text-base bg-transparent"}>
                    <Github className='w-5 h-5 mr-3'/>
                    Continue with Github
                </Button>
            </CardContent>
        </Card>

    </div>
  )
}

export default LoginForm