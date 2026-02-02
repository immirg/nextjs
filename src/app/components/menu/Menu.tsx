import Link from "next/link";

export const Menu = () => {
    return (
        <div className="menu">
            <ul>
                <li>
                    <Link href="/cars">cars</Link>
                </li>
                <li>
                    <Link href="/add-a-new-car">add a new car</Link>
                </li>
            </ul>
        </div>
    )
};
