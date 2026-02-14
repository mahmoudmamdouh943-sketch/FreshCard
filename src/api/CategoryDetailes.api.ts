
export async function getCategoryDetails(id: string) {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${id}`)
    const { data } = await res.json()
    return data
}

export async function getCategoryProducts(id: string) {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/subcategories")
    const { data } = await res.json()
    return data
}