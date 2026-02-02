import Link from "next/link";

export const Menu = () => {
    return (
        <div className="menu">
            <ul>
                <li>
                    <Link href="/cars">users</Link>
                </li>
                {/*<li>*/}
                {/*    <Link href="/addcar">posts</Link>*/}
                {/*</li>*/}
            </ul>
        </div>
    )
};
