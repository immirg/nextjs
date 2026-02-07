import Joi from "joi";
import {CarForm} from "@/app/types/cars";

export const schema = Joi.object<CarForm>({
    brand: Joi.string().pattern(/^[A-Za-z]+$/).min(3).max(10).required(),
    year: Joi.number().integer().min(2016).max(2026).required(),
    price: Joi.number().integer().min(1000).max(100000).required(),
});
