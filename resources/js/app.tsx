import "../css/app.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import {createRoot} from "react-dom/client"
import {createInertiaApp} from "@inertiajs/react"
import {resolvePageComponent} from "laravel-vite-plugin/inertia-helpers"
import AppLayout from "@/layouts/app-layout.tsx";

createInertiaApp({
    resolve: (name) =>
        resolvePageComponent(
            `./pages/${name}.tsx`,
            import.meta.glob("./pages/**/*.tsx")
        ),

    setup({el, App, props}) {
        createRoot(el).render(<AppLayout><App {...props} /></AppLayout>)
    },

    title: (title) => !title ? "PawPrint Boutique" : `${title} - PawPrint Boutique`,
})
