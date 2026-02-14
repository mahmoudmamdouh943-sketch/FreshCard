import z, { email } from "zod"

export const checkOutSchema = z.object({
    details: z.string().nonempty("This field can't be empty"),
    phone: z.string().nonempty("This field can't be empty").regex(/^01[0123]?[0-9]{8}$/, "Must be egyption numper"),
    city : z.string().nonempty("This field can't be empty")
})

export type checkOutSchematype = z.infer<typeof checkOutSchema>
