import {ALL_CARS_URL} from "@/app/urls/urls";

export const getCarInfo = async (id: string|number) => {
    const response = await fetch(`${ALL_CARS_URL}/${id}`);
    return response.json();
}

export const addCar = async (brand: string, price: number, year: number) => {
    const headers= new Headers();
    headers.append("Content-Type", "application/json");

    const body = JSON.stringify({
        "brand": brand,
        "price": price,
        "year": year
    });

    const response = await fetch(ALL_CARS_URL, {
        method: "POST",
        headers: headers,
        body: body
    })
    if (!response.ok) {
        throw new Error(response.statusText);
    }
    const result = await response.json();
    console.log(result);
}
