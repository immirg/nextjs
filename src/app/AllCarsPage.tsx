import {CarType} from "@/app/types/cars";
import {FC} from "react";
import Link from "next/link";

type Cars = {
    item: CarType;
}
export const AllCarsPage:FC<Cars> = ({item}:Cars) => {
    return (
        <Link href={'/cars/' + (item.id).toString()}>
            <div>
                <p>id: {item.id}</p>
                <p>brand: {item.brand}</p>
                <p>price: {item.price}</p>
                <p>year: {item.year}</p>
                <br/>
            </div>
        </Link>
    )
}
