import { setSearch } from "@/features/products/model";
import { ProductList } from "@/features/products/view";
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export const ProductListPage = () => {
    const [params, _] = useSearchParams()

    useEffect(() => {
        if (params.has('q')) {
            setSearch(params.get('q')!)
        }
    },[params])

    return (<ProductList/>)
}