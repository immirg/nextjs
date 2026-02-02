import {ALL_CARS_URL} from "@/app/urls/urls";

export const getCarInfo = async (id: string|number) => {
    const response = await fetch(`${ALL_CARS_URL}/${id}`);
    return response.json();
}
