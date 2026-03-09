import "../../css/app.css";

import {ReactNode, useEffect} from "react"
import {NavigationBar} from "@/components/navbar"
import ToastContainer from "@/components/toast"
import {Footer} from "@/components/footer";
import {useAuthInit} from "@/hooks/use-auth.ts";
import {csrf} from "@/lib/axios.ts";

interface Props {
    children: ReactNode
}

export default function AppLayout({children}: Props) {
    const {loading} = useAuthInit();
    useEffect(() => {
        const init = async () => {
            try {
                const csrfToken = await cookieStore.get("XSRF-TOKEN");
                if (!csrfToken?.value) {
                    await csrf();
                }
            } catch (e) {
                console.error("Falha ao inicializar sessão");
            }
        };
        init();
    }, []);
    if (loading) return null;
    return (
        <div>
            <ToastContainer/>
            <NavigationBar/>
            <main style={{backgroundColor: "#B3EBF230"}}>
                {children}
            </main>
            <Footer/>
        </div>
    )
}
