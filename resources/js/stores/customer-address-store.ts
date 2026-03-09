import {create} from 'zustand';
import type {AccountPage} from "@/types/account-page";

interface CustomerAddressState {
    isOpen: boolean;
    selectedAddress: AccountPage.AccountAddress | null;
    // Actions
    openForm: (address?: AccountPage.AccountAddress) => void;
    closeForm: () => void;
}

export const useCustomerAddressStore = create<CustomerAddressState>((set) => ({
    isOpen: false,
    selectedAddress: null,

    openForm: (address) => set({
        isOpen: true,
        selectedAddress: address || null
    }),

    closeForm: () => set({
        isOpen: false,
        selectedAddress: null
    }),
}));
