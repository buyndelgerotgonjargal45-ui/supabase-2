"use client"


import { Input } from "@/components/ui/input"
import {supabaseClient} from "@/lib/supabase-client"
import { Button } from "@/components/ui/button"

const LoginPage = ()=> {
    const supabase =supabaseClient(
        
    );

    
  const signIn = async () => {
     const response = await supabase.auth.signUp({
    email: 'otgo@gmail.com',
    password: 'otgo1222',
    })
    console.log(response)
  }

  const logIn = async () => {
    const response = await supabase.auth.signInWithPassword({
    email: "otgo@gmail.com",
    password: "otgo1222",
    })
    console.log(response)

  }

    return (
        <div>
          <Input placeholder="email" />
          <Input placeholder="password" type="password"/>
          <Button onClick={signIn}>Sign-Up</Button>
          <Button onClick={logIn}>Log-In</Button>
        </div>
    )
}
export default LoginPage;