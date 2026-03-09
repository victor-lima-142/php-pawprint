import {create} from "zustand"
import {AccountPage} from "@/types/account-page"
import axios from "axios"

interface PasswordForm {
    current: string
    newPassword: string
    confirm: string
}

interface AccountState {
    isLoading: boolean
    error: string | null
    data: AccountPage.PageProps | null
    setData: (data: AccountPage.PageProps) => void
    fetchAccountData: () => Promise<void>
    activeSection: AccountPage.AccountSection
    setActiveSection: (section: AccountPage.AccountSection) => void
    isEditingPersonalInfo: boolean
    setIsEditingPersonalInfo: (value: boolean) => void
    editName: string
    editEmail: string
    editPhone: string
    setEditName: (name: string) => void
    setEditEmail: (email: string) => void
    setEditPhone: (phone: string) => void
    savePersonalInfo: () => Promise<void>
    passwordForm: PasswordForm
    setPasswordField: (field: keyof PasswordForm, value: string) => void
    resetPasswordForm: () => void
    updatePassword: () => Promise<void>
    handleDeleteAddress: (id: string) => Promise<void>
    handleSetDefaultAddress: (id: string) => Promise<void>
    handleDeleteCard: (methodId: string) => Promise<void>
    getUser: () => AccountPage.AccountUser | null
    getAddresses: () => AccountPage.AccountAddress[]

    updateAddressesList(data: AccountPage.AccountAddress[]): void
    updatePaymentMethods(methods: AccountPage.AccountMethod[]): void;
}

const defaultPasswordForm: PasswordForm = {
    current: "",
    newPassword: "",
    confirm: "",
}

const API_URL = '/me';

export const useAccountStore = create<AccountState>((set, get) => ({
    isLoading: false,
    error: null,

    data: null,
    setData: (data) => {
        set({
            data,
            editName: data.user.name,
            editEmail: data.user.email,
            editPhone: data.user.customer?.phone ?? "",
        })
    },

    updateAddressesList(addresses: AccountPage.AccountAddress[]) {
        const data = get().data;
        if (data) {
            set({
                data: {
                    ...data,
                    addresses: addresses
                }
            });
        }
    },

    updatePaymentMethods(methods: AccountPage.AccountMethod[]) {
        const data = get().data;
        if (data) {
            set({
                data: {
                    ...data,
                    methods: methods,
                }
            });
        }
    },

    fetchAccountData: async () => {
        set({isLoading: true, error: null});
        try {
            const response = await axios.get(API_URL);
            get().setData(response.data);
        } catch (error) {
            set({error: "Error loading account data."});
        } finally {
            set({isLoading: false});
        }
    },

    activeSection: "account-details",
    setActiveSection: (section) => set({activeSection: section}),

    isEditingPersonalInfo: false,
    setIsEditingPersonalInfo: (value) => set({isEditingPersonalInfo: value}),

    editName: "",
    editEmail: "",
    editPhone: "",
    setEditName: (editName) => set({editName}),
    setEditEmail: (editEmail) => set({editEmail}),
    setEditPhone: (editPhone) => set({editPhone}),

    savePersonalInfo: async () => {
        const {editName, editEmail, editPhone} = get();
        set({isLoading: true, error: null});
        try {
            await axios.put(API_URL, {
                name: editName,
                email: editEmail,
                phone: editPhone
            });
            set({isEditingPersonalInfo: false});
            await get().fetchAccountData();
        } catch (error) {
            set({error: "Error saving personal information."});
        } finally {
            set({isLoading: false});
        }
    },

    passwordForm: defaultPasswordForm,
    setPasswordField: (field, value) =>
        set((state) => ({
            passwordForm: {...state.passwordForm, [field]: value},
        })),

    resetPasswordForm: () => set({passwordForm: defaultPasswordForm}),

    updatePassword: async () => {
        const {passwordForm} = get();
        set({isLoading: true, error: null});
        try {
            await axios.post(`${API_URL}/update-password`, {
                current_password: passwordForm.current,
                password: passwordForm.newPassword,
                password_confirmation: passwordForm.confirm
            });
            get().resetPasswordForm();
        } catch (error) {
            set({error: "Error updating password."});
        } finally {
            set({isLoading: false});
        }
    },

    handleDeleteAddress: async (id) => {
        set({isLoading: true, error: null});
        try {
            await axios.delete(`${API_URL}/addresses/${id}`);
            set((state) => ({
                data: state.data ? {
                    ...state.data,
                    addresses: state.data.addresses.filter((a) => a.id !== id),
                } : null,
            }));
        } catch (error) {
            set({error: "Error deleting address."});
            await get().fetchAccountData();
        } finally {
            set({isLoading: false});
        }
    },

    handleSetDefaultAddress: async (id) => {
        set({isLoading: true, error: null});
        try {
            await axios.put(`${API_URL}/addresses/${id}/default`);
            await get().fetchAccountData();
        } catch (error) {
            set({error: "Error setting default address."});
        } finally {
            set({isLoading: false});
        }
    },

    handleDeleteCard: async (methodId: string) => {
        set({isLoading: true, error: null});
        try {
            await axios.delete(`${API_URL}/payment-methods/${methodId}`);
            await get().fetchAccountData();
        } catch (error) {
            set({error: "Error deleting payment method."});
        } finally {
            set({isLoading: false});
        }
    },

    getUser: () => get().data?.user ?? null,
    getAddresses: () => get().data?.addresses ?? [],
}))
