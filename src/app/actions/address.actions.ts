// src/app/actions/address.actions.ts
'use server';

import {
  createUserAddress,
  updateUserAddress,
  deleteUserAddress,
} from '@/lib/directus-address';

export async function addUserAddressAction(userId: number, data: any) {
  return createUserAddress(userId, {
    address: data.address,
    entrance: data.entrance || null,
    floor: data.floor || null,
    apartment: data.apartment || null,
    title: data.title || null,
  });
}

export async function updateUserAddressAction(
  addressId: number,
  data: any
) {
  return updateUserAddress(addressId, data);
}

export async function deleteUserAddressAction(addressId: number) {
  return deleteUserAddress(addressId);
}
