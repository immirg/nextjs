import {FC} from "react";
import {CarType} from "@/app/types/cars";
import {getCarInfo} from "@/app/api/api";
type Props = {
    params: Promise<{id: string}>
}

const CarInfo:FC<Props> = async ({params}:Props) => {
    const {id} = await params;
    const car:CarType = await getCarInfo(id);
    return (
        <div className='car-info'>
            <div>
                <p>id: {car.id}</p>
                <p>brand: {car.brand}</p>
                <p>price: {car.price}</p>
                <p>year: {car.year}</p>
            </div>
        </div>
    )
}
export default CarInfo;
