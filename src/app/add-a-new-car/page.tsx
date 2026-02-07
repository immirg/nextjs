"use client";
import { useForm } from "react-hook-form";
import { saveAction } from "@/app/actions/actions";
import {CarForm} from "@/app/types/cars";
import { joiResolver } from "@hookform/resolvers/joi";
import {schema} from "@/app/validation/carSchema";


const AddANewCar = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<CarForm>({
        resolver: joiResolver(schema),
        mode: "onSubmit",
    });
    const onSubmit = async (data: CarForm) => {
        const form = new FormData();
        form.append("car_brand", data.brand);
        form.append("car_year", String(data.year));
        form.append("car_price", String(data.price));
        await saveAction(form);
        reset();
    };
    return (
        <div className="container">
            <div className="input-fields">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div>
                        <input type="text" placeholder="brand" {...register("brand")} />
                        {errors.brand && <p>{errors.brand.message}</p>}
                    </div>
                    <div>
                        <input type="number" placeholder="year" min={2016} max={2026} {...register("year", { valueAsNumber: true })}/>
                        {errors.year && <p>{errors.year.message}</p>}
                    </div>
                    <div>
                        <input type="number" placeholder="price" min={1000} max={100000} {...register("price", { valueAsNumber: true })}/>
                        {errors.price && <p>{errors.price.message}</p>}
                    </div>
                    <button type="submit">Add </button>
                </form>
            </div>
        </div>
    );
};
export default AddANewCar;
