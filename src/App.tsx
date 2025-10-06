import {Route, Routes} from "react-router-dom";
import LayoutComponent from "./components/layout.component.tsx";
import TopNewsPage from "./pages/topNews.page.tsx";
import CategoriesPage from "./pages/categories.page.tsx";

function App() {

  return (
    <Routes>
      <Route path="/" element={<LayoutComponent/>}>
        <Route path="/" element={<TopNewsPage/>}/>
        <Route path="/categories" element={<CategoriesPage/>} />
      </Route>
    </Routes>
  )
}

export default App
