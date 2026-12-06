import { useContext, useEffect, createContext, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import NotFound from '../../errors/NotFound'
import { LayoutContext } from '../AdminRoutes'
import ViewCategories from './ViewCategories'


export const CategoryContext = createContext(null);
export default function CategoryRoutes() {
    const [activePage, setActivePage] = useState(null);
    const { setContainerWidth } = useContext(LayoutContext);

    useEffect(() => {
        setContainerWidth("xl")
    }, [setContainerWidth])

    return (
        <>
            <CategoryContext.Provider value={{ activePage, setActivePage }}>
                <Routes>
                    <Route path="/" element={<ViewCategories />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </CategoryContext.Provider>
        </>

    )
}