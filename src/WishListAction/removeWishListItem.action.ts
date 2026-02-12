"use server";

import { getMyToken } from "@/utilities/getMyToken";

export async function removeWishListItem(id: string) {

  const token = await getMyToken();

  if (!token) throw new Error("You must be logged in");

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/wishlist/${id}`,
    {
      method: "DELETE",
      headers: {
        token,
      },
    }
  );

  return await res.json();
}