"use client";

import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { loginSchema, loginSchematype } from '@/schema/login.schema';
// import { registerSchema, registerSchematype } from '@/schema/register.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { log } from 'console';
import { useRouter } from 'next/navigation';
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner';
import { signIn } from "next-auth/react"
// registerSchema 


export default function Register() {

  let router = useRouter()


  let form = useForm<loginSchematype>({
    defaultValues: {
      email: "",
      password: "",

    },
    resolver: zodResolver(loginSchema)
  })


  let { handleSubmit } = form

  async function handleLogin(values: loginSchematype) {

    let res = await signIn("credentials", {

      email: values.email,
      password: values.password,
      redirect: false,
      callbackUrl: "/"
    })

    console.log(res);
    if (res?.ok) {
      toast.success("you logged successfully", {
        duration: 3000,
        position: "top-center"
      })
      window.location.href= "/"

    } else {
      toast.error(res?.error,
        {
          duration: 3000,
          position: "top-center"
        })
    }




    // console.log(values);

    // axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin", values).then((res) => {
    //   // console.log

    //   if (res.data.message == "success") {
    //     toast.success("you logged successfully", {
    //       duration: 3000,
    //       position: "top-center"
    //     })
    //     router.push("/")
    //   }

    // }).catch((err) => {
    //   toast.error(err.response.data.message,
    //     {
    //       duration: 3000,
    //       position: "top-center"
    //     })
    // })
  }


  return <>

    <div className='w-full lg:w-[50%] mx-auto my-5 p-5'>
      <h2 className='text-2xl font-semibold text-center pt-10'>Login Now !</h2>
      <form onSubmit={handleSubmit(handleLogin)}>

        <FieldGroup>
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel> Email : </FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="email"

                />
                {fieldState.invalid && fieldState.isTouched && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

        </FieldGroup>
        <FieldGroup>
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel> Password : </FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="password"

                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

        </FieldGroup>


        <Button className='bg-emerald-600 w-full my-4'>Login</Button>
      </form>

    </div>

  </>
}
