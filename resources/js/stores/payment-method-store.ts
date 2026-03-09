import { create } from "zustand";
import { AccountPage } from "@/types/account-page";
import axios, {AxiosResponse} from "axios";
import {useAccountStore} from "@/stores/account-store.ts";

type PaymentMethodType = "credit_card" | "debit_card";

interface PaymentMethodForm {
    payment_method: PaymentMethodType;
    card_brand: string;
    card_last_four: string;
    card_holder_name: string;
    card_exp_month: string;
    card_exp_year: string;
    card_cvv: string;
    is_default: boolean;
}

interface PaymentMethodStore {
    method: AccountPage.AccountMethod | null;
    form: PaymentMethodForm;
    errors: Partial<Record<keyof PaymentMethodForm, string>>;
    loading: boolean;

    setMethod: (method: AccountPage.AccountMethod | null) => void;
    setField: <K extends keyof PaymentMethodForm>(key: K, value: PaymentMethodForm[K]) => void;
    reset: () => void;
    submit: () => Promise<void>;
    destroy: (id: string) => Promise<void>;
    setDefault: (id: string) => Promise<void>;
}

const defaultForm: PaymentMethodForm = {
    payment_method: "credit_card",
    card_brand: "",
    card_last_four: "",
    card_holder_name: "",
    card_exp_month: "",
    card_exp_year: "",
    card_cvv: "",
    is_default: false,
};

const methodToForm = (method: AccountPage.AccountMethod): PaymentMethodForm => ({
    payment_method: method.payment_method as PaymentMethodType,
    card_brand: method.card_brand ?? "",
    card_last_four: method.card_last_four ?? "",
    card_holder_name: method.card_holder_name ?? "",
    card_exp_month: method.card_exp_month?.toString() ?? "",
    card_exp_year: method.card_exp_year?.toString() ?? "",
    card_cvv: "",
    is_default: method.is_default,
});

const isSameAsCurrent = (
    method: AccountPage.AccountMethod,
    form: PaymentMethodForm
) => {
    return (
        method.card_holder_name === form.card_holder_name &&
        Number(method.card_exp_month) === Number(form.card_exp_month) &&
        Number(method.card_exp_year) === Number(form.card_exp_year)
    );
};

export const usePaymentMethodStore = create<PaymentMethodStore>((set, get) => ({
    method: null,
    form: defaultForm,
    errors: {},
    loading: false,

    setMethod: (method) =>
        set({
            method,
            form: method ? methodToForm(method) : defaultForm,
            errors: {},
        }),

    setField: (key, value) =>
        set((state) => ({
            form: { ...state.form, [key]: value },
            errors: { ...state.errors, [key]: undefined },
        })),

    reset: () => set({ method: null, form: defaultForm, errors: {} }),

    submit: async () => {
        const { method, form } = get();
        set({ loading: true, errors: {} });
        let response: AxiosResponse;
        try {
            if (method) {

                const sameData = isSameAsCurrent(method, form);
                if (sameData && form.is_default) {
                    await get().setDefault(method.id);
                    return;
                }

                response = await axios.put(`/me/payment-methods/${method.id}`, {
                    card_holder_name: form.card_holder_name,
                    card_exp_month:   Number(form.card_exp_month),
                    card_exp_year:    Number(form.card_exp_year),
                    is_default:       form.is_default,
                });

            } else {
                response = await axios.post("/me/payment-methods", {
                    payment_method:   form.payment_method,
                    card_brand:       form.card_brand,
                    card_last_four:   form.card_last_four,
                    card_holder_name: form.card_holder_name,
                    card_exp_month:   Number(form.card_exp_month),
                    card_exp_year:    Number(form.card_exp_year),
                    card_cvv:         form.card_cvv,
                    is_default:       form.is_default,
                });
            }
            if (response.status === 200 || response.status === 201 || response.status === 204 && response?.data) {
                useAccountStore.getState().updatePaymentMethods(response?.data);
            }
        } catch (error: any) {
            if (error.response?.status === 422) {
                set({ errors: error.response.data.errors ?? {} });
            }
            throw error;
        } finally {
            set({ loading: false });
        }
    },

    destroy: async (id) => {
        set({ loading: true });
        try {
            const response = await axios.delete(`/me/payment-methods/${id}`);
            if (response.status === 200 || response.status === 204 || response.status === 201) {
                if (response?.data) {
                    useAccountStore.getState().updatePaymentMethods(response?.data);
                }
            }
        } finally {
            set({ loading: false });
        }
    },

    setDefault: async (id) => {
        set({ loading: true });
        try {
            const response = await axios.patch(`/me/payment-methods/${id}/default`);
            if (response.status === 200 || response.status === 204 || response.status === 201) {
                if (response?.data) {
                    useAccountStore.getState().updatePaymentMethods(response?.data);
                }
            }
        } finally {
            set({ loading: false });
        }
    },
}));
