"use client";

import { ChechPayment } from '@/CheckOutAction/CheckOut.action';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { checkOutSchema, checkOutSchematype } from '@/schema/checkOut.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useParams, useRouter } from 'next/navigation';
import { Controller, useForm } from 'react-hook-form'




export default function CheckOut() {

    const { id }: { id: string } = useParams()

    const router = useRouter()


    const form = useForm<checkOutSchematype>({
        defaultValues: {
            details: "",
            phone: "",
            city: ""

        },
        resolver: zodResolver(checkOutSchema)
    })


    const { handleSubmit } = form

    async function handleCheckout(values: checkOutSchematype) {

      const res = await ChechPayment(id, values)

        if (res.status == "success") {
            router.push(res.session.url)

        }

    }
    return <>

        <div className='w-full lg:w-[50%] mx-auto my-5 p-5'>
            <h2 className='text-2xl font-semibold text-center pt-10'>Checkout Now</h2>
            <form onSubmit={handleSubmit(handleCheckout)}>

                <FieldGroup>
                    <Controller
                        name="details"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel> Details : </FieldLabel>
                                <Input
                                    {...field}
                                    aria-invalid={fieldState.invalid}
                                    autoComplete="off"
                                    type="text"
                                    {...field}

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
                        name="phone"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel> Phone : </FieldLabel>
                                <Input
                                    {...field}
                                    aria-invalid={fieldState.invalid}
                                    autoComplete="off"
                                    type="tel"
                                    {...field}
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />

                </FieldGroup>
                <FieldGroup>
                    <Controller
                        name="city"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel> City : </FieldLabel>
                                <Input
                                    {...field}
                                    aria-invalid={fieldState.invalid}
                                    autoComplete="off"
                                    type="text"
                                    {...field}
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />

                </FieldGroup>


                <Button className='bg-emerald-600 w-full my-4'>Pay Now</Button>
            </form>

        </div>

    </>
}
