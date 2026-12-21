import { Routing } from "@/common/routing"
import { Header, ScrollToTop } from "@/common/components"
import { Footer } from "@/common/components/Footer/Footer"
import { useAppSelector } from "@/common/hooks"
import { selectThemeMode } from "@/app/app-slice"
import styles from "./App.module.css"
import { ToastContainer } from "react-toastify"

export const App = () => {
  const themeMode = useAppSelector(selectThemeMode)
  return (
    <div data-theme={themeMode} className={styles.app}>
      <ScrollToTop />
      <Header />
      <Routing />
      <Footer />
      <ToastContainer />
    </div>
  )
}
