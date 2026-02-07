'use server';

import {addCar} from "@/app/api/api";

export const saveAction = async (formData:FormData) => {
    console.log(formData);
    const brand = formData.get('car_brand');
    const year = formData.get('car_year');
    const price = formData.get('car_price');

    if (!brand || !year || !price) {
        return;
    }
    await addCar(brand.toString(), +price, +year);
};


