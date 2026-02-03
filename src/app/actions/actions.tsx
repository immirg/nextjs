'use server';

import {addCar} from "@/app/api/api";

export const saveAction = async (formData:FormData) => {
    console.log(formData);
    const id = formData.get('car_id');
    const brand = formData.get('car_brand');
    const year = formData.get('car_year');
    const price = formData.get('car_price');

    if (!id || !brand || !year || !price) {
        return;
    }
    if (id && brand && year && price) {
        await addCar(+id, brand.toString(), +price, +year);
    }
};


