import {saveAction} from "@/app/actions/actions";

const AddANewCar = () => {

    return (
        <div className="container">
            <div className="input-fields">
                <form action={saveAction}>
                    <div><input type="number" placeholder="id" name="car_id"  required /></div>
                    <div><input type="text" placeholder="brand" name="car_brand" required /></div>
                    <div><input type="number" placeholder="year" name="car_year" min={2016} max={2026} required /></div>
                    <div><input type="number" placeholder="price" name="car_price" min={1000} max={100_000} required /></div>
                    <button type="submit">Add</button>
                </form>
            </div>
        </div>
    )
}
export default AddANewCar;
